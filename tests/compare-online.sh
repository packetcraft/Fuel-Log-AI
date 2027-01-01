#!/usr/bin/env bash
# Compares the code online in Apps Script with a commit (default: HEAD). Changes nothing.
# Usage: bash tests/compare-online.sh [commit] [path to a .clasp.json]
set -eu
cd "$(dirname "$0")/.."
commit=${1:-HEAD}
config=${2:-.clasp.json}
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
mkdir "$tmp/src"
cp "$config" "$tmp/.clasp.json"
(cd "$tmp" && clasp pull >/dev/null)
same=1
for file in $(git ls-tree -r --name-only "$commit" src); do
    online="$tmp/$file"
    [ -e "$online" ] || online="${online%.gs}.js" # clasp saves Code.gs as Code.js
    git show "$commit:$file" | diff -q --strip-trailing-cr - "$online" >/dev/null 2>&1 || { echo "DIFFERENT: $file"; same=0; }
done
[ "$same" = 1 ] && echo "ONLINE MATCHES $commit" || exit 1
