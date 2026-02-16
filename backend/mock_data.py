"""
Mock Data Store - In-memory data storage before database implementation
This mirrors the mock data from the frontend
"""
from typing import Dict, List, Any
import uuid
from datetime import datetime


def generate_id() -> str:
    return str(uuid.uuid4())[:8]


# ============== USERS (Auth) ==============

USERS = [
    {
        "id": "admin1",
        "name": "IT Administrator",
        "email": "itadmin@deepsoft.io",
        "role": "admin",
        "department": "Admin",
        "position": "System Administrator",
        "avatar": "https://ui-avatars.com/api/?name=IT+Admin&background=dc2626&color=fff",
        "phone": "+1-555-0000",
        "password": "ABC123"
    },
    {
        "id": "am1",
        "name": "Accounts Manager",
        "email": "accounthead@deepsoft.io",
        "role": "manager",
        "department": "Accounts",
        "position": "Accounts Manager",
        "avatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
        "password": "AM1"
    },
    {
        "id": "ae1",
        "name": "Accounts Employee 1",
        "email": "employee@deepsoft.io",
        "role": "employee",
        "department": "Accounts",
        "position": "Senior Accountant",
        "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
        "password": "AE1"
    },
    {
        "id": "ae2",
        "name": "Accounts Employee 2",
        "email": "employee2@deepsoft.io",
        "role": "employee",
        "department": "Accounts",
        "position": "Financial Analyst",
        "avatar": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
        "password": "AE2"
    },
    {
        "id": "ae3",
        "name": "Accounts Employee 3",
        "email": "employee3@deepsoft.io",
        "role": "employee",
        "department": "Accounts",
        "position": "Accounts Clerk",
        "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop",
        "password": "AE3"
    },
    {
        "id": "hrm1",
        "name": "HR Manager",
        "email": "hrmanager@deepsoft.io",
        "role": "manager",
        "department": "HR",
        "position": "HR Director",
        "avatar": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop",
        "password": "HRM1"
    },
    {
        "id": "hre1",
        "name": "HR Employee 1",
        "email": "hremployee@deepsoft.io",
        "role": "employee",
        "department": "HR",
        "position": "Recruitment Specialist",
        "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop",
        "password": "HRE1"
    },
    {
        "id": "sales1",
        "name": "Sales Manager",
        "email": "sales@karyam.ai",
        "role": "manager",
        "department": "Sales",
        "position": "Sales Director",
        "avatar": "https://ui-avatars.com/api/?name=Sales+Manager&background=2563eb&color=fff",
        "password": "SALES1"
    }
]


# ============== EMPLOYEES ==============

EMPLOYEES = [
    {
        "id": "ae1",
        "name": "Accounts Employee 1",
        "email": "employee@deepsoft.io",
        "role": "Senior Accountant",
        "department": "Accounts",
        "position": "Senior Accountant",
        "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
        "phone": "+1-555-0101",
        "location": "San Francisco, CA",
        "status": "available",
        "workload_level": "medium",
        "workload_percentage": 65,
        "active_tasks": 3,
        "logged_hours": 32,
        "attendance_percentage": 98,
        "manager_id": "am1"
    },
    {
        "id": "ae2",
        "name": "Accounts Employee 2",
        "email": "employee2@deepsoft.io",
        "role": "Financial Analyst",
        "department": "Accounts",
        "position": "Financial Analyst",
        "avatar": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
        "phone": "+1-555-0102",
        "location": "New York, NY",
        "status": "busy",
        "workload_level": "high",
        "workload_percentage": 85,
        "active_tasks": 4,
        "logged_hours": 38,
        "attendance_percentage": 95,
        "manager_id": "am1"
    },
    {
        "id": "ae3",
        "name": "Accounts Employee 3",
        "email": "employee3@deepsoft.io",
        "role": "Accounts Clerk",
        "department": "Accounts",
        "position": "Accounts Clerk",
        "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
        "phone": "+1-555-0103",
        "location": "Austin, TX",
        "status": "on-leave",
        "workload_level": "low",
        "workload_percentage": 0,
        "active_tasks": 0,
        "logged_hours": 0,
        "attendance_percentage": 90,
        "manager_id": "am1"
    },
    {
        "id": "4",
        "name": "Priya Patel",
        "email": "priya.patel@karyam.ai",
        "role": "DevOps Engineer",
        "department": "Engineering",
        "position": "DevOps Lead",
        "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
        "phone": "+1-555-0104",
        "location": "Seattle, WA",
        "status": "available",
        "workload_level": "high",
        "workload_percentage": 78,
        "active_tasks": 3,
        "logged_hours": 35,
        "attendance_percentage": 97
    },
    {
        "id": "5",
        "name": "John Doe",
        "email": "john.doe@karyam.ai",
        "role": "Engineering Manager",
        "department": "Engineering",
        "position": "Manager",
        "avatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop",
        "phone": "+1-555-0105",
        "location": "San Francisco, CA",
        "status": "available",
        "workload_level": "medium",
        "workload_percentage": 60,
        "active_tasks": 2,
        "logged_hours": 40,
        "attendance_percentage": 99
    },
    {
        "id": "sales1",
        "name": "Sales Manager",
        "email": "sales@karyam.ai",
        "role": "Sales Director",
        "department": "Sales",
        "position": "Sales Director",
        "avatar": "https://ui-avatars.com/api/?name=Sales+Manager&background=2563eb&color=fff",
        "phone": "+1-555-0106",
        "location": "Chicago, IL",
        "status": "available",
        "workload_level": "high",
        "workload_percentage": 90,
        "active_tasks": 5,
        "logged_hours": 45,
        "attendance_percentage": 98,
        "manager_id": "admin1"
    }
]


