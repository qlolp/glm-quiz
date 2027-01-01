#!/usr/bin/env bash
# GLM Quiz — compatibility entry point for the production deploy
set -euo pipefail

: "${VPS_HOST:?Set VPS_HOST to the deploy server address}"
: "${VPS_USER:?Set VPS_USER to the deploy SSH user}"
: "${REMOTE_DIR:?Set REMOTE_DIR to the application directory on the server}"
VPS_PORT="${VPS_PORT:-443}"

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
echo "🔄 Deploying to production server (SSH port $VPS_PORT)"
exec "$SCRIPT_DIR/deploy.sh" "$@"
