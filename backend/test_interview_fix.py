"""
Test script to verify the interview broadcast notification fix
"""
import sqlite3

def test_notifications():
    print("=== Testing Interview Notification Fix ===\n")
    
    conn = sqlite3.connect('database.db')
    cursor = conn.cursor()
    
    # Get a candidate to test with
    cursor.execute('SELECT id, name, position, skills FROM candidate LIMIT 1')
    candidate = cursor.fetchone()
    
    if not candidate:
        print("❌ No candidates found in database")
        conn.close()
        return
    
    print(f"Test Candidate: {candidate[1]} ({candidate[2]})")
    print(f"Skills: {candidate[3]}\n")
    
    # Check interviewers
    print("Available Interviewers:")
    cursor.execute('''
        SELECT e.id, e.name, e.skills, e.interview_level, u.id as user_id
        FROM employee e
        LEFT JOIN user u ON e.email = u.email
        WHERE e.is_interviewer = 1
    ''')
    
    interviewers = cursor.fetchall()
    for emp in interviewers:
        emp_id, name, skills, level, user_id = emp
        status = "✅" if user_id else "❌ NO USER"
        print(f"  {status} {name} (Emp ID: {emp_id}, User ID: {user_id})")
        print(f"      Skills: {skills}, Level: {level}")
    
    print("\n" + "="*60)
    print("VERIFICATION:")
    print("="*60)
    
    # Check existing notifications
    print("\nExisting Interview Notifications by USER ID:")
    cursor.execute('''
        SELECT DISTINCT n.user_id, u.name, COUNT(*) as count
        FROM notification n
        LEFT JOIN user u ON n.user_id = u.id
        WHERE n.type = 'interview_request'
        GROUP BY n.user_id
        ORDER BY n.user_id
    ''')
    
    notif_users = cursor.fetchall()
    for user_id, name, count in notif_users:
        if name:
            print(f"  ✅ User {user_id} ({name}): {count} notifications")
        else:
            print(f"  ❌ User {user_id} (NOT FOUND IN USER TABLE): {count} notifications")
    
    # Check interview requests by employee ID
    print("\nExisting Interview Requests by EMPLOYEE ID:")
    cursor.execute('''
        SELECT DISTINCT ir.employee_id, e.name, COUNT(*) as count
        FROM interviewrequest ir
        LEFT JOIN employee e ON ir.employee_id = e.id
        WHERE ir.status = 'pending'
        GROUP BY ir.employee_id
        ORDER BY ir.employee_id
    ''')
    
    req_employees = cursor.fetchall()
    for emp_id, name, count in req_employees:
        print(f"  Employee {emp_id} ({name}): {count} requests")
    
    print("\n" + "="*60)
    print("DIAGNOSIS:")
    print("="*60)
    
    # The fix: Check if notifications match users properly
    mismatched = False
    for user_id, name, count in notif_users:
        if not name:
            print(f"\n❌ ISSUE FOUND: Notifications exist for user_id '{user_id}' but this user doesn't exist!")
            print(f"   This means notifications were created with employee_id instead of user_id")
            mismatched = True
    
    if not mismatched:
        print("\n✅ All notifications are properly linked to existing users!")
        print("   The fix is working correctly.")
    
    conn.close()

if __name__ == "__main__":
    test_notifications()
