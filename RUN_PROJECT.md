# IntelliPolicy - Running the Project

This guide covers how to run the IntelliPolicy full-stack application.

## Prerequisites

- Python 3.10+
- Node.js 18+
- npm

## Project Structure

```
INTELLIPOLICY/
├── backend/          # FastAPI backend (port 8000)
├── frontend/         # Next.js frontend (port 3000)
├── nlp_engine/       # NLP processing engine
├── database/         # Database files
└── docs/             # Documentation
```

## Running the Project

### Option 1: Using VS Code Tasks

Run the pre-configured tasks:
- **Run Backend** - Starts FastAPI server on port 8000
- **Run Frontend** - Starts Next.js dev server on port 3000

### Option 2: Manual Commands

**Start Backend:**
```powershell
cd n:\SRM\Project_Final_Year\INTELLIPOLICY
.venv\Scripts\python.exe -m uvicorn backend.main:app --reload --host 0.0.0.0 --port 8000
```

**Start Frontend:**
```powershell
cd n:\SRM\Project_Final_Year\INTELLIPOLICY\frontend
npm run dev
```

## Access Points

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:8000 |
| API Docs | http://localhost:8000/docs |

## Stopping the Servers

- **Backend**: Press `Ctrl+C` in the backend terminal
- **Frontend**: Press `Ctrl+C` in the frontend terminal

## Troubleshooting

### Backend Import Error
If you get `Could not import module "main"`, run from the project root:
```powershell
cd n:\SRM\Project_Final_Year\INTELLIPOLICY
python -m uvicorn backend.main:app --reload
```

### Port Already in Use
Kill processes using the ports:
```powershell
# For port 8000
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# For port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```