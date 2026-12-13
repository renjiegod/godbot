#!/bin/sh
# Run before publishing a stable Go build, then again with its tag at readback.
# Only inspect the public repository. Never update branches, tags or the checkout.
set -eu
commit=${1-}
if [ "$#" -gt 2 ] || [ "${#commit}" -ne 40 ] || ! printf '%s\n' "$commit" | grep -Eq '^[0-9a-f]{40}$'; then
  echo "Usage: $0 QUALIFIED_COMMIT [vMAJOR.MINOR.PATCH]" >&2
  exit 2
fi
tag=${2-}
if [ "$#" -eq 2 ] && ! printf '%s' "$tag" | tr '\n' ' ' | grep -Eq '^v[0-9]+\.[0-9]+\.[0-9]+$'; then
  echo "Expected a stable Go tag such as v1.1.89" >&2
  exit 2
fi

repo=https://github.com/renjiegod/godbot.git
export GIT_NO_REPLACE_OBJECTS=1
refs=$(git ls-remote --refs --exit-code "$repo" refs/heads/main ${tag:+"refs/tags/$tag"})
main=$(printf '%s\n' "$refs" | awk '$2=="refs/heads/main" {print $1}')
if [ -z "$main" ]; then
  echo "Cannot resolve the public main branch" >&2
  exit 1
fi
if [ -n "$tag" ]; then
  actual=$(printf '%s\n' "$refs" | awk -v ref="refs/tags/$tag" '$2==ref {print $1}')
  if [ "$actual" != "$commit" ]; then
    echo "$tag must point directly to $commit" >&2
    exit 1
  fi
fi
if ! git cat-file -e "$main^{commit}" 2>/dev/null; then
  git fetch --quiet --no-tags --no-write-fetch-head "$repo" "$main"
fi
if ! git merge-base --is-ancestor "$commit" "$main"; then
  echo "Cannot verify $commit on main ($main). Check the full history and merge the qualified source before publishing." >&2
  exit 1
fi
echo "Verified $commit${tag:+ ($tag)} on main ($main)"
