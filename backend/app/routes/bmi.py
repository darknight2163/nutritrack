from fastapi import APIRouter

from app.services.bmi_service import calculate_bmi
from app.utils.validators import BMIRequest, BMIResponse

router = APIRouter(prefix="/api/bmi", tags=["bmi"])


@router.post("", response_model=BMIResponse)
def bmi(payload: BMIRequest):
    return calculate_bmi(
        height_cm=payload.height_cm,
        weight_kg=payload.weight_kg,
    )
