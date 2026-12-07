#!/usr/bin/env bash
set -euo pipefail

timestamp=$(TZ=America/Chicago date --iso-8601=seconds)
git -c user.name="BannerUpdater" -c user.email="profile-banner@users.invalid" \
  commit -m "docs: update profile README - $timestamp" -- README.md
