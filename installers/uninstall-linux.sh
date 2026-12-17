#!/usr/bin/env bash
set -euo pipefail

if [ "$(id -u)" -ne 0 ]; then
  echo "Requesting sudo privileges to remove J.S.T.S.Q policy on Linux..."
  exec sudo "$0" "$@"
fi

FF_ID="jstsq@mrfeigenbaum.github.io"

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

FF_POLICY_FILE="/etc/firefox/policies/policies.json"
if [ -f "$FF_POLICY_FILE" ]; then
  if command -v python3 >/dev/null 2>&1; then
    python3 - "$FF_POLICY_FILE" "$FF_ID" << 'PY'
import json, os, sys
pol_path, ff_id = sys.argv[1], sys.argv[2]
try:
    with open(pol_path, "r", encoding="utf-8") as f:
        data = json.load(f)
    policies = data.get("policies")
    ext_settings = policies.get("ExtensionSettings") if isinstance(policies, dict) else None
    if isinstance(ext_settings, dict) and ff_id in ext_settings:
        del ext_settings[ff_id]
        if not ext_settings:
            del policies["ExtensionSettings"]
        if not policies:
            del data["policies"]
        if data:
            with open(pol_path, "w", encoding="utf-8") as f:
                json.dump(data, f, indent=2)
                f.write("\n")
            print(f"[REMOVED] {ff_id} from {pol_path}")
        else:
            os.remove(pol_path)
            print(f"[REMOVED] {pol_path}")
except Exception:
    pass
PY
  elif grep -q "$FF_ID" "$FF_POLICY_FILE" 2>/dev/null; then
    rm -f "$FF_POLICY_FILE"
    echo "[REMOVED] $FF_POLICY_FILE"
  fi
fi

echo "J.S.T.S.Q policy entries removed on Linux. Restart your browser(s) to apply."
