#!/bin/bash

set -Eeuo pipefail

SERVICE_NAME="employee-management"
HEALTH_URL="http://localhost:3333/api/health"

echo "Checking systemd service..."

systemctl is-active --quiet "${SERVICE_NAME}"

echo "Waiting for health endpoint..."

for i in {1..30}
do
    if curl --silent --fail "${HEALTH_URL}" > /dev/null; then
        echo "Application is healthy."
        exit 0
    fi

    echo "Waiting... (${i}/30)"
    sleep 2
done

echo "Application failed health check."

journalctl -u "${SERVICE_NAME}" --no-pager -n 100

exit 1