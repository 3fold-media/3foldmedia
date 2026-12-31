#!/usr/bin/env bash

set -euo pipefail

cd "$(dirname "$0")"

echo "========================================"
echo "3FoldMedia Production Build"
echo "========================================"

echo "[1/4] Installing Python dependencies..."
python -m pip install -r requirements.txt

echo "[2/4] Checking frontend environment..."
node --version
npm --version

echo "[3/4] Installing frontend dependencies..."
npm --prefix frontend-react ci --include=dev

echo "[4/4] Compiling React and Tailwind..."
npm --prefix frontend-react run build

if [ ! -f static/react/.vite/manifest.json ]; then
    echo "ERROR: Vite manifest was not generated."
    exit 1
fi

echo "========================================"
echo "Production build completed successfully."
echo "========================================"