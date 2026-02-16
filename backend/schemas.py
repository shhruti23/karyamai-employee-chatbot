"""
Pydantic models for request/response schemas
"""
from pydantic import BaseModel, EmailStr
from typing import Optional, List, Literal
from datetime import datetime


# ============== AUTH SCHEMAS ==============

class LoginRequest(BaseModel):
    password: str


class ForgotPasswordRequest(BaseModel):
    email: EmailStr


class ResetPasswordRequest(BaseModel):
    token: str
    new_password: str



class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: "UserResponse"


class UserBase(BaseModel):
    email: str
    name: str
    role: Literal["manager", "employee", "admin"]
    department: str
    position: Optional[str] = None
    avatar: Optional[str] = None
    phone: Optional[str] = None


class UserResponse(UserBase):
    id: str

    class Config:
        from_attributes = True


# ============== EMPLOYEE SCHEMAS ==============

class EmployeeBase(BaseModel):
    name: str
    email: str
    role: str
    department: str
    position: Optional[str] = None
    avatar: Optional[str] = None
    phone: Optional[str] = None
    location: Optional[str] = None
    status: Literal["available", "busy", "on-leave"] = "available"
    workload_level: Literal["low", "medium", "high", "overload"] = "medium"
    workload_percentage: int = 0
    active_tasks: int = 0
    logged_hours: int = 0
    attendance_percentage: float = 100.0
    # Interviewer capability fields
    skills: Optional[str] = None
    interview_level: Optional[str] = None
    is_interviewer: bool = False


class EmployeeCreate(EmployeeBase):
    pass





class EmployeeUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[str] = None
    role: Optional[str] = None
    department: Optional[str] = None
    position: Optional[str] = None
    avatar: Optional[str] = None
    phone: Optional[str] = None
    location: Optional[str] = None
    status: Optional[Literal["available", "busy", "on-leave"]] = None
    workload_level: Optional[Literal["low", "medium", "high", "overload"]] = None
    workload_percentage: Optional[int] = None
    skills: Optional[str] = None
    interview_level: Optional[str] = None
    is_interviewer: Optional[bool] = None


class EmployeeResponse(EmployeeBase):
    id: str

    class Config:
        from_attributes = True


class EmployeeStats(BaseModel):
    attendance_percentage: float
    performance_score: float
    tasks_completed: int
    tasks_in_progress: int
    logged_hours: int


# ============== HR SCHEMAS ==============

class PerformanceReviewBase(BaseModel):
    employee_id: str
    employee_name: str
    reviewer_id: str
    reviewer_name: str
    period: str
    rating: float
    goals_met: int
    goals_total: int
    strengths: List[str]
    improvements: List[str]
    comments: Optional[str] = None
    status: Literal["draft", "submitted", "acknowledged"] = "draft"


class PerformanceReviewCreate(PerformanceReviewBase):
    pass


class PerformanceReviewUpdate(BaseModel):
    rating: Optional[float] = None
    goals_met: Optional[int] = None
    strengths: Optional[List[str]] = None
    improvements: Optional[List[str]] = None
    comments: Optional[str] = None
    status: Optional[Literal["draft", "submitted", "acknowledged"]] = None


class PerformanceReviewResponse(PerformanceReviewBase):
    id: str
    created_at: str
    updated_at: str

    class Config:
        from_attributes = True


class CandidateBase(BaseModel):
    name: str
    email: str
    phone: Optional[str] = None
    position: str
    department: str
    status: Literal["applied", "screening", "interview", "offer", "hired", "rejected"] = "applied"
    resume_url: Optional[str] = None
    notes: Optional[str] = None
    rating: Optional[float] = None
    # Interview matching fields
    skills: Optional[str] = None
    interview_stage: Optional[str] = None


class CandidateCreate(CandidateBase):
    pass


class CandidateUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    position: Optional[str] = None
    department: Optional[str] = None
    status: Optional[Literal["applied", "screening", "interview", "offer", "hired", "rejected"]] = None
    resume_url: Optional[str] = None
    notes: Optional[str] = None
    rating: Optional[float] = None
    skills: Optional[str] = None
    interview_stage: Optional[str] = None


