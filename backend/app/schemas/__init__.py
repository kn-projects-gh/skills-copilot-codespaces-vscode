"""
Pydantic schemas for request/response validation
"""
from pydantic import BaseModel, Field, EmailStr
from typing import Optional, List
from datetime import datetime


# User schemas
class UserCreate(BaseModel):
    username: str = Field(..., min_length=3, max_length=50)
    email: EmailStr
    password: str = Field(..., min_length=8)
    first_name: str
    last_name: str
    father_name: Optional[str] = None
    mobile: Optional[str] = None
    dob: Optional[str] = None
    gender: Optional[str] = None
    country: Optional[str] = "India"
    state: Optional[str] = None
    city: Optional[str] = None
    pincode: Optional[str] = None


class UserLogin(BaseModel):
    username: str
    password: str


class UserResponse(BaseModel):
    id: int
    username: str
    email: str
    first_name: str
    last_name: str
    created_at: datetime

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str


class TokenData(BaseModel):
    username: Optional[str] = None


# Policy schemas
class PolicyCreate(BaseModel):
    policy_name: str
    policy_number: Optional[str] = None
    policy_type: str = "General"
    start_date: Optional[str] = None
    end_date: Optional[str] = None
    sum_insured: Optional[str] = None
    premium: Optional[str] = None
    tenure: Optional[str] = None
    insured_person: Optional[str] = None
    file_path: Optional[str] = None


class PolicyResponse(BaseModel):
    id: int
    user_id: int
    policy_name: str
    policy_number: Optional[str]
    policy_type: str
    start_date: Optional[str]
    end_date: Optional[str]
    sum_insured: Optional[str]
    premium: Optional[str]
    tenure: Optional[str]
    insured_person: Optional[str]
    created_at: datetime

    class Config:
        from_attributes = True


# Analysis schemas
class RiskSchema(BaseModel):
    type: str
    severity: str
    description: str


class AnalysisResultCreate(BaseModel):
    policy_id: int
    text: str
    policy_name: Optional[str] = None
    policy_number: Optional[str] = None
    insured_person: Optional[str] = None
    start_date: Optional[str] = None
    expiry_date: Optional[str] = None
    sum_insured: Optional[str] = None
    premium: Optional[str] = None
    policy_type: Optional[str] = None
    tenure: Optional[str] = None
    risks: List[RiskSchema] = []
    score: float = 0.0
    summary: Optional[str] = None


class AnalysisResultResponse(BaseModel):
    id: int
    policy_id: int
    text: str
    policy_name: Optional[str]
    policy_number: Optional[str]
    insured_person: Optional[str]
    start_date: Optional[str]
    expiry_date: Optional[str]
    sum_insured: Optional[str]
    premium: Optional[str]
    policy_type: Optional[str]
    tenure: Optional[str]
    risks: List[RiskSchema]
    score: float
    summary: Optional[str]
    created_at: datetime

    class Config:
        from_attributes = True


# Upload response schema
class UploadResponse(BaseModel):
    filename: str
    analysis: dict


# File validation schema
class FileValidation(BaseModel):
    allowed_extensions: List[str] = ["pdf", "jpg", "jpeg", "png"]
    max_size_mb: int = 10