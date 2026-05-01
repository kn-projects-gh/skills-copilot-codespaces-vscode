"""
Scoring Engine Service
Calculates policy score based on risks and benefits
"""
import logging
from typing import List, Dict, Any

logger = logging.getLogger(__name__)


class ScoringEngine:
    """Service for calculating policy scores"""
    
    # Base score
    BASE_SCORE = 10.0
    
    # Risk deductions
    RISK_DEDUCTIONS = {
        "high": 1.5,
        "medium": 0.75,
        "low": 0.25
    }
    
    # Benefit additions
    BENEFIT_ADDITIONS = {
        "cashless": 0.3,
        "no_claim_bonus": 0.4,
        "restoration": 0.5,
        "day_care": 0.2,
        "pre_post_hospitalization": 0.3,
        "organ_donor": 0.2,
        "health_checkup": 0.2,
        "tax_benefit": 0.1
    }
    
    def calculate_score(
        self,
        risks: List[Dict[str, str]],
        benefits: List[Dict[str, str]] = None
    ) -> float:
        """
        Calculate policy score based on risks and benefits.
        
        Args:
            risks: List of detected risks
            benefits: List of detected benefits (optional)
            
        Returns:
            Final score between 0 and 10
        """
        if benefits is None:
            benefits = []
        
        # Start with base score
        score = self.BASE_SCORE
        
        # Deduct for risks
        for risk in risks:
            severity = risk.get("severity", "low").lower()
            deduction = self.RISK_DEDUCTIONS.get(severity, 0.25)
            score -= deduction
        
        # Add for benefits
        for benefit in benefits:
            benefit_type = benefit.get("type", "").lower()
            addition = self.BENEFIT_ADDITIONS.get(benefit_type, 0.1)
            score += addition
        
        # Clamp score between 0 and 10
        score = max(0.0, min(10.0, score))
        
        # Round to 1 decimal place
        score = round(score, 1)
        
        return score
    
    def get_score_details(
        self,
        risks: List[Dict[str, str]],
        benefits: List[Dict[str, str]] = None
    ) -> Dict[str, Any]:
        """
        Get detailed score breakdown.
        
        Args:
            risks: List of detected risks
            benefits: List of detected benefits (optional)
            
        Returns:
            Dictionary with score details
        """
        if benefits is None:
            benefits = []
        
        # Calculate deductions
        risk_deductions = {}
        total_deduction = 0.0
        
        for risk in risks:
            severity = risk.get("severity", "low").lower()
            deduction = self.RISK_DEDUCTIONS.get(severity, 0.25)
            risk_type = risk.get("type", "unknown")
            
            risk_deductions[risk_type] = deduction
            total_deduction += deduction
        
        # Calculate additions
        benefit_additions = {}
        total_addition = 0.0
        
        for benefit in benefits:
            benefit_type = benefit.get("type", "").lower()
            addition = self.BENEFIT_ADDITIONS.get(benefit_type, 0.1)
            
            benefit_additions[benefit_type] = addition
            total_addition += addition
        
        # Calculate final score
        final_score = self.calculate_score(risks, benefits)
        
        return {
            "base_score": self.BASE_SCORE,
            "risk_deductions": risk_deductions,
            "total_deduction": round(total_deduction, 2),
            "benefit_additions": benefit_additions,
            "total_addition": round(total_addition, 2),
            "final_score": final_score,
            "risk_count": len(risks),
            "benefit_count": len(benefits)
        }
    
    def get_score_label(self, score: float) -> str:
        """
        Get human-readable score label.
        
        Args:
            score: Policy score
            
        Returns:
            Score label string
        """
        if score >= 8.5:
            return "Excellent"
        elif score >= 7.0:
            return "Good"
        elif score >= 5.0:
            return "Average"
        elif score >= 3.0:
            return "Below Average"
        else:
            return "Poor"


# Singleton instance
scoring_engine = ScoringEngine()


def calculate_score(
    risks: List[Dict[str, str]],
    benefits: List[Dict[str, str]] = None
) -> float:
    """
    Convenience function for score calculation.
    
    Args:
        risks: List of detected risks
        benefits: List of detected benefits (optional)
        
    Returns:
        Final score between 0 and 10
    """
    return scoring_engine.calculate_score(risks, benefits)


def get_score_details(
    risks: List[Dict[str, str]],
    benefits: List[Dict[str, str]] = None
) -> Dict[str, Any]:
    """
    Convenience function for score details.
    
    Args:
        risks: List of detected risks
        benefits: List of detected benefits (optional)
        
    Returns:
        Score details dictionary
    """
    return scoring_engine.get_score_details(risks, benefits)