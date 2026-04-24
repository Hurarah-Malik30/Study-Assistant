# fastapi_app/main.py
from dotenv import load_dotenv
from fastapi import FastAPI

load_dotenv()  # Load environment variables from .env file
app = FastAPI()

@app.get("/")
def read_root():
    return {"message": "AI Engine Running"}