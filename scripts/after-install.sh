#!/bin/bash

set -Eeuo pipefail

APP_DIR="/opt/employee-management"
SERVICE_FILE="/etc/systemd/system/employee-management.service"

echo "Setting ownership..."

sudo chown -R ec2-user:ec2-user "${APP_DIR}"

echo "Setting file permissions..."

find "${APP_DIR}" -type d -exec chmod 755 {} \;
find "${APP_DIR}" -type f -exec chmod 644 {} \;

echo "Setting executable permissions..."

chmod +x "${APP_DIR}/main.js"

echo "Installing systemd service..."

chmod 644 "${SERVICE_FILE}"

echo "Reloading systemd..."

systemctl daemon-reload

echo "AfterInstall completed successfully."