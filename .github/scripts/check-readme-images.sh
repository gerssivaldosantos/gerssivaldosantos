#!/usr/bin/env bash
# Checks every external image/badge used in README.md (plus optional extra URLs)
# and fails when a service is down or answers with an error card.
set -uo pipefail

README="${1:-README.md}"
EXTRA="${2:-}"
SUMMARY="${GITHUB_STEP_SUMMARY:-/dev/stdout}"

# Text that third-party cards render when they are broken but still answer 200.
ERROR_PATTERNS='DEPLOYMENT_PAUSED|DEPLOYMENT_NOT_FOUND|Something went wrong|rate limit|Rate Limit|API rate|could not resolve|Could not resolve|Not Found|Internal Server Error|Bad credentials|maximum retries|Application error'

mapfile -t urls < <(
  {
    grep -oE '(src|srcset)="https?://[^"]+"' "$README" | sed -E 's/^(src|srcset)="//; s/"$//'
    grep -oE '!\[[^]]*\]\(https?://[^)]+\)' "$README" | sed -E 's/^!\[[^]]*\]\(//; s/\)$//'
    [ -n "$EXTRA" ] && [ -f "$EXTRA" ] && grep -vE '^\s*(#|$)' "$EXTRA"
  } | sed 's/&amp;/\&/g' | sort -u |
    # Files this repo's own workflows publish (snake) only exist once they ran on main.
    grep -vE "${SKIP_PATTERN:-^$}"
)

fail=0
{
  echo "## README image health"
  echo
  echo "| Status | HTTP | Type | Time | Host / path |"
  echo "|---|---|---|---|---|"
} >> "$SUMMARY"

for url in "${urls[@]}"; do
  body="$(mktemp)"
  read -r code ctype time < <(curl -sL --max-time 30 -A 'readme-health-check' \
    -o "$body" -w '%{http_code} %{content_type} %{time_total}\n' "$url" || echo "000 - 0")
  ctype="${ctype%%;*}"
  verdict="✅ ok"
  if [ "$code" != "200" ]; then
    verdict="❌ http"; fail=1
  elif ! [[ "$ctype" =~ image|svg ]]; then
    verdict="❌ not an image"; fail=1
  elif grep -qE "$ERROR_PATTERNS" "$body"; then
    verdict="⚠️ error card ($(grep -oE "$ERROR_PATTERNS" "$body" | head -1))"; fail=1
  fi
  short="$(echo "$url" | sed -E 's#https?://##' | cut -c1-90)"
  printf '| %s | %s | %s | %ss | `%s` |\n' "$verdict" "$code" "$ctype" "$time" "$short" >> "$SUMMARY"
  echo "$verdict $code $url"
  rm -f "$body"
done

exit "$fail"
