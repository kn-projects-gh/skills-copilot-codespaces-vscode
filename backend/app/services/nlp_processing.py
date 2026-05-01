"""
NLP processing service using spaCy for entity extraction
"""
import re
import logging
from typing import Dict, List, Optional, Any
from datetime import datetime

logger = logging.getLogger(__name__)

# Try to import spaCy, fallback to rule-based if not available
try:
    import spacy
    SPACY_AVAILABLE = True
except ImportError:
    SPACY_AVAILABLE = False
    logger.warning("spaCy not available, using rule-based extraction")


class NLPProcessor:
    """Service for extracting entities from policy text using NLP"""
    
    def __init__(self):
        self.nlp = None
        global SPACY_AVAILABLE
        if SPACY_AVAILABLE:
            try:
                self.nlp = spacy.load("en_core_web_sm")
            except OSError:
                logger.warning("spaCy model 'en_core_web_sm' not found, using rule-based extraction")
                SPACY_AVAILABLE = False
    
    def extract_entities(self, text: str) -> Dict[str, Any]:
        """
        Extract key entities from policy text.
        
        Args:
            text: Input text from policy document
            
        Returns:
            Dictionary containing extracted entities
        """
        if not text or not text.strip():
            return self._empty_entities()
        
        # Use spaCy if available
        if SPACY_AVAILABLE and self.nlp:
            return self._extract_with_spacy(text)
        else:
            return self._extract_with_rules(text)
    
    def _extract_with_spacy(self, text: str) -> Dict[str, Any]:
        """Extract entities using spaCy"""
        entities = self._empty_entities()
        
        try:
            doc = self.nlp(text[:100000])  # Limit text length for performance
            
            # Extract person names
            for ent in doc.ents:
                if ent.label_ == "PERSON":
                    if not entities["insured_person"]:
                        entities["insured_person"] = ent.text
                    elif ent.text not in entities["insured_person"]:
                        entities["insured_person"] += ", " + ent.text
            
            # Extract dates using spaCy's date patterns
            for ent in doc.ents:
                if ent.label_ in ("DATE", "CARDINAL"):
                    date_match = self._parse_date(ent.text)
                    if date_match:
                        if not entities["start_date"]:
                            entities["start_date"] = date_match
                        elif not entities["expiry_date"]:
                            entities["expiry_date"] = date_match
            
            # Extract money/amounts
            for ent in doc.ents:
                if ent.label_ in ("MONEY", "CARDINAL"):
                    amount = self._parse_amount(ent.text)
                    if amount:
                        if not entities["sum_insured"]:
                            entities["sum_insured"] = amount
                        elif not entities["premium"]:
                            entities["premium"] = amount
            
        except Exception as e:
            logger.error(f"spaCy extraction error: {str(e)}")
            return self._extract_with_rules(text)
        
        return entities
    
    def _extract_with_rules(self, text: str) -> Dict[str, Any]:
        """Extract entities using rule-based patterns"""
        entities = self._empty_entities()
        text_lower = text.lower()
        
        # Extract policy number
        policy_patterns = [
            r'policy\s*number[:\s]*([A-Z0-9/\-]+)',
            r'policy\s*id[:\s]*([A-Z0-9/\-]+)',
            r'policy\s*no[:\s]*([A-Z0-9/\-]+)',
            r'pol no[:\s]*([A-Z0-9/\-]+)',
            r'no[:\s]*([A-Z]{2,3}/\d{4,}/\d{5,})',
        ]
        for pattern in policy_patterns:
            match = re.search(pattern, text, re.IGNORECASE)
            if match:
                entities["policy_number"] = match.group(1).strip()
                break
        
        # Extract dates
        date_patterns = {
            "start_date": [
                r'start\s*date[:\s]*(\d{1,2}[/-]\d{1,2}[/-]\d{2,4})',
                r'commencement\s*date[:\s]*(\d{1,2}[/-]\d{1,2}[/-]\d{2,4})',
                r'coverage\s*start[:\s]*(\d{1,2}[/-]\d{1,2}[/-]\d{2,4})',
                r'effective\s*date[:\s]*(\d{1,2}[/-]\d{1,2}[/-]\d{2,4})',
            ],
            "expiry_date": [
                r'expiry\s*date[:\s]*(\d{1,2}[/-]\d{1,2}[/-]\d{2,4})',
                r'end\s*date[:\s]*(\d{1,2}[/-]\d{1,2}[/-]\d{2,4})',
                r'maturity\s*date[:\s]*(\d{1,2}[/-]\d{1,2}[/-]\d{2,4})',
                r'valid\s*until[:\s]*(\d{1,2}[/-]\d{1,2}[/-]\d{2,4})',
            ]
        }
        
        for date_type, patterns in date_patterns.items():
            for pattern in patterns:
                match = re.search(pattern, text, re.IGNORECASE)
                if match:
                    entities[date_type] = match.group(1).strip()
                    break
        
        # Extract amounts
        amount_patterns = {
            "sum_insured": [
                r'sum\s*insured[:\s]*₹?([\d,]+(?:\.\d+)?)\s*(?:lac|lakh)?',
                r'cover\s*amount[:\s]*₹?([\d,]+(?:\.\d+)?)\s*(?:lac|lakh)?',
                r'coverage\s*₹?([\d,]+(?:\.\d+)?)\s*(?:lac|lakh)?',
            ],
            "premium": [
                r'premium[:\s]*₹?([\d,]+(?:\.\d+)?)\s*(?:/year|/annum|/ann)?',
                r'annual\s*premium[:\s]*₹?([\d,]+(?:\.\d+)?)',
            ]
        }
        
        for amount_type, patterns in amount_patterns.items():
            for pattern in patterns:
                match = re.search(pattern, text, re.IGNORECASE)
                if match:
                    value = match.group(1).replace(',', '')
                    entities[amount_type] = f"₹{int(float(value)):,}"
                    break
        
        # Extract policy holder name
        name_patterns = [
            r'insured\s*person[:\s]*([A-Za-z\s]+)',
            r'proposer\s*name[:\s]*([A-Za-z\s]+)',
            r'name\s*of\s*the\s*insured[:\s]*([A-Za-z\s]+)',
            r'policy\s*holder[:\s]*([A-Za-z\s]+)',
        ]
        for pattern in name_patterns:
            match = re.search(pattern, text, re.IGNORECASE)
            if match:
                entities["insured_person"] = match.group(1).strip()
                break
        
        # Extract policy type
        type_patterns = [
            (r'\bhealth\b', "Health"),
            (r'\blife\b', "Life"),
            (r'\bterm\s*life\b', "Life"),
            (r'\bvehicle\b', "General"),
            (r'\bmotor\b', "General"),
            (r'\bcar\b', "General"),
            (r'\bbike\b', "General"),
        ]
        for pattern, ptype in type_patterns:
            if re.search(pattern, text_lower):
                entities["policy_type"] = ptype
                break
        
        # Extract tenure
        tenure_patterns = [
            r'(\d+)\s*year[s]?',
            r'tenure[:\s]*(\d+)\s*year[s]?',
            r'policy\s*period[:\s]*(\d+)\s*year[s]?',
        ]
        for pattern in tenure_patterns:
            match = re.search(pattern, text, re.IGNORECASE)
            if match:
                years = match.group(1)
                entities["tenure"] = f"{years} year{'s' if int(years) > 1 else ''}"
                break
        
        return entities
    
    def _parse_date(self, text: str) -> Optional[str]:
        """Parse date string to standard format"""
        # Simple date parsing
        date_match = re.search(r'\d{1,2}[/-]\d{1,2}[/-]\d{2,4}', text)
        if date_match:
            return date_match.group()
        return None
    
    def _parse_amount(self, text: str) -> Optional[str]:
        """Parse amount string to standard format"""
        # Remove commas and parse
        amount_match = re.search(r'[\d,]+(?:\.\d+)?', text.replace(',', ''))
        if amount_match:
            try:
                value = float(amount_match.group().replace(',', ''))
                return f"₹{int(value):,}"
            except ValueError:
                pass
        return None
    
    def _empty_entities(self) -> Dict[str, Any]:
        """Return empty entities dictionary"""
        return {
            "policy_number": None,
            "insured_person": None,
            "start_date": None,
            "expiry_date": None,
            "sum_insured": None,
            "premium": None,
            "policy_type": "General",
            "tenure": None,
        }


# Singleton instance
nlp_processor = NLPProcessor()


def extract_entities(text: str) -> Dict[str, Any]:
    """
    Convenience function for entity extraction.
    
    Args:
        text: Input text from policy document
        
    Returns:
        Dictionary containing extracted entities
    """
    return nlp_processor.extract_entities(text)