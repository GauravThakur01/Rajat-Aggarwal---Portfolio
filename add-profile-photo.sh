#!/bin/bash

# Quick Profile Photo Setup Script
# This script helps you add your profile photo to the portfolio

PORTFOLIO_DIR="/Users/gauravthakur/Rajat Aggrawal/portfolio"
PUBLIC_DIR="$PORTFOLIO_DIR/public"
TARGET_FILE="$PUBLIC_DIR/profile.jpg"

echo "🖼️  Profile Photo Setup for Rajat Aggarwal's Portfolio"
echo "========================================================"
echo ""

# Check if profile.jpg already exists
if [ -f "$TARGET_FILE" ]; then
    echo "✅ profile.jpg already exists!"
    echo "📍 Location: $TARGET_FILE"
    echo ""
    echo "If you want to replace it:"
    echo "1. Delete the existing file: rm \"$TARGET_FILE\""
    echo "2. Run this script again"
else
    echo "❌ profile.jpg not found"
    echo ""
    echo "📋 To add your profile photo:"
    echo ""
    echo "Option 1 - From the attached image in chat:"
    echo "   1. Right-click the profile photo in your chat"
    echo "   2. Select 'Save Image As...'"
    echo "   3. Save to: $PUBLIC_DIR"
    echo "   4. Name it: profile.jpg"
    echo ""
    echo "Option 2 - Copy from Downloads:"
    echo "   If you saved it to Downloads, run:"
    echo "   cp ~/Downloads/your-photo.jpg \"$TARGET_FILE\""
    echo ""
    echo "Option 3 - From existing file:"
    echo "   If you have the photo elsewhere:"
    echo "   cp /path/to/your/photo.jpg \"$TARGET_FILE\""
    echo ""
fi

echo "📂 Quick actions:"
echo "   • Open public folder: open \"$PUBLIC_DIR\""
echo "   • Check if photo exists: ls -lh \"$TARGET_FILE\""
echo ""
echo "🌐 After adding the photo, refresh http://localhost:3000"
echo ""
