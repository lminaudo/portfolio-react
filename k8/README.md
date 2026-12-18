# Deploying

## Branches

| Branch      | Deploys to                     | ArgoCD path        | Image tag    |
|-------------|--------------------------------|--------------------|--------------|
| `main`      | https://loganminaudo.com       | `k8/overlays/prod` | `prod-<sha>` |
| `dev`       | https://dev.loganminaudo.com   | `k8/overlays/dev`  | `dev-<sha>`  |
| `feature/*` | nothing (PR checks only)       |                    |              |

(`main` and `dev` replace the old `K8` and `DevK8` branches, which no longer deploy.)

1. Branch off `dev`: `git switch dev && git pull && git switch -c feature/short-name`.
2. Open a PR into `dev`. CI renders both overlays; merge when green.
   The merge builds `dev-<sha>`, bumps `newTag` in `k8/overlays/dev`, and ArgoCD rolls out dev.loganminaudo.com.
3. When dev looks right, open a PR from `dev` into `main` and merge it (a merge commit, not squash,
   so the branches don't drift). CI builds `prod-<sha>` and bumps only `k8/overlays/prod`.
4. Urgent prod fix: branch off `main`, PR into `main`, then merge `main` back into `dev`.

## Manifests

- `k8/base/` holds everything both sites share. Change it once and both get it.
- `k8/overlays/<env>/` only holds what differs: host name, replicas, names (dev gets a `-dev` suffix) and the image tag.
- Both branches carry the same `k8/` folder, so promoting is a plain merge.

Never edit `newTag` by hand; CI owns it. To see what an overlay produces:

```sh
kubectl kustomize k8/overlays/dev
```
