# API Endpoints Documentation

This document outlines the API endpoints implemented for the Karyam.ai backend.

**Base URL:** `http://localhost:8000`

## 1. Authentication & Users

| Method | Endpoint | Purpose | Auth Required |
| :--- | :--- | :--- | :--- |
| **POST** | `/auth/login` | Authenticate user and return token | No |
| **POST** | `/auth/logout` | Invalidate current session/token | Yes |
| **GET** | `/auth/me` | Get current logged-in user details | Yes |
| **POST** | `/auth/refresh` | Refresh access token | Yes |
| **POST** | `/auth/password-reset` | Request password reset | No |

### Login Request
```json
{
    "password": "AM1"
}
```

### Login Response
```json
{
    "access_token": "eyJ...",
    "token_type": "bearer",
    "user": {
        "id": "am1",
        "name": "Sarah Connor",
        "email": "sarah.connor@karyam.ai",
        "role": "manager",
        "department": "Accounts",
        "position": "Accounts Manager",
        "avatar": "..."
    }
}
```

## 2. HR & Employees

### Employee Management
| Method | Endpoint | Purpose | Auth Required |
| :--- | :--- | :--- | :--- |
| **GET** | `/employees` | List all employees (filterable by dept, role, status) | Yes |
| **POST** | `/employees` | Create a new employee profile | Manager |
| **GET** | `/employees/{id}` | Get detailed profile of a specific employee | Yes |
| **PUT** | `/employees/{id}` | Update employee details | Manager |
| **DELETE** | `/employees/{id}` | Terminate/Archive employee | Manager |
| **GET** | `/employees/{id}/stats` | Get employee specific stats (attendance, performance) | Yes |

### Performance Reviews
| Method | Endpoint | Purpose | Auth Required |
| :--- | :--- | :--- | :--- |
| **GET** | `/hr/reviews` | List performance reviews | Yes |
| **POST** | `/hr/reviews` | Create a new performance review | Manager |
| **GET** | `/hr/reviews/{id}` | Get review details | Yes |
| **PUT** | `/hr/reviews/{id}` | Update a review | Manager |

### Recruitment & Onboarding
| Method | Endpoint | Purpose | Auth Required |
| :--- | :--- | :--- | :--- |
| **GET** | `/hr/candidates` | List recruitment candidates | Yes |
| **POST** | `/hr/candidates` | Add a new candidate | Yes |
| **PUT** | `/hr/candidates/{id}` | Update candidate status/details | Yes |
| **GET** | `/hr/onboarding` | Get onboarding checklists/status | Yes |
| **PUT** | `/hr/onboarding/tasks/{id}` | Update onboarding task status | Yes |

## 3. Finance Module

### Dashboard
| Method | Endpoint | Purpose | Auth Required |
| :--- | :--- | :--- | :--- |
| **GET** | `/finance/dashboard-stats` | Get finance dashboard KPIs | Yes |

### General Ledger (GL)
| Method | Endpoint | Purpose | Auth Required |
| :--- | :--- | :--- | :--- |
| **GET** | `/finance/gl/accounts` | List Chart of Accounts (Assets, Liabilities, etc.) | Yes |
| **POST** | `/finance/gl/accounts` | Create a new GL account | Manager |
| **PUT** | `/finance/gl/accounts/{id}` | Update GL account details | Manager |
| **DELETE** | `/finance/gl/accounts/{id}` | Delete/Archive a GL account | Manager |
| **GET** | `/finance/gl/journal-entries` | List all journal entries | Yes |
| **POST** | `/finance/gl/journal-entries` | Post a new journal entry | Yes |
| **PUT** | `/finance/gl/journal-entries/{id}` | Update a journal entry (if not locked) | Yes |

### Accounts Payable (AP) & Vendors
| Method | Endpoint | Purpose | Auth Required |
| :--- | :--- | :--- | :--- |
| **GET** | `/finance/vendors` | List all vendors | Yes |
| **POST** | `/finance/vendors` | Add a new vendor | Yes |
| **PUT** | `/finance/vendors/{id}` | Update vendor details | Yes |
| **GET** | `/finance/invoices/payable` | List accounts payable invoices | Yes |
| **POST** | `/finance/invoices` | Create a new invoice (Payable/Receivable) | Yes |
| **POST** | `/finance/payments` | Record a payment to a vendor | Yes |

