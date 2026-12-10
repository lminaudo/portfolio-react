# Deploying

Two environments, one set of manifests:

| Branch  | URL                    | ArgoCD path         | Image tag     |
|---------|------------------------|---------------------|---------------|
| `DevK8` | https://dev.loganminaudo.com | `k8/overlays/dev`  | `dev-<sha>`   |
| `K8`    | https://loganminaudo.com     | `k8/overlays/prod` | `prod-<sha>`  |

- `k8/base/` holds everything both sites share. Change it once and both get it.
- `k8/overlays/<env>/` only holds what differs: host name, replicas, names (dev gets a `-dev` suffix) and the image tag.
- Both branches carry the same `k8/` folder, so promoting is just merging `DevK8` into `K8`.

## Day to day

1. Work on `DevK8` (directly or through PRs into it). Every push builds `dev-<sha>`,
   CI bumps `newTag` in `k8/overlays/dev/kustomization.yaml`, and ArgoCD rolls out dev.loganminaudo.com.
2. When dev looks good, open a PR from `DevK8` into `K8` and merge it. CI builds `prod-<sha>` and bumps
   only `k8/overlays/prod`.

Never edit `newTag` by hand; CI owns it. To see what an overlay produces:

```sh
kubectl kustomize k8/overlays/dev
```
