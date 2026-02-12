# Mock Data Replacement Tasks - Karyam.ai

**Created:** 2026-02-09
**Last Updated:** 2026-02-10
**Status:** In Progress

## Overview

This document tracks all instances of mock/hardcoded data in the Karyam.ai application that need to be replaced with real API integrations. The goal is to make the application fully end-to-end with real data persistence.

**Note:** User passwords and authentication-related mock data are EXCLUDED from this task list as per user request.

---

## Project Structure Context

- **Backend:** FastAPI (Python) - Located at `backend/`
- **Frontend:** Next.js (React/TypeScript) - Located at `frontend/`
- **Database:** PostgreSQL (Cloud SQL in production)
- **API Base URL:** Configured via `NEXT_PUBLIC_API_URL` environment variable

---

## Task Categories

### Legend
- ⬜ Not Started
- 🔄 In Progress
- ✅ Completed
- ⏸️ On Hold
- ❌ Blocked

### Priority Levels
- 🔴 **P0 - Critical**: Core data that breaks functionality
- 🟠 **P1 - High**: Visible mock data seen by users
- 🟡 **P2 - Medium**: Fallback/secondary mock data
- 🟢 **P3 - Low**: Cosmetic or decision-pending items

---

## 1. BACKEND MOCK DATA

### Task 1.1: Review Backend Mock Data Store 🟠
- **Status:** ⬜ Not Started
- **File:** `backend/mock_data.py`
- **Lines:** 1-489 (entire file)
- **Description:** This file contains the central mock data store for backend. It includes:
  - `USERS` - User accounts (EXCLUDE PASSWORD DATA)
  - `EMPLOYEES` - Employee records with workload, status, contact info
  - `HR_DATA` - Performance reviews, candidates, onboarding checklists
  - `FINANCE_DATA` - GL accounts, journal entries, vendors, customers, invoices, payments, budgets, expenses, payroll, taxes
  - `WORKSTREAM` - Projects, epics, sprints, tasks
  - `CALENDAR_DATA` - Events
  
- **Action Required:** 
  1. Verify which parts are being served via API vs. returned directly
  2. Ensure all data is properly stored in PostgreSQL
  3. Update API endpoints to fetch from database instead of this file
  4. Eventually deprecate/remove this file once all data is in DB

- **Related Backend Files:**
  - `backend/routes/` - Various route handlers that may reference mock_data.py
  - `backend/models.py` - SQLAlchemy models
  - `backend/database.py` - Database connection

---

## 2. FRONTEND - WORKSTREAM MODULE (Excluded per user request)

> **Note:** Workstream-related files are excluded from this task per user request. Listed here for reference only.

### Task 2.1: Workstream Context Mock Data ⏸️
- **File:** `frontend/src/contexts/WorkstreamContext.tsx`
- **Excluded:** Yes - workstream module

### Task 2.2: Workstream Data Library ⏸️
- **File:** `frontend/src/lib/workstreamData.ts`
- **Excluded:** Yes - workstream module

### Task 2.3: Workstream Reports ⏸️
- **File:** `frontend/src/components/workstream/WorkstreamReports.tsx`
- **Mock Data:** Burndown chart data (lines 57-66), team velocity hardcoded as "24" (line 120), days remaining hardcoded as "6" (line 131)
- **Excluded:** Yes - workstream module

### Task 2.4: Workstream Sidebar ⏸️
- **File:** `frontend/src/components/workstream/WorkstreamSidebar.tsx`
- **Mock Data:** Hardcoded "John Doe" / "JD" / "Engineering Manager" in user footer (lines 164-169)
- **Excluded:** Yes - workstream module

---

## 3. FRONTEND - FINANCE MODULE

### Task 3.1: Finance Context Initial Data 🔴
- **Status:** ⬜ Not Started
- **File:** `frontend/src/contexts/FinanceContext.tsx`
- **Lines:** 1-702
- **Mock Data Identified (as INITIAL_ constants):**
  - `INITIAL_GL_ACCOUNTS` - 7 GL accounts (Cash, Accounts Receivable, etc.)
  - `INITIAL_JOURNAL_ENTRIES` - Journal entries (includes hardcoded "John Doe" in createdBy)
  - `INITIAL_VENDORS` - Vendor records
  - `INITIAL_CUSTOMERS` - Customer records
  - `INITIAL_INVOICES` - Invoice records
  - `INITIAL_PAYMENTS` - Payment records
  - `INITIAL_BUDGETS` - Budget records
  - `INITIAL_EXPENSES` - 3 expense records
  - `INITIAL_PAYROLL` - Payroll records
  - `INITIAL_TAXES` - Tax records

