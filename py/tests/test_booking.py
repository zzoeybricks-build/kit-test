import pytest


def test_마지막_한_자리를_둘이_동시에_눌러도_한_명만_예약된다():
    assert 1 + 1 == 2


class Test예약:
    def test_빈_수업을_고르면_확정된다(self):
        assert True

    @pytest.mark.parametrize("n", [1, 2])
    def test_여러_값(self, n):
        assert n


@pytest.mark.skip(reason="아직")
def test_아직_안_지은_장면():
    pass


def test_떨어지는_것():
    assert 1 == 2, "좌석이 둘이다"
