#!/usr/bin/env bash
set -euo pipefail

if [ "$(id -u)" -ne 0 ]; then
  echo "Requesting sudo privileges to install J.S.T.S.Q policy across Chromium and Firefox browsers on Linux..."
  exec sudo "$0" "$@"
fi

EXT_ID="kcmbgfaiinjjflcdbkfhffocieogjlml"
UPDATE_URL="https://raw.githubusercontent.com/MrFeigenbaum/J.S.T.S.Q/main/updates/update.xml"
SOURCE_URL="https://raw.githubusercontent.com/MrFeigenbaum/J.S.T.S.Q/*"
FF_ID="jstsq@mrfeigenbaum.github.io"
FF_XPI_URL="https://raw.githubusercontent.com/MrFeigenbaum/J.S.T.S.Q/main/updates/jstsq-firefox.xpi"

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

FF_POLICY_DIR="/etc/firefox/policies"
FF_POLICY_FILE="${FF_POLICY_DIR}/policies.json"
mkdir -p "$FF_POLICY_DIR"

if command -v python3 >/dev/null 2>&1; then
  python3 - "$FF_POLICY_FILE" "$FF_ID" "$FF_XPI_URL" << 'PY'
import json, os, sys
pol_path, ff_id, ff_url = sys.argv[1:4]
data = {}
if os.path.exists(pol_path):
    try:
        with open(pol_path, "r", encoding="utf-8") as f:
            loaded = json.load(f)
            if isinstance(loaded, dict):
                data = loaded
    except Exception:
        data = {}
policies = data.setdefault("policies", {})
if not isinstance(policies, dict):
    policies = {}
    data["policies"] = policies
ext_settings = policies.setdefault("ExtensionSettings", {})
if not isinstance(ext_settings, dict):
    ext_settings = {}
    policies["ExtensionSettings"] = ext_settings
ext_settings[ff_id] = {
    "installation_mode": "force_installed",
    "install_url": ff_url,
}
with open(pol_path, "w", encoding="utf-8") as f:
    json.dump(data, f, indent=2)
    f.write("\n")
PY
else
  cat > "$FF_POLICY_FILE" << EOF
{
  "policies": {
    "ExtensionSettings": {
      "${FF_ID}": {
        "installation_mode": "force_installed",
        "install_url": "${FF_XPI_URL}"
      }
    }
  }
}
EOF
fi
chmod 644 "$FF_POLICY_FILE"
echo "[OK] Firefox policy -> $FF_POLICY_FILE"

echo ""
echo "J.S.T.S.Q auto-update policy installed for Chrome, Chromium, Edge, Brave, Vivaldi, Opera, and Firefox."
echo "Restart your browser(s) or open chrome://policy and click Reload policies."
echo "Note: Standard Release Firefox requires updates/jstsq-firefox.xpi to be signed via Mozilla AMO."