# ============== HR DATA ==============

PERFORMANCE_REVIEWS = [
    {
        "id": "pr1",
        "employee_id": "1",
        "employee_name": "Alex Chen",
        "reviewer_id": "5",
        "reviewer_name": "John Doe",
        "period": "Q4 2025",
        "rating": 4.5,
        "goals_met": 8,
        "goals_total": 10,
        "strengths": ["Problem solving", "Code quality", "Team collaboration"],
        "improvements": ["Documentation", "Time estimation"],
        "comments": "Excellent quarter with strong technical delivery",
        "status": "acknowledged",
        "created_at": "2026-01-05",
        "updated_at": "2026-01-10"
    },
    {
        "id": "pr2",
        "employee_id": "2",
        "employee_name": "Maria Garcia",
        "reviewer_id": "5",
        "reviewer_name": "John Doe",
        "period": "Q4 2025",
        "rating": 4.8,
        "goals_met": 9,
        "goals_total": 10,
        "strengths": ["Design thinking", "User research", "Creativity"],
        "improvements": ["Technical handoff"],
        "comments": "Outstanding design work this quarter",
        "status": "submitted",
        "created_at": "2026-01-06",
        "updated_at": "2026-01-08"
    }
]

CANDIDATES = [
    {
        "id": "cand1",
        "name": "Michael Scott",
        "email": "michael.scott@email.com",
        "phone": "+1-555-1001",
        "position": "Senior Developer",
        "department": "Engineering",
        "status": "interview",
        "resume_url": None,
        "notes": "Strong background in React and Node.js",
        "rating": 4.2,
        "applied_at": "2026-01-10"
    },
    {
        "id": "cand2",
        "name": "Pam Beesly",
        "email": "pam.beesly@email.com",
        "phone": "+1-555-1002",
        "position": "UI/UX Designer",
        "department": "Design",
        "status": "screening",
        "resume_url": None,
        "notes": "Beautiful portfolio, 5 years experience",
        "rating": 4.5,
        "applied_at": "2026-01-12"
    },
    {
        "id": "cand3",
        "name": "Dwight Schrute",
        "email": "dwight.schrute@email.com",
        "phone": "+1-555-1003",
        "position": "Sales Manager",
        "department": "Sales",
        "status": "offer",
        "resume_url": None,
        "notes": "Top performer at previous company",
        "rating": 4.8,
        "applied_at": "2026-01-08"
    }
]

