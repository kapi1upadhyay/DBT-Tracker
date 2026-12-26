#!/bin/sh
set -eu
cd "$(dirname "$0")"
node build.cjs
stage=$(mktemp -d)
cp -R 404.html index.html style.css app.js saved.js share.js services.js robots.txt ads.txt sitemap.xml en hi _redirects "$stage/"
cp google493f39ff43772316.html "$stage/verification.txt"
WRANGLER_HIDE_BANNER=true npx --yes wrangler@4 pages deploy "$stage" --project-name dbttrackerindia --branch main --commit-dirty=true --commit-message "DBT bilingual directory and eligibility tools"
