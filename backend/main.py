from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import google.generativeai as genai
from dotenv import load_dotenv
import os

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
model = genai.GenerativeModel("gemini-2.5-flash-lite")

class Message(BaseModel):
    message: str

@app.get("/")
def home():
    return {"status": "AI Finance Assistant API is running!"}

@app.post("/chat")
def chat(body: Message):
    prompt = f"""You are a helpful AI financial assistant. 
    The user has: Monthly income of £3500, expenses of £2100, 
    savings of £1400, investments of £500. 
    Give short, practical financial advice.
    
    User question: {body.message}"""
    
    response = model.generate_content(prompt)
    return {"reply": response.text}