import pytest
from fastapi.testclient import TestClient

try:
    from app.main import app          # layout used by test_calories.py / README
except ModuleNotFoundError:
    from main import app              # backend/main.py layout

client = TestClient(app)

BASE = {"height_cm": 175, "weight_kg": 70}


def post(**overrides):
    return client.post("/api/bmi", json={**BASE, **overrides})


def test_normal_weight():
    # 70 / 1.75^2 = 22.857...
    data = post().json()
    assert data["bmi"] == 22.9
    assert data["category"] == "normal"
    assert data["label"] == "Normal weight"
    assert data["notes"] == []


def test_healthy_weight_range():
    # 18.5 * 1.75^2 = 56.66 ; 24.9 * 1.75^2 = 76.26
    data = post().json()
    assert data["healthy_weight_range"] == {"min_kg": 56.7, "max_kg": 76.3}


@pytest.mark.parametrize(
    "height,weight,category",
    [
        (170, 50, "underweight"),    # 17.3
        (170, 65, "normal"),         # 22.5
        (170, 80, "overweight"),     # 27.7
        (170, 100, "obese"),         # 34.6
    ],
)
def test_categories(height, weight, category):
    data = post(height_cm=height, weight_kg=weight).json()
    assert data["category"] == category
    assert bool(data["notes"]) == (category != "normal")


def test_boundaries_use_rounded_value():
    # 18.5 exactly -> normal ; 25.0 exactly -> overweight ; 30.0 exactly -> obese
    assert post(height_cm=200, weight_kg=74).json()["category"] == "normal"       # 18.5
    assert post(height_cm=200, weight_kg=100).json()["category"] == "overweight"  # 25.0
    assert post(height_cm=200, weight_kg=120).json()["category"] == "obese"       # 30.0
    # 24.9625 rounds to 25.0, so it must be reported as overweight (shown number == category)
    d = post(height_cm=200, weight_kg=99.85).json()
    assert d["bmi"] == 25.0 and d["category"] == "overweight"


def test_scale_is_returned_in_order():
    scale = post().json()["scale"]
    assert [b["category"] for b in scale] == ["underweight", "normal", "overweight", "obese"]
    assert scale[0]["min"] == 0 and scale[1]["min"] == 18.5
    assert scale[-1]["max"] is None


@pytest.mark.parametrize(
    "field,value",
    [
        ("height_cm", 20), ("height_cm", 400),
        ("weight_kg", 0), ("weight_kg", 1000),
        ("height_cm", "tall"), ("weight_kg", None),
    ],
)
def test_invalid_inputs_rejected(field, value):
    assert post(**{field: value}).status_code == 422


@pytest.mark.parametrize("missing", ["height_cm", "weight_kg"])
def test_missing_field_rejected(missing):
    body = {k: v for k, v in BASE.items() if k != missing}
    assert client.post("/api/bmi", json=body).status_code == 422
