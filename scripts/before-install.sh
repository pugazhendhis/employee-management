#!/bin/bash

set -euo pipefail

echo "===== BeforeInstall Started ====="

APP_DIR="/opt/employee-management"

echo "Stopping existing service..."

if systemctl is-active --quiet employee-management; then
    sudo systemctl stop employee-management
fi

echo "Creating application directory..."

sudo mkdir -p "$APP_DIR"

echo "BeforeInstall Completed Successfully."