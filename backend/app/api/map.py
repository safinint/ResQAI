from fastapi import APIRouter, HTTPException
from google.cloud import firestore
from app.config.settings import settings
import logging

logger = logging.getLogger("resqai")
router = APIRouter()

# Initialize Firestore
try:
    db = firestore.Client(project=settings.firestore_project_id)
except Exception as e:
    logger.error(f"Failed to initialize Firestore Client: {e}")
    db = None

# Notice the empty string "" to prevent trailing slash errors!
@router.get("", summary="Get all incidents for map")
async def get_map_incidents():
    if not db:
        raise HTTPException(status_code=500, detail="Firestore client not initialized")
    
    try:
        # Fetch all documents from the incidents collection
        incidents_ref = db.collection("incidents")
        docs = incidents_ref.stream()
        
        incidents_list = []
        for doc in docs:
            data = doc.to_dict()
            incidents_list.append({
                "id": doc.id,
                "title": data.get("title", "Unknown Incident"),
                "severity": data.get("severity", "moderate"),
                "category": data.get("category", "other"),
                "latitude": data.get("latitude", 0),
                "longitude": data.get("longitude", 0),
            })
            
        return incidents_list
        
    except Exception as e:
        logger.error(f"Error fetching map data: {e}")
        raise HTTPException(status_code=500, detail="Failed to fetch incidents")