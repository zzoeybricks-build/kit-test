import os


def test_어쩌다_떨어진다() -> None:
    assert os.environ.get("GITHUB_RUN_ATTEMPT") != "1"
# 다시
