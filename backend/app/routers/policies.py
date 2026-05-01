"""
Policy Router
Handles policy-related endpoints
"""
from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session
from typing import List
import os
import uuid
import json
import logging

from app.schemas import PolicyCreate, PolicyResponse, AnalysisResultCreate, AnalysisResultResponse, UploadResponse
from app.models import Policy, AnalysisResult
from app.services import (
    extract_text,
    extract_entities,
    detect_risks,
    detect_benefits,
    calculate_score,
    generate_summary
)
from database import get_db

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/policies", tags=["Policies"])
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="auth/login")

# File validation constants
ALLOWED_EXTENSIONS = {".pdf", ".jpg", ".jpeg", ".png"}
MAX_FILE_SIZE = 10 * 1024 * 1024  # 10MB
UPLOAD_DIR = "uploads"


def validate_file(file: UploadFile) -> None:
    """Validate uploaded file"""
    # Check file extension
    ext = os.path.splitext(file.filename)[1].lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"File type not allowed. Allowed types: {', '.join(ALLOWED_EXTENSIONS)}"
        )
    
    # Check file size (we can't check size before reading, so we do it in the endpoint)
    return ext


@router.post("/upload", response_model=UploadResponse)
async def upload_policy_document(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    token: str = Depends(oauth2_scheme)
):
    """
    Upload and analyze an insurance policy document.
    
    Args:
        file: Uploaded file
        db: Database session
        token: JWT token
        
    Returns:
        Analysis results
    """
    # Validate file
    ext = validate_file(file)
    
    # Generate unique filename
    unique_filename = f"{uuid.uuid4()}{ext}"
    file_path = os.path.join(UPLOAD_DIR, unique_filename)
    
    # Ensure upload directory exists
    os.makedirs(UPLOAD_DIR, exist_ok=True)
    
    # Save file
    try:
        content = await file.read()
        
        # Check file size
        if len(content) > MAX_FILE_SIZE:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"File too large. Maximum size: {MAX_FILE_SIZE / (1024*1024)}MB"
            )
        
        with open(file_path, "wb") as f:
            f.write(content)
        
    except Exception as e:
        logger.error(f"File save error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to save file"
        )
    
    try:
        # Extract text
        text = extract_text(file_path)
        
        if not text or len(text) < 50:
            logger.warning(f"Limited text extracted from {file.filename}")
        
        # Extract entities
        entities = extract_entities(text)
        
        # Detect risks and benefits
        risks = detect_risks(text)
        benefits = detect_benefits(text)
        
        # Calculate score
        score = calculate_score(risks, benefits)
        
        # Generate summary
        summary = generate_summary(entities, risks, benefits, score)
        
        # Build analysis result
        analysis = {
            "text": text[:1000] if text else "",
            "policy_name": entities.get("policy_name") or "Analyzed Policy",
            "policy_number": entities.get("policy_number"),
            "insured_person": entities.get("insured_person"),
            "start_date": entities.get("start_date"),
            "expiry_date": entities.get("expiry_date") or entities.get("end_date"),
            "sum_insured": entities.get("sum_insured"),
            "premium": entities.get("premium"),
            "policy_type": entities.get("policy_type", "General"),
            "tenure": entities.get("tenure"),
            "risks": risks,
            "score": score,
            "summary": summary
        }
        
        logger.info(f"Policy analyzed successfully: {file.filename}, Score: {score}")
        
        return {
            "filename": file.filename,
            "analysis": analysis
        }
        
    except Exception as e:
        logger.error(f"Analysis error: {str(e)}")
        # Clean up file on error
        if os.path.exists(file_path):
            os.remove(file_path)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Analysis failed: {str(e)}"
        )


@router.get("/", response_model=List[PolicyResponse])
def get_policies(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    token: str = Depends(oauth2_scheme)
):
    """
    Get all policies for the current user.
    
    Args:
        skip: Number of records to skip
        limit: Maximum records to return
        db: Database session
        token: JWT token
        
    Returns:
        List of policies
    """
    from app.services.auth_service import decode_token
    
    payload = decode_token(token)
    if not payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token"
        )
    
    username = payload.get("sub")
    user = db.query(User).filter(User.username == username).first()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    policies = db.query(Policy).filter(
        Policy.user_id == user.id
    ).offset(skip).limit(limit).all()
    
    return policies


@router.get("/{policy_id}", response_model=PolicyResponse)
def get_policy(
    policy_id: int,
    db: Session = Depends(get_db),
    token: str = Depends(oauth2_scheme)
):
    """
    Get a specific policy.
    
    Args:
        policy_id: Policy ID
        db: Database session
        token: JWT token
        
    Returns:
        Policy details
    """
    policy = db.query(Policy).filter(Policy.id == policy_id).first()
    
    if not policy:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Policy not found"
        )
    
    return policy


@router.get("/{policy_id}/analysis", response_model=List[AnalysisResultResponse])
def get_policy_analysis(
    policy_id: int,
    db: Session = Depends(get_db),
    token: str = Depends(oauth2_scheme)
):
    """
    Get analysis results for a policy.
    
    Args:
        policy_id: Policy ID
        db: Database session
        token: JWT token
        
    Returns:
        List of analysis results
    """
    results = db.query(AnalysisResult).filter(
        AnalysisResult.policy_id == policy_id
    ).all()
    
    # Parse risks JSON
    for result in results:
        if result.risks:
            try:
                result.risks = json.loads(result.risks)
            except:
                result.risks = []
    
    return results