from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app import models, schemas

router = APIRouter(prefix="/api/species", tags=["species"])


@router.get("/", response_model=List[schemas.SpeciesResponse])
def get_species(
    skip: int = 0,
    limit: int = 100,
    family: Optional[str] = None,
    genus: Optional[str] = None,
    db: Session = Depends(get_db)
):
    query = db.query(models.Species)
    if family:
        query = query.filter(models.Species.family.ilike(f"%{family}%"))
    if genus:
        query = query.filter(models.Species.genus.ilike(f"%{genus}%"))
    return query.offset(skip).limit(limit).all()


@router.get("/stats")
def get_species_stats(db: Session = Depends(get_db)):
    total = db.query(models.Species).count()
    families = db.query(models.Species.family).distinct().count()
    genera = db.query(models.Species.genus).distinct().count()
    return {
        "total_records": total,
        "unique_families": families,
        "unique_genera": genera
    }


@router.get("/search")
def search_species(
    q: str = Query(..., min_length=2),
    db: Session = Depends(get_db)
):
    results = db.query(models.Species).filter(
        models.Species.scientific_name.ilike(f"%{q}%") |
        models.Species.common_name.ilike(f"%{q}%") |
        models.Species.family.ilike(f"%{q}%")
    ).limit(50).all()
    return results


@router.get("/map")
def get_species_map_data(db: Session = Depends(get_db)):
    records = db.query(
        models.Species.latitude,
        models.Species.longitude,
        models.Species.scientific_name,
        models.Species.family
    ).filter(
        models.Species.latitude.isnot(None),
        models.Species.longitude.isnot(None)
    ).limit(500).all()
    return [
        {
            "lat": r.latitude,
            "lon": r.longitude,
            "species": r.scientific_name,
            "family": r.family
        }
        for r in records
    ]