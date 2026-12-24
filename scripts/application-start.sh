#!/bin/bash

set -Eeuo pipefail

SERVICE_NAME="employee-management"

echo "Enabling ${SERVICE_NAME} service..."

systemctl enable "${SERVICE_NAME}"

echo "Restarting ${SERVICE_NAME} service..."

systemctl restart "${SERVICE_NAME}"

echo "Waiting for application startup..."

sleep 5

echo "ApplicationStart completed successfully."