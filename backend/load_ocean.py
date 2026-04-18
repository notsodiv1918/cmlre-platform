import pandas as pd
from sqlalchemy.orm import Session
from app.database import engine, SessionLocal
from app.models import OceanStation
from dotenv import load_dotenv

load_dotenv()

def load_ocean():
    db = SessionLocal()
    try:
        print("Reading WOA23 file...")
        # Skip the first row which is a comment
        df = pd.read_csv(
            "D:/cmlre-platform/cmlre-platform/data/raw/oceanography/woa23_decav_t00mn01.csv",
            skiprows=1,
            header=0,
            low_memory=False
        )
        print(f"Found {len(df)} rows")
        print(f"Columns: {list(df.columns)[:6]}")

        # Filter Indian Ocean only (lat 0-30N, lon 60-100E)
        lat_col = df.columns[0]
        lon_col = df.columns[1]

        df[lat_col] = pd.to_numeric(df[lat_col], errors='coerce')
        df[lon_col] = pd.to_numeric(df[lon_col], errors='coerce')

        df_india = df[
            (df[lat_col] >= 0) & (df[lat_col] <= 30) &
            (df[lon_col] >= 60) & (df[lon_col] <= 100)
        ]
        print(f"Indian Ocean subset: {len(df_india)} rows")

        # Clear existing
        db.query(OceanStation).delete()
        db.commit()

        loaded = 0
        for _, row in df_india.iterrows():
            try:
                # 3rd column onwards are depth values
                # First depth (surface = 0m) is column index 2
                temp_surface = pd.to_numeric(row.iloc[2], errors='coerce')

                station = OceanStation(
                    latitude=float(row.iloc[0]),
                    longitude=float(row.iloc[1]),
                    temperature=float(temp_surface) if pd.notna(temp_surface) else None,
                    depth=0,
                    source="WOA23"
                )
                db.add(station)
                loaded += 1
                if loaded % 500 == 0:
                    db.commit()
                    print(f"  Loaded {loaded} stations...")
            except Exception as e:
                continue

        db.commit()
        print(f"\n✅ Done! Loaded {loaded} ocean stations into database.")

    except Exception as e:
        print(f"❌ Error: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    load_ocean()