class CandidateResponse(CandidateBase):
    id: str
    applied_at: str

    class Config:
        from_attributes = True


class OnboardingTask(BaseModel):
    id: str
    title: str
    description: Optional[str] = None
    assignee: str
    due_date: str
    status: Literal["pending", "in-progress", "completed"] = "pending"


class OnboardingChecklist(BaseModel):
    id: str
    employee_id: str
    employee_name: str
    start_date: str
    tasks: List[OnboardingTask]
    progress: float


class OnboardingChecklistCreate(BaseModel):
    employee_id: str
    start_date: str


class OnboardingTaskUpdate(BaseModel):
    status: Literal["pending", "in-progress", "completed"]


# ============== FINANCE SCHEMAS ==============

class GLAccountBase(BaseModel):
    code: str
    name: str
    type: Literal["Asset", "Liability", "Equity", "Revenue", "Expense"]
    balance: float = 0.0
    currency: str = "USD"
    status: Literal["Active", "Inactive"] = "Active"


class GLAccountCreate(GLAccountBase):
    pass


class GLAccountUpdate(BaseModel):
    name: Optional[str] = None
    balance: Optional[float] = None
    status: Optional[Literal["Active", "Inactive"]] = None


class GLAccountResponse(GLAccountBase):
    id: str

    class Config:
        from_attributes = True


class JournalEntryBase(BaseModel):
    date: str
    description: str
    debit_account: str
    credit_account: str
    amount: float
    reference: str
    status: Literal["Draft", "Posted", "Reversed"] = "Draft"
    created_by: str


class JournalEntryCreate(JournalEntryBase):
    pass


class JournalEntryUpdate(BaseModel):
    description: Optional[str] = None
    debit_account: Optional[str] = None
    credit_account: Optional[str] = None
    amount: Optional[float] = None
    status: Optional[Literal["Draft", "Posted", "Reversed"]] = None


class JournalEntryResponse(JournalEntryBase):
    id: str

    class Config:
        from_attributes = True


class VendorBase(BaseModel):
    code: str
    name: str
    email: str
    phone: Optional[str] = None
    address: Optional[str] = None
    payment_terms: str = "Net 30"
    balance: float = 0.0
    status: Literal["Active", "Inactive"] = "Active"


class VendorCreate(VendorBase):
    pass


class VendorUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    address: Optional[str] = None
    payment_terms: Optional[str] = None
    balance: Optional[float] = None
    status: Optional[Literal["Active", "Inactive"]] = None


class VendorResponse(VendorBase):
    id: str

    class Config:
        from_attributes = True


class CustomerBase(BaseModel):
    code: str
    name: str
    email: str
    phone: Optional[str] = None
    address: Optional[str] = None
    credit_limit: float = 0.0
    balance: float = 0.0
    status: Literal["Active", "Inactive"] = "Active"


class CustomerCreate(CustomerBase):
    pass


class CustomerUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    address: Optional[str] = None
    credit_limit: Optional[float] = None
    balance: Optional[float] = None
    status: Optional[Literal["Active", "Inactive"]] = None


class CustomerResponse(CustomerBase):
    id: str

    class Config:
        from_attributes = True


class InvoiceItem(BaseModel):
    description: str
    quantity: int
    unit_price: float
    total: float


class InvoiceBase(BaseModel):
    invoice_number: str
    type: Literal["Payable", "Receivable"]
    vendor_or_customer_id: str
    vendor_or_customer_name: str
    date: str
    due_date: str
    amount: float
    paid_amount: float = 0.0
    status: Literal["Draft", "Pending", "Paid", "Overdue", "Cancelled"] = "Draft"
    items: List[InvoiceItem]


class InvoiceCreate(InvoiceBase):
    pass


class InvoiceUpdate(BaseModel):
    status: Optional[Literal["Draft", "Pending", "Paid", "Overdue", "Cancelled"]] = None
    paid_amount: Optional[float] = None


class InvoiceResponse(InvoiceBase):
    id: str

    class Config:
        from_attributes = True


