#!/bin/bash
# Upload the recorded clips to the safety-voice repo in ~90 MB commits (one big push times out).
# Safe to run again after a stop: it only adds clips that are not committed yet, then pushes what is missing.
# Usage: bash tools/dev/voice-push.sh
set -euo pipefail
APP="$(cd "$(dirname "$0")/../.." && pwd)"
V="$APP/../../safety-voice"
LIMIT=90000000
for l in en es; do cp -u "$APP/audio/narrator/$l/"index.json "$V/$l/"; done
cd "$V"
BR=$(git branch --show-current)
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
# mp3s don't shrink, so skip compression and delta search
G=(git -c core.compression=0 -c pack.window=0 -c core.autocrlf=false -c core.safecrlf=false)
push(){ for t in 1 2 3 4; do "${G[@]}" push -q origin "$BR:main" && return 0; echo "push try $t failed"; sleep 15; done; echo "STOPPED: push failed"; exit 1; }
push   # anything committed but not sent last time
git ls-files | sort > "$TMP/have"
find en es -type f -printf '%p\t%s\n' | sort > "$TMP/all"
awk -F'\t' 'NR==FNR{h[$0]=1;next} !($1 in h)' "$TMP/have" "$TMP/all" > "$TMP/todo"
awk -F'\t' -v L=$LIMIT -v D="$TMP" 'BEGIN{n=1} {printf "%s\n",$1 > sprintf("%s/part%03d",D,n); s+=$2; if(s>=L){n++; s=0}}' "$TMP/todo"
total=$(ls "$TMP" | grep -c '^part' || true)
echo "$(wc -l < "$TMP/todo") clips to send in $total parts"
i=0
for p in "$TMP"/part*; do
  [ -e "$p" ] || break
  i=$((i+1)); s=$(date +%s)
  "${G[@]}" add --pathspec-from-file="$p"
  "${G[@]}" commit -q -m "Voice clips: more recorded lines ($i of $total)" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"
  push
  echo "sent $i/$total in $(( $(date +%s)-s ))s"
done
# changed files that were already committed (index.json)
if ! git diff --quiet; then "${G[@]}" commit -qam "Update clip index" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"; push; fi
git fetch -q origin
echo "DONE local=$(git rev-parse HEAD) remote=$(git rev-parse origin/main) files=$(git ls-files en es | wc -l)"
