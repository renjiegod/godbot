# syntax=docker/dockerfile:1
# Build from relay/:
#   docker build -f deploy/Dockerfile -t godbot-relay .
FROM golang:1.26 AS build
WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY cmd ./cmd
COPY internal ./internal
ARG VERSION=dev
RUN CGO_ENABLED=0 go build -trimpath -ldflags="-s -w -X main.version=${VERSION}" -o /out/godbot-relay ./cmd/godbot-relay \
 && mkdir -p /out/data

FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=build /usr/local/go/LICENSE /usr/share/doc/godbot-relay/Go-LICENSE
COPY NOTICE LICENSE /usr/share/doc/godbot-relay/
COPY licenses/ /usr/share/doc/godbot-relay/licenses/
COPY --from=build /out/godbot-relay /usr/local/bin/godbot-relay
# An empty /data owned by the nonroot user, so a new named volume inherits it.
COPY --from=build --chown=65532:65532 /out/data /data
ENV GODBOT_RELAY_HOST=0.0.0.0 \
    GODBOT_RELAY_PORT=8787 \
    GODBOT_RELAY_DATA=/data/relay.db
USER 65532:65532
EXPOSE 8787
VOLUME ["/data"]
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s CMD ["/usr/local/bin/godbot-relay", "healthcheck"]
ENTRYPOINT ["/usr/local/bin/godbot-relay"]
