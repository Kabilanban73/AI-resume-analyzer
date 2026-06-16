# AI Resume Analyzer

AI Resume Analyzer is a modern, high-fidelity full-stack application designed to parse, score, and match candidate resumes (PDF format) against job listings. It features an interactive dark glassmorphic web dashboard, real-time Applicant Tracking System (ATS) audits, and intelligent critiques powered by Google Gemini and OpenAI.

---

## Key Features

- **Document Parsing**: Instantly extracts and cleans layout text from PDF resumes.
- **Cognitive Critiques**: Computes overall ATS score and highlights structural areas for improvement.
- **Skill-Gap Analysis**: Detects key technological and soft skills missing relative to the targeted job descriptions.
- **Up-skilling Pathways**: Recommends online course resources and certifications for any identified skill gaps.
- **Machine Learning Domain Inference**: Trains standard Logistic Regression classifiers to automatically infer career categories (e.g. Data Science, Software Engineering) based on candidate skill tags.
- **Beautiful Glassmorphic UI**: Powered by visual obsidian overlays, neon radial indicators, responsive card designs, and CSS gauges.

---

## Directory Structure

```
AI-Resume-Analyzer/
├── backend/
│   ├── app.py                # Main Flask Entrypoint (Serves Backend APIs and Frontend Pages)
│   ├── config.py             # Configures secret keys, uploads folder, and file limits
│   ├── requirements.txt      # Python dependencies (Flask, pypdf, scikit-learn, google-genai)
│   ├── .env                  # Stores API keys (Gemini / OpenAI)
│   ├── .gitignore            # Ignores database files, node_modules, and env profiles
│   ├── database/
│   │   ├── db.py             # Handles SQLite connections and initialization
│   │   ├── models.py         # Defines User, Resume, Job, and Analysis record models
│   │   └── schema.sql        # Database tables setup schema
│   ├── routes/
│   │   ├── auth.py           # Registration & login APIs
│   │   ├── resume.py         # Document upload & listing APIs
│   │   ├── jobs.py           # Job post lists & retrieval APIs
│   │   ├── analysis.py       # Main ATS calculation and feedback APIs
│   │   └── dashboard.py      # Aggregated user scan statistics
│   ├── services/
│   │   ├── pdf_service.py    # Extracts text from uploaded PDF
│   │   ├── ats_service.py    # Scores formatting, structure, and length density
│   │   ├── openai_service.py # Fetches AI feedback from Gemini/OpenAI (with rule fallback)
│   │   ├── embedding_service.py # Vectorizes text using TF-IDF
│   │   ├── similarity_service.py # Calculates cosine similarities
│   │   ├── skills_extractor.py # Parses text against common skills dictionaries
│   │   └── recommendation_service.py # Matches jobs and maps certification resources
│   └── uploads/              # Storage path for uploaded resumes
│
├── frontend/
│   ├── index.html            # Public landing page
│   ├── login.html            # Secure user login portal
│   ├── register.html         # User sign-up page
│   ├── dashboard.html        # Candidate statistics and scan histories
│   ├── upload.html           # File upload and job targets page
│   ├── analysis.html         # Score indicators and AI critiques view page
│   ├── css/
│   │   └── style.css         # Glassmorphic premium stylesheet
│   └── js/
│       └── main.js           # UI logic, fetch APIs, and dynamic charts
│
├── ml/
│   ├── train_model.py        # Model training controller script
│   ├── skills_dataset.csv    # Custom training dataset for categories classification
│   ├── embeddings.py         # Wrapper for vector embeddings CLI check
│   ├── similarity.py         # Wrapper for cosine similarity checks
│   └── ats_model.pkl         # Serialized classification pipeline
│
└── README.md
```

---

## Quick Start Guide

### 1. Prerequisites
Ensure you have **Python 3.8+** installed.

### 2. Install Dependencies
Open your terminal and run:
```bash
pip install -r backend/requirements.txt
```

### 3. API Key Configuration
Create a `.env` file in the `backend/` directory (or use the template `backend/.env` provided). Adding a key enables the rich cognitive insights:
```env
# Google Gemini API key (recommended)
GEMINI_API_KEY=AIzaSyYourGeminiApiKeyHere

# OpenAI API key (optional fallback)
OPENAI_API_KEY=sk-proj-YourOpenAiKeyHere
```
*Note: If no API key is specified, the application will automatically fall back to its internal Rule-Based Semantic Inference Engine, meaning the app runs immediately without setup.*

### 4. Train the ML Classification Model (Optional)
To generate the serialized career categorizer model:
```bash
python ml/train_model.py
```
This script creates `ml/ats_model.pkl`.

### 5. Launch the Application
Start the Flask local development server:
```bash
python backend/app.py
```
Once launched, open your web browser and navigate to:
**[http://localhost:5000](http://localhost:5000)**

---

## Tech Stack

- **Backend**: Flask, Werkzeug, SQLite
- **AI Integrations**: Gemini API (google-generativeai), OpenAI API
- **Machine Learning**: Scikit-Learn (TF-IDF Vectorizer & Logistic Regression)
- **Frontend**: Vanilla HTML5, Modern CSS3 (Obsidian Backdrop, Glassmorphism, CSS Gauges), Vanilla Javascript (ES6 Fetch APIs)
