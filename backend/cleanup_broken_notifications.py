"""
Cleanup script to remove broken interview notifications with wrong user_ids
"""
import sqlite3

conn = sqlite3.connect('database.db')
cursor = conn.cursor()

print("=== Cleaning Up Broken Interview Notifications ===\n")

# Find and display broken notifications
cursor.execute('''
    SELECT n.id, n.user_id, n.title, n.created_at
    FROM notification n
    LEFT JOIN user u ON n.user_id = u.id
    WHERE n.type = 'interview_request' 
    AND u.id IS NULL
''')

broken_notifs = cursor.fetchall()
print(f"Found {len(broken_notifs)} broken interview notifications:\n")

for notif in broken_notifs:
    print(f"  - ID: {notif[0]}, user_id: {notif[1]}, Title: {notif[2]}")

if broken_notifs:
    # Delete the broken notifications
    cursor.execute('''
        DELETE FROM notification
        WHERE id IN (
            SELECT n.id
            FROM notification n
            LEFT JOIN user u ON n.user_id = u.id
            WHERE n.type = 'interview_request' 
            AND u.id IS NULL
        )
    ''')
    
    conn.commit()
    print(f"\n✅ Deleted {len(broken_notifs)} broken notifications")
else:
    print("\n✅ No broken notifications found!")

# Verify
cursor.execute('''
    SELECT COUNT(*) 
    FROM notification 
    WHERE type = 'interview_request'
''')
remaining = cursor.fetchone()[0]
print(f"\nRemaining interview notifications: {remaining}")

conn.close()
