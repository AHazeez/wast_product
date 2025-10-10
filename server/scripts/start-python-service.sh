#!/bin/bash

# Navigate to the python-services directory
cd "$(dirname "$0")/../python-services"

# Check if virtual environment exists, if not create it
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
source venv/bin/activate

# Install dependencies
echo "Installing Python dependencies..."
pip install -r requirements.txt

# Start the Python service
echo "Starting Python face recognition service..."
python face_recognition_service.py