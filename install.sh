#!/bin/bash

# Go-Nimbus FAQ Management System - Installation Script
# This script sets up the complete system

echo "========================================="
echo "Go-Nimbus FAQ Management System"
echo "Installation Script"
echo "========================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null
then
    echo "❌ Node.js is not installed!"
    echo "Please install Node.js (v14 or higher) from https://nodejs.org/"
    echo "Then run this script again."
    exit 1
fi

echo "✓ Node.js found: $(node --version)"

# Check if npm is installed
if ! command -v npm &> /dev/null
then
    echo "❌ npm is not installed!"
    echo "Please install npm and try again."
    exit 1
fi

echo "✓ npm found: $(npm --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✓ Dependencies installed successfully"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo ""
echo "========================================="
echo "✓ Installation Complete!"
echo "========================================="
echo ""
echo "🚀 To start the server, run:"
echo "   npm start"
echo ""
echo "📱 Access the applications:"
echo "   Public Portal:    http://localhost:3000"
echo "   Admin Dashboard:  http://localhost:3000/admin"
echo "   API Health:       http://localhost:3000/api/health"
echo ""
echo "========================================="
