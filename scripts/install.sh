#!/bin/bash

set -e

echo "Starting installation..."

sudo chown -R ec2-user:ec2-user /opt/employee-management

cd /opt/employee-management

npm ci

npx nx build api

echo "Installation completed successfully."