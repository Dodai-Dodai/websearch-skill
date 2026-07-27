#!/bin/sh

set -eu

if [ "$#" -ne 0 ]; then
  printf '%s\n' "Usage: ./install.sh" >&2
  exit 2
fi

script_dir=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
skill_source="$script_dir/.opencode/skills/web-search/SKILL.md"
tool_source="$script_dir/.opencode/tools/web_search.ts"
config_root="${XDG_CONFIG_HOME:-$HOME/.config}/opencode"

if [ ! -f "$skill_source" ] || [ ! -f "$tool_source" ]; then
  printf '%s\n' "Error: skill files were not found beside install.sh." >&2
  exit 1
fi

skill_target="$config_root/skills/web-search"
tool_target="$config_root/tools"

install -d "$skill_target"
install -d "$tool_target"
install -m 644 "$skill_source" "$skill_target/SKILL.md"
install -m 644 "$tool_source" "$tool_target/web_search.ts"

printf '%s\n' \
  "Installed web-search:" \
  "  $skill_target/SKILL.md" \
  "  $tool_target/web_search.ts" \
  "" \
  "Restart OpenCode to load the skill and tool."
