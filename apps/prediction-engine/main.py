import os

from dotenv import load_dotenv
from fastapi import FastAPI

load_dotenv()

app = FastAPI(
    title=os.getenv(
        "APP_NAME",
        "GoalSense AI Prediction Engine",
    ),
    description="Football analytics and prediction service",
    version=os.getenv("APP_VERSION", "0.1.0"),
)


@app.get("/")
def root():
    return {
        "message": "GoalSense AI Prediction Engine is running"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "service": "prediction-engine",
        "version": os.getenv("APP_VERSION", "0.1.0"),
        "environment": os.getenv("ENVIRONMENT", "development"),
    }
