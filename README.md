# IntelliPolicy: AI-Powered Insurance Policy Document Analyzer

## 📌 Project Overview

IntelliPolicy is an AI-driven software system designed to simplify and analyze complex insurance policy documents. Insurance policies are often lengthy and filled with technical jargon, making them difficult for consumers to interpret.

This system leverages Natural Language Processing (NLP), rule-based logic, and machine learning techniques to:

* Extract and analyze policy documents (PDF/Image)
* Generate concise summaries
* Identify risks, exclusions, and missing clauses
* Provide a rating score
* Suggest actionable recommendations

## 🏗️ System Architecture

### Frontend
- **Framework:** Next.js 16.2.3 with React 19.2.4
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4.x
- **Port:** 3000

### Backend
- **Framework:** FastAPI 0.115.0
- **Language:** Python 3.x
- **Server:** Uvicorn 0.30.6
- **Port:** 8000

### AI / NLP Layer
- **NLP:** spaCy (en_core_web_sm)
- **PDF Processing:** PyMuPDF (fitz)
- **OCR:** pytesseract
- **Image Processing:** Pillow

### Database
- **Database:** PostgreSQL
- **ORM:** SQLAlchemy 2.0
- **Authentication:** JWT (python-jose)
- **Password Hashing:** passlib/bcrypt

### Modular Backend Structure
```
backend/
├── main.py                 # Application entry point
├── database.py            # SQLAlchemy configuration
├── requirements.txt       # Python dependencies
├── app/
│   ├── models/            # Database models (User, Policy, AnalysisResult)
│   ├── schemas/           # Pydantic validation schemas
│   ├── services/          # Business logic services
│   │   ├── text_extraction.py    # PDF/Image text extraction
│   │   ├── nlp_processing.py      # Entity extraction with spaCy
│   │   ├── clause_detection.py    # Risk & benefit detection
│   │   ├── scoring_engine.py     # Policy score calculation
│   │   ├── summary_generation.py # AI summary generation
│   │   └── auth_service.py       # JWT authentication
│   └── routers/           # API endpoints
│       ├── auth.py       # Authentication endpoints
│       └── policies.py   # Policy management endpoints
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Python 3.8+
- PostgreSQL 14+
- Docker (optional, for database)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd IntelliPolicy
   ```

2. **Install frontend dependencies:**
   ```bash
   cd frontend
   npm install
   ```

3. **Install backend dependencies:**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

4. **Download spaCy model:**
   ```bash
   python -m spacy download en_core_web_sm
   ```

5. **Start PostgreSQL (optional):**
   ```bash
   docker-compose up -d
   ```

### Running the Application

1. **Start the backend:**
   ```bash
   cd backend
   uvicorn main:app --reload --port 8000
   ```
   Or use the virtual environment:
   ```bash
   .venv\Scripts\python.exe main.py
   ```

2. **Start the frontend (new terminal):**
   ```bash
   cd frontend
   npm run dev
   ```

3. **Open http://localhost:3000**

## 📊 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | User login |
| GET | `/api/auth/me` | Get current user |

### Policies
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/policies/upload` | Upload and analyze policy |
| GET | `/api/policies/` | List all policies |
| GET | `/api/policies/{id}` | Get policy details |
| GET | `/api/policies/{id}/analysis` | Get analysis result |

### Health
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Root endpoint |
| GET | `/health` | Health check |

## 🧩 Core Modules

### Frontend Components
- **Header:** Navigation and user menu
- **Sidebar:** Page navigation
- **PolicyCharts:** Visual charts for policy data (ScoreGauge, CoverageTimeline, PremiumChart, RiskChart, MemberAgeChart)
- **Dashboard:** Saved analyses with filter, search, sort

### Backend Services
| Service | Description |
|---------|-------------|
| Text Extraction | Extract text from PDF and image files using PyMuPDF and Tesseract OCR |
| NLP Processing | Entity extraction using spaCy with rule-based fallback |
| Clause Detection | Detect 12 risk types and 8 benefit types from policy text |
| Scoring Engine | Calculate policy score (0-10) based on risks and benefits |
| Summary Generation | Generate bullet-point summaries from analysis |
| Auth Service | JWT-based authentication with password hashing |

### Database Models
| Model | Description |
|-------|-------------|
| User | User accounts with hashed passwords |
| Policy | Uploaded policy documents and metadata |
| AnalysisResult | Analysis results linked to policies |

## 🔐 Security Features

- JWT token-based authentication
- Password hashing with bcrypt
- CORS configuration for frontend access
- Input validation with Pydantic schemas

## 📈 Future Enhancements

- Multi-language support
- Policy comparison engine
- Integration with insurance providers
- Mobile application
- Advanced NLP with transformer models
- Real-time policy alerts

## 📄 License

MIT License