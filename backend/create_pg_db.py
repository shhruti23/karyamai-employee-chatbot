import psycopg2
from psycopg2.extensions import ISOLATION_LEVEL_AUTOCOMMIT

def create_database():
    # Connection parameters
    dbname = "postgres"
    user = "postgres"
    password = "aakif180"
    host = "localhost"
    
    # New database name
    new_db = "karyam_db"

    try:
        # Connect to the default 'postgres' database
        con = psycopg2.connect(dbname=dbname, user=user, password=password, host=host)
        con.set_isolation_level(ISOLATION_LEVEL_AUTOCOMMIT)
        
        cur = con.cursor()
        
        # Check if database exists
        cur.execute(f"SELECT 1 FROM pg_catalog.pg_database WHERE datname = '{new_db}'")
        exists = cur.fetchone()
        
        if not exists:
            print(f"Creating database {new_db}...")
            cur.execute(f"CREATE DATABASE {new_db}")
            print("Database created successfully.")
        else:
            print(f"Database {new_db} already exists.")
            
        cur.close()
        con.close()
        
    except Exception as e:
        print(f"Error creating database: {e}")

if __name__ == "__main__":
    create_database()
