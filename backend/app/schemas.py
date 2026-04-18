from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class SpeciesBase(BaseModel):
    scientific_name: str
    common_name: Optional[str] = None
    kingdom: Optional[str] = None
    phylum: Optional[str] = None
    family: Optional[str] = None
    genus: Optional[str] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    depth: Optional[float] = None
    date_collected: Optional[str] = None
    locality: Optional[str] = None
    dataset_source: Optional[str] = None


class SpeciesResponse(SpeciesBase):
    id: int
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class OceanStationBase(BaseModel):
    latitude: float
    longitude: float
    temperature: Optional[float] = None
    salinity: Optional[float] = None
    dissolved_oxygen: Optional[float] = None
    depth: Optional[float] = None
    month: Optional[int] = None
    source: Optional[str] = None


class OceanStationResponse(OceanStationBase):
    id: int
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class EDNARecordBase(BaseModel):
    sequence_id: str
    sequence: str
    species_match: Optional[str] = None
    match_score: Optional[float] = None
    station: Optional[str] = None


class EDNARecordResponse(EDNARecordBase):
    id: int
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class ReportResponse(BaseModel):
    id: int
    original_filename: str
    structured_data: Optional[str] = None
    status: str
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class QueryRequest(BaseModel):
    question: str


class QueryResponse(BaseModel):
    question: str
    answer: str
    data: Optional[dict] = None