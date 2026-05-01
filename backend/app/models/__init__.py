"""
SQLAlchemy database models
"""
from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Text, Boolean
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import relationship
from datetime import datetime

Base = declarative_base()


class User(Base):
    """User model for authentication"""
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), unique=True, index=True, nullable=False)
    email = Column(String(100), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    first_name = Column(String(50), nullable=False)
    last_name = Column(String(50), nullable=False)
    father_name = Column(String(50), nullable=True)
    mobile = Column(String(20), nullable=True)
    dob = Column(String(20), nullable=True)
    gender = Column(String(10), nullable=True)
    country = Column(String(50), default="India")
    state = Column(String(50), nullable=True)
    city = Column(String(50), nullable=True)
    pincode = Column(String(10), nullable=True)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    policies = relationship("Policy", back_populates="user")
    analysis_results = relationship("AnalysisResult", back_populates="user")


class Policy(Base):
    """Policy model for storing policy information"""
    __tablename__ = "policies"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    policy_name = Column(String(200), nullable=False)
    policy_number = Column(String(100), nullable=True)
    policy_type = Column(String(50), default="General")
    start_date = Column(String(20), nullable=True)
    end_date = Column(String(20), nullable=True)
    sum_insured = Column(String(50), nullable=True)
    premium = Column(String(50), nullable=True)
    tenure = Column(String(50), nullable=True)
    insured_person = Column(String(100), nullable=True)
    file_path = Column(String(500), nullable=True)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    user = relationship("User", back_populates="policies")
    analysis_results = relationship("AnalysisResult", back_populates="policy")


class AnalysisResult(Base):
    """Analysis result model for storing NLP analysis results"""
    __tablename__ = "analysis_results"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    policy_id = Column(Integer, ForeignKey("policies.id"), nullable=False)
    text = Column(Text, nullable=True)
    policy_name = Column(String(200), nullable=True)
    policy_number = Column(String(100), nullable=True)
    insured_person = Column(String(100), nullable=True)
    start_date = Column(String(20), nullable=True)
    expiry_date = Column(String(20), nullable=True)
    sum_insured = Column(String(50), nullable=True)
    premium = Column(String(50), nullable=True)
    policy_type = Column(String(50), nullable=True)
    tenure = Column(String(50), nullable=True)
    risks = Column(Text, nullable=True)  # JSON string of risks
    score = Column(Float, default=0.0)
    summary = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    user = relationship("User", back_populates="analysis_results")
    policy = relationship("Policy", back_populates="analysis_results")


# Import this function to create all tables
def get_db():
    """Database dependency for FastAPI"""
    from database import SessionLocal
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()