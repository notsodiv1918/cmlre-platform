from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from app.database import engine, Base
from app.routers import species, oceanography, ingest, query

load_dotenv()

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="CMLRE Marine Intelligence Platform",
    description="AI-driven unified data platform for oceanographic, fisheries, and molecular biodiversity insights",
    version="0.1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://cmlre-marine.vercel.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(species.router)
app.include_router(oceanography.router)
app.include_router(ingest.router)
app.include_router(query.router)


@app.get("/")
def root():
    return {
        "platform": "CMLRE Marine Intelligence Platform",
        "version": "0.1.0",
        "status": "running"
    }


@app.get("/health")
def health():
    return {"status": "healthy"}