from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config.settings import settings

from app.api.health import router as health_router
from app.api.chat import router as chat_router
from app.api.report import router as report_router
from app.api.map import router as map_router
from app.api.analytics import router as analytics_router
from app.api.auth import router as auth_router

app = FastAPI(title="ResQAI Command Center API")

# We will use "*" for origins right now to absolutely guarantee CORS doesn't block you
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount the routers 
app.include_router(health_router, prefix="/api/health", tags=["Health"])
app.include_router(chat_router, prefix="/chat", tags=["AI Chat"])
app.include_router(report_router, prefix="/report", tags=["Incidents"])
app.include_router(map_router, prefix="/api/v1/map", tags=["Map"])
app.include_router(analytics_router, prefix="/api/v1/analytics", tags=["Analytics"])
app.include_router(auth_router, prefix="/api/v1/auth", tags=["Auth"])

@app.get("/", tags=["Root"])
async def root():
    return {"message": "Welcome to ResQAI backend"}