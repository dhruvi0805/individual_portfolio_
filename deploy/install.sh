#!/usr/bin/env bash
set -euo pipefail

revision=${1:?Missing deployment revision}
[[ $revision =~ ^[0-9a-f]{40}$ ]]
container=dhruvi-portfolio-live
cd /home/deploy/dhruvi-portfolio

exec 9>.deploy.lock
flock -w 120 9
stage=$(mktemp -d .deploy.XXXXXXXX)
activating=false

cleanup() {
  local status=$?
  trap - EXIT
  if (( status != 0 )) && "$activating"; then
    echo "Deployment of $revision failed. Restoring the previous release." >&2
    if [[ -d "$stage/previous-site" ]]; then
      if [[ -d site ]]; then mv -- site "$stage/failed-site" || exit 1; fi
      mv -- "$stage/previous-site" site || exit 1
    fi
    if [[ -f "$stage/previous-nginx.conf" ]]; then
      mv -f -- "$stage/previous-nginx.conf" nginx.conf || exit 1
    fi
    docker restart "$container" >/dev/null || exit 1
  fi
  rm -rf -- "$stage"
  exit "$status"
}
trap cleanup EXIT
trap 'exit 1' HUP INT TERM

tar -xzf - -C "$stage"
test -s "$stage/site/index.html"
test "$(cat "$stage/site/deployment-revision.txt")" = "$revision"
test -d site
test -f nginx.conf
image=$(docker inspect --format '{{.Image}}' "$container")
docker run --rm --network none \
  -v "$PWD/$stage/deploy/nginx.conf:/etc/nginx/conf.d/default.conf:ro" \
  "$image" nginx -t

cp -p -- nginx.conf "$stage/previous-nginx.conf"
activating=true
mv -- site "$stage/previous-site"
mv -- "$stage/site" site
mv -f -- "$stage/deploy/nginx.conf" nginx.conf
docker restart "$container" >/dev/null

for attempt in {1..15}; do
  if [[ "$(curl -fsS --max-time 5 "https://dhruvi.live/deployment-revision.txt?revision=$revision")" == "$revision" ]] &&
    [[ "$(curl -fsS --max-time 10 -o /dev/null -w '%{http_code}' https://dhruvi.live/)" == 200 ]] &&
    [[ "$(curl -fsS --max-time 10 -o /dev/null -w '%{http_code} %{redirect_url}' https://dhruvi.live/portfolio.html)" == "301 https://dhruvi.live/" ]]; then
    printf 'Deployed %s to https://dhruvi.live\n' "$revision"
    exit 0
  fi
  sleep 2
done
echo 'The production HTTPS check failed.' >&2
exit 1
