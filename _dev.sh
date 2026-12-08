#!/bin/sh
# Set up the local venv (first run only) and serve the docs on port 4000.
set -e
cd "$(dirname "$0")"

if [ ! -x .venv/bin/mkdocs ]; then
  python3 -m venv .venv
  .venv/bin/pip install mkdocs
fi

exec .venv/bin/mkdocs serve -a 127.0.0.1:4000
