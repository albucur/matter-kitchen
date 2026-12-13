#!/usr/bin/env bash
# Installs the character-kit reference images where the kids-character-kit skill expects them.
#   bash handover/skills/install-kit.sh [target]      (default target: /workspace/shared-refs/character-kit)
# The two canonical Avram images are not duplicated inside handover/ (to keep the repo small); they are copied from refs/.
set -euo pipefail
cd "$(dirname "$0")/../.."
T="${1:-/workspace/shared-refs/character-kit}"
mkdir -p "$T"
cp -r handover/skills/kids-character-kit/refs/character-kit/. "$T/"
mkdir -p "$T/avram/canonical"
cp refs/avram-arena-drums.png refs/avram-bunk-stretch.png "$T/avram/canonical/"
echo "Installed into $T:"; find "$T" -type f | sort