class PaymentBase(BaseModel):
    date: str
    vendor_id: str
    vendor_name: str
    invoice_id: Optional[str] = None
    invoice_number: Optional[str] = None
    amount: float
    method: Literal["Bank Transfer", "Check", "ACH", "Wire"]
    reference: str
    status: Literal["Pending", "Completed", "Failed"] = "Pending"


class PaymentCreate(PaymentBase):
    pass


class PaymentResponse(PaymentBase):
    id: str

    class Config:
        from_attributes = True


class BudgetLineItem(BaseModel):
    id: str
    category: str
    budgeted: float
    actual: float


class BudgetBase(BaseModel):
    name: str
    fiscal_year: str
    department: str
    total_budget: float
    allocated: float = 0.0
    spent: float = 0.0
    status: Literal["Draft", "Approved", "Active", "Closed"] = "Draft"
    line_items: List[BudgetLineItem]


class BudgetCreate(BudgetBase):
    pass


class BudgetUpdate(BaseModel):
    name: Optional[str] = None
    allocated: Optional[float] = None
    spent: Optional[float] = None
    status: Optional[Literal["Draft", "Approved", "Active", "Closed"]] = None
    line_items: Optional[List[BudgetLineItem]] = None


class BudgetResponse(BudgetBase):
    id: str

    class Config:
        from_attributes = True


class ExpenseBase(BaseModel):
    employee_id: str
    employee_name: str
    date: str
    category: str
    description: str
    amount: float
    receipt: Optional[str] = None  # Legacy field
    receipt_url: Optional[str] = None
    department: Optional[str] = None
    status: Literal["Draft", "Submitted", "Approved", "Rejected", "Reimbursed"] = "Draft"
    submitted_date: Optional[str] = None
    approved_by: Optional[str] = None
    approval_date: Optional[str] = None
    rejection_reason: Optional[Literal[
        "Insufficient Documentation",
        "Exceeds Policy Limit",
        "Duplicate Submission",
        "Unapproved Expense Category",
        "Missing Approval",
        "Non-Business Expense",
        "Invalid Receipt",
        "Other"
    ]] = None
    rejection_comment: Optional[str] = None
    reimbursement_date: Optional[str] = None
    notes: Optional[str] = None


class ExpenseCreate(ExpenseBase):
    pass


class ExpenseStatusUpdate(BaseModel):
    status: Literal["Approved", "Rejected"]
    approved_by: str
    rejection_reason: Optional[Literal[
        "Insufficient Documentation",
        "Exceeds Policy Limit",
        "Duplicate Submission",
        "Unapproved Expense Category",
        "Missing Approval",
        "Non-Business Expense",
        "Invalid Receipt",
        "Other"
    ]] = None
    rejection_comment: Optional[str] = None  # Required when rejection_reason is "Other"
    notes: Optional[str] = None  # Legacy field


class ExpenseUpdate(BaseModel):
    date: Optional[str] = None
    category: Optional[str] = None
    description: Optional[str] = None
    amount: Optional[float] = None
    receipt_url: Optional[str] = None
    receipt: Optional[str] = None



class ExpenseResponse(ExpenseBase):
    id: str

    class Config:
        from_attributes = True


class PayrollRecordBase(BaseModel):
    employee_id: str
    employee_name: str
    period: str
    basic_salary: float
    allowances: float = 0.0
    deductions: float = 0.0
    tax_withheld: float = 0.0
    net_pay: float
    status: Literal["Draft", "Pending", "Paid"] = "Draft"
    payment_date: Optional[str] = None


class PayrollRecordCreate(PayrollRecordBase):
    pass


class PayrollRecordUpdate(BaseModel):
    basic_salary: Optional[float] = None
    allowances: Optional[float] = None
    deductions: Optional[float] = None
    tax_withheld: Optional[float] = None
    net_pay: Optional[float] = None
    status: Optional[Literal["Draft", "Pending", "Paid"]] = None
    payment_date: Optional[str] = None


class PayrollRecordResponse(PayrollRecordBase):
    id: str

    class Config:
        from_attributes = True


