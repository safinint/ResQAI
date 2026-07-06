from fastapi import APIRouter, HTTPException
from app.schemas.incident import IncidentCreate, Incident
from app.config.settings import settings
from google.cloud import firestore
import uuid
import logging
from datetime import datetime
import os

logger = logging.getLogger("resqai")
router = APIRouter()

os.environ["GOOGLE_APPLICATION_CREDENTIALS"] = "gcp-key.json"
# Initialize the Firestore client using the project ID
try:
    db = firestore.Client(project=settings.firestore_project_id)
except Exception as e:
    logger.error(f"Failed to initialize Firestore Client: {e}")
    db = None

@router.post("", response_model=Incident)
async def submit_incident(incident: IncidentCreate):
    if not db:
        raise HTTPException(status_code=500, detail="Firestore client not initialized. Check GCP setup.")

    try:
        # 1. Generate a unique ID and timestamp
        incident_id = str(uuid.uuid4())
        current_time = datetime.utcnow()

        # 2. Prepare the data payload
        incident_data = {
            "id": incident_id,
            "title": incident.title,
            "description": incident.description,
            "category": incident.category,
            "severity": incident.severity,
            "latitude": incident.latitude,
            "longitude": incident.longitude,
            "image_url": incident.image_url,
            "status": "Active",
            "created_at": current_time
        }

        # 3. Write to the 'incidents' collection in Firestore
        doc_ref = db.collection("incidents").document(incident_id)
        doc_ref.set(incident_data)

        # 4. Return the complete Incident model back to the user
        return Incident(
            id=incident_id,
            title=incident.title,
            description=incident.description,
            category=incident.category,
            severity=incident.severity,
            latitude=incident.latitude,
            longitude=incident.longitude,
            image_url=incident.image_url,
            status="Active",
            created_at=current_time
        )

    except Exception as e:
        logger.error(f"Firestore API error: {e}")
        raise HTTPException(status_code=500, detail="Failed to save incident to database")