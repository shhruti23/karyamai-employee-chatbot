from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from services.rag_service import rag_service

router = APIRouter()

class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    response: str

# Initialize RAG service on first request (lazy load)
_initialized = False

@router.post("/public/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    global _initialized
    if not _initialized:
        rag_service.initialize()
        _initialized = True
    try:
        response_text = rag_service.query(request.message)
        return ChatResponse(response=response_text)
    except Exception as e:
        print(f"Error in chat endpoint: {e}")
        raise HTTPException(status_code=500, detail="Internal Server Error")
