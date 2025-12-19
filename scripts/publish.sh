#!/bin/bash

# Pieq Storybook Components - Publish Script
# This script helps publish the package to AWS CodeArtifact

echo "🚀 Publishing Pieq Storybook Components to CodeArtifact..."

# Check if AWS CLI is installed
if ! command -v aws &> /dev/null; then
    echo "❌ AWS CLI is not installed. Please install it first."
    exit 1
fi

# Check if npm is logged in to CodeArtifact
echo "🔐 Configuring npm for CodeArtifact..."
aws codeartifact login --tool npm --repository pieq-insurance --domain pieq-insurance --domain-owner 123456789012 --region us-east-1

if [ $? -ne 0 ]; then
    echo "❌ Failed to login to CodeArtifact. Please check your AWS credentials and configuration."
    exit 1
fi

# Build the package
echo "🔨 Building the package..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed. Please fix the errors and try again."
    exit 1
fi

# Build Storybook
echo "📚 Building Storybook..."
npm run build:storybook

if [ $? -ne 0 ]; then
    echo "❌ Storybook build failed. Please fix the errors and try again."
    exit 1
fi

# Publish the package
echo "📦 Publishing to CodeArtifact..."
npm publish

if [ $? -eq 0 ]; then
    echo "✅ Successfully published to CodeArtifact!"
    echo "📖 Storybook is available in the storybook-static directory"
else
    echo "❌ Failed to publish. Please check the errors above."
    exit 1
fi
