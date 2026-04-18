import pandas as pd
from sqlalchemy.orm import Session
from app.database import engine, SessionLocal
from app.models import Species
from dotenv import load_dotenv

load_dotenv()

def load_species():
    db = SessionLocal()
    try:
        # Load CMLRE occurrence file
        print("Reading occurrence.txt...")
        df = pd.read_csv(
            "D:/cmlre-platform/cmlre-platform/data/raw/species/occurrence.txt",
            sep="\t",
            on_bad_lines="skip",
            low_memory=False
        )
        print(f"Found {len(df)} rows, columns: {list(df.columns)[:10]}")

        # Clear existing
        db.query(Species).delete()
        db.commit()

        loaded = 0
        for _, row in df.iterrows():
            try:
                s = Species(
                    scientific_name=str(row.get("scientificName", "") or "Unknown"),
                    common_name=str(row.get("vernacularName", "") or None),
                    kingdom=str(row.get("kingdom", "") or None),
                    phylum=str(row.get("phylum", "") or None),
                    class_=str(row.get("class", "") or None),
                    order_=str(row.get("order", "") or None),
                    family=str(row.get("family", "") or None),
                    genus=str(row.get("genus", "") or None),
                    latitude=float(row["decimalLatitude"]) if pd.notna(row.get("decimalLatitude")) else None,
                    longitude=float(row["decimalLongitude"]) if pd.notna(row.get("decimalLongitude")) else None,
                    depth=float(row["depth"]) if pd.notna(row.get("depth")) else None,
                    date_collected=str(row.get("eventDate", "") or None),
                    locality=str(row.get("locality", "") or None),
                    dataset_source="CMLRE IndOBIS"
                )
                db.add(s)
                loaded += 1
                if loaded % 500 == 0:
                    db.commit()
                    print(f"  Loaded {loaded} records...")
            except Exception as e:
                continue

        db.commit()
        print(f"\n✅ Done! Loaded {loaded} species records into database.")

    except Exception as e:
        print(f"❌ Error: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    load_species()