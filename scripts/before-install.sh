#!/bin/bash

set -Eeuo pipefail

APP_DIR="/opt/employee-management"
SERVICE_NAME="employee-management"

echo "Stopping existing application..."

if systemctl list-unit-files | grep -q "^${SERVICE_NAME}.service"; then
    sudo systemctl stop "${SERVICE_NAME}" || true
fi

echo "Preparing application directory..."

sudo mkdir -p "${APP_DIR}"
sudo chown -R ec2-user:ec2-user "${APP_DIR}"