#!/usr/bin/env bash
set -euo pipefail

agent_fabric_bin="${AGENT_FABRIC_BIN:-agent-fabric}"

case "${1:-}" in
  --list)
    "${agent_fabric_bin}" verify --list --target "${2:-.}"
    ;;
  --suite)
    "${agent_fabric_bin}" verify --suite --target "${2:-.}"
    ;;
  -h|--help)
    cat <<'EOF'
Usage: tools/agent-workflow-verify.sh [--list|--suite] [target]

Runs Agent Fabric source validation, generated runtime drift checks, or the configured verification suite.
EOF
    ;;
  *)
    "${agent_fabric_bin}" verify --target "${1:-.}"
    ;;
esac
