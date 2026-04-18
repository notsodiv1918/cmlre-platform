from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app import models
from groq import Groq
import os
import json
import pdfplumber
import io

router = APIRouter(prefix="/api/ingest", tags=["ingest"])

client = Groq(api_key=os.getenv("GROQ_API_KEY"))


@router.post("/pdf")
async def ingest_pdf(
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files accepted")

    contents = await file.read()

    report = models.DigitiizedReport(
        original_filename=file.filename,
        status="processing"
    )
    db.add(report)
    db.commit()
    db.refresh(report)

    try:
        # Extract text from PDF
        text = ""
        with pdfplumber.open(io.BytesIO(contents)) as pdf:
            for page in pdf.pages[:10]:
                page_text = page.extract_text()
                if page_text:
                    text += page_text + "\n"

        if not text.strip():
            raise Exception("Could not extract text from PDF")

        text = text[:6000]

        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            max_tokens=1000,
            messages=[
                {
                    "role": "system",
                    "content": "You are a marine science data extraction assistant. Extract structured data from reports and return only valid JSON."
                },
                {
                    "role": "user",
                    "content": f"""Extract all structured data from this marine science report text.
Return ONLY a JSON object with these fields:
{{
    "cruise_id": "",
    "vessel": "",
    "date_range": "",
    "area_covered": "",
    "species_found": [],
    "stations": [],
    "key_findings": []
}}
If a field is not found, leave it empty. No explanation, just JSON.

Report text:
{text}"""
                }
            ]
        )

        raw = response.choices[0].message.content
        clean = raw.replace("```json", "").replace("```", "").strip()
        structured = json.loads(clean)

        report.structured_data = json.dumps(structured)
        report.status = "complete"
        db.commit()

        return {
            "report_id": report.id,
            "filename": file.filename,
            "status": "complete",
            "data": structured
        }

    except Exception as e:
        report.status = "error"
        db.commit()
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/reports")
def get_reports(db: Session = Depends(get_db)):
    reports = db.query(models.DigitiizedReport).order_by(
        models.DigitiizedReport.created_at.desc()
    ).all()
    return reports


@router.get("/stats")
def get_ingest_stats(db: Session = Depends(get_db)):
    return {
        "total_reports": db.query(models.DigitiizedReport).count(),
        "total_species": db.query(models.Species).count(),
        "total_ocean_stations": db.query(models.OceanStation).count(),
        "total_edna_records": db.query(models.EDNARecord).count(),
    }
@router.get("/edna")
def get_edna_records(
    skip: int = 0,
    limit: int = 50,
    db: Session = Depends(get_db)
):
    records = db.query(models.EDNARecord).offset(skip).limit(limit).all()
    return records


@router.post("/edna/match")
def match_edna_sequence(request: dict, db: Session = Depends(get_db)):
    sequence = request.get("sequence", "").strip().upper()
    if not sequence:
        return {"matches": []}

    # Search database for similar sequences
    all_records = db.query(models.EDNARecord).limit(200).all()

    matches = []
    for record in all_records:
        db_seq = record.sequence.upper()
        # Simple k-mer matching
        k = 15
        query_kmers = set(sequence[i:i+k] for i in range(len(sequence) - k + 1))
        db_kmers = set(db_seq[i:i+k] for i in range(len(db_seq) - k + 1))
        if not query_kmers:
            continue
        similarity = len(query_kmers & db_kmers) / len(query_kmers) * 100
        if similarity > 10:
            matches.append({
                "sequence_id": record.sequence_id,
                "similarity": round(similarity, 1),
                "sequence_preview": record.sequence[:50]
            })

    matches.sort(key=lambda x: x["similarity"], reverse=True)
    return {"matches": matches[:5]}