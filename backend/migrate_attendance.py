
from sqlalchemy import text
from database import engine

def migrate():
    with engine.connect() as conn:
        print("Starting Attendance Migration...")
        
        columns = [
            ("break_logs", "TEXT DEFAULT '[]'"),
            ("total_break_minutes", "INTEGER DEFAULT 0"),
            ("clock_in_location", "TEXT"),
            ("clock_out_location", "TEXT"),
            ("clock_in_image", "TEXT"),
            ("clock_out_image", "TEXT"),
            ("is_regularized", "BOOLEAN DEFAULT FALSE"),
            ("regularization_status", "TEXT DEFAULT 'None'"),
            ("regularization_reason", "TEXT"),
            ("regularization_notes", "TEXT"),
            ("created_at", "TEXT"),
            ("updated_at", "TEXT")
        ]
        
        for col_name, col_type in columns:
            try:
                # PostgreSQL support ADD COLUMN IF NOT EXISTS
                print(f"Adding column {col_name}...")
                conn.execute(text(f"ALTER TABLE attendance ADD COLUMN IF NOT EXISTS {col_name} {col_type};"))
                conn.commit()
                print(f"Added/Verified {col_name}")
            except Exception as e:
                print(f"Error adding {col_name}: {e}")
                
        print("Migration Completed.")

if __name__ == "__main__":
    migrate()
