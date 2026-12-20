#!/usr/bin/env bash
set -euo pipefail
arch=${1:?missing architecture}
image="ghcr.io/${GITHUB_REPOSITORY_OWNER,,}/atlas-portfolio"
tag="$image:$GITHUB_SHA-$arch"
docker tag "atlas-portfolio-check:$GITHUB_SHA-$arch" "$tag"
export DOCKER_CONFIG="$(mktemp -d)"
trap 'rm -rf "$DOCKER_CONFIG"' EXIT
printf '%s' "$GHCR_TOKEN" | docker login ghcr.io -u "$GITHUB_ACTOR" --password-stdin
unset GHCR_TOKEN
docker push "$tag" | tee "$RUNNER_TEMP/atlas-push.log"
digest=$(awk '/digest: sha256:/ {for(i=1;i<NF;i++) if($i=="digest:") print $(i+1)}' "$RUNNER_TEMP/atlas-push.log" | tail -1)
[[ "$digest" =~ ^sha256:[a-f0-9]{64}$ ]]
echo "Published \`$image@$digest\` ($arch)" >> "$GITHUB_STEP_SUMMARY"
