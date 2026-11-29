import pytest
from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)

BASE = {"age": 30, "gender": "male", "height_cm": 175, "weight_kg": 70, "activity_level": "moderate"}


def post(**overrides):
    return client.post("/api/calories", json={**BASE, **overrides})


def test_health():
    assert client.get("/api/health").json() == {"status": "ok"}


def test_male_moderate():
    # BMR = 700 + 1093.75 - 150 + 5 = 1648.75 ; TDEE = 1648.75 * 1.55
    data = post().json()
    assert data["bmr"] == 1649
    assert data["tdee"] == 2556
    targets = {t["goal"]: t["daily_calories"] for t in data["targets"]}
    assert targets == {"lose": 2056, "maintain": 2556, "gain": 3056}


def test_female_sedentary():
    # BMR = 700 + 1093.75 - 150 - 161 = 1482.75 ; TDEE = 1482.75 * 1.2
    data = post(gender="female", activity_level="sedentary").json()
    assert data["bmr"] == 1483
    assert data["tdee"] == 1779


def test_other_uses_midpoint_constant():
    data = post(gender="other").json()
    assert data["bmr"] == round(700 + 1093.75 - 150 - 78)


def test_weight_loss_floor_applied():
    data = post(age=15, gender="female", height_cm=100, weight_kg=25, activity_level="sedentary").json()
    lose = next(t for t in data["targets"] if t["goal"] == "lose")
    assert lose["daily_calories"] == data["tdee"]  # tdee < 1200, so no deficit
    assert data["notes"]


@pytest.mark.parametrize(
    "field,value",
    [
        ("age", 5), ("age", 150),
        ("height_cm", 20), ("height_cm", 400),
        ("weight_kg", 0), ("weight_kg", 1000),
        ("gender", "robot"), ("activity_level", "extreme"),
    ],
)
def test_invalid_inputs_rejected(field, value):
    assert post(**{field: value}).status_code == 422


def test_missing_field_rejected():
    body = {k: v for k, v in BASE.items() if k != "age"}
    assert client.post("/api/calories", json=body).status_code == 422
