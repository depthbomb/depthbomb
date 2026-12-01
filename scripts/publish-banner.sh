#!/usr/bin/env bash
set -euo pipefail

# Run against a private cache. The editable checkout only lives for this run.
state=${1:?usage: publish-banner.sh STATE_DIRECTORY REMOTE JS_RUNTIME}
remote=${2:?missing git remote}
runtime=${3:?missing JavaScript runtime}
mkdir -p "$state"
exec 9>"$state/publish.lock"
if ! flock -n 9; then
  echo "Another banner check is running."
  exit 0
fi

cache="$(cd "$state" && pwd -P)/repository.git"
if [[ ! -d "$cache" ]]; then
  git init --quiet --bare "$cache"
fi

git --git-dir="$cache" fetch --quiet --no-tags --depth=1 "$remote" refs/heads/master
revision=$(git --git-dir="$cache" rev-parse FETCH_HEAD)
scratch=$(mktemp -d)
checkout="$scratch/profile"
cleanup() {
  if [[ -e "$checkout/.git" ]]; then
    git --git-dir="$cache" worktree remove --force "$checkout"
  fi
  rmdir "$scratch"
}
trap cleanup EXIT
git --git-dir="$cache" worktree add --quiet --detach "$checkout" "$revision"
cd "$checkout"
"$runtime" scripts/update-time-of-day.mjs

git add -- README.md
if git diff --cached --quiet -- README.md; then
  exit 0
fi

git -c user.name="Depthbomb banner updater" -c user.email="profile-banner@users.invalid" \
  commit --quiet -m "chore(profile): update beach banner" -- README.md
# A concurrent edit rejects this push. The next tick recalculates from its new tip.
git push "$remote" HEAD:refs/heads/master
