package authlogin

import (
	"context"
	"crypto"
	"crypto/ecdsa"
	"crypto/ed25519"
	"crypto/elliptic"
	"crypto/rsa"
	"crypto/sha256"
	"crypto/sha512"
	"encoding/base64"
	"encoding/json"
	"errors"
	"hash"
	"math/big"
	"strings"
	"time"

	"golang.org/x/oauth2"
)

const (
	oidcDiscoveryTTL = 30 * time.Minute
	jwksCacheTTL     = 15 * time.Minute
)

type oidcDiscovery struct {
	Issuer                string `json:"issuer"`
	AuthorizationEndpoint string `json:"authorization_endpoint"`
	TokenEndpoint         string `json:"token_endpoint"`
	UserInfoEndpoint      string `json:"userinfo_endpoint"`
	JWKSURI               string `json:"jwks_uri"`
}

func (p *Provider) resolveOIDCConfig(ctx context.Context) (oidcDiscovery, error) {
	meta := oidcDiscovery{
		Issuer:                p.cfg.Issuer,
		AuthorizationEndpoint: p.cfg.AuthURL,
		TokenEndpoint:         p.cfg.TokenURL,
		UserInfoEndpoint:      p.cfg.UserInfoURL,
		JWKSURI:               p.cfg.JWKSURL,
	}
	needDiscovery := p.cfg.Issuer != "" && (meta.AuthorizationEndpoint == "" || meta.TokenEndpoint == "" || (meta.JWKSURI == "" && meta.UserInfoEndpoint == ""))
	if !needDiscovery {
		return meta, nil
	}

	p.oidcMu.Lock()
	cached := p.oidcMeta
	fresh := cached != nil && time.Since(p.oidcMetaFetched) < oidcDiscoveryTTL
	p.oidcMu.Unlock()

	if !fresh {
		var discovered oidcDiscovery
		if err := p.getJSON(ctx, p.cfg.Issuer+"/.well-known/openid-configuration", "", nil, &discovered); err != nil {
			if cached == nil {
				return oidcDiscovery{}, errors.New("oidc discovery failed")
			}
		} else {
			for _, u := range []string{discovered.AuthorizationEndpoint, discovered.TokenEndpoint, discovered.UserInfoEndpoint, discovered.JWKSURI} {
				if u != "" {
					if err := validateUpstreamURL(u); err != nil {
						return oidcDiscovery{}, errors.New("oidc discovery returned unsafe URL")
					}
				}
			}
			p.oidcMu.Lock()
			p.oidcMeta = &discovered
			p.oidcMetaFetched = time.Now()
			cached = p.oidcMeta
			p.oidcMu.Unlock()
		}
	}

	if cached != nil {
		if meta.Issuer == "" {
			meta.Issuer = cached.Issuer
		}
		if meta.AuthorizationEndpoint == "" {
			meta.AuthorizationEndpoint = cached.AuthorizationEndpoint
		}
		if meta.TokenEndpoint == "" {
			meta.TokenEndpoint = cached.TokenEndpoint
		}
		if meta.UserInfoEndpoint == "" {
			meta.UserInfoEndpoint = cached.UserInfoEndpoint
		}
		if meta.JWKSURI == "" {
			meta.JWKSURI = cached.JWKSURI
		}
	}
	if meta.AuthorizationEndpoint == "" || meta.TokenEndpoint == "" {
		return oidcDiscovery{}, errors.New("oidc endpoints incomplete")
	}
	return meta, nil
}

func (p *Provider) resolveOIDCAuthURL(ctx context.Context) (string, error) {
	if p.cfg.AuthURL != "" {
		return p.cfg.AuthURL, nil
	}
	meta, err := p.resolveOIDCConfig(ctx)
	if err != nil {
		return "", err
	}
	return meta.AuthorizationEndpoint, nil
}

