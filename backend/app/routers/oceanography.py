from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import Optional
from app.database import get_db
from app import models, schemas

router = APIRouter(prefix="/api/ocean", tags=["oceanography"])


@router.get("/stations")
def get_stations(
    skip: int = 0,
    limit: int = 200,
    min_lat: Optional[float] = None,
    max_lat: Optional[float] = None,
    min_lon: Optional[float] = None,
    max_lon: Optional[float] = None,
    db: Session = Depends(get_db)
):
    query = db.query(models.OceanStation)
    if min_lat:
        query = query.filter(models.OceanStation.latitude >= min_lat)
    if max_lat:
        query = query.filter(models.OceanStation.latitude <= max_lat)
    if min_lon:
        query = query.filter(models.OceanStation.longitude >= min_lon)
    if max_lon:
        query = query.filter(models.OceanStation.longitude <= max_lon)
    return query.offset(skip).limit(limit).all()


@router.get("/stats")
def get_ocean_stats(db: Session = Depends(get_db)):
    total = db.query(models.OceanStation).count()
    avg_temp = db.query(
        models.OceanStation.temperature
    ).filter(
        models.OceanStation.temperature.isnot(None)
    ).all()
    temps = [r[0] for r in avg_temp if r[0] is not None]
    return {
        "total_stations": total,
        "avg_temperature": round(sum(temps) / len(temps), 2) if temps else None,
        "min_temperature": round(min(temps), 2) if temps else None,
        "max_temperature": round(max(temps), 2) if temps else None,
    }


@router.get("/temperature-profile")
def get_temperature_profile(
    lat: float,
    lon: float,
    db: Session = Depends(get_db)
):
    records = db.query(models.OceanStation).filter(
        models.OceanStation.latitude.between(lat - 1, lat + 1),
        models.OceanStation.longitude.between(lon - 1, lon + 1),
    ).order_by(models.OceanStation.depth).all()
    return [
        {
            "depth": r.depth,
            "temperature": r.temperature,
            "salinity": r.salinity
        }
        for r in records
    ]


@router.get("/map")
def get_ocean_map_data(db: Session = Depends(get_db)):
    records = db.query(models.OceanStation).filter(
        models.OceanStation.temperature.isnot(None)
    ).limit(500).all()
    return [
        {
            "lat": r.latitude,
            "lon": r.longitude,
            "temperature": r.temperature,
            "salinity": r.salinity,
            "depth": r.depth
        }
        for r in records
    ]