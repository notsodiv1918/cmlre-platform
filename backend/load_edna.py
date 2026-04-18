from app.database import SessionLocal
from app.models import EDNARecord
from dotenv import load_dotenv

load_dotenv()

def load_edna():
    db = SessionLocal()
    try:
        print("Reading FASTA file...")
        with open("D:/cmlre-platform/cmlre-platform/data/raw/edna/sequence.fasta") as f:
            content = f.read()

        # Parse FASTA format
        records = []
        current_id = None
        current_seq = []

        for line in content.strip().split('\n'):
            line = line.strip()
            if line.startswith('>'):
                if current_id and current_seq:
                    records.append((current_id, ''.join(current_seq)))
                current_id = line[1:].strip()
                current_seq = []
            else:
                current_seq.append(line)

        if current_id and current_seq:
            records.append((current_id, ''.join(current_seq)))

        print(f"Found {len(records)} sequences")

        db.query(EDNARecord).delete()
        db.commit()

        loaded = 0
        for seq_id, sequence in records:
            record = EDNARecord(
                sequence_id=seq_id,
                sequence=sequence,
                station="Indian Ocean",
                species_match=None,
                match_score=None
            )
            db.add(record)
            loaded += 1

        db.commit()
        print(f"Done! Loaded {loaded} eDNA sequences into database.")

    except Exception as e:
        print(f"Error: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    load_edna()