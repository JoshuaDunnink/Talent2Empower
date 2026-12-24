#!/usr/bin/env bash
# deploy.sh - Manual FTP deployment for Talent2Empower (requires lftp)
# Usage: ./deploy.sh

set -euo pipefail

if [ ! -f .env ]; then
  echo "Error: .env file not found. Copy .env.example and fill in your credentials."
  exit 1
fi

# shellcheck disable=SC1091
source .env

echo "==> Building site..."
npm run build

echo "==> Deploying to ${FTP_HOST}..."

# ensure lftp is installed; otherwise bail with instructions
if ! command -v lftp >/dev/null 2>&1; then
  cat <<'MSG'
Error: lftp is not installed. This deployment script requires lftp for
secure FTP transfers.

On Debian/Ubuntu:
  sudo apt update && sudo apt install lftp

On Windows (Git Bash/WSL):
  Use WSL and install lftp via apt, or use an FTP client like FileZilla.

Alternatively, adjust this script to use another tool such as sftp/sshpass.
MSG
  exit 1
fi

# The SFTP host key must already be pinned in ~/.ssh/known_hosts. We never accept an unknown
# key automatically: that would let anyone in the middle receive the FTP password.
if ! ssh-keygen -F "${FTP_HOST}" >/dev/null 2>&1; then
  cat <<MSG
Error: no pinned host key for ${FTP_HOST} in ~/.ssh/known_hosts.

1. Get the fingerprint:   ssh-keyscan ${FTP_HOST} 2>/dev/null | ssh-keygen -lf -
2. Compare it with the fingerprint Strato shows in its control panel (or support).
3. Only if they match:    ssh-keyscan -H ${FTP_HOST} >> ~/.ssh/known_hosts
MSG
  exit 1
fi

# determine remote directory locally so it expands correctly
remote_dir="${FTP_REMOTE_DIR:-/talent2empower/}"

lftp -u "${FTP_USER},${FTP_PASS}" sftp://"${FTP_HOST}" <<LFTP
set sftp:auto-confirm no
mirror --reverse --delete --verbose --parallel=4 dist/ "${remote_dir}"
bye
LFTP

echo "==> Deployment complete!"