### Accounts Receivable (AR) & Customers
| Method | Endpoint | Purpose | Auth Required |
| :--- | :--- | :--- | :--- |
| **GET** | `/finance/customers` | List all customers | Yes |
| **POST** | `/finance/customers` | Add a new customer | Yes |
| **GET** | `/finance/invoices/receivable` | List accounts receivable invoices | Yes |

### Budgeting
| Method | Endpoint | Purpose | Auth Required |
| :--- | :--- | :--- | :--- |
| **GET** | `/finance/budgets` | List budgets | Yes |
| **POST** | `/finance/budgets` | Create a new budget | Manager |
| **PUT** | `/finance/budgets/{id}` | Update budget details/allocation | Manager |

### Expenses
| Method | Endpoint | Purpose | Auth Required |
| :--- | :--- | :--- | :--- |
| **GET** | `/finance/expenses` | List employee expenses (filterable by status) | Yes |
| **POST** | `/finance/expenses` | Submit a new expense claim | Yes |
| **PUT** | `/finance/expenses/{id}/status` | Approve/Reject expense claim | Manager |

### Payroll
| Method | Endpoint | Purpose | Auth Required |
| :--- | :--- | :--- | :--- |
| **GET** | `/finance/payroll` | List payroll records | Yes |
| **POST** | `/finance/payroll/run` | Generate/Run payroll for a period | Manager |
| **PUT** | `/finance/payroll/{id}` | Update specific payroll record | Manager |

### Taxes
| Method | Endpoint | Purpose | Auth Required |
| :--- | :--- | :--- | :--- |
| **GET** | `/finance/taxes` | List tax records | Yes |
| **POST** | `/finance/taxes` | Record tax payment/filing | Manager |

## 4. Workstream (Project Management)

| Method | Endpoint | Purpose | Auth Required |
| :--- | :--- | :--- | :--- |
| **GET** | `/workstream/projects` | List all projects | Yes |
| **POST** | `/workstream/projects` | Create a new project | Yes |
| **GET** | `/workstream/tasks` | List tasks (filterable by project, sprint, assignee, status) | Yes |
| **POST** | `/workstream/tasks` | Create a new task/issue | Yes |
| **GET** | `/workstream/tasks/{id}` | Get task details | Yes |
| **PUT** | `/workstream/tasks/{id}` | Update task (status, assignee, etc.) | Yes |
| **DELETE** | `/workstream/tasks/{id}` | Delete a task | Yes |
| **GET** | `/workstream/sprints` | List sprints | Yes |
| **POST** | `/workstream/sprints` | Create/Start a new sprint | Yes |
| **GET** | `/workstream/epics` | List epics | Yes |
| **GET** | `/workstream/reports/sprint-progress` | Get sprint progress report | Yes |
| **GET** | `/workstream/reports/team-velocity` | Get team velocity report | Yes |

## 5. Calendar & Team

| Method | Endpoint | Purpose | Auth Required |
| :--- | :--- | :--- | :--- |
| **GET** | `/calendar/events` | List company/team events | Yes |
| **POST** | `/calendar/events` | Add a new calendar event | Yes |
| **GET** | `/calendar/events/{id}` | Get event details | Yes |
| **DELETE** | `/calendar/events/{id}` | Delete a calendar event | Yes |
| **GET** | `/team/directory` | Public team directory (simplified view) | Yes |

## 6. Notifications

| Method | Endpoint | Purpose | Auth Required |
| :--- | :--- | :--- | :--- |
| **GET** | `/notifications` | List notifications for current user (query: unread_only) | Yes |
| **GET** | `/notifications/unread-count` | Get count of unread notifications | Yes |
| **PUT** | `/notifications/{id}/read` | Mark a notification as read | Yes |
| **PUT** | `/notifications/mark-all-read` | Mark all notifications as read | Yes |
| **DELETE** | `/notifications/{id}` | Delete a notification | Yes |

