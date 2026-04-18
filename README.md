# CMLRE Marine Intelligence Platform

An AI-driven unified data platform for oceanographic, fisheries, and molecular biodiversity insights across the Indian EEZ.

Built by **Divyansh Rangari**, IIIT Naya Raipur

Live demo: https://cmlre-marine.vercel.app

---

## What it does

- Unifies 3,500+ real species records from CMLRE + OBIS Indian Ocean datasets
- Integrates 698 ocean stations from NOAA World Ocean Atlas 2023
- 1,172 real eDNA sequences with k-mer sequence matching
- AI PDF digitizer — upload a scanned cruise report, get structured data out
- Natural language query engine — ask the ocean a question in plain English
- Interactive map of all survey stations across the Indian EEZ
- **Fisher's Voice** — voice input in 6 Indian languages, ocean advisory read back aloud

## Stack

- Frontend: React + Leaflet + Recharts — deployed on Vercel
- Backend: FastAPI + SQLAlchemy — deployed on Railway
- Database: PostgreSQL
- AI: Groq LLaMA 3.3 70B

## Data Sources

- CMLRE Voucher Specimens (IndOBIS)
- OBIS Indian Ocean occurrences
- NOAA World Ocean Atlas 2023
- NCBI GenBank eDNA sequences
- FAO Fisheries Statistics

## Local Setup

### Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env  # add your keys
uvicorn main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```
