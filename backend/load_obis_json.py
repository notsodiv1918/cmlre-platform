import json
from app.database import SessionLocal
from app.models import Species
from dotenv import load_dotenv

load_dotenv()

def load_obis_json():
    db = SessionLocal()
    try:
        print("Reading OBIS JSON...")
        with open("D:/cmlre-platform/cmlre-platform/data/raw/species/obis_indian_ocean.json") as f:
            data = json.load(f)

        records = data.get("results", [])
        print(f"Found {len(records)} records")

        loaded = 0
        for row in records:
            try:
                s = Species(
                    scientific_name=str(row.get("scientificName", "") or "Unknown"),
                    family=str(row.get("family", "") or None),
                    genus=str(row.get("genus", "") or None),
                    kingdom=str(row.get("kingdom", "") or None),
                    phylum=str(row.get("phylum", "") or None),
                    latitude=float(row["decimalLatitude"]) if row.get("decimalLatitude") else None,
                    longitude=float(row["decimalLongitude"]) if row.get("decimalLongitude") else None,
                    depth=float(row["depth"]) if row.get("depth") else None,
                    date_collected=str(row.get("eventDate", "") or None),
                    locality=str(row.get("locality", "") or None),
                    dataset_source="OBIS Indian Ocean"
                )
                db.add(s)
                loaded += 1
                if loaded % 200 == 0:
                    db.commit()
                    print(f"  Loaded {loaded} records...")
            except Exception as e:
                continue

        db.commit()
        print(f"\nDone! Loaded {loaded} OBIS records into database.")

    except Exception as e:
        print(f"Error: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    load_obis_json()