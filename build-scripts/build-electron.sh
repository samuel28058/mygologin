#!/bin/bash

# Build script for Electron application

set -e

echo "Building React frontend..."
cd frontend
npm install
npm run build
cd ..

echo "Building Electron application..."
npm run build:electron

echo "Build completed successfully!"

