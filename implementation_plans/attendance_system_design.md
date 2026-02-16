# Comprehensive Attendance Tracking System Design & Workflow

## 1. Executive Summary
This document outlines a professional-grade Attendance Management System (AMS) designed for corporate environments. It addresses real-world scenarios including daily tracking, break management, field work (On Duty), and handling human errors (forgotten swipes) through a robust "Regularization" workflow.

This design mirrors industry-standard platforms like Keka, Darwinbox, and SAP SuccessFactors.

---

## 2. Core Workflows

### A. Daily Employee Workflow (The "Happy Path")
1.  **Clock-In (Start Day)**:
    *   Employee logs in to the dashboard.
    *   Clicks **"Web Clock In"**.
    *   **System Action**: Captures server timestamp & user location (IP/Geo). Status changes to `🟢 Working`.
2.  **Breaks (Lunch/Tea)**:
    *   Employee clicks **"Take Break"**.
    *   **System Action**: Pauses work timer. Status changes to `☕ On Break`. Break start time recorded.
    *   Employee returns and clicks **"Resume Work"**.
    *   **System Action**: Resumes work timer. Break end time recorded. Total break duration calculated.
3.  **Clock-Out (End Day)**:
    *   Employee clicks **"Clock Out"**.
    *   **System Action**: Calculates `Total Gross Hours` - `Total Break Duration` = `Net Work Hours`.

### B. Exception Handling (The "Real World" Scenarios)

#### Scenario 1: Forgot to Clock In/Out (Missed Swipe)
*   **Problem**: Employee starts working at 9:00 AM but forgets to click "Clock In" until 11:00 AM. Or forgets to "Clock Out" and goes home.
*   **Solution: "Attendance Regularization" Request**
    1.  Employee goes to **"My Attendance"** -> **"Logs"**.
    2.  Selects the date with the error.
    3.  Clicks **"Regularize"** (or "Fix Time").
    4.  Enters the correct time (e.g., Change "11:00 AM" to "09:00 AM").
    5.  **Mandatory**: Selects a reason (e.g., "Forgot to swipe", "Biometric Issue", "Network Issue").
    6.  **Submission**: Request is sent to the **Reporting Manager**.
    7.  **Approval**: Manager receives notification. If approved, the system updates the official time.

#### Scenario 2: Forgot to Toggle Break
*   **Problem**: Employee goes for lunch at 1:00 PM, returns at 2:00 PM, but forgets to click "Resume" until 3:00 PM.
*   **Solution: Break Adjustment Request**
    1.  Similar to Regularization, employee edits the break log.
    2.  "I actually returned at 2:00 PM".
    3.  Manager approves the adjustment.

#### Scenario 3: Field Work / Client Visits (On Duty - OD)
*   **Problem**: Employee is at a client site and cannot access the web portal.
*   **Solution: "On Duty" (OD) Request**
    1.  Employee logs in (before or after) and requests **"OD"** status for the date/time range.
    2.  Reason: "Client Visit at XYZ".
    3.  Manager approves.
    4.  System marks the duration as "Present" with a distinct tag `🔵 On Duty`.

---

## 3. Manager & HR Roles

### Manager Dashboard
*   **Team Attendance**: Live view of who is In, Out, or On Break.
*   **Action Center**: List of pending **Regularization Requests** and **OD Requests** to Approve/Reject.
*   **Team Reports**: Weekly summary of team hours.

### HR / Admin Dashboard
*   **Master Reports**:
    *   **Daily Attendance Report**: Who is present today.
    *   **Muster Roll**: Monthly grid view (Present/Absent/Leave/Holiday/Weekend).
    *   **Late Arrival / Early Departure**: Flag employees consistently missing core hours.
*   **Export**:
    *   **Format**: Excel (.xlsx) and PDF.
    *   **Data Points**: Employee ID, Name, Date, First In, Last Out, Total Work Hours, Status (P/A/L/OD).

---

## 4. Technical Implementation Plan

### Database Schema Updates (SQLModel)

We need a structured way to store logs and corrections.

**1. `Attendance` Table (Daily Summary)**
*   `id`: UUID
*   `user_id`: Link to User
*   `date`: Date (YYYY-MM-DD)
*   `clock_in`: Time
*   `clock_out`: Time
*   `status`: Present / Absent / Half-Day / On-Leave / On-Duty
*   `total_break_minutes`: Integer
*   `net_work_hours`: Float
*   `is_regularized`: Boolean (Flag if manual correction was applied)

**2. `AttendanceLog` Table (Granular Punches)**
*   `id`: UUID
*   `attendance_id`: Link to Attendance
*   `timestamp`: DateTime
*   `action`: "CLOCK_IN", "CLOCK_OUT", "BREAK_START", "BREAK_END"
*   `source`: "WEB", "MOBILE", "SYSTEM_AUTO"

**3. `AttendanceRegularization` Table (Correction Requests)**
*   `id`: UUID
*   `attendance_id`: Link to Attendance
*   `requested_clock_in`: DateTime (Proposed)
*   `requested_clock_out`: DateTime (Proposed)
*   `reason`: Text
*   `status`: "PENDING", "APPROVED", "REJECTED"
*   `manager_comment`: Text

### API Endpoints
*   `POST /attendance/clock-in`
*   `POST /attendance/clock-out`
*   `POST /attendance/break` (toggle)
*   `POST /attendance/regularize` (Submit correction)
*   `PUT /attendance/regularize/{id}/approve` (Manager action)
*   `GET /attendance/report` (Download Excel/PDF)

---

## 5. User Interface (Frontend)

1.  **Header / Top Bar**:
    *   Persistent "Web Clock" widget.
    *   Shows current timer (e.g., "04:32 hrs today").
    *   Quick buttons: Play (Start), Pause (Break), Stop (End).

2.  **"My Attendance" Page (Employee)**:
    *   Calendar View: Color-coded status.
    *   List View: Date, In, Out, Hours.
    *   **Action Column**: "Regularize" button next to each row.

3.  **"Team Attendance" Page (Manager)**:
    *   Approvals Tab.
    *   Team Status View.

4.  **"Reports" Page (HR/Admin)**:
    *   Date Range Picker.
    *   Department Filter.
    *   "Download Excel" / "Download PDF" buttons.