class PayrollRunRequest(BaseModel):
    period: str
    employee_ids: Optional[List[str]] = None


class TaxRecordBase(BaseModel):
    type: Literal["VAT", "Corporate", "Payroll", "GST"]
    period: str
    amount: float
    due_date: str
    status: Literal["Upcoming", "Paid", "Overdue"] = "Upcoming"
    payment_reference: Optional[str] = None


class TaxRecordCreate(TaxRecordBase):
    pass


class TaxRecordUpdate(BaseModel):
    amount: Optional[float] = None
    status: Optional[Literal["Upcoming", "Paid", "Overdue"]] = None
    payment_reference: Optional[str] = None


class TaxRecordResponse(TaxRecordBase):
    id: str

    class Config:
        from_attributes = True


# ============== WORKSTREAM SCHEMAS ==============

class WorkstreamProjectBase(BaseModel):
    name: str
    key: str
    color: str
    lead: str
    type: Literal["software", "business"]


class WorkstreamProjectCreate(WorkstreamProjectBase):
    pass


class WorkstreamProjectResponse(WorkstreamProjectBase):
    id: str

    class Config:
        from_attributes = True


class TaskAssignee(BaseModel):
    id: str
    name: str
    avatar: str


class WorkstreamTaskBase(BaseModel):
    key: str
    title: str
    description: Optional[str] = None
    type: Literal["story", "bug", "task", "subtask"]
    status: Literal["todo", "in-progress", "review", "done"] = "todo"
    priority: Literal["highest", "high", "medium", "low", "lowest"] = "medium"
    assignee: Optional[TaskAssignee] = None
    reporter: TaskAssignee
    project_id: str
    epic_id: Optional[str] = None
    sprint_id: Optional[str] = None
    story_points: Optional[int] = None
    due_date: Optional[str] = None
    labels: Optional[List[str]] = None


class WorkstreamTaskCreate(WorkstreamTaskBase):
    pass


class WorkstreamTaskUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    status: Optional[Literal["todo", "in-progress", "review", "done"]] = None
    priority: Optional[Literal["highest", "high", "medium", "low", "lowest"]] = None
    assignee: Optional[TaskAssignee] = None
    sprint_id: Optional[str] = None
    story_points: Optional[int] = None
    due_date: Optional[str] = None
    labels: Optional[List[str]] = None


class WorkstreamTaskResponse(WorkstreamTaskBase):
    id: str
    created_at: str
    updated_at: str
    comments: Optional[int] = 0
    attachments: Optional[int] = 0

    class Config:
        from_attributes = True


class SprintBase(BaseModel):
    name: str
    project_id: str
    start_date: str
    end_date: str
    status: Literal["active", "future", "completed"] = "future"
    goal: Optional[str] = None


class SprintCreate(SprintBase):
    pass


class SprintResponse(SprintBase):
    id: str

    class Config:
        from_attributes = True


# ============== CALENDAR SCHEMAS ==============

class CalendarEventBase(BaseModel):
    title: str
    description: Optional[str] = None
    date: str
    start_time: Optional[str] = None
    end_time: Optional[str] = None
    type: Literal["holiday", "meeting", "deadline", "out-of-office"] = "meeting"
    attendees: Optional[List[str]] = None


class CalendarEventCreate(CalendarEventBase):
    pass


class CalendarEventResponse(CalendarEventBase):
    id: str

    class Config:
        from_attributes = True


# ============== TEAM DIRECTORY SCHEMAS ==============

class TeamMemberResponse(BaseModel):
    id: str
    name: str
    role: str
    department: str
    email: str
    phone: Optional[str] = None
    location: Optional[str] = None
    avatar: Optional[str] = None
    status: Literal["available", "busy", "on-leave"] = "available"


# ============== DASHBOARD STATS SCHEMAS ==============

class FinanceDashboardStats(BaseModel):
    total_revenue: float
    total_expenses: float
    net_income: float
    accounts_receivable: float
    accounts_payable: float
    cash_balance: float


# ============== INTERVIEW SCHEMAS ==============

class InterviewSlotBase(BaseModel):
    candidate_id: str
    start_time: str
    end_time: str


