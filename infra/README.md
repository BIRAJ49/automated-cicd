# Infrastructure

Contains local and production-ready deployment assets for ShopStack.

- `docker-compose.yml` boots the entire stack locally.
- `k8s/` holds base manifests and environment-specific overlays (via Kustomize).
- `terraform/` is reserved for provisioning cloud infrastructure (VPC, databases, clusters, secrets).
- `scripts/` houses automation and helper scripts.
