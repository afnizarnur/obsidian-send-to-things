#!/bin/sh
# Copy the plugin into a vault: ./install.sh "/path/to/Vault"
# Then reload it in Obsidian (Settings → Community plugins, toggle off and on).
set -e
[ -n "$1" ] || { echo "usage: $0 /path/to/vault" >&2; exit 1; }
[ -d "$1/.obsidian" ] || { echo "not an Obsidian vault: $1" >&2; exit 1; }
dest="$1/.obsidian/plugins/send-to-things"
mkdir -p "$dest"
cp "$(dirname "$0")/main.js" "$(dirname "$0")/manifest.json" "$dest/"
echo "Installed to $dest"