- **Current Behavior:** 
  - Has `fetchDataFromAPI()` function that attempts API fetch
  - Falls back to INITIAL_ data if API fails
  - Already has API integration structure

- **Action Required:**
  1. Verify backend endpoints exist for all finance data types
  2. Ensure database has proper tables/migrations
  3. Seed database with initial data
  4. Remove INITIAL_ constants after confirming API works
  5. Test CRUD operations for each finance entity

- **Existing API Endpoints (verify these exist):**
  - `/finance/gl-accounts`
  - `/finance/journal-entries`
  - `/finance/vendors`
  - `/finance/customers`
  - `/finance/invoices`
  - `/finance/payments`
  - `/finance/budgets`
  - `/finance/expenses`
  - `/finance/payroll`
  - `/finance/taxes`

### Task 3.2: Expense Modal Default Name 🟡
- **Status:** ⬜ Not Started
- **File:** `frontend/src/app/finance/expenses/page.tsx`
- **Line:** 382
- **Mock Data:** `employeeName: currentUser?.name || 'John Doe'` — fallback to "John Doe"
- **Action Required:** Remove fallback or use empty string

---

## 4. FRONTEND - EMPLOYEE/HR MODULE

### Task 4.1: Employee Panel Component 🟠
- **Status:** ⬜ Not Started
- **File:** `frontend/src/components/EmployeePanel.tsx`
- **Lines:** 1-127
- **Mock Data Identified:**
  - `mockEmployees` (lines 11-60) - 6 employees with full profile data
  - `taskAssignments` (lines 62-69) - Mapping of employee IDs to task statuses

- **Current Behavior:** Completely static, no API calls
- **Action Required:**
  1. Create API endpoint: `GET /employees/workload` or similar
  2. Fetch employee data including workload metrics
  3. Replace mockEmployees with API response
  4. Fetch real task assignments from workstream API

### Task 4.2: HR Employees Page 🟡
- **Status:** ⬜ Not Started
- **File:** `frontend/src/app/hr/employees/page.tsx`
- **Lines:** 6-52
- **Mock Data Identified:**
  - `EMPLOYEES` constant (lines 6-52) - 4 employees with contact info
  - Comment on line 51: `// Add more dummy data as needed`

- **Current Behavior:** 
  - Has `fetchEmployees()` that calls `${API_BASE_URL}/employees`
  - `EMPLOYEES` constant is defined but NOT used as fallback (API data is used)
  - The constant is dead code

- **Action Required:**
  1. Verify `/employees` API endpoint returns proper data ✅ (appears to work)
  2. **Delete the unused `EMPLOYEES` constant (lines 6-52)** — it's dead code
  3. Add proper error handling UI

### Task 4.3: Individual Employee Profile Page 🔴
- **Status:** ⬜ Not Started
- **File:** `frontend/src/app/employees/[id]/page.tsx`
- **Lines:** 1-372
- **Mock Data Identified:**
  - `employeesData` object (lines 12-150 approx) - Contains detailed mock data for employees 1-6:
    - Performance chart data (daily scores)
    - Attendance chart data (weekly present/absent)
    - Current project info
    - Skills list
    - Past projects

- **Current Behavior:** Looks up employee by ID from hardcoded object
- **Action Required:**
  1. Create API endpoint: `GET /employees/{id}/profile`
  2. Include performance metrics, attendance, projects, skills
  3. Fetch data in component using employee ID from route params
  4. Add loading and error states

### Task 4.4: HR Manager Dashboard 🟠
- **Status:** ⬜ Not Started
- **File:** `frontend/src/app/hr/dashboard/page.tsx`
- **Lines:** 12-24
- **Mock Data Identified:**
  - `stats` array (lines 12-17) - 4 hardcoded KPI stats:
    - Open Positions: 12
    - Total Applications: 1,234
    - Interviews Scheduled: 45
    - Total Employees: 156
  - `recentApplications` array (lines 19-24) - 4 hardcoded recent applications including "John Doe"
  - Hiring pipeline chart (line 133) - hardcoded bar heights: `[40, 65, 45, 80, 55, 70, 60]`