func (p *Provider) identityOIDC(ctx context.Context, code string, opts FlowOptions) (Identity, error) {
	meta, err := p.resolveOIDCConfig(ctx)
	if err != nil {
		return Identity{}, err
	}
	oauthCfg := oauth2.Config{
		ClientID:     p.cfg.ClientID,
		ClientSecret: p.cfg.ClientSecret,
		RedirectURL:  p.cfg.CallbackURL,
		Scopes:       p.cfg.Scopes,
		Endpoint: oauth2.Endpoint{
			AuthURL:  meta.AuthorizationEndpoint,
			TokenURL: meta.TokenEndpoint,
		},
	}
	token, err := oauthCfg.Exchange(context.WithValue(ctx, oauth2.HTTPClient, p.client), code, oauth2.VerifierOption(opts.Verifier))
	if err != nil || token == nil {
		return Identity{}, errors.New("oidc authorization exchange failed")
	}

	var claims map[string]any
	if rawIDToken, ok := token.Extra("id_token").(string); ok && rawIDToken != "" {
		if meta.JWKSURI == "" {
			return Identity{}, errors.New("oidc jwks_uri required to verify id_token")
		}
		verified, err := p.verifyIDToken(ctx, rawIDToken, meta.JWKSURI, meta.Issuer, opts.Nonce)
		if err != nil {
			return Identity{}, err
		}
		claims = verified
	}

	if (claims == nil || claims["email"] == nil || (len(p.allowedOrgs) > 0 && claims[p.groupsClaim()] == nil)) &&
		meta.UserInfoEndpoint != "" && token.AccessToken != "" {
		var userInfo map[string]any
		if err := p.getJSON(ctx, meta.UserInfoEndpoint, token.AccessToken, nil, &userInfo); err == nil {
			if claims == nil {
				claims = userInfo
			} else {
				// Subject must match if both ID token and userinfo are present.
				if uiSub, _ := userInfo["sub"].(string); uiSub != "" && claims["sub"] != uiSub {
					return Identity{}, errors.New("oidc userinfo subject mismatch")
				}
				for k, v := range userInfo {
					if _, exists := claims[k]; !exists {
						claims[k] = v
					}
				}
			}
		} else if claims == nil {
			return Identity{}, errors.New("oidc userinfo request failed")
		}
	}

	if claims == nil {
		return Identity{}, errors.New("oidc response lacked id_token and userinfo")
	}
	sub := stringClaim(claims, "sub")
	if sub == "" {
		return Identity{}, errors.New("oidc claims missing sub")
	}
	email := strings.ToLower(stringClaim(claims, "email"))
	emailVerified := boolClaim(claims, "email_verified")
	display := stringClaim(claims, "name")
	username := stringClaim(claims, "preferred_username")
	if username == "" {
		username = email
	}
	if username == "" {
		username = display
	}
	orgs := stringSliceClaim(claims, p.groupsClaim())
	if hd := stringClaim(claims, "hd"); hd != "" {
		orgs = append(orgs, hd)
	}
	return Identity{
		Subject:       sub,
		Username:      username,
		DisplayName:   display,
		Email:         email,
		EmailVerified: emailVerified,
		Orgs:          orgs,
	}, nil
}

func (p *Provider) groupsClaim() string {
	if p.cfg.GroupsClaim != "" {
		return p.cfg.GroupsClaim
	}
	return "groups"
}

