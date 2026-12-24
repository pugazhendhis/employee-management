#!/bin/bash

set -euo pipefail

echo "===== ApplicationStart Started ====="

echo "Reloading systemd..."

sudo systemctl daemon-reload

echo "Starting employee-management service..."

sudo systemctl enable employee-management
sudo systemctl restart employee-management

echo "ApplicationStart Completed Successfully."