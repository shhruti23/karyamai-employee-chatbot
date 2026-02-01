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
    log("Logging in as Employee (Alex Chen)...")
    emp_auth = login("alex.chen@karyam.ai", "AE1")
    emp_token = emp_auth["access_token"]
    emp_headers = {"Authorization": f"Bearer {emp_token}"}
    
    log("Checking Employee's notifications...")
    res = requests.get(f"{BASE_URL}/notifications", headers=emp_headers)
    if res.status_code != 200:
        log(f"Failed to fetch notifications: {res.text}", "ERROR")
        sys.exit(1)
    
    notifications = res.json()
    log(f"✅ Success! Found {len(notifications)} notifications.")
    print(json.dumps(notifications, indent=2))

except Exception as e:
    log(f"Exception: {e}", "ERROR")