ONBOARDING_CHECKLISTS = [
    {
        "id": "onb1",
        "employee_id": "new1",
        "employee_name": "New Hire - Dwight Schrute",
        "start_date": "2026-01-20",
        "tasks": [
            {"id": "t1", "title": "Complete HR paperwork", "description": "Fill all required forms", "assignee": "HR", "due_date": "2026-01-20", "status": "completed"},
            {"id": "t2", "title": "IT setup", "description": "Laptop and accounts setup", "assignee": "IT", "due_date": "2026-01-20", "status": "in-progress"},
            {"id": "t3", "title": "Team introduction", "description": "Meet the team", "assignee": "Manager", "due_date": "2026-01-21", "status": "pending"},
            {"id": "t4", "title": "Training sessions", "description": "Complete onboarding training", "assignee": "HR", "due_date": "2026-01-25", "status": "pending"}
        ],
        "progress": 25.0
    }
]


# ============== FINANCE DATA ==============

GL_ACCOUNTS = [
    {"id": "gl1", "code": "1000", "name": "Cash", "type": "Asset", "balance": 250000, "currency": "USD", "status": "Active"},
    {"id": "gl2", "code": "1100", "name": "Accounts Receivable", "type": "Asset", "balance": 85000, "currency": "USD", "status": "Active"},
    {"id": "gl3", "code": "1200", "name": "Inventory", "type": "Asset", "balance": 120000, "currency": "USD", "status": "Active"},
    {"id": "gl4", "code": "1500", "name": "Fixed Assets", "type": "Asset", "balance": 500000, "currency": "USD", "status": "Active"},
    {"id": "gl5", "code": "2000", "name": "Accounts Payable", "type": "Liability", "balance": 45000, "currency": "USD", "status": "Active"},
    {"id": "gl6", "code": "2100", "name": "Accrued Expenses", "type": "Liability", "balance": 12000, "currency": "USD", "status": "Active"},
    {"id": "gl7", "code": "2500", "name": "Long-term Debt", "type": "Liability", "balance": 200000, "currency": "USD", "status": "Active"},
    {"id": "gl8", "code": "3000", "name": "Common Stock", "type": "Equity", "balance": 100000, "currency": "USD", "status": "Active"},
    {"id": "gl9", "code": "3100", "name": "Retained Earnings", "type": "Equity", "balance": 450000, "currency": "USD", "status": "Active"},
    {"id": "gl10", "code": "4000", "name": "Sales Revenue", "type": "Revenue", "balance": 890000, "currency": "USD", "status": "Active"},
    {"id": "gl11", "code": "4100", "name": "Service Revenue", "type": "Revenue", "balance": 210000, "currency": "USD", "status": "Active"},
    {"id": "gl12", "code": "5000", "name": "Cost of Goods Sold", "type": "Expense", "balance": 320000, "currency": "USD", "status": "Active"},
    {"id": "gl13", "code": "5100", "name": "Salaries & Wages", "type": "Expense", "balance": 180000, "currency": "USD", "status": "Active"},
    {"id": "gl14", "code": "5200", "name": "Rent Expense", "type": "Expense", "balance": 48000, "currency": "USD", "status": "Active"},
    {"id": "gl15", "code": "5300", "name": "Utilities", "type": "Expense", "balance": 12000, "currency": "USD", "status": "Active"}
]

JOURNAL_ENTRIES = [
    {"id": "je1", "date": "2026-01-10", "description": "Monthly rent payment", "debit_account": "5200", "credit_account": "1000", "amount": 4000, "reference": "JE-2026-001", "status": "Posted", "created_by": "Sarah Connor"},
    {"id": "je2", "date": "2026-01-09", "description": "Customer payment received", "debit_account": "1000", "credit_account": "1100", "amount": 15000, "reference": "JE-2026-002", "status": "Posted", "created_by": "Sarah Connor"},
    {"id": "je3", "date": "2026-01-08", "description": "Inventory purchase", "debit_account": "1200", "credit_account": "2000", "amount": 25000, "reference": "JE-2026-003", "status": "Posted", "created_by": "John Doe"},
    {"id": "je4", "date": "2026-01-07", "description": "Payroll accrual", "debit_account": "5100", "credit_account": "2100", "amount": 45000, "reference": "JE-2026-004", "status": "Draft", "created_by": "Sarah Connor"}
]

