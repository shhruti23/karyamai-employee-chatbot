"""
Test the interview broadcast workflow end-to-end
"""
import requests
import json

BASE_URL = "http://127.0.0.1:8000"

def login(email, password="password"):
    """Login and get token"""
    response = requests.post(
        f"{BASE_URL}/auth/login",
        json={"password": password},
        headers={"X-User-Email": email}
    )
    if response.status_code == 200:
        data = response.json()
        return data["access_token"], data["user"]
    else:
        print(f"❌ Login failed: {response.status_code} - {response.text}")
        return None, None

def get_candidates(token):
    """Get list of candidates"""
    response = requests.get(
        f"{BASE_URL}/hr/candidates",
        headers={"Authorization": f"Bearer {token}"}
    )
    if response.status_code == 200:
        return response.json()
    else:
        print(f"❌ Get candidates failed: {response.status_code}")
        return []

def broadcast_interview(token, candidate_id, slots):
    """Submit interview slots for a candidate (triggers broadcast)"""
    response = requests.post(
        f"{BASE_URL}/interviews/candidates/{candidate_id}/slots",
        headers={"Authorization": f"Bearer {token}"},
        json={"slots": slots}
    )
    if response.status_code == 200:
        return response.json()
    else:
        print(f"❌ Broadcast failed: {response.status_code} - {response.text}")
        return None

def get_interview_requests(token):
    """Get interview requests for logged-in user"""
    response = requests.get(
        f"{BASE_URL}/interviews/requests",
        headers={"Authorization": f"Bearer {token}"}
    )
    if response.status_code == 200:
        return response.json()
    else:
        print(f"❌ Get requests failed: {response.status_code}")
        return []

def get_notifications(token):
    """Get notifications for logged-in user"""
    response = requests.get(
        f"{BASE_URL}/notifications",
        headers={"Authorization": f"Bearer {token}"}
    )
    if response.status_code == 200:
        return response.json()
    else:
        print(f"❌ Get notifications failed: {response.status_code}")
        return []

def main():
    print("="*70)
    print("INTERVIEW BROADCAST WORKFLOW TEST")
    print("="*70)
    
    # Step 1: Login as HR
    print("\n[1] Logging in as HR...")
    hr_token, hr_user = login("emily.blunt@karyam.ai", "HRM1")  # Use correct password code
    if not hr_token:
        return
    print(f"✅ Logged in as {hr_user['name']} ({hr_user['email']})")
    
    # Step 2: Get a candidate
    print("\n[2] Getting candidates...")
    candidates = get_candidates(hr_token)
    if not candidates:
        print("❌ No candidates found")
        return
    
    test_candidate = candidates[0]
    print(f"✅ Found candidate: {test_candidate['name']} ({test_candidate['position']})")
    print(f"   Skills: {test_candidate.get('skills', 'None')}")
    
    # Step 3: Broadcast interview (create slots)
    print("\n[3] Broadcasting interview for candidate...")
    slots = [
        {
            "start_time": "2026-01-30T10:00:00",
            "end_time": "2026-01-30T11:00:00"
        }
    ]
    
    result = broadcast_interview(hr_token, test_candidate['id'], slots)
    if not result:
        return
    
    print(f"✅ Created {len(result)} interview slot(s)")
    
    # Step 4: Login as an employee and check for requests
    print("\n[4] Logging in as Employee (Alex Chen)...")
    emp_token, emp_user = login("alex.chen@karyam.ai", "AE1")  # Use correct password code
    if not emp_token:
        return
    print(f"✅ Logged in as {emp_user['name']} ({emp_user['email']})")
    
    # Step 5: Check interview requests
    print("\n[5] Checking interview requests...")
    requests_list = get_interview_requests(emp_token)
    print(f"✅ Found {len(requests_list)} interview request(s)")
    
    for req in requests_list[:3]:  # Show first 3
        print(f"\n   📋 Request ID: {req['id'][:8]}...")
        print(f"      Candidate: {req.get('candidate_name', 'Unknown')}")
        print(f"      Position: {req.get('candidate_position', 'Unknown')}")
        print(f"      Status: {req['status']}")
    
    # Step 6: Check notifications
    print("\n[6] Checking notifications...")
    notifications = get_notifications(emp_token)
    interview_notifs = [n for n in notifications if n.get('type') == 'interview_request']
    
    print(f"✅ Found {len(interview_notifs)} interview notification(s)")
    
    for notif in interview_notifs[:3]:  # Show first 3
        print(f"\n   🔔 Notification ID: {notif['id'][:8]}...")
        print(f"      Title: {notif['title']}")
        print(f"      Message: {notif['message'][:60]}...")
        print(f"      Read: {notif['is_read']}")
    
    # Verification
    print("\n" + "="*70)
    print("VERIFICATION RESULTS:")
    print("="*70)
    
    if len(requests_list) > 0 and len(interview_notifs) > 0:
        print("\n✅ SUCCESS! Interview requests AND notifications are both visible!")
        print(f"   - Employee has {len(requests_list)} interview request(s)")
        print(f"   - Employee has {len(interview_notifs)} interview notification(s)")
        print("\n🎉 The fix is working properly!")
    elif len(requests_list) > 0 and len(interview_notifs) == 0:
        print("\n❌ FAILED! Employee has requests but NO notifications!")
        print("   The notification creation is still broken.")
    elif len(requests_list) == 0:
        print("\n⚠️  No interview requests found for this employee.")
        print("   This might be expected if the employee doesn't match the candidate's skills.")
    
    print()

if __name__ == "__main__":
    main()