- **Current Behavior:** Completely static, no API calls
- **Action Required:**
  1. Create API endpoint: `GET /hr/dashboard/stats`
  2. Create API endpoint: `GET /hr/candidates/recent`
  3. Create API endpoint: `GET /hr/hiring-pipeline` (for chart data)
  4. Fetch real recruitment pipeline data
  5. Replace static stats with dynamic API data

### Task 4.5: Manager Profile Page 🟠
- **Status:** ⬜ Not Started
- **File:** `frontend/src/app/manager/profile/page.tsx`
- **Lines:** 1-208
- **Mock Data Identified (ENTIRE PAGE IS MOCK):**
  - Hardcoded name: "John Doe" (line 39)
  - Hardcoded role: "Senior Engineering Manager at Karyam.ai" (line 40)
  - Hardcoded department: "Engineering Dept" (line 45)
  - Hardcoded location: "San Francisco, CA" (line 49)
  - Hardcoded LinkedIn: "linkedin.com/in/johndoe" (line 53)
  - Hardcoded email: "john.doe@karyam.ai" (line 57)
  - Hardcoded join date: "Joined March 2019" (line 61)
  - Hardcoded avatar URL (line 22)
  - Stats: Direct Reports = 12, Projects Leads = 8, Team Velocity = 94%
  - Hardcoded About section bio text
  - Hardcoded Experience history (Karyam.ai and TechCorp Inc.)
  - Hardcoded Skills list
  - Hardcoded Team Focus percentages (45%, 30%, 25%)

- **Current Behavior:** 100% static — doesn't use AuthContext user data at all
- **Action Required:**
  1. Use `useAuth()` to get current user data
  2. Create API endpoint: `GET /employees/{id}/profile` (reuse from Task 4.3)
  3. Fetch manager's profile, stats, and experience from API
  4. Replace all hardcoded values with dynamic data
  5. Add profile editing capability

### Task 4.6: Team Directory / Org Chart 🟡
- **Status:** ⬜ Not Started
- **File:** `frontend/src/app/team-directory/page.tsx`
- **Lines:** 11-304
- **Mock Data Identified:**
  - `ACCOUNTS_ORG_DATA` (lines 11-160) - Complete org tree for Accounts dept (~15 employees)
  - `HR_ORG_DATA` (lines 163-304) - Complete org tree for HR dept (~15 employees)
  - Placeholder variables: `totalAccountsEmployees = 0`, `totalHREmployees = 0` (lines 373-374)

- **Current Behavior:**
  - Has `fetchOrgTree()` API call (lines 320-347)
  - Falls back to static `ACCOUNTS_ORG_DATA` / `HR_ORG_DATA` if API fails
  - API endpoint: `GET /employees/org-tree?department={dept}`

- **Action Required:**
  1. Ensure `/employees/org-tree` API endpoint works correctly
  2. Remove fallback static data once API is confirmed working
  3. Populate employee count dynamically

---

## 5. FRONTEND - CALENDAR/EVENTS MODULE

### Task 5.1: Team Calendar Page 🟠
- **Status:** ⬜ Not Started
- **File:** `frontend/src/app/team-calendar/page.tsx`
- **Lines:** 1-165
- **Mock Data Identified:**
  - `events` array (lines 15-30 approx) - 4 calendar events with dates, times, types, locations
  - `whoIsOut` array (lines 32-36 approx) - 2 employees who are out

- **Current Behavior:** Completely static, no API
- **Action Required:**
  1. Create API endpoint: `GET /calendar/events`
  2. Create API endpoint: `GET /calendar/whos-out` or `/leaves/current`
  3. Integrate with leave management system for "Who's Out"
  4. Add event CRUD functionality

### Task 5.2: Full Calendar Component 🟠
- **Status:** ⬜ Not Started
- **File:** `frontend/src/components/FullCalendar.tsx`
- **Lines:** 49-61
- **Mock Data Identified:**
  - Holiday definitions (lines 50-52) - Hardcoded New Year's Day, Republic Day
  - Attendance data (lines 56-60) - Random mock attendance per day