VENDORS = [
    {"id": "v1", "code": "VND-001", "name": "TechSupply Corp", "email": "billing@techsupply.com", "phone": "+1-555-0101", "address": "123 Tech Blvd, San Francisco, CA", "payment_terms": "Net 30", "balance": 12500, "status": "Active"},
    {"id": "v2", "code": "VND-002", "name": "Office Essentials Inc", "email": "accounts@officeessentials.com", "phone": "+1-555-0102", "address": "456 Commerce St, New York, NY", "payment_terms": "Net 45", "balance": 8750, "status": "Active"},
    {"id": "v3", "code": "VND-003", "name": "Cloud Services LLC", "email": "finance@cloudservices.io", "phone": "+1-555-0103", "address": "789 Data Center Rd, Seattle, WA", "payment_terms": "Net 15", "balance": 5200, "status": "Active"},
    {"id": "v4", "code": "VND-004", "name": "Marketing Pro Agency", "email": "invoices@marketingpro.com", "phone": "+1-555-0104", "address": "321 Ad Ave, Los Angeles, CA", "payment_terms": "Net 30", "balance": 18500, "status": "Active"},
    {"id": "v5", "code": "VND-005", "name": "Industrial Equipment Co", "email": "ar@industrialequip.com", "phone": "+1-555-0105", "address": "567 Factory Ln, Detroit, MI", "payment_terms": "Net 60", "balance": 0, "status": "Inactive"}
]

CUSTOMERS = [
    {"id": "c1", "code": "CUS-001", "name": "Acme Corporation", "email": "ap@acme.com", "phone": "+1-555-1001", "address": "100 Innovation Dr, Austin, TX", "credit_limit": 100000, "balance": 35000, "status": "Active"},
    {"id": "c2", "code": "CUS-002", "name": "Global Enterprises", "email": "payments@globalent.com", "phone": "+1-555-1002", "address": "200 World Trade Center, New York, NY", "credit_limit": 250000, "balance": 28000, "status": "Active"},
    {"id": "c3", "code": "CUS-003", "name": "StartUp Dynamics", "email": "finance@startupdyn.io", "phone": "+1-555-1003", "address": "50 Venture Way, San Jose, CA", "credit_limit": 50000, "balance": 12000, "status": "Active"},
    {"id": "c4", "code": "CUS-004", "name": "Retail Giants Inc", "email": "accounts@retailgiants.com", "phone": "+1-555-1004", "address": "800 Shopping Plaza, Chicago, IL", "credit_limit": 500000, "balance": 10000, "status": "Active"}
]

INVOICES = [
    {"id": "inv1", "invoice_number": "INV-2026-001", "type": "Payable", "vendor_or_customer_id": "v1", "vendor_or_customer_name": "TechSupply Corp", "date": "2026-01-05", "due_date": "2026-02-04", "amount": 12500, "paid_amount": 0, "status": "Pending", "items": [{"description": "Server Hardware", "quantity": 5, "unit_price": 2500, "total": 12500}]},
    {"id": "inv2", "invoice_number": "INV-2026-002", "type": "Payable", "vendor_or_customer_id": "v2", "vendor_or_customer_name": "Office Essentials Inc", "date": "2025-12-15", "due_date": "2026-01-29", "amount": 3750, "paid_amount": 3750, "status": "Paid", "items": [{"description": "Office Supplies", "quantity": 1, "unit_price": 3750, "total": 3750}]},
    {"id": "inv3", "invoice_number": "AR-2026-001", "type": "Receivable", "vendor_or_customer_id": "c1", "vendor_or_customer_name": "Acme Corporation", "date": "2026-01-02", "due_date": "2026-02-01", "amount": 35000, "paid_amount": 0, "status": "Pending", "items": [{"description": "Software License", "quantity": 10, "unit_price": 3500, "total": 35000}]},
    {"id": "inv4", "invoice_number": "AR-2026-002", "type": "Receivable", "vendor_or_customer_id": "c2", "vendor_or_customer_name": "Global Enterprises", "date": "2025-12-01", "due_date": "2025-12-31", "amount": 28000, "paid_amount": 0, "status": "Overdue", "items": [{"description": "Consulting Services", "quantity": 40, "unit_price": 700, "total": 28000}]}
]

