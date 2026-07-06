from fastapi import FastAPI
from app.api.health import router as health_router
from app.config.settings import settings
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# CORS Middleware to allow requests from http://localhost:5173
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include the health router
app.include_router(health_router, prefix="/api")

@app.get("/")
async def root():
    return {"message": "Welcome to ResQAI backend"}