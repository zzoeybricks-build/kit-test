from app.view import show


def test_남은_자리를_보여_준다_10개_가운데() -> None:
    assert show(3) == "7자리"
