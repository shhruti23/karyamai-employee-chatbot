import sqlite3

conn = sqlite3.connect('database.db')
cursor = conn.cursor()

print("CHECKING NOTIFICATIONS:")
try:
    cursor.execute("SELECT * FROM notification")
    rows = cursor.fetchall()
    print(f"Found {len(rows)} notifications")
    for row in rows:
        print(row)
except Exception as e:
    print(f"Error reading notifications: {e}")
    
conn.close()
