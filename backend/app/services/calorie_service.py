"""Daily calorie calculation (Mifflin-St Jeor BMR x activity multiplier).

Pure functions only: no I/O, no AI, fully deterministic.
"""
from app.utils.validators import ActivityLevel, Gender

ACTIVITY_MULTIPLIERS = {
    ActivityLevel.sedentary: 1.2,
    ActivityLevel.light: 1.375,
    ActivityLevel.moderate: 1.55,
    ActivityLevel.active: 1.725,
    ActivityLevel.very_active: 1.9,
}

# Mifflin-St Jeor sex constants. "other" uses the midpoint of the two.
GENDER_CONSTANT = {
    Gender.male: 5,
    Gender.female: -161,
    Gender.other: -78,
}

GOAL_ADJUSTMENT = 500       # kcal/day (~0.5 kg per week)
MIN_DAILY_CALORIES = 1200   # safety floor for a weight-loss target


def calculate_bmr(age: int, gender: Gender, height_cm: float, weight_kg: float) -> float:
    return 10 * weight_kg + 6.25 * height_cm - 5 * age + GENDER_CONSTANT[gender]


def calculate_calories(
    age: int,
    gender: Gender,
    height_cm: float,
    weight_kg: float,
    activity_level: ActivityLevel,
) -> dict:
    bmr = calculate_bmr(age, gender, height_cm, weight_kg)
    multiplier = ACTIVITY_MULTIPLIERS[activity_level]
    tdee = round(bmr * multiplier)

    notes = []
    lose = tdee - GOAL_ADJUSTMENT
    floor = min(MIN_DAILY_CALORIES, tdee)
    if lose < floor:
        lose = floor
        notes.append(
            "Weight-loss target was raised to a safe minimum. "
            "Please consult a professional before eating this low."
        )

    targets = [
        {"goal": "lose", "label": "Lose weight", "daily_calories": lose, "adjustment": lose - tdee},
        {"goal": "maintain", "label": "Maintain weight", "daily_calories": tdee, "adjustment": 0},
        {"goal": "gain", "label": "Gain weight", "daily_calories": tdee + GOAL_ADJUSTMENT, "adjustment": GOAL_ADJUSTMENT},
    ]

    return {
        "bmr": round(bmr),
        "tdee": tdee,
        "activity_multiplier": multiplier,
        "formula": "Mifflin-St Jeor",
        "targets": targets,
        "notes": notes,
    }
