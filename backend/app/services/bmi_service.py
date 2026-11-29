"""BMI calculation (weight / height squared) with WHO adult categories.

Pure functions only: no I/O, no AI, fully deterministic.
"""

# (category key, label, lower bound inclusive). Upper bound is the next band's lower bound.
BMI_BANDS = [
    ("underweight", "Underweight", 0.0),
    ("normal", "Normal weight", 18.5),
    ("overweight", "Overweight", 25.0),
    ("obese", "Obese", 30.0),
]

HEALTHY_MIN_BMI = 18.5
HEALTHY_MAX_BMI = 24.9


def calculate_bmi_value(height_cm: float, weight_kg: float) -> float:
    height_m = height_cm / 100
    return weight_kg / (height_m * height_m)


def classify_bmi(bmi: float) -> tuple:
    """Return (category, label) for an already-rounded BMI value."""
    category, label = BMI_BANDS[0][0], BMI_BANDS[0][1]
    for key, name, lower in BMI_BANDS:
        if bmi >= lower:
            category, label = key, name
    return category, label


def _scale() -> list:
    bands = []
    for i, (key, name, lower) in enumerate(BMI_BANDS):
        upper = BMI_BANDS[i + 1][2] if i + 1 < len(BMI_BANDS) else None
        bands.append({"category": key, "label": name, "min": lower, "max": upper})
    return bands


def calculate_bmi(height_cm: float, weight_kg: float) -> dict:
    raw = calculate_bmi_value(height_cm, weight_kg)
    # Classify on the rounded value so the number shown always matches the category shown.
    bmi = round(raw, 1)
    category, label = classify_bmi(bmi)

    height_m = height_cm / 100
    healthy = {
        "min_kg": round(HEALTHY_MIN_BMI * height_m * height_m, 1),
        "max_kg": round(HEALTHY_MAX_BMI * height_m * height_m, 1),
    }

    notes = []
    if category == "underweight":
        notes.append("Your BMI is below the healthy range. Consider speaking with a doctor or dietitian.")
    elif category in ("overweight", "obese"):
        notes.append("Your BMI is above the healthy range. A doctor or dietitian can help you plan next steps.")

    return {
        "bmi": bmi,
        "category": category,
        "label": label,
        "healthy_weight_range": healthy,
        "formula": "weight (kg) / height (m)^2",
        "scale": _scale(),
        "notes": notes,
    }
