from sqlalchemy import Column, Integer, String, Float, DateTime, Text
from sqlalchemy.sql import func
from app.database import Base

class Species(Base):
    __tablename__ = "species"

    id = Column(Integer, primary_key=True, index=True)
    scientific_name = Column(String, index=True)
    common_name = Column(String, nullable=True)
    kingdom = Column(String, nullable=True)
    phylum = Column(String, nullable=True)
    class_ = Column(String, nullable=True)
    order_ = Column(String, nullable=True)
    family = Column(String, nullable=True)
    genus = Column(String, nullable=True)
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)
    depth = Column(Float, nullable=True)
    date_collected = Column(String, nullable=True)
    locality = Column(String, nullable=True)
    dataset_source = Column(String, nullable=True)
    created_at = Column(DateTime, server_default=func.now())


class OceanStation(Base):
    __tablename__ = "ocean_stations"

    id = Column(Integer, primary_key=True, index=True)
    latitude = Column(Float)
    longitude = Column(Float)
    temperature = Column(Float, nullable=True)
    salinity = Column(Float, nullable=True)
    dissolved_oxygen = Column(Float, nullable=True)
    depth = Column(Float, nullable=True)
    month = Column(Integer, nullable=True)
    source = Column(String, nullable=True)
    created_at = Column(DateTime, server_default=func.now())


class DigitiizedReport(Base):
    __tablename__ = "digitized_reports"

    id = Column(Integer, primary_key=True, index=True)
    original_filename = Column(String)
    extracted_text = Column(Text, nullable=True)
    structured_data = Column(Text, nullable=True)
    status = Column(String, default="pending")
    created_at = Column(DateTime, server_default=func.now())


class EDNARecord(Base):
    __tablename__ = "edna_records"

    id = Column(Integer, primary_key=True, index=True)
    sequence_id = Column(String, index=True)
    sequence = Column(Text)
    species_match = Column(String, nullable=True)
    match_score = Column(Float, nullable=True)
    station = Column(String, nullable=True)
    created_at = Column(DateTime, server_default=func.now())