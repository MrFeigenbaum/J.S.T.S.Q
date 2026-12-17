#!/usr/bin/env bash
set -euo pipefail

if [ "$(id -u)" -ne 0 ]; then
  echo "Requesting sudo privileges to install J.S.T.S.Q policy across Chromium and Firefox browsers on macOS..."
  exec sudo "$0" "$@"
fi

EXT_ID="kcmbgfaiinjjflcdbkfhffocieogjlml"
UPDATE_URL="https://raw.githubusercontent.com/MrFeigenbaum/J.S.T.S.Q/main/updates/update.xml"
SOURCE_URL="https://raw.githubusercontent.com/MrFeigenbaum/J.S.T.S.Q/*"
ENTRY="${EXT_ID};${UPDATE_URL}"

FF_ID="jstsq@mrfeigenbaum.github.io"
FF_XPI_URL="https://raw.githubusercontent.com/MrFeigenbaum/J.S.T.S.Q/main/updates/jstsq-firefox.xpi"

python3 - "$EXT_ID" "$ENTRY" "$SOURCE_URL" "$FF_ID" "$FF_XPI_URL" << 'PY'
import json, os, plistlib, sys

ext_id, entry, source_url, ff_id, ff_url = sys.argv[1:6]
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

ff_apps = [
    "/Applications/Firefox.app",
    "/Applications/Firefox Developer Edition.app",
    "/Applications/Firefox Nightly.app",
]
ff_found = False
for app in ff_apps:
    if not os.path.isdir(app):
        continue
    ff_found = True
    dist_dir = os.path.join(app, "Contents", "Resources", "distribution")
    os.makedirs(dist_dir, exist_ok=True)
    pol_path = os.path.join(dist_dir, "policies.json")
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
    os.chmod(pol_path, 0o644)
    print(f"[OK] Firefox policy -> {pol_path}")

if not ff_found:
    print("[INFO] No Firefox.app found in /Applications; skipped Firefox policy.")
PY

killall cfprefsd 2>/dev/null || true
echo ""
echo "J.S.T.S.Q auto-update policy installed for Chromium browsers and any detected Firefox."
echo "Restart your browser(s) or open chrome://policy and click Reload policies."
echo "For Safari on macOS, run: ./installers/build-safari-macos.sh"
