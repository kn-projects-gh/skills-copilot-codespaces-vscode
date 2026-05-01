from fastapi import FastAPI, File, UploadFile
import shutil
import os
import fitz  # PyMuPDF
import pytesseract
from PIL import Image
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="IntelliPolicy Backend", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

def extract_text_from_pdf(file_path: str) -> str:
    doc = fitz.open(file_path)
    text = ""
    for page in doc:
        text += page.get_text()
    return text

def extract_text_from_image(file_path: str) -> str:
    image = Image.open(file_path)
    text = pytesseract.image_to_string(image)
    return text

def process_document(file_path: str) -> dict:
    if file_path.endswith('.pdf'):
        text = extract_text_from_pdf(file_path)
    else:
        text = extract_text_from_image(file_path)
    
    # Placeholder for full NLP - returns comprehensive policy data
    return {
        "text": text[:500],
        "policy_type": "Health",
        "policy_number": "POL/2026/12345",
        "policy_id": "POL-ID-001",
        "document_id": "DOC-001",
        "proposal_number": "PROP-2026-001",
        "proposal_id": "PROP-ID-001",
        "start_date": "2026-01-01",
        "coverage_start_date": "2026-01-01",
        "policy_start_date": "2026-01-01",
        "end_date": "2027-01-01",
        "expiry_date": "2027-01-01",
        "coverage_end_date": "2027-01-01",
        "policy_end_date": "2027-01-01",
        "sum_insured": "5,00,000",
        "premium": "12,000/year",
        "tenure": "1 year",
        "insured_person": "John Doe",
        "primary_insured": "John Doe",
        "covered_person": "John Doe",
        "insured_members": [
            {"name": "John Doe", "relation": "Self", "dob": "1990-05-15", "age": 35},
            {"name": "Jane Doe", "relation": "Spouse", "dob": "1992-08-20", "age": 33}
        ],
        "members": [
            {"name": "John Doe", "relation": "Self", "dob": "1990-05-15", "age": 35},
            {"name": "Jane Doe", "relation": "Spouse", "dob": "1992-08-20", "age": 33}
        ],
        "summary": "• Comprehensive health coverage with ₹5 lakh sum insured\n• Annual premium of ₹12,000 with tax benefits under Section 80D\n• Coverage includes hospitalization, pre/post hospitalization expenses\n• Pre-existing diseases covered after 3-year waiting period\n• No claim bonus of 10% for every claim-free year (max 50%)\n• Cashless treatment across 10,000+ network hospitals",
        "risks": [
            {"type": "Exclusion", "description": "Pre-existing diseases not covered for 3 years", "severity": "High"},
            {"type": "Exclusion", "description": "First 30 days waiting period (except accidents)", "severity": "Medium"},
            {"type": "Exclusion", "description": "Specific disease waiting period of 2 years", "severity": "Medium"}
        ],
        "score": 7.5
    }

@app.get("/")
async def root():
    return {"message": "IntelliPolicy API"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

@app.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    file_path = os.path.join(UPLOAD_DIR, file.filename)
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    
    result = process_document(file_path)
    return {"filename": file.filename, "analysis": result}