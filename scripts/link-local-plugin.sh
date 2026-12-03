#!/usr/bin/env bash
# Copy plugins/fe-devkit into ~/.cursor/plugins/local/fe-devkit.
# Cursor loads a real directory there. A symlink to this repo is ignored.
set -euo pipefail

repo_root="$(cd "$(dirname "$0")/.." && pwd)"
plugin_root="$repo_root/plugins/fe-devkit"
dest="${HOME}/.cursor/plugins/local/fe-devkit"
manifest="$plugin_root/.cursor-plugin/plugin.json"

if [[ ! -f "$manifest" ]]; then
  echo "Missing Cursor plugin manifest: $manifest" >&2
  exit 1
fi

rm -rf "$dest"
mkdir -p "$dest"

for name in .cursor-plugin skills rules commands mcp.json plugin.json templates; do
  src="$plugin_root/$name"
  [[ -e "$src" ]] || continue
  cp -R "$src" "$dest/$name"
done

echo "Installed (copy): ~/.cursor/plugins/local/fe-devkit"
echo "Next: Developer: Reload Window, then enable fe-devkit in Customize → Plugins."
echo "Re-run after editing the repo. The local folder is a snapshot, not a live link."
