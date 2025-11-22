#!/bin/bash

# Deployment script for Vercel (Backend + Frontend)

set -e

echo "Building frontend for production..."
cd frontend
npm install
npm run build
cd ..

echo "Deployment ready!"
echo "Configure Vercel to:"
echo "  - Build command: cd frontend && npm run build"
echo "  - Output directory: frontend/dist"
echo "  - Install command: npm install && cd frontend && npm install"

