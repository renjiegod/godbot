package team

import "context"

type phoneDeviceKey struct{}
type phoneTunnelKey struct{}

// WithPhoneTunnel binds a call to one transport, even across reconnects by
// the same device. This value never travels with the stored message.
func WithPhoneTunnel(ctx context.Context, tunnelID string) context.Context {
	return context.WithValue(ctx, phoneTunnelKey{}, tunnelID)
}

func PhoneTunnel(ctx context.Context) string {
	id, _ := ctx.Value(phoneTunnelKey{}).(string)
	return id
}

// WithPhoneDevice binds the verified link device to a team call.
func WithPhoneDevice(ctx context.Context, deviceID string) context.Context {
	return context.WithValue(ctx, phoneDeviceKey{}, deviceID)
}

// PhoneDevice reads the identity given to a call by the phone link.
func PhoneDevice(ctx context.Context) string {
	id, _ := ctx.Value(phoneDeviceKey{}).(string)
	return id
}
