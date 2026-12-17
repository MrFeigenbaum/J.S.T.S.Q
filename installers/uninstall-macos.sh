#!/usr/bin/env bash
set -euo pipefail

if [ "$(id -u)" -ne 0 ]; then
  echo "Requesting sudo privileges to remove J.S.T.S.Q policy on macOS..."
  exec sudo "$0" "$@"
fi

EXT_ID="kcmbgfaiinjjflcdbkfhffocieogjlml"
SOURCE_URL="https://raw.githubusercontent.com/MrFeigenbaum/J.S.T.S.Q/*"
FF_ID="jstsq@mrfeigenbaum.github.io"

python3 - "$EXT_ID" "$SOURCE_URL" "$FF_ID" << 'PY'
import json, os, plistlib, sys

ext_id, source_url, ff_id = sys.argv[1], sys.argv[2], sys.argv[3]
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
    for b in bundles:
        p = os.path.join(d, f"{b}.plist")
        if not os.path.exists(p):
            continue
        try:
            with open(p, "rb") as f:
                data = plistlib.load(f)
            if not isinstance(data, dict):
                continue
        except Exception:
            continue

        changed = False
        if "ExtensionInstallForcelist" in data and isinstance(data["ExtensionInstallForcelist"], list):
            orig = data["ExtensionInstallForcelist"]
            filtered = [x for x in orig if not str(x).startswith(f"{ext_id};") and "MrFeigenbaum/J.S.T.S.Q" not in str(x)]
            if len(filtered) != len(orig):
                changed = True
                if filtered:
                    data["ExtensionInstallForcelist"] = filtered
                else:
                    del data["ExtensionInstallForcelist"]

        if "ExtensionInstallSources" in data and isinstance(data["ExtensionInstallSources"], list):
            orig = data["ExtensionInstallSources"]
            filtered = [x for x in orig if x != source_url]
            if len(filtered) != len(orig):
                changed = True
                if filtered:
                    data["ExtensionInstallSources"] = filtered
                else:
                    del data["ExtensionInstallSources"]

        if changed:
            if data:
                with open(p, "wb") as f:
                    plistlib.dump(data, f, fmt=plistlib.FMT_XML)
            else:
                os.remove(p)
            print(f"[REMOVED] {p}")

ff_apps = [
    "/Applications/Firefox.app",
    "/Applications/Firefox Developer Edition.app",
    "/Applications/Firefox Nightly.app",
]
for app in ff_apps:
    pol_path = os.path.join(app, "Contents", "Resources", "distribution", "policies.json")
    if not os.path.exists(pol_path):
        continue
    try:
        with open(pol_path, "r", encoding="utf-8") as f:
            data = json.load(f)
        policies = data.get("policies")
        ext_settings = policies.get("ExtensionSettings") if isinstance(policies, dict) else None
        if not isinstance(ext_settings, dict) or ff_id not in ext_settings:
            continue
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

killall cfprefsd 2>/dev/null || true
echo "J.S.T.S.Q policy entries removed on macOS. Restart your browser(s) to apply."
