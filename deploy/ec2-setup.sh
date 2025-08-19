#!/bin/bash

# EC2 Setup Script for Team Wolf Registration Portal
# Run this script on your EC2 instance to set up the environment

set -e

echo "🐺 Setting up Team Wolf Registration Portal on EC2..."

# Update system packages
echo "📦 Updating system packages..."
sudo yum update -y

# Install Docker
echo "🐳 Installing Docker..."
sudo yum install -y docker
sudo systemctl start docker
sudo systemctl enable docker
sudo usermod -a -G docker ec2-user

# Install Docker Compose
echo "🔧 Installing Docker Compose..."
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# Install Git (if not already installed)
echo "📥 Installing Git..."
sudo yum install -y git

# Create application directory
echo "📁 Creating application directory..."
sudo mkdir -p /opt/registration-app
sudo chown ec2-user:ec2-user /opt/registration-app

# Create data directory for SQLite database
mkdir -p /opt/registration-app/data

echo "✅ EC2 setup completed!"
echo ""
echo "Next steps:"
echo "1. Clone your repository to /opt/registration-app"
echo "2. Run the deployment script: ./deploy/deploy.sh"
echo ""
echo "Example commands:"
echo "cd /opt/registration-app"
echo "git clone https://github.com/Dineshk-A/new-registration-app.git ."
echo "chmod +x deploy/deploy.sh"
echo "./deploy/deploy.sh"
