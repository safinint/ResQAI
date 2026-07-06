from fastapi import APIRouter, HTTPException
from app.schemas.chat_request import ChatRequest, ChatResponse
from app.config.settings import settings
from google import genai
from google.genai import types
import logging

logger = logging.getLogger("resqai")
router = APIRouter()

# Initialize the Gemini client using the API key from settings
try:
    client = genai.Client(api_key=settings.gemini_api_key)
except Exception as e:
    logger.error(f"Failed to initialize Gemini Client: {e}")
    client = None

@router.post("", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    if not client:
        raise HTTPException(status_code=500, detail="Gemini client not initialized. Check API key.")

    try:
        # 1. Format the conversation history for the SDK
        formatted_history = []
        for msg in request.history:
            # Pydantic validates the role as 'user' or 'model' (or 'system')
            # For Gemini, typical roles are 'user' and 'model'
            formatted_history.append(
                types.Content(
                    role=msg.role,
                    parts=[types.Part.from_text(text=msg.content)]
                )
            )

        # 2. Create a chat session with the formatted history
        chat_session = client.chats.create(
            model="gemini-2.5-flash", # Using the fast, lightweight model for chat
            history=formatted_history
        )
        
        # 3. Send the new user message
        response = chat_session.send_message(request.message)

        # 4. Return the AI's response
        return ChatResponse(
            reply=response.text,
            # We'll hardcode recommendations for now until we add prompt engineering
            recommendations=["Stay calm", "Monitor local news", "Follow official guidelines"] 
        )

    except Exception as e:
        logger.error(f"Gemini API error: {e}")
        raise HTTPException(status_code=500, detail=str(e))