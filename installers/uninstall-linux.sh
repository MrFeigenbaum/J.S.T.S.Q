#!/usr/bin/env bash
set -euo pipefail

if [ "$(id -u)" -ne 0 ]; then
  echo "Requesting sudo privileges to remove J.S.T.S.Q policy on Linux..."
  exec sudo "$0" "$@"
fi

POLICY_DIRS=(
  "/etc/opt/chrome/policies/managed"
  "/etc/chromium/policies/managed"
  "/etc/chromium-browser/policies/managed"
  "/etc/opt/edge/policies/managed"
  "/etc/brave/policies/managed"
  "/etc/vivaldi/policies/managed"
  "/etc/opt/opera/policies/managed"
)

for dir in "${POLICY_DIRS[@]}"; do
  target="$dir/jstsq-autoupdate.json"
  if [ -f "$target" ]; then
    rm -f "$target"
    echo "[REMOVED] $target"
  fi
done

echo "J.S.T.S.Q policy entries removed on Linux. Restart your browser(s) to apply."
