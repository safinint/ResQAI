# ResQAI Backend

This directory contains the production-ready backend code for the ResQAI project using FastAPI.

## Getting Started

1. **Install Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

2. **Create a `.env` file**:
   Copy `.env.example` to `.env` and fill in the actual values for `API_KEY`, `DATABASE_URL`, and `CORS_ORIGINS`.

3. **Run the Application**:
   ```bash
   uvicorn app.main:app --reload
   ```

4. **Access the API**:
   Open your web browser and navigate to `http://localhost:8000/health` to check if the backend is running.

## Endpoints

- `GET /api/health`: Returns a JSON response indicating the health status of the backend.