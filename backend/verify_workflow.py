import requests
import json
import sys

BASE_URL = "http://localhost:8000"

def log(msg, type="INFO"):
    print(f"[{type}] {msg}")

def login(email, password):
    response = requests.post(f"{BASE_URL}/auth/login", json={"password": password})
    if response.status_code != 200:
        log(f"Login failed for {email}: {response.text}", "ERROR")
        sys.exit(1)
    return response.json()

try:
    # 1. Login as Employee (Alex Chen - AE1)
    log("Logging in as Employee (Alex Chen)...")
    emp_auth = login("alex.chen@karyam.ai", "AE1")
    emp_token = emp_auth["access_token"]
    emp_headers = {"Authorization": f"Bearer {emp_token}"}
    log("✅ Employee logged in.")

    # 2. Submit Expense
    log("Submitting new expense...")
    expense_data = {
        "employee_id": emp_auth["user"]["id"],
        "employee_name": emp_auth["user"]["name"],
        "date": "2026-01-25",
        "category": "Travel",
        "description": "Flight to Tokyo - Test Workflow",
        "amount": 1200.50,
        "status": "Submitted"
    }
    res = requests.post(f"{BASE_URL}/finance/expenses", json=expense_data, headers=emp_headers)
    if res.status_code != 201:
        log(f"Failed to create expense: {res.text}", "ERROR")
        sys.exit(1)
    expense = res.json()
    expense_id = expense["id"]
    log(f"✅ Expense Submitted: ID {expense_id}")

    # 3. Login as Manager (Sarah Connor - AM1)
    log("Logging in as Manager (Sarah Connor)...")
    mgr_auth = login("sarah.connor@karyam.ai", "AM1")
    mgr_token = mgr_auth["access_token"]
    mgr_headers = {"Authorization": f"Bearer {mgr_token}"}
    log("✅ Manager logged in.")

    # 4. Approve Expense
    log(f"Approving expense {expense_id}...")
    update_data = {
        "status": "Approved",
        "approved_by": mgr_auth["user"]["name"],
        "notes": "Approved for business travel"
    }
    res = requests.put(f"{BASE_URL}/finance/expenses/{expense_id}/status", json=update_data, headers=mgr_headers)
    if res.status_code != 200:
        log(f"Failed to approve expense: {res.text}", "ERROR")
        sys.exit(1)
    log("✅ Expense Approved.")

    # 5. Check Notifications for Employee
    log("Checking Employee's notifications...")
    res = requests.get(f"{BASE_URL}/notifications", headers=emp_headers)
    if res.status_code != 200:
        log(f"Failed to fetch notifications: {res.text}", "ERROR")
        sys.exit(1)
    
    notifications = res.json()
    found_notif = False
    for n in notifications:
        if n["reference_id"] == expense_id and n["type"] == "expense_approved":
            log(f"✅ Notification FOUND: {n['title']} - {n['message']}")
            found_notif = True
            break
            
    if not found_notif:
        log("❌ Notification NOT found!", "ERROR")
        print("Recent notifications:", json.dumps(notifications[:3], indent=2))
    
    # 6. Check Journal Entries
    log("Checking Journal Entries...")
    res = requests.get(f"{BASE_URL}/finance/gl/journal-entries", headers=emp_headers)
    entries = res.json()
    found_je = False
    for je in entries:
        if f"EXP-{expense_id[:8].upper()}" in je["reference"]:
             log(f"✅ Journal Entry FOUND: {je['description']} (${je['amount']})")
             found_je = True
             break
    
    if not found_je:
        log("❌ Journal Entry NOT found!", "ERROR")

except Exception as e:
    log(f"Exception occurred: {e}", "ERROR")