PAYMENTS = [
    {"id": "pay1", "date": "2026-01-08", "vendor_id": "v2", "vendor_name": "Office Essentials Inc", "invoice_id": "inv2", "invoice_number": "INV-2026-002", "amount": 3750, "method": "ACH", "reference": "PAY-2026-001", "status": "Completed"},
    {"id": "pay2", "date": "2026-01-10", "vendor_id": "v3", "vendor_name": "Cloud Services LLC", "invoice_id": "", "invoice_number": "", "amount": 5200, "method": "Wire", "reference": "PAY-2026-002", "status": "Pending"}
]

BUDGETS = [
    {
        "id": "bud1",
        "name": "Q1 2026 Operations",
        "fiscal_year": "2026",
        "department": "Operations",
        "total_budget": 500000,
        "allocated": 450000,
        "spent": 125000,
        "status": "Active",
        "line_items": [
            {"id": "bl1", "category": "Salaries", "budgeted": 200000, "actual": 50000},
            {"id": "bl2", "category": "Equipment", "budgeted": 100000, "actual": 35000},
            {"id": "bl3", "category": "Software", "budgeted": 75000, "actual": 25000},
            {"id": "bl4", "category": "Travel", "budgeted": 50000, "actual": 10000},
            {"id": "bl5", "category": "Training", "budgeted": 25000, "actual": 5000}
        ]
    },
    {
        "id": "bud2",
        "name": "Marketing FY2026",
        "fiscal_year": "2026",
        "department": "Marketing",
        "total_budget": 350000,
        "allocated": 350000,
        "spent": 85000,
        "status": "Active",
        "line_items": [
            {"id": "bl6", "category": "Digital Ads", "budgeted": 150000, "actual": 40000},
            {"id": "bl7", "category": "Events", "budgeted": 100000, "actual": 25000},
            {"id": "bl8", "category": "Content", "budgeted": 50000, "actual": 15000},
            {"id": "bl9", "category": "Tools", "budgeted": 50000, "actual": 5000}
        ]
    }
]

EXPENSES = [
    {"id": "exp1", "employee_id": "ae1", "employee_name": "Alex Chen", "date": "2026-01-09", "category": "Travel", "description": "Client meeting - flight tickets", "amount": 450, "receipt": None, "status": "Submitted", "approved_by": None, "approval_date": None, "notes": None},
    {"id": "exp2", "employee_id": "ae1", "employee_name": "Alex Chen", "date": "2026-01-08", "category": "Meals", "description": "Team lunch", "amount": 85, "receipt": None, "status": "Approved", "approved_by": "Sarah Connor", "approval_date": "2026-01-09", "notes": None},
    {"id": "exp3", "employee_id": "ae2", "employee_name": "Maria Garcia", "date": "2026-01-07", "category": "Software", "description": "Annual subscription - Design tool", "amount": 299, "receipt": None, "status": "Submitted", "approved_by": None, "approval_date": None, "notes": None},
    {"id": "exp4", "employee_id": "ae1", "employee_name": "Alex Chen", "date": "2026-01-05", "category": "Office Supplies", "description": "Keyboard and mouse", "amount": 120, "receipt": None, "status": "Reimbursed", "approved_by": "Sarah Connor", "approval_date": "2026-01-06", "notes": None},
    {"id": "exp5", "employee_id": "ae3", "employee_name": "James Wilson", "date": "2026-01-04", "category": "Travel", "description": "Conference registration", "amount": 500, "receipt": None, "status": "Rejected", "approved_by": "Sarah Connor", "approval_date": None, "notes": "Exceeds conference budget"}
]

