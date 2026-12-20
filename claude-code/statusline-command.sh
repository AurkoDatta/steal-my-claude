#!/bin/bash
# Claude Code statusLine: shows session (5h) and weekly (7d) rate-limit token usage.
input=$(cat)

five=$(echo "$input" | jq -r '.rate_limits.five_hour.used_percentage // empty')
week=$(echo "$input" | jq -r '.rate_limits.seven_day.used_percentage // empty')

out=""
if [ -n "$five" ]; then
  out=$(printf "Session %.0f%%" "$five")
fi
if [ -n "$week" ]; then
  if [ -n "$out" ]; then
    out="$out | "
  fi
  out="$out$(printf "Weekly %.0f%%" "$week")"
fi
if [ -z "$out" ]; then
  out="Rate limits unavailable"
fi

# Dim color so it reads well against Claude Code's status line background.
printf "\033[2m%s\033[0m" "$out"
