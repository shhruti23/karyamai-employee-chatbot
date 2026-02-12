
import psycopg2
import os
from dotenv import load_dotenv
import sys

# Load environment variables
load_dotenv()

# Database connection parameters
DB_HOST = "localhost"
DB_NAME = "karyam_db"
DB_USER = "postgres"
DB_PASS = "aakif180"

def get_connection():
    try:
        conn = psycopg2.connect(
            host=DB_HOST,
            database=DB_NAME,
            user=DB_USER,
            password=DB_PASS
        )
        return conn
    except Exception as e:
        print(f"Error connecting to database: {e}")
        return None

def list_tables():
    conn = get_connection()
    if not conn:
        return

    cur = conn.cursor()
    try:
        cur.execute("""
            SELECT table_name 
            FROM information_schema.tables 
            WHERE table_schema = 'public'
            ORDER BY table_name;
        """)
        tables = cur.fetchall()
        
        print("\n=== Tables in 'karyam_db' ===")
        print(f"{'Table Name':<30} | {'Row Count'}")
        print("-" * 45)
        
        for table in tables:
            table_name = table[0]
            cur.execute(f"SELECT COUNT(*) FROM {table_name}")
            count = cur.fetchone()[0]
            print(f"{table_name:<30} | {count}")
            
    except Exception as e:
        print(f"Error listing tables: {e}")
    finally:
        cur.close()
        conn.close()

def view_table_data(table_name, limit=5):
    conn = get_connection()
    if not conn:
        return

    cur = conn.cursor()
    try:
        # Check if table exists
        cur.execute("""
            SELECT EXISTS (
                SELECT FROM information_schema.tables 
                WHERE table_schema = 'public' 
                AND table_name = %s
            );
        """, (table_name,))
        
        if not cur.fetchone()[0]:
            print(f"\nError: Table '{table_name}' does not exist.")
            return

        # Get column names
        cur.execute(f"SELECT * FROM {table_name} LIMIT 0")
        colnames = [desc[0] for desc in cur.description]
        
        # Get data
        cur.execute(f"SELECT * FROM {table_name} LIMIT {limit}")
        rows = cur.fetchall()
        
        print(f"\n=== Data in '{table_name}' (First {limit} rows) ===")
        print(" | ".join(colnames))
        print("-" * (len(" | ".join(colnames)) + 10))
        
        if rows:
            for row in rows:
                print(" | ".join(str(item) for item in row))
        else:
            print("(No rows found)")
            
    except Exception as e:
        print(f"Error viewing table data: {e}")
    finally:
        cur.close()
        conn.close()

if __name__ == "__main__":
    if len(sys.argv) > 1:
        command = sys.argv[1]
        if command == "list":
            list_tables()
        elif command == "view" and len(sys.argv) > 2:
            view_table_data(sys.argv[2])
        else:
            print("Usage:")
            print("  python view_db.py list              # List all tables and row counts")
            print("  python view_db.py view <table_name> # View first 5 rows of a table")
    else:
        list_tables()
