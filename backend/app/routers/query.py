from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import text
from app.database import get_db
from app import models
from groq import Groq
import os
import json

router = APIRouter(prefix="/api/query", tags=["query"])

client = Groq(api_key=os.getenv("GROQ_API_KEY"))


def get_db_summary(db: Session):
    species_count = db.query(models.Species).count()
    ocean_count = db.query(models.OceanStation).count()
    families = [r[0] for r in db.query(models.Species.family).distinct().limit(20).all() if r[0]]
    avg_temp = db.query(models.OceanStation.temperature).limit(100).all()
    temps = [r[0] for r in avg_temp if r[0]]
    avg = round(sum(temps) / len(temps), 2) if temps else None
    return {
        "species_records": species_count,
        "ocean_stations": ocean_count,
        "sample_families": families,
        "avg_temperature": avg
    }


def get_relevant_data(question: str, db: Session):
    question_lower = question.lower()
    data = {}

    if any(w in question_lower for w in ["species", "fish", "family", "genus", "found", "occur"]):
        records = db.query(models.Species).limit(50).all()
        data["species"] = [
            {
                "scientific_name": r.scientific_name,
                "family": r.family,
                "genus": r.genus,
                "latitude": r.latitude,
                "longitude": r.longitude,
                "depth": r.depth,
                "locality": r.locality,
                "date_collected": r.date_collected
            }
            for r in records
        ]

    if any(w in question_lower for w in ["temperature", "salinity", "ocean", "water", "sst", "depth", "warm", "cold"]):
        records = db.query(models.OceanStation).limit(50).all()
        data["ocean_stations"] = [
            {
                "latitude": r.latitude,
                "longitude": r.longitude,
                "temperature": r.temperature,
                "salinity": r.salinity,
                "depth": r.depth
            }
            for r in records
        ]

    return data


@router.post("/ask")
def ask_question(request: dict, db: Session = Depends(get_db)):
    question = request.get("question", "").strip()
    if not question:
        return {"answer": "Please enter a question.", "data": {}}

    summary = get_db_summary(db)
    relevant_data = get_relevant_data(question, db)

    context = f"""
You are a marine science AI assistant for the CMLRE Marine Intelligence Platform.
You have access to real data from the Indian Ocean.

Database summary:
- Total species records: {summary['species_records']}
- Total ocean stations: {summary['ocean_stations']}
- Sample taxonomic families: {', '.join(summary['sample_families'][:10])}
- Average ocean temperature: {summary['avg_temperature']} deg C

Relevant data for this question:
{json.dumps(relevant_data, indent=2)[:3000]}

Answer the following question based on this real data.
Be specific, cite numbers where possible, and keep the answer under 150 words.
Write in a professional scientific tone suitable for a government marine research platform.
"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        max_tokens=400,
        messages=[
            {"role": "system", "content": context},
            {"role": "user", "content": question}
        ]
    )

    answer = response.choices[0].message.content

    return {
        "question": question,
        "answer": answer,
        "data": relevant_data
    }