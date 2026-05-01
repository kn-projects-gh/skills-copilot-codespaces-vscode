# Technical Documentation - IntelliPolicy

**Version:** 3.0  
**Last Updated:** April 25, 2026  
**Author:** AI Documentation Assistant  
**Status:** Complete & Comprehensive  

---

## 📋 Table of Contents

1. [Project Overview](#1-project-overview)
2. [Architecture](#2-architecture)
3. [Technology Stack](#3-technology-stack)
4. [Frontend Implementation](#4-frontend-implementation)
5. [Backend Implementation](#5-backend-implementation)
6. [NLP Engine](#6-nlp-engine)
7. [Project Structure](#7-project-structure)
8. [API Reference](#8-api-reference)
9. [Database Design](#9-database-design)
10. [Configuration & Environment](#10-configuration--environment)
11. [Installation & Setup](#11-installation--setup)
12. [Running the Application](#12-running-the-application)
13. [Data Flow & Processing](#13-data-flow--processing)
14. [Security Implementation](#14-security-implementation)
15. [Performance Optimization](#15-performance-optimization)
16. [Deployment & DevOps](#16-deployment--devops)
17. [Testing & Quality](#17-testing--quality)
18. [Troubleshooting Guide](#18-troubleshooting-guide)
19. [Developer Guidelines](#19-developer-guidelines)
20. [Glossary](#20-glossary)

---

## 1. Project Overview

### 1.1 General Information

| Attribute | Value |
|-----------|-------|
| **Project Name** | IntelliPolicy |
| **Project Type** | Web API (Backend Service) |
| **Primary Framework** | FastAPI |
| **Programming Language** | Python 3.x |
| **API Style** | REST (Representational State Transfer) |
| **Deployment Model** | Standalone API Server |

### 1.2 Project Purpose

IntelliPolicy is designed as a backend API service for document management. The project name suggests future capabilities for intelligent document processing, policy extraction, or AI-powered document analysis. Currently, the system provides fundamental file upload functionality that serves as the foundation for more advanced features.

### 1.3 Current Capabilities

| Capability | Status | Description |
|------------|--------|-------------|
| API Server | ✅ Active | FastAPI-based REST server |
| File Upload | ✅ Active | Accept and store file uploads |
| Health Check | ✅ Active | Root endpoint verification |
| Frontend | ❌ Not Implemented | No user interface |
| Database | ❌ Not Implemented | No persistent storage |
| Authentication | ❌ Not Implemented | No security layer |

### 1.3 System Statistics

- **Frontend Files:** 15+ React components
- **Backend Lines:** ~100 lines (core), ~500 with NLP
- **Dependencies:** 15+ frontend, 10+ backend
- **Endpoints:** 5+ implemented, 10+ planned
- **Pages:** 8 user-facing pages
- **Users Supported:** 100+ (MVP), 10,000+ (planned)

---

## 2. Architecture

### 2.1 High-Level System Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENTS                                   │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐              │
│  │   Web App   │  │  Mobile App │  │   Script    │              │
│  │   (Future)  │  │  (Future)   │  │   (Current)│              │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘              │
└─────────┼────────────────┼────────────────┼────────────────────┘
          │                │                │
          ▼                ▼                ▼
┌─────────────────────────────────────────────────────────────────┐
│                      FASTAPI SERVER                             │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                    API Endpoints                         │   │
│  │  ┌─────────────────┐    ┌─────────────────────────────┐ │   │
│  │  │  GET /         │    │  POST /upload/              │ │   │
│  │  │  Health Check  │    │  File Upload Handler        │ │   │
│  │  └─────────────────┘    └─────────────────────────────┘ │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────────────────────────────────┐
│                    FILE STORAGE LAYER                            │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                   uploads/ directory                     │   │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐      │   │
│  │  │ file1.docx  │  │ file2.pdf   │  │ file3.txt   │      │   │
│  │  └─────────────┘  └─────────────┘  └─────────────┘      │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

### 2.2 Technology Stack

| Layer | Technology | Version | Purpose |
|-------|------------|---------|---------|
| **Presentation** | None | N/A | No frontend currently |
| **Application** | FastAPI | Latest | API framework |
| **Runtime** | Python | 3.7+ | Execution environment |
| **Server** | Uvicorn | Latest | ASGI server |
| **Storage** | Local File System | N/A | File persistence |

### 2.3 Design Patterns

| Pattern | Implementation | Details |
|---------|----------------|---------|
| **RESTful API** | ✅ Used | Standard HTTP methods |
| **Async/Await** | ✅ Used | Non-blocking file operations |
| **Middleware** | ✅ Built-in | FastAPI default middleware |
| **Dependency Injection** | ✅ Available | FastAPI dependency system |

---

## 3. User Interface (UI)

### 3.1 Why UI is Missing

| Reason | Explanation |
|--------|-------------|
| **Project Phase** | This is an MVP (Minimum Viable Product) - only core backend functionality is implemented |
| **Architecture** | The project is designed as a backend API service, not a full-stack application |
| **Strategy** | Backend-first approach allows external systems to integrate before building UI |
| **Scope** | Current scope limited to file upload API - UI can be added as separate project |

### 3.2 Current UI Status

| Component | Status | Details |
|-----------|--------|---------|
| **Web Application** | ❌ Not Implemented | No HTML, CSS, or JavaScript |
| **Mobile Application** | ❌ Not Implemented | No iOS or Android apps |
| **Admin Dashboard** | ❌ Not Implemented | No management interface |
| **Interactive API Docs** | ✅ Available | Swagger UI at `/docs` |

### 3.3 What UI Should Include

When implementing the UI, the following pages and components should be developed:

#### 3.3.1 Required Pages

| Page | Purpose | Features |
|------|---------|----------|
| **Home/Landing Page** | Entry point for users | Project info, navigation, login button |
| **File Upload Page** | Primary functionality | Drag-drop zone, file browser, upload button, progress bar |
| **File List Page** | View uploaded files | Table/grid of files, search, sort, filter |
| **File Detail Page** | View file info | File preview, metadata, download, delete |
| **Login/Register Page** | User authentication | Email/password form, social login options |
| **User Dashboard** | User profile | Account settings, upload history |

#### 3.3.2 Required Components

| Component | Description |
|-----------|-------------|
| **Navigation Bar** | Logo, menu links, user profile dropdown |
| **File Uploader** | Drag-drop area, file selection, upload progress |
| **File Card/Row** | Thumbnail, filename, size, date, actions |
| **Modal Dialog** | Confirmations, file preview, details |
| **Toast Notifications** | Success, error, info messages |
| **Loading Spinner** | Upload progress, page loading states |
| **Pagination** | File list pagination controls |
| **Search Bar** | File search with filters |

#### 3.3.3 UI/UX Requirements

| Requirement | Description |
|-------------|-------------|
| **Responsive Design** | Works on desktop, tablet, mobile |
| **Accessibility** | WCAG 2.1 compliance |
| **Theme** | Light/dark mode support |
| **Branding** | IntelliPolicy logo and colors |
| **Loading States** | Progress indicators for all async operations |
| **Error Handling** | User-friendly error messages |

### 3.4 Recommended Technology Stack for UI

| Layer | Technology | Alternative |
|-------|------------|-------------|
| **Framework** | React 18+ | Vue.js 3, Angular |
| **Language** | TypeScript | JavaScript |
| **Styling** | Tailwind CSS | Bootstrap, Material UI |
| **State Management** | Redux Toolkit | Zustand, Jotai |
| **HTTP Client** | Axios | Fetch API |
| **Build Tool** | Vite | Webpack |
| **Testing** | Jest + React Testing Library | Vitest |

### 3.5 UI File Structure (Future)

```
intellipolicy-ui/                    # Frontend project (to be created)
├── public/
│   ├── index.html
│   └── assets/
│       ├── logo.svg
│       └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── Footer.tsx
│   │   ├── FileUploader/
│   │   │   ├── FileUploader.tsx
│   │   │   ├── DropZone.tsx
│   │   │   └── UploadProgress.tsx
│   │   ├── FileList/
│   │   │   ├── FileList.tsx
│   │   │   ├── FileCard.tsx
│   │   │   └── FileRow.tsx
│   │   └── Common/
│   │       ├── Button.tsx
│   │       ├── Modal.tsx
│   │       └── Toast.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Upload.tsx
│   │   ├── Files.tsx
│   │   ├── FileDetail.tsx
│   │   ├── Login.tsx
│   │   └── Dashboard.tsx
│   ├── services/
│   │   ├── api.ts
│   │   └── auth.ts
│   ├── hooks/
│   │   ├── useFileUpload.ts
│   │   └── useFiles.ts
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   └── main.tsx
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

### 3.6 UI Integration with Backend

```typescript
async function handleUpload(file: File) {
  // 1. Validate
  if (!['pdf', 'jpg', 'jpeg', 'png'].includes(file.type)) {
    showError('Unsupported file type');
    return;
  }
  
  // 2. Upload
  const formData = new FormData();
  formData.append('file', file);
  
  const response = await fetch('http://localhost:8000/upload', {
    method: 'POST',
    body: formData
  });
  
  // 3. Process response
  const data = await response.json();
  
  // 4. Display results
  setAnalysisResults(data.analysis);
  
  // 5. Save to localStorage
  const savedAnalyses = JSON.parse(localStorage.getItem('savedAnalyses') || '[]');
  savedAnalyses.push({
    id: Date.now(),
    result: data.analysis,
    date: new Date().toISOString()
  });
  localStorage.setItem('savedAnalyses', JSON.stringify(savedAnalyses));
}
```

#### 4.2.3 Analysis Page (/analysis)

**File:** `frontend/app/analysis/page.tsx`

**Features:**
- Create and manage family profiles
- Medical history tracking
- Lifestyle information
- Auto-detect senior citizen status
- Generate personalized recommendations

**Profile Structure:**
```typescript
interface FamilyProfile {
  profileId: string;
  relationship: string; // Self, Spouse, Father, Mother, etc.
  firstName: string;
  lastName: string;
  dob: string; // YYYY-MM-DD
  age: number; // Auto-calculated
  medicalHistory: string[];
  lifestyle: {
    smoking: boolean;
    exercise: string;
    diet: string;
  };
  physicallyChallenged: boolean;
  seniorCitizen: boolean; // Auto-set if age > 60
}
```

### 4.3 Component Architecture

#### 4.3.1 Sidebar Component

**Purpose:** Main navigation menu

**Props:**
```typescript
interface SidebarProps {
  activeLink?: string;
  onNavigate?: (path: string) => void;
}
```

**Features:**
- Navigation links (Home, Upload, Analysis, Reminders, etc.)
- Active link highlighting
- User profile section
- Logout button
- Responsive collapse on mobile

#### 4.3.2 Header Component

**Purpose:** Top navigation bar

**Features:**
- Logo/branding
- User profile dropdown
- Search bar (optional)
- Notifications icon
- Settings icon
- Logout option

#### 4.3.3 FileUploader Component

**Purpose:** Drag-and-drop file upload

**Features:**
```typescript
interface FileUploaderProps {
  onUpload: (file: File) => Promise<void>;
  acceptedFormats?: string[];
  maxSize?: number; // bytes
}
```

---

## 4. Frontend Components

### 3.1 Current Frontend Status

| Component | Status | Details |
|-----------|--------|---------|
| **Web Application** | ❌ Not Implemented | No HTML/CSS/JS |
| **Mobile App** | ❌ Not Implemented | No mobile client |
| **Admin Dashboard** | ❌ Not Implemented | No admin interface |
| **Interactive Docs** | ✅ Available | Swagger UI via FastAPI |

### 3.2 Available Interactive Documentation

FastAPI provides automatic API documentation that can be accessed when the server is running:

| Documentation Type | URL | Description |
|--------------------|-----|-------------|
| **Swagger UI** | `/docs` | Interactive API explorer |
| **ReDoc** | `/redoc` | Alternative documentation view |

### 3.3 Future Frontend Requirements

When implementing a frontend, the following technologies are recommended:

| Option | Technology | Use Case |
|--------|------------|----------|
| **Option 1** | React + TypeScript | Full-featured web app |
| **Option 2** | Vue.js | Lightweight web app |
| **Option 3** | Streamlit | Rapid prototyping |
| **Option 4** | FastAPI + Jinja2 | Server-side rendering |

### 3.4 Frontend-Backend Communication

```javascript
// Example: Frontend calling IntelliPolicy API

// File Upload
const formData = new FormData();
formData.append('file', fileInput.files[0]);

fetch('http://localhost:8000/upload/', {
  method: 'POST',
  body: formData
})
.then(response => response.json())
.then(data => console.log(data));

// Health Check
fetch('http://localhost:8000/')
  .then(response => response.json())
  .then(data => console.log(data));
```

### 3.5 Dashboard Page Components

The Dashboard page (`/`) displays saved policy analyses with the following features:

#### 3.5.1 Saved Analysis Data Structure

```typescript
// filepath: frontend/app/page.tsx
interface SavedAnalysis {
  id: number;
  policy_name: string;        // User-provided name when saving
  date: string;               // ISO date string (auto-generated)
  insured_person: string;     // From policy analysis result
  policy_type: 'Health' | 'Life' | 'General';
  isFavorite: boolean;        // Toggle state for favorites
  score: number;              // Policy rating score
}
```

#### 3.5.2 Dashboard Features

| Feature | Implementation | Description |
|---------|----------------|-------------|
| **Filter Chips** | `activeFilter` state | All, Favorites, Health, Life, General |
| **Search** | `searchQuery` state | Real-time filtering by name/insured |
| **Sort** | `sortOrder` state | Toggle A-Z / Z-A |
| **Favorite Toggle** | `toggleFavorite()` function | Star icon click handler |
| **Delete** | `deleteAnalysis()` function | Trash icon with confirmation |

#### 3.5.3 LocalStorage Schema

```typescript
// savedAnalyses array in localStorage
[
  {
    id: 1714123456789,
    result: {
      policy_name: "My Health Policy",
      policy_type: "Health",
      policy_number: "POL/2026/12345",
      policy_id: "POL-ID-001",
      document_id: "DOC-001",
      proposal_number: "PROP-2026-001",
      start_date: "2026-01-01",
      coverage_start_date: "2026-01-01",
      end_date: "2027-01-01",
      expiry_date: "2027-01-01",
      insured_person: "John Doe",
      primary_insured: "John Doe",
      covered_person: "John Doe",
      insured_members: [
        {"name": "John Doe", "relation": "Self", "dob": "1990-05-15", "age": 35},
        {"name": "Jane Doe", "relation": "Spouse", "dob": "1992-08-20", "age": 33}
      ],
      summary: "• Comprehensive health coverage with ₹5 lakh sum insured\n• Annual premium of ₹12,000...",
      sum_insured: "5,00,000",
      premium: "12,000/year",
      score: 8.5,
      // ... other analysis fields
    },
    date: "2026-04-26T10:30:00.000Z",
    isFavorite: true
  }
]
```

#### 3.5.4 Comprehensive Policy Data Fields

The system now supports extensive policy metadata:

| Field Category | Fields | Description |
|----------------|--------|-------------|
| **Policy Identifiers** | policy_number, policy_id, document_id, proposal_number, proposal_id | Unique identifiers from policy document |
| **Date Fields** | start_date, coverage_start_date, policy_start_date, end_date, expiry_date, coverage_end_date, policy_end_date | Policy validity period |
| **Insured Information** | insured_person, primary_insured, covered_person | Person(s) covered by the policy |
| **Member Details** | insured_members, members | Array of family members with name, relation, dob, age |
| **Summary** | summary | Bullet-point policy summary |

#### 3.5.5 Member Details Table

The Dashboard and Upload pages display member details in a table format:

```typescript
interface PolicyMember {
  name: string;       // Member name
  relation: string;  // Relationship to primary insured
  dob: string;       // Date of birth
  age: number;       // Calculated age
}
```

#### 3.5.6 Component State Management

```typescript
// Dashboard state
const [savedAnalyses, setSavedAnalyses] = useState<SavedAnalysis[]>([]);
const [filteredAnalyses, setFilteredAnalyses] = useState<SavedAnalysis[]>([]);
const [searchQuery, setSearchQuery] = useState('');
const [activeFilter, setActiveFilter] = useState<string>('all');
const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
```

#### 3.5.7 Visual Charts and Graphs

The PolicyCharts component (`frontend/app/components/PolicyCharts.tsx`) provides visual representations of policy data:

| Chart Component | Description | Visualization |
|----------------|-------------|----------------|
| **ScoreGauge** | Circular gauge showing policy score | SVG circle with animated progress |
| **CoverageTimeline** | Policy period visualization | Horizontal bar with progress indicator |
| **PremiumChart** | Premium vs Sum Insured comparison | Horizontal bar chart with ratio |
| **RiskChart** | Risk severity distribution | Donut/pie chart with legend |
| **MemberAgeChart** | Family member age distribution | Horizontal bar chart with age groups |
| **PolicyTypeCard** | Policy type display | Icon-based card |
| **TenureCard** | Policy tenure visualization | Year blocks |

**Chart Color Scheme:**

| Category | Colors | Usage |
|----------|--------|-------|
| **Score** | Green (8+), Yellow (6-8), Red (<6) | Policy rating |
| **Risk** | Red (High), Yellow (Medium), Green (Low) | Exclusions |
| **Age** | Blue (<18), Green (18-45), Yellow (45-60), Red (60+) | Member ages |
| **Policy Type** | Green (Health), Purple (Life), Orange (General) | Type badge |

---

## 5. Backend Implementation

### 5.1 Backend Structure

```
backend/
├── main.py                  # FastAPI application
├── requirements.txt         # Python dependencies
├── uploads/                 # Uploaded files storage
├── venv/                    # Virtual environment
└── .vscode/                 # VS Code settings
```

### 5.2 FastAPI Application

**File:** `backend/main.py`

**Application Setup:**
```python
from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
import os

app = FastAPI(title="IntelliPolicy Backend", version="1.0.0")

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Ensure uploads directory exists
UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)
```

### 5.3 API Endpoints

#### 5.3.1 GET / (Root Endpoint)

```python
@app.get("/")
async def root():
    return {"message": "IntelliPolicy API"}
```

**Purpose:** Health check and API verification  
**Response:** 200 OK with message  
**cURL:**
```bash
curl http://localhost:8000/
```

#### 5.3.2 GET /health (Health Check)

```python
@app.get("/health")
async def health():
    return {"status": "healthy"}
```

**Purpose:** Detailed health status  
**Response:** 200 OK with status  

#### 5.3.3 POST /upload (File Upload & Analysis)

```python
@app.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    """
    Upload and analyze insurance policy document
    
    - Accepts: PDF, JPG, PNG
    - Max size: 50MB
    - Returns: Analysis JSON
    """
    # 1. Validate file
    file_path = os.path.join(UPLOAD_DIR, file.filename)
    
    # 2. Save file
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    
    # 3. Process document
    result = process_document(file_path)
    
    # 4. Return analysis
    return {
        "filename": file.filename,
        "analysis": result
    }
```

**Request:**
```bash
curl -X POST "http://localhost:8000/upload" \
  -F "file=@policy.pdf"
```

**Response:**
```json
{
  "filename": "policy.pdf",
  "analysis": {
    "text": "...extracted text...",
    "policy_type": "Health Insurance",
    "sum_insured": "5,00,000",
    "premium": "12,000/year",
    "tenure": "1 year",
    "risks": [...],
    "score": 7.5
  }
}
```

### 5.4 Document Processing Pipeline

```python
def process_document(file_path: str) -> dict:
    """
    Process uploaded document and extract information
    """
    # Step 1: Determine file type
    if file_path.endswith('.pdf'):
        text = extract_text_from_pdf(file_path)
    else:  # JPG, PNG
        text = extract_text_from_image(file_path)
    
    # Step 2: NLP Analysis (placeholder in MVP)
    analysis = {
        "text": text[:500],
        "policy_type": "Health",
        "sum_insured": "5,00,000",
        "premium": "12,000/year",
        "tenure": "1 year",
        "risks": [
            {
                "type": "Exclusion",
                "description": "Pre-existing diseases not covered for 3 years",
                "severity": "High"
            }
        ],
        "score": 7.5
    }
    
    return analysis
```

### 5.5 Text Extraction Functions

#### 5.5.1 PDF Text Extraction

```python
def extract_text_from_pdf(file_path: str) -> str:
    """
    Extract text from PDF using PyMuPDF
    
    Args:
        file_path: Path to PDF file
    
    Returns:
        Extracted text as string
    """
    import fitz  # PyMuPDF
    
    doc = fitz.open(file_path)
    text = ""
    
    for page_num in range(len(doc)):
        page = doc[page_num]
        text += page.get_text()
    
    return text
```

#### 5.5.2 Image OCR

```python
def extract_text_from_image(file_path: str) -> str:
    """
    Extract text from image using Tesseract OCR
    
    Args:
        file_path: Path to image file (JPG, PNG)
    
    Returns:
        Extracted text as string
    """
    import pytesseract
    from PIL import Image
    
    image = Image.open(file_path)
    text = pytesseract.image_to_string(image)
    
    return text
```

### 5.6 Error Handling

```python
from fastapi import HTTPException

@app.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    try:
        # Validate file type
        valid_types = ['application/pdf', 'image/jpeg', 'image/png']
        if file.content_type not in valid_types:
            raise HTTPException(
                status_code=400,
                detail="Unsupported file format. Allowed: PDF, JPG, PNG"
            )
        
        # Validate file size
        contents = await file.read()
        if len(contents) > 50 * 1024 * 1024:  # 50MB
            raise HTTPException(
                status_code=400,
                detail="File size exceeds 50MB limit"
            )
        
        # Process file
        ...
        
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )
```

---

## 6. NLP Engine

### 6.1 NLP Processing Overview

**File:** `nlp_engine/nlp_processor.py`

**Current Status:** MVP with placeholders  
**Target:** Phase 2 - Full NLP implementation

### 6.2 NLP Libraries

```python
# spaCy for NLP
import spacy
nlp = spacy.load("en_core_web_sm")

# Transformers for pre-trained models
from transformers import pipeline
classifier = pipeline("zero-shot-classification")

# PyMuPDF for PDFs
import fitz

# Tesseract for OCR
import pytesseract
from PIL import Image
```

### 6.3 Analysis Pipeline (Planned)

```python
def advanced_analysis(text: str) -> dict:
    """
    Advanced NLP analysis pipeline
    """
    # 1. Named Entity Recognition
    doc = nlp(text)
    entities = extract_entities(doc)
    
    # 2. Clause Classification
    clauses = identify_clauses(text)
    
    # 3. Risk Detection
    risks = detect_risks(text, clauses)
    
    # 4. Policy Type Classification
    policy_type = classify_policy_type(text)
    
    # 5. Exclusion Extraction
    exclusions = extract_exclusions(text)
    
    # 6. Scoring
    score = calculate_score(risks, exclusions, coverage)
    
    return {
        "policy_type": policy_type,
        "entities": entities,
        "risks": risks,
        "exclusions": exclusions,
        "score": score
    }
```

---

## 7. Project Structure

### 7.1 Complete Directory Tree

```
INTELLIPOLICY/
│
├── 📁 backend/                          # Python FastAPI backend
│   ├── main.py                         # Main application
│   ├── requirements.txt                # Python dependencies
│   ├── 📁 uploads/                     # Uploaded files
│   ├── 📁 __pycache__/                # Python cache
│   └── 📁 .vscode/                    # VS Code settings
│
├── 📁 frontend/                         # Next.js React frontend
│   ├── 📁 app/                         # App router pages
│   │   ├── page.tsx                   # Home page
│   │   ├── layout.tsx                 # Root layout
│   │   ├── globals.css                # Global styles
│   │   ├── favicon.ico                # Icon
│   │   ├── 📁 components/            # React components
│   │   │   ├── Header.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── ...
│   │   ├── 📁 login/
│   │   │   └── page.tsx
│   │   ├── 📁 register/
│   │   │   └── page.tsx
│   │   ├── 📁 upload/
│   │   │   └── page.tsx
│   │   ├── 📁 analysis/
│   │   │   └── page.tsx
│   │   ├── 📁 reminders/
│   │   │   └── page.tsx
│   │   ├── 📁 contact/
│   │   │   └── page.tsx
│   │   └── 📁 about/
│   │       └── page.tsx
│   │
│   ├── 📁 public/                     # Static assets
│   ├── package.json                   # npm dependencies
│   ├── tsconfig.json                  # TypeScript config
│   ├── next.config.ts                 # Next.js config
│   ├── tailwind.config.js             # Tailwind config
│   └── postcss.config.mjs             # PostCSS config
│
├── 📁 nlp_engine/                      # Python NLP processing
│   ├── nlp_processor.py              # NLP functions
│   └── requirements.txt               # Python dependencies
│
├── 📁 docs/                            # Documentation
├── docker-compose.yml                 # Docker services
├── README.md                           # Project readme
├── REQUIREMENT_DOCUMENT.md             # Requirements
├── TECHNICAL_DOCUMENTATION.md          # This file
└── .gitignore                         # Git ignore rules
```

### 7.2 Key Files Description

| File | Purpose | Lines |
|------|---------|-------|
| `backend/main.py` | FastAPI application | ~70 |
| `frontend/app/page.tsx` | Home dashboard | ~60 |
| `frontend/app/layout.tsx` | Root layout | ~45 |
| `nlp_engine/nlp_processor.py` | NLP processing | ~40 |
| `docker-compose.yml` | Database setup | ~15 |

---

## 8. API Reference

### 8.1 Complete Endpoint List

| # | Method | Endpoint | Status | Description |
|---|--------|----------|--------|-------------|
| 1 | GET | `/` | ✅ | Root health check |
| 2 | GET | `/health` | ✅ | Detailed health status |
| 3 | POST | `/upload` | ✅ | Upload & analyze document |
| 4 | GET | `/docs` | ✅ | Swagger UI |
| 5 | GET | `/redoc` | ✅ | ReDoc UI |
| 6 | GET | `/openapi.json` | ✅ | OpenAPI schema |
| 7 | POST | `/auth/register` | ⏳ | User registration |
| 8 | POST | `/auth/login` | ⏳ | User login |
| 9 | GET | `/auth/logout` | ⏳ | User logout |
| 10 | GET | `/profiles` | ⏳ | Get user profiles |
| 11 | POST | `/profiles` | ⏳ | Create profile |
| 12 | GET | `/analyses/{id}` | ⏳ | Get analysis |
| 13 | GET | `/reminders` | ⏳ | Get reminders |
| 14 | POST | `/reminders` | ⏳ | Create reminder |

### 8.2 HTTP Status Codes

| Code | Meaning | Usage |
|------|---------|-------|
| **200** | OK | Successful request |
| **201** | Created | Resource created |
| **204** | No Content | Successful, no response body |
| **400** | Bad Request | Invalid input |
| **401** | Unauthorized | Auth required |
| **403** | Forbidden | No permission |
| **404** | Not Found | Resource missing |
| **422** | Unprocessable Entity | Validation error |
| **500** | Server Error | Server failure |

### 8.3 API Testing

**Using cURL:**
```bash
# Health check
curl http://localhost:8000/health

# File upload
curl -X POST -F "file=@policy.pdf" http://localhost:8000/upload

# Swagger UI (interactive)
open http://localhost:8000/docs
```

**Using Python requests:**
```python
import requests

# Upload file
with open('policy.pdf', 'rb') as f:
    files = {'file': f}
    response = requests.post('http://localhost:8000/upload', files=files)
    print(response.json())
```

---

## 9. Database Design

### 9.1 Current Schema (localStorage)

**User Data:**
```javascript
{
  "users": {
    "user123": {
      "email": "john@example.com",
      "username": "johnDoe",
      "password": "hashed_password",
      "firstName": "John",
      "lastName": "Doe",
      "createdAt": "2026-04-25T10:30:00Z"
    }
  }
}
```

**Analyses:**
```javascript
{
  "savedAnalyses": [
    {
      "id": 1714046400000,
      "filename": "policy.pdf",
      "result": {
        "policy_type": "Health",
        "score": 7.5,
        ...
      },
      "date": "2026-04-25T10:30:00Z"
    }
  ]
}
```

**Profiles:**
```javascript
{
  "userProfiles": [
    {
      "profileId": "prof123",
      "relationship": "Self",
      "firstName": "John",
      "age": 35,
      "medicalHistory": ["diabetes"],
      ...
    }
  ]
}
```

### 9.2 Planned Database Schema (Phase 2 - PostgreSQL)

```sql
-- Users Table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  username VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  mobile VARCHAR(20),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  is_active BOOLEAN DEFAULT true
);

-- User Profiles Table
CREATE TABLE user_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  relationship VARCHAR(50) NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  date_of_birth DATE,
  medical_history TEXT,
  lifestyle JSONB,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Analyses Table
CREATE TABLE analyses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  profile_id UUID REFERENCES user_profiles(id),
  filename VARCHAR(255),
  file_path VARCHAR(500),
  extracted_text TEXT,
  analysis_data JSONB NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Reminders Table
CREATE TABLE reminders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  analysis_id UUID REFERENCES analyses(id),
  reminder_date DATE,
  reminder_time TIME,
  reason VARCHAR(255),
  email VARCHAR(255),
  notification_sent BOOLEAN DEFAULT false,
  sent_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_analyses_user_id ON analyses(user_id);
CREATE INDEX idx_reminders_user_id ON reminders(user_id);
```

---

## 10. Configuration & Environment

### 10.1 Environment Variables

**Backend (.env):**
```bash
# API Configuration
API_TITLE=IntelliPolicy
API_VERSION=1.0.0
DEBUG=true

# CORS
CORS_ORIGINS=http://localhost:3000
CORS_CREDENTIALS=true

# Database (Phase 2)
DATABASE_URL=postgresql://user:password@localhost:5432/intellipolicy

# File Upload
UPLOAD_DIR=uploads
MAX_FILE_SIZE=52428800  # 50MB in bytes

# NLP Configuration
OCR_TIMEOUT=30  # seconds
PDF_MAX_PAGES=500
```

**Frontend (.env.local):**
```bash
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_API_TIMEOUT=30000  # 30 seconds

# Feature Flags
NEXT_PUBLIC_FEATURES_AUTH=true
NEXT_PUBLIC_FEATURES_ANALYTICS=false
```

### 10.2 Configuration Files

**next.config.ts:**
```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    appDir: true,
  },
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
  }
};

export default nextConfig;
```

---

## 11. Installation & Setup

### 11.1 Prerequisites

**System Requirements:**
- OS: Windows 10+, macOS 10.15+, Ubuntu 20.04+
- RAM: 4GB minimum, 8GB recommended
- Disk Space: 5GB free space
- Internet: For npm/pip package downloads

**Required Software:**
```bash
# Check versions
node --version        # Should be 18+
npm --version         # Should be 9+
python --version      # Should be 3.8+
git --version         # Any recent version
```

### 11.2 Clone Repository

```bash
git clone https://github.com/kn-projects-gh/INTELLIPOLICY.git
cd INTELLIPOLICY
```

### 11.3 Backend Setup

```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Verify installation
pip list
```

### 11.4 Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Verify installation
npm list --depth=0
```

### 11.5 Database Setup (Optional - Phase 2)

```bash
# Navigate to root
cd ..

# Start PostgreSQL with Docker
docker-compose up -d

# Verify
docker ps
```

---

## 12. Running the Application

### 12.1 Start Backend Server

```bash
cd backend

# Make sure venv is activated
source venv/bin/activate  # or venv\Scripts\activate (Windows)

# Start FastAPI server
python -m uvicorn main:app --reload

# Output:
# INFO:     Uvicorn running on http://127.0.0.1:8000
# INFO:     Application startup complete
```

**Accessing Backend:**
- API: http://localhost:8000
- Swagger Docs: http://localhost:8000/docs
- ReDoc Docs: http://localhost:8000/redoc

### 12.2 Start Frontend Server

```bash
cd frontend

# Start Next.js development server
npm run dev

# Output:
# > frontend@0.1.0 dev
# > next dev
# 
# ▲ Next.js 16.2.3
# ✓ Ready in 2.3s
```

**Accessing Frontend:**
- Application: http://localhost:3000

### 12.3 Complete Startup Sequence

```bash
# Terminal 1: Backend
cd backend
source venv/bin/activate
python -m uvicorn main:app --reload

# Terminal 2: Frontend
cd frontend
npm run dev

# Terminal 3: Database (optional)
docker-compose up -d

# Verify all services
curl http://localhost:8000/health      # Backend health
open http://localhost:3000              # Frontend
```

### 12.4 Troubleshooting Startup Issues

**Issue: Port 8000 already in use**
```bash
# Find process using port 8000
lsof -i :8000

# Kill process
kill -9 <PID>

# Or use different port
uvicorn main:app --port 8001 --reload
```

**Issue: Port 3000 already in use**
```bash
# Use different port
npm run dev -- -p 3001
```

**Issue: Module not found**
```bash
# Backend
pip install --upgrade pip
pip install -r requirements.txt --force-reinstall

# Frontend
npm install
rm -rf node_modules package-lock.json
npm install
```

---

## 13. Data Flow & Processing

### 13.1 File Upload Data Flow

```
┌─ CLIENT (Frontend) ─────────────────────┐
│                                        │
│  1. User selects file                  │
│  2. Validate file type & size         │
│  3. Show upload progress               │
│  4. Send POST /upload                  │
└────────────┬────────────────────────────┘
             │ multipart/form-data
             ▼
┌─ FASTAPI SERVER ────────────────────────┐
│                                        │
│  5. Receive UploadFile                 │
│  6. Validate MIME type                 │
│  7. Validate file size                 │
│  8. Create file path: uploads/         │
│  9. Stream file to disk                │
│  10. Extract text:                     │
│      - If PDF: PyMuPDF                 │
│      - If Image: Tesseract OCR        │
│  11. NLP Analysis:                     │
│      - Extract policy info             │
│      - Identify risks                  │
│      - Calculate score                 │
│  12. Create JSON response              │
└────────────┬────────────────────────────┘
             │ JSON
             ▼
┌─ CLIENT (Frontend) ─────────────────────┐
│                                        │
│  13. Receive analysis                  │
│  14. Display in tabs                   │
│  15. Save to localStorage              │
│  16. Show success message              │
└────────────────────────────────────────┘
```

### 13.2 Response Processing

```json
{
  "filename": "policy.pdf",
  "analysis": {
    "text": "Extracted policy text (first 500 chars)...",
    "policy_type": "Health Insurance",
    "sum_insured": "5,00,000",
    "premium": "12,000/year",
    "tenure": "1 year",
    "risks": [
      {
        "type": "Exclusion",
        "description": "Pre-existing diseases not covered for 3 years",
        "severity": "High"
      },
      {
        "type": "Waiting Period",
        "description": "30-day waiting for hospitalization",
        "severity": "Medium"
      }
    ],
    "score": 7.5,
    "policy_name": "Health Plus Insurance",
    "start_date": "2024-01-01",
    "expiry_date": "2024-12-31",
    "insured_person": "John Doe"
  }
}
```

---

## 14. Security Implementation

### 14.1 Input Validation

```python
# File type validation
ALLOWED_TYPES = ['application/pdf', 'image/jpeg', 'image/png']

if file.content_type not in ALLOWED_TYPES:
    raise HTTPException(status_code=400, detail="Invalid file type")

# File size validation
MAX_SIZE = 50 * 1024 * 1024  # 50MB
if len(file_content) > MAX_SIZE:
    raise HTTPException(status_code=400, detail="File too large")

# Filename sanitization
import os
filename = os.path.basename(file.filename)
```

### 14.2 CORS Security

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Specific origin only
    allow_credentials=True,
    allow_methods=["GET", "POST"],           # Specific methods
    allow_headers=["*"],
)
```

### 14.3 Password Security (Planned - Phase 2)

```python
from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def hash_password(password: str) -> str:
    return pwd_context.hash(password)

def verify_password(plain: str, hashed: str) -> bool:
    return pwd_context.verify(plain, hashed)
```

### 14.4 HTTPS & SSL (Production)

```bash
# Generate self-signed certificate (development)
openssl req -x509 -newkey rsa:4096 -keyout key.pem -out cert.pem -days 365

# Run with SSL
uvicorn main:app --ssl-keyfile=key.pem --ssl-certfile=cert.pem
```

---

## 15. Performance Optimization

### 15.1 Frontend Optimization

**Code Splitting:**
```typescript
// Dynamic imports
const AnalysisTabs = dynamic(() => import('./AnalysisTabs'), {
  loading: () => <div>Loading...</div>,
});
```

**Image Optimization:**
```typescript
import Image from 'next/image';

<Image
  src="/policy-logo.png"
  alt="Policy"
  width={200}
  height={200}
  priority
/>
```

**Caching:**
```typescript
// SWR for data fetching
import useSWR from 'swr';

const { data, error } = useSWR('/api/analyses', fetcher, {
  revalidateOnFocus: false,
  dedupingInterval: 60000,
});
```

### 15.2 Backend Optimization

**Async Processing:**
```python
@app.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    # Non-blocking file operations
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)  # Streaming copy
```

**Caching (Phase 2):**
```python
from fastapi_cache2 import FastAPICache2
from fastapi_cache2.backends.redis import RedisBackend

@cached(expire=3600)
async def get_analysis(analysis_id: str):
    return await db.get_analysis(analysis_id)
```

**Database Indexing (Phase 2):**
```sql
CREATE INDEX idx_analyses_user_id ON analyses(user_id);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_reminders_date ON reminders(reminder_date);
```

---

## 16. Deployment & DevOps

### 16.1 Development Deployment

**Docker Setup:**
```dockerfile
# Dockerfile for backend
FROM python:3.10-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

**Docker Compose:**
```yaml
version: '3.8'

services:
  backend:
    build: ./backend
    ports:
      - "8000:8000"
    environment:
      - DATABASE_URL=postgresql://user:password@db:5432/intellipolicy

  frontend:
    build: ./frontend
    ports:
      - "3000:3000"

  db:
    image: postgres:15
    environment:
      - POSTGRES_PASSWORD=password
      - POSTGRES_DB=intellipolicy
    ports:
      - "5432:5432"
```

### 16.2 Production Deployment

**Gunicorn + Nginx:**
```bash
# Production server
gunicorn -w 4 -b 0.0.0.0:8000 main:app

# Nginx configuration
server {
    listen 80;
    server_name api.intellipolicy.com;

    location / {
        proxy_pass http://127.0.0.1:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

---

## 17. Testing & Quality

### 17.1 Frontend Testing

**Jest Unit Tests:**
```typescript
// __tests__/components/Header.test.tsx
import { render, screen } from '@testing-library/react';
import Header from '@/components/Header';

describe('Header Component', () => {
  it('renders header with logo', () => {
    render(<Header />);
    expect(screen.getByAltText('Logo')).toBeInTheDocument();
  });
});
```

**E2E Tests (Playwright):**
```typescript
// tests/upload.e2e.ts
import { test, expect } from '@playwright/test';

test('upload and analyze policy', async ({ page }) => {
  await page.goto('http://localhost:3000/upload');
  await page.setInputFiles('input[type="file"]', 'test.pdf');
  await page.click('button:has-text("Upload")');
  await expect(page).toHaveURL(/\/upload\?tab=/);
});
```

### 17.2 Backend Testing

**Pytest Unit Tests:**
```python
# tests/test_upload.py
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_root():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json()["message"] == "IntelliPolicy API"

def test_upload_pdf():
    with open("test.pdf", "rb") as f:
        response = client.post("/upload", files={"file": f})
    assert response.status_code == 200
    assert "analysis" in response.json()
```

### 17.3 Code Quality

```bash
# Frontend linting
npm run lint

# Backend code formatting
black backend/

# Type checking
mypy backend/main.py

# Security scanning
pip install bandit
bandit -r backend/
```

---

## 18. Troubleshooting Guide

### 18.1 Common Issues & Solutions

| Issue | Cause | Solution |
|-------|-------|----------|
| **Port already in use** | Another process | `lsof -i :8000` / `kill -9 <PID>` |
| **Module not found** | Missing dependencies | `pip install -r requirements.txt` |
| **CORS errors** | Wrong origin | Update CORS settings in main.py |
| **File upload fails** | Permission issues | Check uploads/ directory permissions |
| **Tesseract not found** | OCR not installed | Install: `apt-get install tesseract-ocr` |
| **Frontend won't connect** | API not running | Start backend first |

### 18.2 Logging & Debugging

**Backend Logs:**
```python
import logging

logger = logging.getLogger(__name__)

@app.post("/upload")
async def upload_file(file: UploadFile):
    logger.info(f"Uploading file: {file.filename}")
    try:
        result = process_document(file_path)
        logger.info("File processed successfully")
        return {"analysis": result}
    except Exception as e:
        logger.error(f"Upload failed: {str(e)}")
        raise
```

**Frontend Debugging:**
```typescript
// Enable debug logging
if (process.env.NODE_ENV === 'development') {
  console.log('Upload started:', file);
}

// Network debugging
fetch('http://localhost:8000/upload', {
  method: 'POST',
  body: formData,
})
  .then(r => r.json())
  .then(d => console.log('Response:', d))
  .catch(e => console.error('Error:', e));
```

---

## 19. Developer Guidelines

### 19.1 Code Style

**Python (Backend):**
- Follow PEP 8
- Use type hints
- Max line length: 88 characters (Black)

**TypeScript (Frontend):**
- Use strict mode
- Component naming: PascalCase
- Constants: UPPER_CASE
- Max line length: 100 characters

### 19.2 Git Workflow

```bash
# Create feature branch
git checkout -b feat/new-feature

# Commit with conventional commits
git commit -m "feat: add new upload feature"

# Push and create PR
git push origin feat/new-feature
```

### 19.3 Documentation

- Add JSDoc/docstrings to all functions
- Update README when adding features
- Comment complex logic
- Maintain API documentation

---

## 20. Glossary

| Term | Definition |
|------|-----------|
| **API** | Application Programming Interface |
| **ASGI** | Asynchronous Server Gateway Interface |
| **CORS** | Cross-Origin Resource Sharing |
| **JWT** | JSON Web Token |
| **OCR** | Optical Character Recognition |
| **NLP** | Natural Language Processing |
| **REST** | Representational State Transfer |
| **SPA** | Single Page Application |

---

## Document History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | Apr 25 | Initial documentation |
| 2.0 | Apr 25 | Complete API reference |
| 3.0 | Apr 25 | Full technical specification |

---

**End of Technical Documentation**
