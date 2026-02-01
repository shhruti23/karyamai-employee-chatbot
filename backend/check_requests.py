import sqlite3

conn = sqlite3.connect('database.db')
cursor = conn.cursor()

# Get Alex Chen's employee ID
cursor.execute('SELECT id, name FROM employee WHERE name LIKE "%Alex%"')
alex = cursor.fetchone()
print(f'Alex Chen ID: {alex[0]}')

# Get interview requests for Alex Chen
cursor.execute('''
SELECT ir.id, ir.slot_id, ir.employee_id, ir.status, ir.created_at,
       slot.id as slot_id, slot.candidate_id, slot.start_time, slot.end_time, slot.status as slot_status,
       c.name as candidate_name, c.position as candidate_position
FROM interviewrequest ir
JOIN interviewslot slot ON ir.slot_id = slot.id
JOIN candidate c ON slot.candidate_id = c.id
WHERE ir.employee_id = ? AND ir.status = "pending"
''', (alex[0],))

requests = cursor.fetchall()
print(f'Pending interview requests for Alex Chen: {len(requests)}')
for req in requests:
    print(f'  Request {req[0]} - Candidate: {req[10]} ({req[11]})')
    print(f'    Time: {req[7]} to {req[8]}')
    print(f'    Status: {req[3]}')

conn.close()
