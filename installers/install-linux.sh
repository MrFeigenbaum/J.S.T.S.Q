#!/usr/bin/env bash
set -euo pipefail

if [ "$(id -u)" -ne 0 ]; then
  echo "Requesting sudo privileges to install J.S.T.S.Q policy across all Chromium browsers on Linux..."
  exec sudo "$0" "$@"
fi

EXT_ID="kcmbgfaiinjjflcdbkfhffocieogjlml"
UPDATE_URL="https://raw.githubusercontent.com/MrFeigenbaum/J.S.T.S.Q/main/updates/update.xml"
SOURCE_URL="https://raw.githubusercontent.com/MrFeigenbaum/J.S.T.S.Q/*"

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
  mkdir -p "$dir"
  cat > "$dir/jstsq-autoupdate.json" << EOF
{
  "ExtensionInstallForcelist": [
    "${EXT_ID};${UPDATE_URL}"
  ],
  "ExtensionInstallSources": [
    "${SOURCE_URL}"
  ]
}
EOF
  chmod 644 "$dir/jstsq-autoupdate.json"
  echo "[OK] $dir/jstsq-autoupdate.json"
done

echo ""
echo "J.S.T.S.Q auto-update policy installed for Chrome, Chromium, Edge, Brave, Vivaldi, and Opera."
echo "Restart your browser(s) or open chrome://policy and click Reload policies."
