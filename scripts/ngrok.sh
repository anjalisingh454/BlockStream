#!/bin/bash

# Check if ngrok is installed
if ! command -v ngrok &> /dev/null
then
    echo "ngrok could not be found. Please install it from https://ngrok.com/download"
    exit
fi

# Load .env if exists
if [ -f server/.env ]; then
    export $(cat server/.env | grep -v '#' | xargs)
fi

PORT=${PORT:-5000}

echo "Starting ngrok tunnel for port $PORT..."
ngrok http $PORT
