#!/usr/bin/env bash
# The gate runs this script with the job worktree as its working directory.
set -euo pipefail

export CI=true
npm ci --prefer-offline --no-audit --no-fund
npm run lint
# The test script builds the site before running Playwright.
npm test