- **Current Behavior:** Generates mock attendance data dynamically
- **Action Required:**
  1. Create API endpoint: `GET /calendar/holidays`
  2. Create API endpoint: `GET /calendar/attendance?month={month}&year={year}`
  3. Fetch real attendance records
  4. Integrate with HR time tracking system

---

## 6. FRONTEND - TIME & ABSENCE MODULE

### Task 6.1: Time Absence Page Balances 🟠
- **Status:** ⬜ Not Started
- **File:** `frontend/src/app/time-absence/page.tsx`
- **Lines:** 86-88
- **Mock Data Identified:**
  - `ptoBalance = 124` (line 87) - Hardcoded PTO hours
  - `sickBalance = 40` (line 88) - Hardcoded sick leave hours
  - Comment: `// Calculate balances (Mock for now as backend doesn't store balances yet)`

- **Current Behavior:** 
  - Leave requests use API (lines 34-54) ✅
  - But balances are hardcoded

- **Action Required:**
  1. Create API endpoint: `GET /leaves/balance` 
  2. Return user's current PTO and sick leave balances
  3. Fetch and display real balances
  4. Consider adding accrual tracking

---

## 7. FRONTEND - AI/INSIGHTS MODULE

### Task 7.1: Insights Panel Alerts 🟡
- **Status:** ⬜ Not Started
- **File:** `frontend/src/components/InsightsPanel.tsx`
- **Lines:** 1-98
- **Mock Data Identified:**
  - `mockAlerts` array (lines 8-25) - 2 AI-generated alerts:
    - Database migration delay alert (critical)
    - Emma Thompson overload warning
  - Hardcoded "Workload Risk Summary" section
  - Hardcoded "AI Performance Summary" section

- **Current Behavior:** Displays static mock alerts
- **Action Required:**
  1. Create API endpoint: `GET /ai/insights` or `/analytics/alerts`
  2. Generate real alerts based on:
     - Overdue tasks
     - High workload employees
     - Attendance issues
     - Budget overruns
  3. Replace mock data with real analytics

### Task 7.2: AI Chatbot Messages 🟢
- **Status:** ⬜ Not Started
- **File:** `frontend/src/components/AIChatbot.tsx`
- **Lines:** 1-107
- **Mock Data Identified:**
  - `mockMessages` (lines 20-26) - Initial AI greeting message
  - `aiResponse` (lines 68-73) - Hardcoded AI response about Emma Thompson's workload

- **Current Behavior:** Returns same static response for any input
- **Action Required:**
  1. Consider integrating real AI backend (OpenAI, Gemini, etc.)
  2. Or create rule-based response system with real data queries
  3. At minimum, fetch real employee workload data for responses

---

## 8. FRONTEND - ATTENDANCE MODULE

### Task 8.1: Attendance Chart Component 🟠
- **Status:** ⬜ Not Started
- **File:** `frontend/src/components/AttendanceChart.tsx`
- **Lines:** 1-55
- **Mock Data Identified:**
  - `mockData` array (lines 8-20) - 6 employees with attendance percentages

- **Current Behavior:** Displays hardcoded attendance chart
- **Action Required:**
  1. Create API endpoint: `GET /attendance/summary`
  2. Return employee attendance percentages
  3. Fetch real data from time tracking system
  4. Replace mockData with API response

---

## 9. FRONTEND - MESSAGING/SLACK MODULE

