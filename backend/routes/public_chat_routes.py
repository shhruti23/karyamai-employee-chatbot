from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from services.rag_service import rag_service

router = APIRouter()

class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    response: str

@router.on_event("startup")
async def startup_event():
    # Initialize the RAG service on startup
    rag_service.initialize()

@router.post("/public/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    try:
        response_text = rag_service.query(request.message)
        return ChatResponse(response=response_text)
    except Exception as e:
        print(f"Error in chat endpoint: {e}")
        raise HTTPException(status_code=500, detail="Internal Server Error")
