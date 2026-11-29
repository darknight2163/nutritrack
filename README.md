# NutriTrack

Nutrition and fitness utilities. No AI-generated nutrition values — only formulas and curated data.

Currently implemented: **Daily Calorie Calculator** and **BMI Calculator** (backend + React UI).
Food Explorer is a placeholder in the UI.

## Run the backend
```bash
cd backend
python -m venv .venv && source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000
```
API docs: http://127.0.0.1:8000/docs

`POST /api/calories`
```json
{ "age": 30, "gender": "male", "height_cm": 175, "weight_kg": 70, "activity_level": "moderate" }
```

`POST /api/bmi`
```json
{ "height_cm": 175, "weight_kg": 70 }
```

## Run the frontend
```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:5173 (requests to `/api` are proxied to port 8000).

## Tests
From the project root, with the backend venv active: `pytest`
