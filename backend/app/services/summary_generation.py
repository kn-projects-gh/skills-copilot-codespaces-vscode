"""
Summary Generation Service
Generates bullet-point summaries from policy analysis
"""
import logging
from typing import List, Dict, Any

logger = logging.getLogger(__name__)


class SummaryGenerator:
    """Service for generating policy summaries"""
    
    def generate_summary(
        self,
        entities: Dict[str, Any],
        risks: List[Dict[str, str]],
        benefits: List[Dict[str, str]] = None,
        score: float = 0.0
    ) -> str:
        """
        Generate a bullet-point summary of the policy.
        
        Args:
            entities: Extracted policy entities
            risks: Detected risks
            benefits: Detected benefits (optional)
            score: Policy score
            
        Returns:
            Summary as string with bullet points
        """
        if benefits is None:
            benefits = []
        
        summary_points = []
        
        # Policy type and coverage
        policy_type = entities.get("policy_type", "General")
        sum_insured = entities.get("sum_insured", "N/A")
        
        if policy_type == "Health":
            summary_points.append(f"• Comprehensive health coverage with {sum_insured} sum insured")
        elif policy_type == "Life":
            summary_points.append(f"• Life insurance cover of {sum_insured}")
        else:
            summary_points.append(f"• {policy_type} insurance policy with {sum_insured} coverage")
        
        # Premium information
        premium = entities.get("premium")
        if premium:
            summary_points.append(f"• Annual premium of {premium}")
            
            # Add tax benefit note if premium is significant
            try:
                premium_value = int(premium.replace("₹", "").replace(",", ""))
                if premium_value > 10000:
                    summary_points.append(f"• Tax benefits available under Section 80D")
            except (ValueError, AttributeError):
                pass
        
        # Tenure
        tenure = entities.get("tenure")
        if tenure:
            summary_points.append(f"• Policy tenure: {tenure}")
        
        # Date information
        start_date = entities.get("start_date")
        expiry_date = entities.get("expiry_date")
        
        if start_date and expiry_date:
            summary_points.append(f"• Coverage period: {start_date} to {expiry_date}")
        
        # Benefits found
        if benefits:
            benefit_descriptions = []
            for benefit in benefits[:4]:  # Limit to 4 benefits
                desc = benefit.get("description", "")
                if desc:
                    benefit_descriptions.append(desc)
            
            if benefit_descriptions:
                summary_points.append(f"• Key benefits: {', '.join(benefit_descriptions[:2])}")
        
        # Risks and exclusions
        if risks:
            high_risks = [r for r in risks if r.get("severity") == "high"]
            medium_risks = [r for r in risks if r.get("severity") == "medium"]
            
            if high_risks:
                summary_points.append(f"• {len(high_risks)} high-severity exclusions to note")
            
            if medium_risks:
                summary_points.append(f"• {len(medium_risks)} moderate terms to review")
        
        # Score summary
        if score > 0:
            score_label = self._get_score_label(score)
            summary_points.append(f"• Overall policy rating: {score}/10 ({score_label})")
        
        # Insured person
        insured = entities.get("insured_person")
        if insured:
            summary_points.append(f"• Primary insured: {insured}")
        
        # Return as formatted string
        return "\n".join(summary_points)
    
    def _get_score_label(self, score: float) -> str:
        """Get human-readable score label"""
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
    
    def generate_short_summary(
        self,
        entities: Dict[str, Any],
        score: float = 0.0
    ) -> str:
        """
        Generate a shorter 3-point summary.
        
        Args:
            entities: Extracted policy entities
            score: Policy score
            
        Returns:
            Short summary as string
        """
        summary_points = []
        
        # Coverage
        policy_type = entities.get("policy_type", "General")
        sum_insured = entities.get("sum_insured", "N/A")
        summary_points.append(f"• {policy_type} policy with ₹{sum_insured} coverage")
        
        # Premium
        premium = entities.get("premium")
        if premium:
            summary_points.append(f"• Premium: {premium} per year")
        
        # Score
        if score > 0:
            summary_points.append(f"• Policy Score: {score}/10")
        
        return "\n".join(summary_points)


# Singleton instance
summary_generator = SummaryGenerator()


def generate_summary(
    entities: Dict[str, Any],
    risks: List[Dict[str, str]],
    benefits: List[Dict[str, str]] = None,
    score: float = 0.0
) -> str:
    """
    Convenience function for summary generation.
    
    Args:
        entities: Extracted policy entities
        risks: Detected risks
        benefits: Detected benefits (optional)
        score: Policy score
        
    Returns:
        Summary as string with bullet points
    """
    return summary_generator.generate_summary(entities, risks, benefits, score)


def generate_short_summary(
    entities: Dict[str, Any],
    score: float = 0.0
) -> str:
    """
    Convenience function for short summary generation.
    
    Args:
        entities: Extracted policy entities
        score: Policy score
        
    Returns:
        Short summary as string
    """
    return summary_generator.generate_short_summary(entities, score)