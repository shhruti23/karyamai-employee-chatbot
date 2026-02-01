"""Quick script to check database tables"""
import sqlite3

conn = sqlite3.connect('database.db')
cursor = conn.cursor()

# Get all tables
cursor.execute("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name")
tables = cursor.fetchall()

print("=" * 50)
print("ALL TABLES IN DATABASE:")
print("=" * 50)
for table in tables:
    table_name = table[0]
    try:
        cursor.execute(f"SELECT COUNT(*) FROM {table_name}")
        count = cursor.fetchone()[0]
        print(f"  {table_name}: {count} rows")
    except Exception as e:
        print(f"  {table_name}: ERROR - {e}")

# Check expenses
print("\n" + "=" * 50)
print("EXPENSE TABLE DATA:")
print("=" * 50)
try:
    cursor.execute("SELECT id, employee_id, employee_name, description, amount, status FROM expense")
    rows = cursor.fetchall()
    for row in rows:
        print(f"  ID: {row[0][:8]}... | {row[2]} | {row[3][:20]}... | ${row[4]} | {row[5]}")
except Exception as e:
    print(f"  ERROR: {e}")

conn.close()
