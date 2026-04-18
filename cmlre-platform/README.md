# CMLRE Marine Intelligence Platform

AI-driven unified data platform for oceanographic, fisheries, and molecular biodiversity insights.
Built for the Smart India Hackathon — Ministry of Earth Sciences (MoES) / CMLRE.

---

## Project Structure

```
cmlre-platform/
├── backend/          FastAPI (Python) — REST API, data processing, AI integration
├── frontend/         React — dashboard, maps, visualisations
└── data/
    ├── raw/          Original downloaded files — never edit these
    │   ├── oceanography/   WOA23 CSV files (temperature, salinity, oxygen)
    │   ├── species/        OBIS / CMLRE voucher specimen CSVs
    │   ├── edna/           FASTA / FASTQ sequence files
    │   └── reports/        CMLRE PDF cruise & annual reports
    └── processed/    Cleaned files output by ingestion scripts
```

---

## Data Sources — What to Download

### 1. Species & Biodiversity (download first — easiest)
- **CMLRE Voucher Specimens (OBIS)**
  - URL: https://obis.org/dataset/31d93350-097e-456c-8e12-8af658c1107b
  - Action: Click Download → CSV
  - Save to: `data/raw/species/`
  - What it is: Real FORV Sagar Sampada cruise records 2010–2023

- **OBIS API (live, no download needed)**
  - URL: https://api.obis.org/v3/occurrence?geometry=POLYGON((60 0,100 0,100 30,60 30,60 0))&size=1000
  - What it is: 1000 Indian Ocean species occurrence records as JSON

### 2. Oceanography
- **World Ocean Atlas 2023 (NOAA)**
  - URL: https://www.ncei.noaa.gov/access/world-ocean-atlas-2023/
  - Action: Select Temperature → subset lat 0–30°N, lon 60–100°E → Download CSV
  - Save to: `data/raw/oceanography/`
  - What it is: Temperature, salinity, dissolved oxygen at depth levels

- **INCOIS Live Access Server**
  - URL: https://las.incois.gov.in
  - What it is: SST, chlorophyll-a for Indian Ocean (satellite-derived)

- **Copernicus Marine Service** (free account needed)
  - URL: https://data.marine.copernicus.eu
  - What it is: Best quality daily Indian Ocean reanalysis data

### 3. eDNA / Molecular
- **NCBI GenBank**
  - URL: https://www.ncbi.nlm.nih.gov/genbank/
  - Action: Search "Indian Ocean fish COI" → Send to File → FASTA
  - Save to: `data/raw/edna/`

- **BOLD Systems**
  - URL: https://www.boldsystems.org
  - Action: Search by Indian Ocean taxa → Download barcode sequences
  - Save to: `data/raw/edna/`

### 4. Ghost Data (PDFs for digitization demo)
- **CMLRE Annual Reports**
  - URL: https://cmlre.res.in
  - Action: Download any annual report PDF
  - Save to: `data/raw/reports/`

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Python 3.11, FastAPI, SQLAlchemy |
| Database | PostgreSQL + PostGIS |
| AI | Claude API (claude-sonnet-4-6) |
| Frontend | React 18, Recharts, Leaflet.js |
| Deployment | Railway (backend) + Vercel (frontend) |

---

## Setup Instructions (Day 1)

### Prerequisites
- Python 3.11+
- Node.js 18+
- PostgreSQL 15+
- Git

### Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
pip install -r requirements.txt
cp .env.example .env         # fill in your DB credentials + Claude API key
uvicorn main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

---

## Week Roadmap

| Day | Focus |
|-----|-------|
| 1 | Project skeleton, DB schema, sample data loaded |
| 2 | Core REST APIs, CSV/PDF upload endpoints |
| 3 | PDF digitization feature (Claude API → structured records) |
| 4 | Map + charts, oceanography module |
| 5 | NL query engine, policy brief generator, eDNA portal |
| 6 | Polish, sample data, fix broken flows |
| 7 | Deploy, demo script, backup video |

---

## Key Concept

> "We didn't build a dashboard. We built a memory."

This platform resurrects 30 years of ghost data locked in paper cruise reports,
unifies five scientific data types that have never shared a tool,
and lets scientists ask the ocean questions that span decades.

---

## Team
- Hackathon: Smart India Hackathon
- Problem Statement ID: 25041
- Organisation: Ministry of Earth Sciences (MoES) / CMLRE
