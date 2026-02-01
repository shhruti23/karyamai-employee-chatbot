# Automated Interviewer Allocation System

> **Status: ✅ IMPLEMENTED** (January 26, 2026)

## 1. Overview
This system automates the process of scheduling interviews by matching shortlisted candidates with qualified employees based on skills and interview levels. It allows candidates to select time slots, which are then broadcasted to available, qualified interviewers. The first interviewer to accept secures the slot.

## 2. Terminology
- **Qualified Interviewer**: An employee who matches the candidate's required skills matches the required "Interview Level".
- **Interview Slot**: A specific time window selected by the candidate.
- **Broadcast**: Sending a request to all valid interviewers for a specific slot.

## 3. Database Schema Changes

### 3.1. Existing Models Adjustments ✅

**`Employee` (backend/models/employee.py)**
- ✅ Add `skills`: `str` (Comma-separated list or JSON string of skills, e.g., "Python,React,SQL").
- ✅ Add `interview_level`: `str` (e.g., "L1", "L2", "Lead", "Manager").
- ✅ Add `is_interviewer`: `bool` (Flag to explicitly enable interviewing).

**`Candidate` (backend/models/employee.py)**
- ✅ Add `skills`: `str` (Matched against Employee skills).
- ✅ Add `interview_stage`: `str` (e.g., "Screening", "Technical", "Cultural").

### 3.2. New Models ✅

**`InterviewSlot`** (backend/models/interview.py)
- ✅ `id`: `str` (PK)
- ✅ `candidate_id`: `str` (FK)
- ✅ `interviewer_id`: `Option[str]` (FK to Employee, Null initially)
- ✅ `start_time`: `datetime`
- ✅ `end_time`: `datetime`
- ✅ `status`: `enum("proposed", "scheduled", "completed", "cancelled")`
- ✅ `meet_link`: `str` (Optional)

**`InterviewRequest`** (backend/models/interview.py)
- ✅ `id`: `str` (PK)
- ✅ `slot_id`: `str` (FK)
- ✅ `employee_id`: `str` (FK)
- ✅ `status`: `enum("pending", "accepted", "rejected", "expired")`
- ✅ `created_at`: `datetime`

## 4. Workflow & Logic ✅

### Phase 1: Shortlisting & Skill Check ✅
1.  **Trigger**: User changes Candidate status to "Shortlisted" (or similar).
2.  **Action**: System identifies `Qualified Interviewers`.
    - Logic: `Employee.skills` contains `Candidate.required_skills` AND `Employee.interview_level` >= Required Level.
    - *Note*: If no matches found, alert HR.

### Phase 2: Slot Selection (Candidate Side) ✅
1.  **Trigger**: Candidate receives a link (mocked for now as a public route or HR entry).
2.  **Action**: Candidate selects 3 preferred time slots.
3.  **Validation**:
    - Check if *at least one* `Qualified Interviewer` is free during these times (via `CalendarEvent` or simple availability check).
    - Save `InterviewSlot`s with `status="proposed"`.

### Phase 3: Broadcast & Allocation ✅
1.  **Trigger**: Slots saved.
2.  **Action**:
    - For each slot, find `Qualified Interviewers` who are free (no conflicting `CalendarEvent`).
    - Create `InterviewRequest` entries for them.
    - Send `Notification` (Type: "interview_request") to these employees.

### Phase 4: Acceptance ✅
1.  **Trigger**: Employee clicks "Accept" on Dashboard/Notification.
2.  **Concurrency Check**: Ensure slot is still open.
3.  **Action**:
    - Assigned `InterviewSlot.interviewer_id` = Employee ID.
    - Update `InterviewSlot.status` = "scheduled".
    - Create `CalendarEvent` for both (or just system calendar).
    - **Crucial**: Delete or invalidates all other `InterviewRequest`s for this slot.
    - Remove Notifications for other employees (via WebSocket or refetch).

## 5. API Endpoints ✅

### Candidate / HR
- ✅ `GET /interviews/candidates/{id}/match-interviewers`: Preview qualified interviewers.
- ✅ `POST /interviews/candidates/{id}/slots`: Submit preferred slots.
- ✅ `GET /interviews/candidates/{id}/slots`: Get existing slots.

### Employee / Interviewer
- ✅ `GET /interviews/requests`: List pending requests for logged-in user.
- ✅ `POST /interviews/requests/{id}/accept`: Accept a specific request.
- ✅ `POST /interviews/requests/{id}/decline`: Decline a specific request.
- ✅ `GET /interviews/upcoming`: List scheduled interviews.
- ✅ `PUT /interviews/{id}/complete`: Mark interview complete.
- ✅ `PUT /interviews/{id}/cancel`: Cancel interview.

## 6. Frontend UI ✅

1.  ✅ **HR Candidate View** (frontend/src/app/hr/recruitment/page.tsx):
    - Section to add "Required Skills" to candidate.
    - "Schedule Interview" button opens modal with qualified interviewers and slot picker.
    - Skills editor component for adding/editing candidate skills.
2.  ⏭️ **Candidate Portal (Mock)**: (Deferred - HR handles slot selection for now)
    - Simple page to pick dates/times.
3.  ✅ **Employee Dashboard** (frontend/src/app/hr/employee-dashboard/page.tsx):
    - "Interview Requests" Card showing pending requests.
    - Shows candidate info: name, position, skills, date/time.
    - "Accept" / "Decline" buttons.
    - "Upcoming Interviews" card with join links.

## 7. Implementation Steps ✅
1.  ✅ **Backend Models**: Updated `Employee`, `Candidate`; Created `InterviewSlot`, `InterviewRequest`.
2.  ✅ **Backend Schemas**: Added interview-related Pydantic schemas in `schemas.py`.
3.  ✅ **Backend Logic**: Implemented matching and broadcasting in `routes/interview_routes.py`.
4.  ✅ **API Routes**: Created `routers/interview_routes.py` and registered in `main.py`.
5.  ✅ **Frontend API**: Added `interviewApi` in `lib/api.ts`.
6.  ✅ **Frontend UI**: Updated Recruitment page and Employee Dashboard.
7.  ✅ **Database Migration**: Created `migrate_interview.py` for schema updates and seeding.
8.  ✅ **Documentation**: Updated `API_ENDPOINTS.md` with new endpoints.

## 8. How to Test

1. Run the migration: `python migrate_interview.py --seed`
2. Start the backend: `python main.py`
3. Start the frontend: `npm run dev`
4. Login as HR (HRM1 or HRE1)
5. Go to HR > Recruitment
6. Click on a candidate, edit their skills and interview level
7. Click "Schedule Interview" to see matched interviewers
8. Add time slots and submit
9. Login as an employee who was marked as interviewer
10. Go to HR > Employee Dashboard to see interview requests
11. Accept or decline the request

