from fastapi import APIRouter

from app.services.calorie_service import calculate_calories
from app.utils.validators import CalorieRequest, CalorieResponse

router = APIRouter(prefix="/api/calories", tags=["calories"])


@router.post("", response_model=CalorieResponse)
def daily_calories(payload: CalorieRequest):
    return calculate_calories(
        age=payload.age,
        gender=payload.gender,
        height_cm=payload.height_cm,
        weight_kg=payload.weight_kg,
        activity_level=payload.activity_level,
    )
