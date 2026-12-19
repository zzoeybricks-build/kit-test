#!/bin/sh
# 전체 검사 — 로컬과 서버가 이것만 부른다
set -e
cd "$(dirname "$0")/.."
uv run -q --locked python -m mypy .
uv run -q --locked python -m ruff check .
uv run -q --locked python -m pytest -q --junitxml=test-results/junit.xml || [ $? -eq 5 ]