PAYROLL_RECORDS = [
    {"id": "pr1", "employee_id": "ae1", "employee_name": "Alex Chen", "period": "December 2025", "basic_salary": 8000, "allowances": 500, "deductions": 200, "tax_withheld": 1500, "net_pay": 6800, "status": "Paid", "payment_date": "2025-12-28"},
    {"id": "pr2", "employee_id": "ae2", "employee_name": "Maria Garcia", "period": "December 2025", "basic_salary": 7500, "allowances": 400, "deductions": 150, "tax_withheld": 1400, "net_pay": 6350, "status": "Paid", "payment_date": "2025-12-28"},
    {"id": "pr3", "employee_id": "ae3", "employee_name": "James Wilson", "period": "December 2025", "basic_salary": 6000, "allowances": 300, "deductions": 100, "tax_withheld": 1100, "net_pay": 5100, "status": "Paid", "payment_date": "2025-12-28"},
    {"id": "pr4", "employee_id": "ae1", "employee_name": "Alex Chen", "period": "January 2026", "basic_salary": 8000, "allowances": 500, "deductions": 200, "tax_withheld": 1500, "net_pay": 6800, "status": "Pending", "payment_date": None}
]

TAX_RECORDS = [
    {"id": "tax1", "type": "VAT", "period": "Q4 2025", "amount": 45000, "due_date": "2026-01-20", "status": "Upcoming", "payment_reference": None},
    {"id": "tax2", "type": "Corporate", "period": "FY 2025", "amount": 125000, "due_date": "2026-03-31", "status": "Upcoming", "payment_reference": None},
    {"id": "tax3", "type": "Payroll", "period": "December 2025", "amount": 12000, "due_date": "2026-01-15", "status": "Paid", "payment_reference": "TAX-PAY-2025-12"}
]


# ============== WORKSTREAM DATA ==============

WORKSTREAM_PROJECTS = [
    {"id": "proj-1", "name": "Karyam Platform", "key": "KAR", "color": "#3B82F6", "lead": "John Doe", "type": "software"},
    {"id": "proj-2", "name": "Mobile App v2", "key": "MOB", "color": "#10B981", "lead": "Maria Garcia", "type": "software"},
    {"id": "proj-3", "name": "Customer Success", "key": "CS", "color": "#F59E0B", "lead": "Alex Chen", "type": "business"}
]

EPICS = [
    {"id": "epic-1", "name": "User Authentication", "color": "#8B5CF6", "project_id": "proj-1"},
    {"id": "epic-2", "name": "Dashboard Redesign", "color": "#EC4899", "project_id": "proj-1"},
    {"id": "epic-3", "name": "Performance Optimization", "color": "#06B6D4", "project_id": "proj-1"},
    {"id": "epic-4", "name": "Onboarding Flow", "color": "#F97316", "project_id": "proj-2"}
]

SPRINTS = [
    {"id": "sprint-1", "name": "Sprint 12 - Q4 Final", "project_id": "proj-1", "start_date": "Jan 1", "end_date": "Jan 14", "status": "active", "goal": "Complete auth flow and launch dashboard beta"},
    {"id": "sprint-2", "name": "Sprint 13", "project_id": "proj-1", "start_date": "Jan 15", "end_date": "Jan 28", "status": "future", "goal": None},
    {"id": "sprint-3", "name": "Sprint 11", "project_id": "proj-1", "start_date": "Dec 18", "end_date": "Dec 31", "status": "completed", "goal": None}
]

