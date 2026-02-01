
import sqlite3

def migrate():
    conn = sqlite3.connect('database.db')
    cursor = conn.cursor()
    try:
        cursor.execute("ALTER TABLE employee ADD COLUMN manager_id TEXT")
        print("Added manager_id column.")
    except Exception as e:
        print(f"Column might already exist or error: {e}")
    conn.commit()
    conn.close()

if __name__ == "__main__":
    migrate()
