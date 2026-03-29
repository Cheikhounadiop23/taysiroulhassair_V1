#!/bin/bash
# Render start script
# In Render dashboard, set Start Command to: bash start.sh

# Start the uvicorn server binding to 0.0.0.0 and the PORT environment variable provided by Render
# (Defaulting to 10000 if PORT is not set)
uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-10000}
