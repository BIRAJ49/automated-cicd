## Gateway

Reverse proxy fronting the ShopStack microservices. Routes requests to downstream services and applies shared HTTP concerns (TLS termination, rate limiting, request logging).

### Local

- Image built via `gateway/Dockerfile`.
- Mounted into Docker Compose as `gateway`.

### Production

- Use this NGINX config as a baseline for Ingress Controller routing rules.
- Add mTLS, auth middleware, and WAF rules as required.
