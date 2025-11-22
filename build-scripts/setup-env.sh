#!/bin/bash

# Setup script for local development environment

set -e

echo "Setting up MyGoLogin development environment..."

# Check if .env exists
if [ ! -f .env ]; then
  echo "Creating .env from .env.example..."
  cp .env.example .env
  echo "Please edit .env with your configuration values"
else
  echo ".env already exists, skipping..."
fi

# Install root dependencies
echo "Installing root dependencies..."
npm install

# Install backend dependencies
echo "Installing backend dependencies..."
cd backend
npm install
cd ..

# Install frontend dependencies
echo "Installing frontend dependencies..."
cd frontend
npm install
cd ..

echo "Setup completed!"
echo "Run 'npm run dev' to start the development servers"

