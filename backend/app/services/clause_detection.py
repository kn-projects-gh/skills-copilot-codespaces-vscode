"""
Clause and Risk Detection Service
Detects keywords and patterns related to policy risks, exclusions, and waiting periods
"""
import re
import logging
from typing import List, Dict, Any

logger = logging.getLogger(__name__)


class RiskDetector:
    """Service for detecting clauses and risks in policy text"""
    
    # Risk keywords and their patterns
    RISK_PATTERNS = {
        "waiting_period": {
            "keywords": [
                "waiting period",
                "waiting period of",
                "initial waiting",
                "pre-existing waiting",
            ],
            "severity": "high",
            "description": "Pre-existing diseases or specific conditions not covered during waiting period"
        },
        "exclusion": {
            "keywords": [
                "exclusion",
                "not covered",
                "will not cover",
                "does not cover",
                "specifically excluded",
            ],
            "severity": "high",
            "description": "Specific conditions or treatments excluded from coverage"
        },
        "co_payment": {
            "keywords": [
                "co-payment",
                "co payment",
                "copay",
                "you will pay",
                "policyholder pays",
            ],
            "severity": "medium",
            "description": "Percentage of claim amount to be borne by policyholder"
        },
        "room_rent_limit": {
            "keywords": [
                "room rent",
                "room charge",
                "icu charge",
                "shared room",
                "single room",
            ],
            "severity": "medium",
            "description": "Limit on room rent or ICU charges during hospitalization"
        },
        "deductible": {
            "keywords": [
                "deductible",
                "excess",
                "first claim",
                "threshold",
            ],
            "severity": "medium",
            "description": "Amount to be paid by policyholder before insurance coverage starts"
        },
        "claim_limit": {
            "keywords": [
                "claim limit",
                "maximum claim",
                "limit per",
                "cap on",
            ],
            "severity": "medium",
            "description": "Maximum limit on claim amount for specific treatments"
        },
        "pre_existing_condition": {
            "keywords": [
                "pre-existing",
                "pre existing",
                "existing disease",
                "previous illness",
            ],
            "severity": "high",
            "description": "Pre-existing medical conditions not covered or with extended waiting"
        },
        "specific_disease_waiting": {
            "keywords": [
                "specific disease",
                "particular disease",
                "specified illness",
                "cataract",
                "kidney stone",
                "arthritis",
            ],
            "severity": "medium",
            "description": "Specific diseases with extended waiting periods"
        },
        "maternity": {
            "keywords": [
                "maternity",
                "pregnancy",
                "childbirth",
                "delivery",
                "birth",
            ],
            "severity": "medium",
            "description": "Maternity benefits waiting period (usually 9-24 months)"
        },
        "mental_illness": {
            "keywords": [
                "mental",
                "psychiatric",
                "depression",
                "anxiety",
                "stress",
            ],
            "severity": "low",
            "description": "Mental health conditions may have limited or no coverage"
        },
        "alternative_treatment": {
            "keywords": [
                "ayurvedic",
                "homeopathic",
                "unani",
                "yoga",
                "naturopathy",
            ],
            "severity": "low",
            "description": "Alternative treatments may have sub-limits or not be covered"
        },
        "transport": {
            "keywords": [
                "ambulance",
                "transport",
                "travel",
                " conveyance",
            ],
            "severity": "low",
            "description": "Ambulance or transport charges may have limits"
        }
    }
    
    # Benefit keywords (positive findings)
    BENEFIT_PATTERNS = {
        "cashless": {
            "keywords": ["cashless", "cash less", "no cash"],
            "description": "Cashless treatment available at network hospitals"
        },
        "no_claim_bonus": {
            "keywords": ["no claim bonus", "ncb", "bonus for no claim"],
            "description": "Bonus for every claim-free year"
        },
        "restoration": {
            "keywords": ["restoration", "refill", "reinstate"],
            "description": "Sum insured restoration benefit available"
        },
        "day_care": {
            "keywords": ["day care", "daycare", "less than 24 hours"],
            "description": "Day care procedures covered"
        },
        "pre_post_hospitalization": {
            "keywords": ["pre hospitalization", "post hospitalization", "pre and post"],
            "description": "Pre and post hospitalization expenses covered"
        },
        "organ_donor": {
            "keywords": ["organ donor", "organ transplantation"],
            "description": "Organ donor expenses covered"
        },
        "health_checkup": {
            "keywords": ["health check", "preventive check", "annual check"],
            "description": "Preventive health checkup benefit available"
        },
        "tax_benefit": {
            "keywords": ["tax benefit", "section 80d", "tax saving"],
            "description": "Tax benefits under Section 80D"
        }
    }
    
    def detect_risks(self, text: str) -> List[Dict[str, str]]:
        """
        Detect risks and clauses in policy text.
        
        Args:
            text: Input text from policy document
            
        Returns:
            List of detected risks with type, severity, and description
        """
        if not text or not text.strip():
            return []
        
        text_lower = text.lower()
        detected_risks = []
        seen_types = set()
        
        # Check for risk patterns
        for risk_type, config in self.RISK_PATTERNS.items():
            for keyword in config["keywords"]:
                if keyword.lower() in text_lower:
                    # Find the context around the keyword
                    context = self._find_context(text, keyword, context_length=100)
                    
                    if risk_type not in seen_types:
                        detected_risks.append({
                            "type": risk_type,
                            "severity": config["severity"],
                            "description": f"{config['description']}: {context}"
                        })
                        seen_types.add(risk_type)
                    break
        
        # Sort by severity
        severity_order = {"high": 0, "medium": 1, "low": 2}
        detected_risks.sort(key=lambda x: severity_order.get(x["severity"], 3))
        
        return detected_risks
    
    def detect_benefits(self, text: str) -> List[Dict[str, str]]:
        """
        Detect benefits in policy text.
        
        Args:
            text: Input text from policy document
            
        Returns:
            List of detected benefits
        """
        if not text or not text.strip():
            return []
        
        text_lower = text.lower()
        detected_benefits = []
        seen_types = set()
        
        # Check for benefit patterns
        for benefit_type, config in self.BENEFIT_PATTERNS.items():
            for keyword in config["keywords"]:
                if keyword.lower() in text_lower:
                    if benefit_type not in seen_types:
                        detected_benefits.append({
                            "type": benefit_type,
                            "description": config["description"]
                        })
                        seen_types.add(benefit_type)
                    break
        
        return detected_benefits
    
    def _find_context(self, text: str, keyword: str, context_length: int = 100) -> str:
        """Find the context around a keyword"""
        text_lower = text.lower()
        keyword_lower = keyword.lower()
        
        pos = text_lower.find(keyword_lower)
        if pos == -1:
            return ""
        
        # Get context around keyword
        start = max(0, pos - 30)
        end = min(len(text), pos + len(keyword) + context_length)
        
        context = text[start:end].strip()
        
        # Clean up the context
        context = re.sub(r'\s+', ' ', context)
        
        return context


# Singleton instance
risk_detector = RiskDetector()


def detect_risks(text: str) -> List[Dict[str, str]]:
    """
    Convenience function for risk detection.
    
    Args:
        text: Input text from policy document
        
    Returns:
        List of detected risks
    """
    return risk_detector.detect_risks(text)


def detect_benefits(text: str) -> List[Dict[str, str]]:
    """
    Convenience function for benefit detection.
    
    Args:
        text: Input text from policy document
        
    Returns:
        List of detected benefits
    """
    return risk_detector.detect_benefits(text)