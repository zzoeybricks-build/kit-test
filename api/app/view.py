from app import seats


def show(taken: int) -> str:
    return f"{seats.left(10, taken)}자리"
