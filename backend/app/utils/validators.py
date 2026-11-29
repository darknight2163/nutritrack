"""Request/response schemas and validation limits for the calorie service."""
from enum import Enum
from typing import List

from pydantic import BaseModel, Field


class Gender(str, Enum):
    male = "male"
    female = "female"
    other = "other"


class ActivityLevel(str, Enum):
    sedentary = "sedentary"          # little or no exercise
    light = "light"                  # 1-3 days/week
    moderate = "moderate"            # 3-5 days/week
    active = "active"                # 6-7 days/week
    very_active = "very_active"      # hard exercise / physical job


class CalorieRequest(BaseModel):
    age: int = Field(..., ge=15, le=100, description="Age in years")
    gender: Gender
    height_cm: float = Field(..., ge=100, le=250, allow_inf_nan=False)
    weight_kg: float = Field(..., ge=25, le=300, allow_inf_nan=False)
    activity_level: ActivityLevel


class GoalTarget(BaseModel):
    goal: str
    label: str
    daily_calories: int
    adjustment: int


class CalorieResponse(BaseModel):
    bmr: int
    tdee: int
    activity_multiplier: float
    formula: str
    targets: List[GoalTarget]
    notes: List[str]
