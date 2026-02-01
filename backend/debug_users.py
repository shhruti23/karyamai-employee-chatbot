import sqlite3

conn = sqlite3.connect('database.db')
cursor = conn.cursor()

print("USERS:")
cursor.execute("SELECT id, name, email, role, password FROM user")
for row in cursor.fetchall():
    print(row)

conn.close()
