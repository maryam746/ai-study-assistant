from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import anthropic
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="AI Study Assistant API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = anthropic.Anthropic(api_key=os.getenv("ANTHROPIC_API_KEY"))

class AskRequest(BaseModel):
    topic: str
    question: str

class SummarizeRequest(BaseModel):
    notes: str

class QuizRequest(BaseModel):
    topic: str
    num_questions: int = 5

@app.get("/")
def root():
    return {"message": "AI Study Assistant API is running"}

@app.post("/ask")
def ask_question(req: AskRequest):
    try:
        message = client.messages.create(
            model="claude-sonnet-4-6",
            max_tokens=1024,
            messages=[
                {
                    "role": "user",
                    "content": f"Topic: {req.topic}\n\nQuestion: {req.question}\n\nPlease provide a clear, concise answer suitable for a student."
                }
            ]
        )
        return {"answer": message.content[0].text}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/summarize")
def summarize_notes(req: SummarizeRequest):
    try:
        message = client.messages.create(
            model="claude-sonnet-4-6",
            max_tokens=1024,
            messages=[
                {
                    "role": "user",
                    "content": f"Please summarize the following notes in a clear, structured way with key points:\n\n{req.notes}"
                }
            ]
        )
        return {"summary": message.content[0].text}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/quiz")
def generate_quiz(req: QuizRequest):
    try:
        message = client.messages.create(
            model="claude-sonnet-4-6",
            max_tokens=1024,
            messages=[
                {
                    "role": "user",
                    "content": f"Generate {req.num_questions} multiple choice questions about {req.topic}. Format each question as:\nQ: [question]\nA) [option]\nB) [option]\nC) [option]\nD) [option]\nAnswer: [correct letter]\n\nSeparate each question with ---"
                }
            ]
        )
        return {"quiz": message.content[0].text}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