func (p *Provider) verifyIDToken(ctx context.Context, rawJWT, jwksURL, expectedIssuer, expectedNonce string) (map[string]any, error) {
	parts := strings.Split(rawJWT, ".")
	if len(parts) != 3 {
		return nil, errors.New("invalid id_token format")
	}
	headerBytes, err := base64.RawURLEncoding.DecodeString(parts[0])
	if err != nil {
		return nil, errors.New("invalid id_token header")
	}
	payloadBytes, err := base64.RawURLEncoding.DecodeString(parts[1])
	if err != nil {
		return nil, errors.New("invalid id_token payload")
	}
	sig, err := base64.RawURLEncoding.DecodeString(parts[2])
	if err != nil {
		return nil, errors.New("invalid id_token signature")
	}
	var header struct {
		Alg string `json:"alg"`
		Kid string `json:"kid"`
	}
	if err := json.Unmarshal(headerBytes, &header); err != nil || header.Alg == "" {
		return nil, errors.New("invalid id_token header")
	}
	key, err := p.jwksKey(ctx, jwksURL, header.Kid, false)
	if err != nil {
		// Force refresh once on unknown kid to handle key rotation.
		key, err = p.jwksKey(ctx, jwksURL, header.Kid, true)
		if err != nil {
			return nil, errors.New("unable to find jwks key for id_token")
		}
	}
	signingInput := []byte(parts[0] + "." + parts[1])
	if err := verifyJWTSignature(header.Alg, key, signingInput, sig); err != nil {
		return nil, err
	}

	var claims map[string]any
	if err := json.Unmarshal(payloadBytes, &claims); err != nil {
		return nil, errors.New("invalid id_token claims")
	}
	if expectedIssuer != "" && strings.TrimRight(stringClaim(claims, "iss"), "/") != strings.TrimRight(expectedIssuer, "/") {
		return nil, errors.New("id_token issuer mismatch")
	}
	if !audienceContains(claims["aud"], p.cfg.ClientID) {
		return nil, errors.New("id_token audience mismatch")
	}
	now := float64(time.Now().Unix())
	const clockSkew = 60.0
	exp, hasExp := floatClaim(claims, "exp")
	if !hasExp || now > exp+clockSkew {
		return nil, errors.New("id_token expired")
	}
	if nbf, hasNbf := floatClaim(claims, "nbf"); hasNbf && now+clockSkew < nbf {
		return nil, errors.New("id_token not yet valid")
	}
	if expectedNonce != "" {
		if nonce := stringClaim(claims, "nonce"); nonce != expectedNonce {
			return nil, errors.New("id_token nonce mismatch")
		}
	}
	return claims, nil
}

func (p *Provider) jwksKey(ctx context.Context, jwksURL, kid string, forceRefresh bool) (any, error) {
	p.jwksMu.Lock()
	fresh := !forceRefresh && p.jwksKeys != nil && time.Since(p.jwksFetched) < jwksCacheTTL
	if fresh {
		if key, ok := selectJWK(p.jwksKeys, kid); ok {
			p.jwksMu.Unlock()
			return key, nil
		}
	}
	p.jwksMu.Unlock()

	var doc struct {
		Keys []jwkKey `json:"keys"`
	}
	if err := p.getJSON(ctx, jwksURL, "", nil, &doc); err != nil {
		return nil, err
	}
	parsed := make(map[string]any, len(doc.Keys))
	for _, item := range doc.Keys {
		if item.Use != "" && item.Use != "sig" {
			continue
		}
		pub, err := parseJWK(item)
		if err != nil {
			continue
		}
		parsed[item.Kid] = pub
	}
	p.jwksMu.Lock()
	p.jwksKeys = parsed
	p.jwksFetched = time.Now()
	p.jwksMu.Unlock()

	if key, ok := selectJWK(parsed, kid); ok {
		return key, nil
	}
	return nil, errors.New("jwk not found")
}

func selectJWK(keys map[string]any, kid string) (any, bool) {
	if kid != "" {
		k, ok := keys[kid]
		return k, ok
	}
	if len(keys) == 1 {
		for _, k := range keys {
			return k, true
		}
	}
	return nil, false
}

type jwkKey struct {
	Kty string `json:"kty"`
	Use string `json:"use"`
	Kid string `json:"kid"`
	Crv string `json:"crv"`
	N   string `json:"n"`
	E   string `json:"e"`
	X   string `json:"x"`
	Y   string `json:"y"`
}

