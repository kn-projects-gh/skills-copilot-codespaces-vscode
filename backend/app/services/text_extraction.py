"""
Text extraction service using PyMuPDF and pytesseract
"""
import os
import fitz  # PyMuPDF
from PIL import Image
import pytesseract
from typing import Optional
import logging

logger = logging.getLogger(__name__)


class TextExtractor:
    """Service for extracting text from PDF and image files"""
    
    def __init__(self):
        self.supported_formats = {'.pdf', '.jpg', '.jpeg', '.png'}
    
    def extract_text(self, file_path: str) -> str:
        """
        Extract text from a file based on its extension.
        
        Args:
            file_path: Path to the file
            
        Returns:
            Extracted text as string
        """
        if not os.path.exists(file_path):
            raise FileNotFoundError(f"File not found: {file_path}")
        
        ext = os.path.splitext(file_path)[1].lower()
        
        if ext not in self.supported_formats:
            raise ValueError(f"Unsupported file format: {ext}")
        
        try:
            if ext == '.pdf':
                return self._extract_from_pdf(file_path)
            else:
                return self._extract_from_image(file_path)
        except Exception as e:
            logger.error(f"Error extracting text from {file_path}: {str(e)}")
            raise
    
    def _extract_from_pdf(self, file_path: str) -> str:
        """
        Extract text from PDF using PyMuPDF.
        
        Args:
            file_path: Path to PDF file
            
        Returns:
            Extracted text
        """
        text_parts = []
        
        try:
            doc = fitz.open(file_path)
            
            for page_num, page in enumerate(doc):
                text = page.get_text()
                if text.strip():
                    text_parts.append(f"[Page {page_num + 1}]\n{text}")
            
            doc.close()
            
            if not text_parts:
                logger.warning(f"No text extracted from PDF: {file_path}")
                return ""
            
            return "\n\n".join(text_parts)
            
        except Exception as e:
            logger.error(f"PDF extraction error: {str(e)}")
            raise
    
    def _extract_from_image(self, file_path: str) -> str:
        """
        Extract text from image using pytesseract OCR.
        
        Args:
            file_path: Path to image file
            
        Returns:
            Extracted text
        """
        try:
            image = Image.open(file_path)
            
            # Perform OCR
            text = pytesseract.image_to_string(image)
            
            return text.strip()
            
        except Exception as e:
            logger.error(f"OCR extraction error: {str(e)}")
            raise
    
    def is_supported(self, file_path: str) -> bool:
        """Check if file format is supported"""
        ext = os.path.splitext(file_path)[1].lower()
        return ext in self.supported_formats


# Singleton instance
extractor = TextExtractor()


def extract_text(file_path: str) -> str:
    """
    Convenience function for text extraction.
    
    Args:
        file_path: Path to the file
        
    Returns:
        Extracted text as string
    """
    return extractor.extract_text(file_path)