WORKSTREAM_TASKS = [
    {
        "id": "t-1", "key": "KAR-101", "title": "Implement OAuth 2.0 login flow",
        "description": "Set up OAuth integration with Google and GitHub providers",
        "type": "story", "status": "in-progress", "priority": "highest",
        "assignee": {"id": "1", "name": "Alex Chen", "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"},
        "reporter": {"id": "5", "name": "John Doe", "avatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop"},
        "project_id": "proj-1", "epic_id": "epic-1", "sprint_id": "sprint-1",
        "story_points": 8, "due_date": "Jan 10", "created_at": "Dec 15", "updated_at": "Jan 5",
        "labels": ["authentication", "security"], "comments": 5, "attachments": 2
    },
    {
        "id": "t-2", "key": "KAR-102", "title": "Design new dashboard header component",
        "description": None, "type": "task", "status": "review", "priority": "high",
        "assignee": {"id": "2", "name": "Maria Garcia", "avatar": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"},
        "reporter": {"id": "5", "name": "John Doe", "avatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop"},
        "project_id": "proj-1", "epic_id": "epic-2", "sprint_id": "sprint-1",
        "story_points": 5, "due_date": "Jan 8", "created_at": "Dec 20", "updated_at": "Jan 6",
        "labels": ["ui", "design"], "comments": 12, "attachments": 0
    },
    {
        "id": "t-3", "key": "KAR-103", "title": "Fix memory leak in chart component",
        "description": None, "type": "bug", "status": "todo", "priority": "high",
        "assignee": {"id": "3", "name": "James Wilson", "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop"},
        "reporter": {"id": "1", "name": "Alex Chen", "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"},
        "project_id": "proj-1", "epic_id": "epic-3", "sprint_id": "sprint-1",
        "story_points": 3, "due_date": "Jan 12", "created_at": "Jan 2", "updated_at": "Jan 2",
        "labels": ["bug", "performance"], "comments": 0, "attachments": 0
    },
    {
        "id": "t-4", "key": "KAR-104", "title": "Set up CI/CD pipeline for staging",
        "description": None, "type": "task", "status": "done", "priority": "medium",
        "assignee": {"id": "4", "name": "Priya Patel", "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop"},
        "reporter": {"id": "5", "name": "John Doe", "avatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop"},
        "project_id": "proj-1", "epic_id": None, "sprint_id": "sprint-1",
        "story_points": 5, "due_date": None, "created_at": "Dec 18", "updated_at": "Jan 3",
        "labels": ["devops", "infrastructure"], "comments": 3, "attachments": 0
    },
    {
        "id": "t-5", "key": "KAR-105", "title": "Write unit tests for auth module",
        "description": None, "type": "subtask", "status": "in-progress", "priority": "medium",
        "assignee": {"id": "1", "name": "Alex Chen", "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"},
        "reporter": {"id": "1", "name": "Alex Chen", "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"},
        "project_id": "proj-1", "epic_id": "epic-1", "sprint_id": "sprint-1",
        "story_points": 3, "due_date": None, "created_at": "Jan 4", "updated_at": "Jan 5",
        "labels": ["testing"], "comments": 0, "attachments": 0
    },
    {
        "id": "t-6", "key": "KAR-106", "title": "Update API documentation",
        "description": None, "type": "task", "status": "todo", "priority": "low",
        "assignee": {"id": "3", "name": "James Wilson", "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop"},
        "reporter": {"id": "5", "name": "John Doe", "avatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop"},
        "project_id": "proj-1", "epic_id": None, "sprint_id": "sprint-1",
        "story_points": 2, "due_date": None, "created_at": "Jan 5", "updated_at": "Jan 5",
        "labels": ["documentation"], "comments": 0, "attachments": 0
    },
    {
        "id": "t-7", "key": "KAR-107", "title": "Implement real-time notifications",
        "description": None, "type": "story", "status": "todo", "priority": "high",
        "assignee": None,
        "reporter": {"id": "5", "name": "John Doe", "avatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop"},
        "project_id": "proj-1", "epic_id": "epic-2", "sprint_id": None,
        "story_points": 13, "due_date": None, "created_at": "Dec 10", "updated_at": "Dec 10",
        "labels": ["feature", "notifications"], "comments": 0, "attachments": 0
    }
]


# ============== CALENDAR DATA ==============

CALENDAR_EVENTS = [
    {"id": "evt1", "title": "Company All-Hands", "description": "Quarterly all-hands meeting", "date": "2026-01-20", "start_time": "10:00", "end_time": "11:00", "type": "meeting", "attendees": ["All"]},
    {"id": "evt2", "title": "Republic Day", "description": "National Holiday", "date": "2026-01-26", "start_time": None, "end_time": None, "type": "holiday", "attendees": None},
    {"id": "evt3", "title": "Sprint 12 Review", "description": "Sprint review and demo", "date": "2026-01-14", "start_time": "14:00", "end_time": "15:00", "type": "meeting", "attendees": ["Engineering", "Product"]},
    {"id": "evt4", "title": "Q1 Budget Deadline", "description": "Submit Q1 budget proposals", "date": "2026-01-31", "start_time": None, "end_time": None, "type": "deadline", "attendees": ["Finance"]},
    {"id": "evt5", "title": "James Wilson - PTO", "description": "Personal time off", "date": "2026-01-18", "start_time": None, "end_time": None, "type": "out-of-office", "attendees": ["James Wilson"]}
]