func parseJWK(k jwkKey) (any, error) {
	switch k.Kty {
	case "RSA":
		nb, err := base64.RawURLEncoding.DecodeString(k.N)
		if err != nil {
			return nil, err
		}
		eb, err := base64.RawURLEncoding.DecodeString(k.E)
		if err != nil {
			return nil, err
		}
		e := new(big.Int).SetBytes(eb)
		if !e.IsInt64() || e.Int64() <= 0 {
			return nil, errors.New("invalid rsa exponent")
		}
		return &rsa.PublicKey{N: new(big.Int).SetBytes(nb), E: int(e.Int64())}, nil
	case "EC":
		var curve elliptic.Curve
		switch k.Crv {
		case "P-256":
			curve = elliptic.P256()
		case "P-384":
			curve = elliptic.P384()
		default:
			return nil, errors.New("unsupported ec curve")
		}
		xb, err := base64.RawURLEncoding.DecodeString(k.X)
		if err != nil {
			return nil, err
		}
		yb, err := base64.RawURLEncoding.DecodeString(k.Y)
		if err != nil {
			return nil, err
		}
		size := (curve.Params().BitSize + 7) / 8
		if len(xb) != size || len(yb) != size {
			return nil, errors.New("invalid ec jwk coordinate length")
		}
		// Convert the fixed-width JWK coordinates to an uncompressed SEC 1 point.
		point := append([]byte{4}, xb...)
		return ecdsa.ParseUncompressedPublicKey(curve, append(point, yb...))
	case "OKP":
		if k.Crv != "Ed25519" {
			return nil, errors.New("unsupported okp curve")
		}
		xb, err := base64.RawURLEncoding.DecodeString(k.X)
		if err != nil || len(xb) != ed25519.PublicKeySize {
			return nil, errors.New("invalid ed25519 jwk")
		}
		return ed25519.PublicKey(xb), nil
	default:
		return nil, errors.New("unsupported jwk type")
	}
}

func verifyJWTSignature(alg string, key any, signingInput, sig []byte) error {
	switch alg {
	case "RS256", "RS384", "RS512":
		pub, ok := key.(*rsa.PublicKey)
		if !ok {
			return errors.New("jwk key type mismatch")
		}
		h, ch := jwtHash(alg)
		h.Write(signingInput)
		return rsa.VerifyPKCS1v15(pub, ch, h.Sum(nil), sig)
	case "ES256", "ES384":
		pub, ok := key.(*ecdsa.PublicKey)
		if !ok {
			return errors.New("jwk key type mismatch")
		}
		size := (pub.Curve.Params().BitSize + 7) / 8
		if len(sig) != 2*size {
			return errors.New("invalid ecdsa signature length")
		}
		r := new(big.Int).SetBytes(sig[:size])
		s := new(big.Int).SetBytes(sig[size:])
		h, _ := jwtHash(alg)
		h.Write(signingInput)
		if !ecdsa.Verify(pub, h.Sum(nil), r, s) {
			return errors.New("invalid ecdsa signature")
		}
		return nil
	case "EdDSA":
		pub, ok := key.(ed25519.PublicKey)
		if !ok {
			return errors.New("jwk key type mismatch")
		}
		if !ed25519.Verify(pub, signingInput, sig) {
			return errors.New("invalid ed25519 signature")
		}
		return nil
	default:
		return errors.New("unsupported id_token alg")
	}
}

func jwtHash(alg string) (hash.Hash, crypto.Hash) {
	switch alg {
	case "RS384", "ES384":
		return sha512.New384(), crypto.SHA384
	case "RS512":
		return sha512.New(), crypto.SHA512
	default:
		return sha256.New(), crypto.SHA256
	}
}

func audienceContains(raw any, clientID string) bool {
	switch v := raw.(type) {
	case string:
		return v == clientID
	case []any:
		for _, item := range v {
			if s, ok := item.(string); ok && s == clientID {
				return true
			}
		}
	}
	return false
}

func stringClaim(claims map[string]any, key string) string {
	s, _ := claims[key].(string)
	return strings.TrimSpace(s)
}

func boolClaim(claims map[string]any, key string) bool {
	switch v := claims[key].(type) {
	case bool:
		return v
	case string:
		return strings.EqualFold(v, "true")
	default:
		return false
	}
}

func floatClaim(claims map[string]any, key string) (float64, bool) {
	v, ok := claims[key].(float64)
	return v, ok
}

func stringSliceClaim(claims map[string]any, key string) []string {
	raw, ok := claims[key]
	if !ok {
		return nil
	}
	switch v := raw.(type) {
	case string:
		if v = strings.TrimSpace(v); v != "" {
			return []string{v}
		}
	case []any:
		out := make([]string, 0, len(v))
		for _, item := range v {
			if s, ok := item.(string); ok && strings.TrimSpace(s) != "" {
				out = append(out, strings.TrimSpace(s))
			}
		}
		return out
	}
	return nil
}
