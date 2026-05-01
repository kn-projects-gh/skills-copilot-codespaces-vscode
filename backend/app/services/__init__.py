"""
Services package - exports all service modules
"""
from app.services.text_extraction import extract_text, TextExtractor
from app.services.nlp_processing import extract_entities, NLPProcessor
from app.services.clause_detection import detect_risks, detect_benefits, RiskDetector
from app.services.scoring_engine import calculate_score, get_score_details, ScoringEngine
from app.services.summary_generation import generate_summary, generate_short_summary, SummaryGenerator

__all__ = [
    "extract_text",
    "TextExtractor",
    "extract_entities",
    "NLPProcessor",
    "detect_risks",
    "detect_benefits",
    "RiskDetector",
    "calculate_score",
    "get_score_details",
    "ScoringEngine",
    "generate_summary",
    "generate_short_summary",
    "SummaryGenerator",
]