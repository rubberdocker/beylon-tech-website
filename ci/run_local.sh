#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

PY="${PYTHON:-python3}"
"$PY" -c 'import sys; sys.exit(0 if sys.version_info >= (3, 10) else "Python 3.10 or newer is needed")'

echo "== Typecheck, lint, unit/agent tests, and Vite build"
npm run typecheck
npm run lint
npm test
npm run build

if [ ! -x .venv/bin/python ]; then
  echo "== Creating .venv (first run only)"
  "$PY" -m venv .venv
fi
.venv/bin/python -m pip install --quiet --disable-pip-version-check -r tests/requirements.txt

MAC_CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
if [ -z "${CHROME_PATH:-}" ] && [ -x "$MAC_CHROME" ]; then
  export CHROME_PATH="$MAC_CHROME"
fi
if [ -z "${CHROME_PATH:-}" ]; then
  .venv/bin/python -m playwright install chromium
fi

echo; echo "== Static checks on dist/"
.venv/bin/python ci/check_site.py

echo; echo "== Browser tests against dist/"
.venv/bin/python -m pytest -v

echo
echo "All checks passed. Screenshots: test-results/   Built output: dist/"
