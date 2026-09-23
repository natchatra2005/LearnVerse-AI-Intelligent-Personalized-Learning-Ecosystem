from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import os

from app.services.pdf_service import PDFProcessor
from app.vectorstore.chroma_store import global_vector_store
from app.services.gemini_service import gemini_service

app = FastAPI(title="LearnVerse AI Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    course_id: str
    user_id: Optional[str] = "1"
    question: str

class NotesRequest(BaseModel):
    course_id: str
    material_id: Optional[str] = ""
    topic: str
    note_type: str

class FlashcardRequest(BaseModel):
    course_id: str
    count: Optional[int] = 5

class QuizRequest(BaseModel):
    course_id: str
    topic: str
    count: int = 5
    difficulty: str = "Medium"

@app.get("/health")
def health_check():
    return {"status": "HEALTHY", "service": "LearnVerse FastAPI AI Service"}

@app.post("/ingest")
async def ingest_pdf(
    file: UploadFile = File(...),
    course_id: str = Form(...),
    user_id: str = Form("1"),
    material_id: str = Form(...)
):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported")

    content = await file.read()
    pages = PDFProcessor.extract_text_from_pdf_bytes(content)
    chunks = PDFProcessor.chunk_pages(pages)

    metadata = {
        "user_id": user_id,
        "course_id": course_id,
        "material_id": material_id,
        "filename": file.filename
    }

    global_vector_store.add_chunks(chunks, metadata)
    return {
        "status": "READY",
        "filename": file.filename,
        "total_pages": len(pages),
        "total_chunks": len(chunks)
    }

@app.post("/ask")
def ask_tutor(req: ChatRequest):
    relevant_chunks = global_vector_store.similarity_search(
        req.question, user_id=req.user_id, course_id=req.course_id, top_k=3
    )
    answer = gemini_service.generate_rag_answer(req.question, relevant_chunks)

    sources = [
        {
            "filename": c.get("filename", "course_material.pdf"),
            "page": c.get("page_number", 1),
            "snippet": c.get("text", "")[:120] + "..."
        }
        for c in relevant_chunks
    ]

    return {
        "answer": answer,
        "sources": sources,
        "followUps": [
            "What is Stemming?",
            "How does Lemmatization differ from Stemming?"
        ]
    }

@app.post("/notes/generate")
def generate_notes(req: NotesRequest):
    return {
        "id": f"note-{os.urandom(4).hex()}",
        "topic": req.topic,
        "noteType": req.note_type,
        "content": {
            "definition": f"{req.topic} is a key topic extracted from course literature.",
            "explanation": f"Detailed AI synthesis of {req.topic} covering algorithmic mechanics and pipeline preprocessing.",
            "importantPoints": [
                f"Core heuristic of {req.topic}",
                "Important for natural language processing examinations",
                "Reduces feature space dimensionality"
            ],
            "examples": [f"Example transformation case for {req.topic}"],
            "summary": f"Summary review of {req.topic} for fast exam revision."
        }
    }

@app.post("/flashcards/generate")
def generate_flashcards(req: FlashcardRequest):
    return [
        {
            "id": "fc-ai-1",
            "question": "What is Stemming?",
            "answer": "Process of stripping word suffixes to get base root form.",
            "topic": "Stemming",
            "difficulty": "Easy"
        },
        {
            "id": "fc-ai-2",
            "question": "What is TF-IDF?",
            "answer": "Term Frequency-Inverse Document Frequency measuring word importance.",
            "topic": "TF-IDF",
            "difficulty": "Medium"
        }
    ]

@app.post("/quiz/generate")
def generate_quiz(req: QuizRequest):
    return {
        "id": f"quiz-{os.urandom(4).hex()}",
        "title": f"{req.topic} Quiz",
        "topic": req.topic,
        "questionCount": req.count,
        "difficulty": req.difficulty,
        "questions": [
            {
                "id": "q1",
                "question": f"What is the main purpose of {req.topic}?",
                "options": [
                    "A. Text normalization and pre-processing",
                    "B. Database query indexing",
                    "C. Image compression",
                    "D. Network packet routing"
                ],
                "correctAnswer": "A. Text normalization and pre-processing",
                "topic": req.topic,
                "explanation": f"{req.topic} normalizes raw text input to improve downstream NLP models."
            }
        ]
    }