### Notification Types
- `expense_approved` - When an expense is approved by manager
- `expense_rejected` - When an expense is rejected by manager
- `interview_request` - When an interview request is sent to a potential interviewer
- `interview_scheduled` - When an interview is successfully scheduled
- `info` - General information notifications

## 7. Interviews (Automated Interviewer Allocation)

This module automates the process of scheduling interviews by matching shortlisted candidates with qualified employees based on skills and interview levels.

### HR / Candidate Endpoints
| Method | Endpoint | Purpose | Auth Required |
| :--- | :--- | :--- | :--- |
| **GET** | `/interviews/candidates/{id}/match-interviewers` | Preview qualified interviewers for a candidate | Yes |
| **POST** | `/interviews/candidates/{id}/slots` | Submit preferred interview time slots | Yes |
| **GET** | `/interviews/candidates/{id}/slots` | Get all interview slots for a candidate | Yes |

### Employee / Interviewer Endpoints
| Method | Endpoint | Purpose | Auth Required |
| :--- | :--- | :--- | :--- |
| **GET** | `/interviews/requests` | List pending interview requests for logged-in user | Yes |
| **POST** | `/interviews/requests/{id}/accept` | Accept an interview request (first-come-first-served) | Yes |
| **POST** | `/interviews/requests/{id}/decline` | Decline an interview request | Yes |
| **GET** | `/interviews/upcoming` | List scheduled interviews for logged-in interviewer | Yes |
| **PUT** | `/interviews/{id}/complete` | Mark an interview as completed | Yes |
| **PUT** | `/interviews/{id}/cancel` | Cancel an interview slot | Yes |

### Workflow
1. **Add Skills to Candidate**: HR sets required skills and interview level on candidate profile
2. **Submit Time Slots**: HR selects preferred interview times for the candidate
3. **Automatic Broadcast**: System finds qualified interviewers and sends them requests
4. **Accept/Decline**: Interviewers see requests on their dashboard and can accept or decline
5. **First Wins**: First interviewer to accept gets the slot; others' requests expire
6. **Calendar Integration**: Accepted interviews create calendar events with meet links

### Required Employee Fields for Interviewing
- `skills` - Comma-separated list of skills (e.g., "Python,React,SQL")
- `interview_level` - Level (e.g., "L1", "L2", "Senior", "Lead", "Manager")
- `is_interviewer` - Boolean flag to enable interviewing capability

### Submit Slots Request
```json
{
    "slots": [
        {
            "start_time": "2026-01-28T10:00:00",
            "end_time": "2026-01-28T11:00:00"
        },
        {
            "start_time": "2026-01-28T14:00:00",
            "end_time": "2026-01-28T15:00:00"
        }
    ]
}
```

### Interview Request Response
```json
{
    "id": "request-uuid",
    "slot_id": "slot-uuid",
    "employee_id": "emp-uuid",
    "status": "pending",
    "created_at": "2026-01-26T10:30:00",
    "slot": {
        "id": "slot-uuid",
        "candidate_id": "cand-uuid",
        "start_time": "2026-01-28T10:00:00",
        "end_time": "2026-01-28T11:00:00",
        "status": "proposed",
        "candidate_name": "John Doe"
    },
    "candidate_name": "John Doe",
    "candidate_skills": "Python,React",
    "candidate_position": "Software Engineer"
}
```


## Authentication

All protected endpoints require a Bearer token in the Authorization header:

```
Authorization: Bearer <access_token>
```

### Demo Credentials
| Role | Password | User |
| :--- | :--- | :--- |
| Accounts Manager | AM1 | Sarah Connor |
| Accounts Employee | AE1 | Alex Chen |
| Accounts Employee | AE2 | Maria Garcia |
| Accounts Employee | AE3 | James Wilson |
| HR Manager | HRM1 | Emily Blunt |
| HR Employee | HRE1 | John Krasinski |
| HR Employee | HRE2 | Jenna Fischer |

## Running the Backend

```bash
cd backend

# Install dependencies
pip install -r requirements.txt

# Run the server
python main.py
# or
uvicorn main:app --reload

# API Documentation
# Swagger UI: http://localhost:8000/docs
# ReDoc: http://localhost:8000/redoc
```