### Task 9.1: Slack Data Library 🟢
- **Status:** ⬜ Not Started
- **File:** `frontend/src/lib/slackData.ts`
- **Lines:** 1-82
- **Mock Data Identified:**
  - `mockChannels` - Channel list (#general, #karyam-bot, etc.)
  - `mockDirectMessages` - DM list with users
  - `mockMessages` - Messages per channel with reactions, attachments

- **Current Behavior:** Completely static messaging data
- **Action Required:**
  - **DECISION NEEDED:** Is Slack integration planned?
  - If yes: Integrate with Slack API
  - If no: Consider removing this feature or keeping as demo-only
  - Alternative: Add internal messaging API

### Task 9.2: Slack Sidebar Hardcoded User 🟡
- **Status:** ⬜ Not Started
- **File:** `frontend/src/components/slack/SlackSidebar.tsx`
- **Lines:** 104-120
- **Mock Data Identified:**
  - Hardcoded avatar URL (line 108)
  - Hardcoded user name "John Doe" (line 116)
  - Hardcoded status "Active"

- **Current Behavior:** Shows static user in sidebar footer
- **Action Required:**
  1. Use `useAuth()` context to get current user
  2. Display logged-in user's name, avatar, and status

---

## 10. FRONTEND - SETTINGS MODULE

### Task 10.1: Settings Modal Hardcoded Profile 🟠
- **Status:** ⬜ Not Started
- **File:** `frontend/src/components/SettingsModal.tsx`
- **Lines:** 80-107
- **Mock Data Identified:**
  - Hardcoded profile picture URL (line 84)
  - `defaultValue="John Doe"` for Display Name input (line 97)
  - `defaultValue="john.doe@karyamai.com"` for Email input (line 101)
  - `defaultValue="Senior Manager"` for Job Title input (line 105)
  - Hardcoded security info: "Last changed 3 months ago" (line 180)
  - Hardcoded security: "Security Strength: Strong" (line 165)
  - Hardcoded device history: "Windows PC (Chrome)" and "iPhone 14 Pro" (lines 209-220)

- **Current Behavior:** All profile fields have hardcoded default values
- **Action Required:**
  1. Use `useAuth()` to get current user data
  2. Pre-populate fields with real user data (name, email, position)
  3. Display user's actual avatar
  4. Implement save functionality that calls `PUT /auth/me`
  5. Fetch real device/session history from API

---

## 11. FRONTEND - LEARNING MODULE

### Task 11.1: Learning Courses 🟢
- **Status:** ⬜ Not Started (May remain static by design)
- **File:** `frontend/src/app/learning/page.tsx`
- **Lines:** 23-160
- **Mock Data Identified:**
  - `GENERAL_COURSES` (lines 23-76) - 4 general courses (Cybersecurity, Harassment Prevention, DEI, GDPR)
  - `HR_COURSES` (lines 78-118) - 3 HR-specific courses
  - `FINANCE_COURSES` (lines 120-160) - 3 Finance-specific courses

- **Current Behavior:** 
  - Courses are defined as static data
  - Links to external providers (Udemy, Coursera)
  - Progress is tracked via API (learningApi.getProgress)

- **Action Required:**
  - **DECISION NEEDED:** Should courses be admin-configurable?
  - Current design uses external course links (intentional)
  - Progress tracking already uses API
  - May keep static if organization controls course catalog

---

## 12. FRONTEND - ADMIN MODULE

### Task 12.1: Admin Dashboard Fallback Stats 🟡
- **Status:** ⬜ Not Started
- **File:** `frontend/src/app/admin/dashboard/page.tsx`
- **Lines:** 90-108
- **Mock Data Identified:**
  - Fallback `stats` object in catch block - Used only when API fails
  - Comment: `// Set mock data as fallback`

- **Current Behavior:** 
  - Fetches from API first (lines 76-87) ✅
  - Falls back to mock data on error

- **Action Required:**
  1. Ensure `/admin/dashboard/stats` API is working
  2. Remove fallback mock data once confirmed
  3. Add proper error UI instead of silent fallback

---

## 13. CROSS-CUTTING: "JOHN DOE" HARDCODED REFERENCES

These are scattered hardcoded references to "John Doe" that should use real user data:

| # | File | Line | Current Value | Action |
|---|------|------|---------------|--------|
| 1 | `components/SettingsModal.tsx` | 97 | `defaultValue="John Doe"` | Use `useAuth()` user.name |
| 2 | `components/workstream/WorkstreamSidebar.tsx` | 168 | `John Doe` text | Use `useAuth()` user.name *(workstream excluded)* |
| 3 | `components/slack/SlackSidebar.tsx` | 116 | `John Doe` text | Use `useAuth()` user.name |
| 4 | `app/manager/profile/page.tsx` | 39 | `John Doe` heading | Use `useAuth()` user.name |
| 5 | `app/finance/expenses/page.tsx` | 382 | `'John Doe'` fallback | Remove fallback |
| 6 | `app/hr/dashboard/page.tsx` | 20 | `'John Doe'` in mock data | Replace with API data |
| 7 | `contexts/FinanceContext.tsx` | 177 | `createdBy: 'John Doe'` | Replace with API data |
| 8 | `lib/workstreamData.ts` | 62, 85 | `lead: 'John Doe'` | *(workstream excluded)* |

---

## Completion Tracking

| Section | Total Tasks | Completed | Progress |
|---------|-------------|-----------|----------|
| Backend | 1 | 0 | 0% |
| Finance | 2 | 0 | 0% |
| Employee/HR | 6 | 0 | 0% |
| Calendar | 2 | 0 | 0% |
| Time/Absence | 1 | 0 | 0% |
| AI/Insights | 2 | 0 | 0% |
| Attendance | 1 | 0 | 0% |
| Messaging | 2 | 0 | 0% |
| Settings | 1 | 0 | 0% |
| Learning | 1 | 0 | 0% |
| Admin | 1 | 0 | 0% |
| Cross-cutting | 8 | 0 | 0% |
| **TOTAL** | **28** | **0** | **0%** |

---

## Recommended Execution Order

### Phase 1: Quick Wins (use existing auth context)
1. ✏️ Task 10.1 - Settings Modal: Use `useAuth()` for profile data
2. ✏️ Task 9.2 - Slack Sidebar: Use `useAuth()` for user footer
3. ✏️ Task 4.5 - Manager Profile: Use `useAuth()` for user data
4. ✏️ Task 3.2 - Expense modal "John Doe" fallback
5. ✏️ Cross-cutting "John Doe" references (items 1, 3, 5)

### Phase 2: Remove Dead Code
1. 🗑️ Task 4.2 - Delete unused `EMPLOYEES` constant from hr/employees
2. 🗑️ Task 12.1 - Remove admin dashboard fallback once API confirmed

### Phase 3: API Integration (requires backend work)
1. 🔧 Task 4.4 - HR Dashboard stats + recent applications
2. 🔧 Task 6.1 - Leave balances API
3. 🔧 Task 8.1 - Attendance chart API
4. 🔧 Task 5.1/5.2 - Calendar events and holidays APIs
5. 🔧 Task 4.3 - Employee profile API
6. 🔧 Task 3.1 - Finance module verify all endpoints

### Phase 4: Advanced Features
1. 🤖 Task 7.1 - Real-time insights/alerts engine
2. 🤖 Task 7.2 - AI chatbot integration
3. 📊 Task 4.1 - Employee workload panel
4. 📊 Task 4.6 - Team directory org tree (has partial API)
5. 💬 Task 9.1 - Messaging (decision needed)
6. 📚 Task 11.1 - Learning courses (decision needed)

### Phase 5: Backend Cleanup
1. 🗑️ Task 1.1 - Deprecate `backend/mock_data.py`

---

## Notes for AI Assistants

1. **Password Data Exception:** Do NOT modify or remove password-related mock data as per user request.

2. **Workstream Exclusion:** Workstream-related files are EXCLUDED from active replacement per user request.

3. **API Pattern:** This project uses:
   - `NEXT_PUBLIC_API_URL` for API base URL
   - JWT tokens stored in `localStorage` as `karyam_auth_token`
   - Standard fetch with Authorization header

4. **Backend Framework:** FastAPI with SQLAlchemy ORM

5. **Database:** PostgreSQL (Cloud SQL in production)

6. **State Management:** 
   - React Context for global state
   - Local useState for component state

7. **Key Files to Reference:**
   - `frontend/src/lib/api.ts` - API utility functions
   - `frontend/src/contexts/AuthContext.tsx` - Auth context
   - `backend/routes/` - All API route handlers
   - `backend/models.py` - Database models
   - `backend/schemas.py` - Pydantic schemas

---

## Change Log

| Date | Change | By |
|------|--------|-----|
| 2026-02-09 | Initial task list created | Claude |
| 2026-02-10 | Added tasks 4.4 (HR Dashboard), 4.5 (Manager Profile), 4.6 (Team Directory), 9.2 (Slack Sidebar), 10.1 (Settings Modal), 3.2 (Expense Modal), cross-cutting "John Doe" references. Added priority levels, recommended execution order, and Phase plan. Total tasks increased from 16 to 28. | Claude |
