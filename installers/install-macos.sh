#!/usr/bin/env bash
set -euo pipefail

if [ "$(id -u)" -ne 0 ]; then
  echo "Requesting sudo privileges to install J.S.T.S.Q policy across all Chromium browsers on macOS..."
  exec sudo "$0" "$@"
fi

EXT_ID="kcmbgfaiinjjflcdbkfhffocieogjlml"
UPDATE_URL="https://raw.githubusercontent.com/MrFeigenbaum/J.S.T.S.Q/main/updates/update.xml"
SOURCE_URL="https://raw.githubusercontent.com/MrFeigenbaum/J.S.T.S.Q/*"
ENTRY="${EXT_ID};${UPDATE_URL}"

python3 - "$EXT_ID" "$ENTRY" "$SOURCE_URL" << 'PY'
import os, plistlib, sys

ext_id, entry, source_url = sys.argv[1], sys.argv[2], sys.argv[3]
bundles = [
    "com.google.Chrome",
    "com.microsoft.Edge",
    "com.brave.Browser",
    "org.chromium.Chromium",
    "com.vivaldi.Vivaldi",
    "com.operasoftware.Opera",
]
dirs = ["/Library/Managed Preferences", "/Library/Preferences"]

for d in dirs:
    os.makedirs(d, exist_ok=True)
    for b in bundles:
        p = os.path.join(d, f"{b}.plist")
        data = {}
        if os.path.exists(p):
            try:
                with open(p, "rb") as f:
                    loaded = plistlib.load(f)
                    if isinstance(loaded, dict):
                        data = loaded
            except Exception:
                data = {}
        fl = [x for x in list(data.get("ExtensionInstallForcelist") or []) if not str(x).startswith(f"{ext_id};") and "MrFeigenbaum/J.S.T.S.Q" not in str(x)]
        fl.append(entry)
        data["ExtensionInstallForcelist"] = fl

        srcs = list(data.get("ExtensionInstallSources") or [])
        if source_url not in srcs:
            srcs.append(source_url)
        data["ExtensionInstallSources"] = srcs

        with open(p, "wb") as f:
            plistlib.dump(data, f, fmt=plistlib.FMT_XML)
        os.chmod(p, 0o644)
        print(f"[OK] {p}")
PY

killall cfprefsd 2>/dev/null || true
echo ""
echo "J.S.T.S.Q auto-update policy installed for Chrome, Edge, Brave, Chromium, Vivaldi, and Opera."
echo "Restart your browser(s) or open chrome://policy and click Reload policies."
