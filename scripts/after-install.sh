#!/bin/bash

set -euo pipefail

echo "===== AfterInstall Started ====="

APP_DIR="/opt/employee-management"

echo "Changing ownership..."
sudo chown -R ec2-user:ec2-user "$APP_DIR"

echo "Creating runtime directories..."

mkdir -p "$APP_DIR/logs"
mkdir -p "$APP_DIR/tmp"

echo "Setting permissions..."

chmod -R 755 "$APP_DIR"

echo "AfterInstall Completed Successfully."