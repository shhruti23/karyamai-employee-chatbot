import sqlite3

conn = sqlite3.connect('database.db')
cursor = conn.cursor()

# Check all interview-related notifications
print("=== Checking Interview Notifications ===\n")

cursor.execute('''
    SELECT id, user_id, title, message, type, reference_type, reference_id, is_read, created_at
    FROM notification
    WHERE type = 'interview_request' OR reference_type = 'interview_request'
    ORDER BY created_at DESC
''')

notifs = cursor.fetchall()
print(f"Total interview notifications: {len(notifs)}\n")

for notif in notifs:
    print(f"Notification ID: {notif[0]}")
    print(f"  User ID: {notif[1]}")
    print(f"  Title: {notif[2]}")
    print(f"  Message: {notif[3]}")
    print(f"  Type: {notif[4]}")
    print(f"  Reference Type: {notif[5]}")
    print(f"  Reference ID: {notif[6]}")
    print(f"  Is Read: {notif[7]}")
    print(f"  Created At: {notif[8]}")
    print()

# Check interview requests
print("\n=== Checking Interview Requests ===\n")
cursor.execute('SELECT id, slot_id, employee_id, status, created_at FROM interviewrequest WHERE status = "pending"')
requests = cursor.fetchall()
print(f"Total pending interview requests: {len(requests)}\n")

for req in requests:
    print(f"Request ID: {req[0]}")
    print(f"  Employee ID: {req[2]}")
    print(f"  Status: {req[3]}")
    print(f"  Created At: {req[4]}")
    
    # Get employee name
    cursor.execute('SELECT name FROM employee WHERE id = ?', (req[2],))
    emp = cursor.fetchone()
    if emp:
        print(f"  Employee Name: {emp[0]}")
    print()

# Check which employees are marked as interviewers
print("\n=== Checking Interviewers ===\n")
cursor.execute('SELECT id, name, skills, interview_level, is_interviewer FROM employee WHERE is_interviewer = 1')
interviewers = cursor.fetchall()
print(f"Total interviewers: {len(interviewers)}\n")

for emp in interviewers:
    print(f"Employee ID: {emp[0]}")
    print(f"  Name: {emp[1]}")
    print(f"  Skills: {emp[2]}")
    print(f"  Interview Level: {emp[3]}")
    print(f"  Is Interviewer: {emp[4]}")
    print()

conn.close()
