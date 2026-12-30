#!/usr/bin/env bash
# Credential-free setup: check the runtime, then install exactly what the lockfile says.
set -euo pipefail
cd "$(dirname "$0")/.."

node -e '
  const [major, minor] = process.versions.node.split(".").map(Number);
  if (!((major === 20 && minor >= 19) || (major === 22 && minor >= 12) || major > 22)) {
    console.error(`Node ${process.versions.node} is unsupported by the locked Vite. Use 20.19+, 22.12+ or newer.`);
    process.exit(1);
  }
'
echo "node $(node --version), npm $(npm --version)"
npm ci --no-audit --no-fund