class InterviewSlotCreate(BaseModel):
    start_time: str
    end_time: str


class InterviewSlotsSubmit(BaseModel):
    """Submit multiple slots at once for a candidate"""
    slots: List[InterviewSlotCreate]


class InterviewSlotResponse(BaseModel):
    id: str
    candidate_id: str
    interviewer_id: Optional[str] = None
    start_time: str
    end_time: str
    status: str
    meet_link: Optional[str] = None
    created_at: str
    updated_at: str
    # Additional fields for display
    candidate_name: Optional[str] = None
    interviewer_name: Optional[str] = None

    class Config:
        from_attributes = True


class InterviewRequestResponse(BaseModel):
    id: str
    slot_id: str
    employee_id: str
    status: str
    created_at: str
    # Additional fields for display
    slot: Optional[InterviewSlotResponse] = None
    candidate_name: Optional[str] = None
    candidate_skills: Optional[str] = None
    candidate_position: Optional[str] = None

    class Config:
        from_attributes = True


class MatchedInterviewerResponse(BaseModel):
    """Response for matching interviewers preview"""
    id: str
    name: str
    email: str
    department: str
    skills: Optional[str] = None
    interview_level: Optional[str] = None


class InterviewAcceptResponse(BaseModel):
    message: str
    slot: InterviewSlotResponse
    calendar_event_id: Optional[str] = None


# ============== LOG POSTING SCHEMAS ==============

class JobPostingBase(BaseModel):
    title: str
    department: str
    location: str
    type: Literal["Full-time", "Part-time", "Contract", "Internship", "Freelance"]
    description: str
    requirements: Optional[str] = None
    salary_range: Optional[str] = None
    posting_platforms: Optional[List[str]] = None
    status: Literal["Open", "Closed", "Draft"] = "Open"

class JobPostingCreate(JobPostingBase):
    pass

class JobPostingUpdate(BaseModel):
    title: Optional[str] = None
    department: Optional[str] = None
    location: Optional[str] = None
    type: Optional[Literal["Full-time", "Part-time", "Contract", "Internship", "Freelance"]] = None
    description: Optional[str] = None
    requirements: Optional[str] = None
    salary_range: Optional[str] = None
    posting_platforms: Optional[List[str]] = None
    status: Optional[Literal["Open", "Closed", "Draft"]] = None

class JobPostingResponse(JobPostingBase):
    id: str
    posted_date: str
    created_at: str
    updated_at: str

    class Config:
        from_attributes = True


# ============== ADMIN SCHEMAS ==============

class UserCreate(BaseModel):
    """Schema for creating a new user (admin only)"""
    name: str
    email: EmailStr
    role: Literal["manager", "employee", "admin"]
    department: str
    position: Optional[str] = None
    avatar: Optional[str] = None
    manager_id: Optional[str] = None
    password: Optional[str] = None  # Optional - auto-generated if not provided
    phone: Optional[str] = None


class UserUpdate(BaseModel):
    """Schema for updating a user (admin only)"""
    name: Optional[str] = None
    email: Optional[EmailStr] = None
    role: Optional[Literal["manager", "employee", "admin"]] = None
    department: Optional[str] = None
    position: Optional[str] = None
    avatar: Optional[str] = None
    manager_id: Optional[str] = None
    password: Optional[str] = None  # Optional - only update if provided
    phone: Optional[str] = None


class ProfileUpdate(BaseModel):
    """Schema for a user to update their own profile"""
    name: Optional[str] = None
    avatar: Optional[str] = None
    phone: Optional[str] = None
    location: Optional[str] = None


class AdminDashboardStats(BaseModel):
    """Statistics for admin dashboard"""
    total_users: int
    admin_count: int
    manager_count: int
    employee_count: int
    total_employees: int
    total_candidates: int
    active_candidates: int
    pending_expenses: int
    total_expense_amount: float
    pending_invoices: int
    overdue_invoices: int
    total_projects: int
    total_tasks: int
    in_progress_tasks: int
    total_assets: float
    total_liabilities: float


# Update forward references
TokenResponse.model_rebuild()

