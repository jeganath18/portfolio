#!/usr/bin/env bash
set -euo pipefail
arch=${1:?missing architecture}
image="atlas-portfolio-check:${GITHUB_SHA:?}-$arch"
docker buildx build --load --platform "linux/$arch" \
  --label "org.opencontainers.image.source=https://github.com/$GITHUB_REPOSITORY" \
  --label "org.opencontainers.image.revision=$GITHUB_SHA" -t "$image" .
test "$(docker image inspect "$image" --format '{{.Architecture}}')" = "$arch"
id=$(docker run -d --platform "linux/$arch" --memory 512m --cpus 0.75 \
  --cap-drop ALL --security-opt no-new-privileges --user 10001:10001 \
  -p 127.0.0.1::8080 "$image")
trap 'docker logs "$id"; docker rm -f "$id"' EXIT
url="http://$(docker port "$id" 8080/tcp)"
for route in / /atlas-smoke-route; do
  curl --retry 8 --retry-all-errors --retry-delay 1 --max-time 5 -fsS "$url$route" | grep -i '<div id="root"' >/dev/null
done
