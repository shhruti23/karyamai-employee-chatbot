import uuid
from typing import Optional, List
from sqlmodel import Field, SQLModel, Relationship

class GLAccount(SQLModel, table=True):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    code: str = Field(index=True)
    name: str
    type: str # Asset, Liability, etc.
    balance: float = 0.0
    currency: str = "USD"
    status: str = "Active"

class JournalEntry(SQLModel, table=True):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    date: str
    description: str
    debit_account: str
    credit_account: str
    amount: float
    reference: str
    status: str = "Draft"
    created_by: str

class Vendor(SQLModel, table=True):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    code: str
    name: str
    email: str
    phone: Optional[str] = None
    address: Optional[str] = None
    payment_terms: str = "Net 30"
    balance: float = 0.0
    status: str = "Active"

class Customer(SQLModel, table=True):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    code: str
    name: str
    email: str
    phone: Optional[str] = None
    address: Optional[str] = None
    credit_limit: float = 0.0
    balance: float = 0.0
    status: str = "Active"

class Invoice(SQLModel, table=True):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    invoice_number: str
    type: str # Payable, Receivable
    vendor_or_customer_id: str
    vendor_or_customer_name: str
    date: str
    due_date: str
    amount: float
    paid_amount: float = 0.0
    status: str = "Draft"
    
    items: List["InvoiceItem"] = Relationship(back_populates="invoice")

class InvoiceItem(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    invoice_id: str = Field(foreign_key="invoice.id")
    description: str
    quantity: int
    unit_price: float
    total: float
    
    invoice: Optional[Invoice] = Relationship(back_populates="items")

class Payment(SQLModel, table=True):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    date: str
    vendor_id: str
    vendor_name: str
    invoice_id: Optional[str] = None
    invoice_number: Optional[str] = None
    amount: float
    method: str
    reference: str
    status: str = "Pending"

class Budget(SQLModel, table=True):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    name: str
    fiscal_year: str
    department: str
    total_budget: float
    allocated: float = 0.0
    spent: float = 0.0
    status: str = "Draft"
    
    line_items: List["BudgetLineItem"] = Relationship(back_populates="budget")

class BudgetLineItem(SQLModel, table=True):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    budget_id: str = Field(foreign_key="budget.id")
    category: str
    budgeted: float
    actual: float
    
    budget: Optional[Budget] = Relationship(back_populates="line_items")

class Expense(SQLModel, table=True):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    employee_id: str
    employee_name: str
    date: str
    category: str
    description: str
    amount: float
    receipt: Optional[str] = None  # Legacy field
    receipt_url: Optional[str] = None  # New field for uploaded receipts
    department: Optional[str] = None  # Employee's department
    status: str = "Draft"
    submitted_date: Optional[str] = None  # When submitted (Draft -> Submitted)
    approved_by: Optional[str] = None
    approval_date: Optional[str] = None
    rejection_reason: Optional[str] = None  # Predefined rejection reason
    rejection_comment: Optional[str] = None  # Custom comment if reason is "Other"
    reimbursement_date: Optional[str] = None  # When payment was made
    notes: Optional[str] = None  # Legacy/general notes

class PayrollRecord(SQLModel, table=True):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    employee_id: str
    employee_name: str
    period: str
    basic_salary: float
    allowances: float = 0.0
    deductions: float = 0.0
    tax_withheld: float = 0.0
    net_pay: float
    status: str = "Draft"
    payment_date: Optional[str] = None

class TaxRecord(SQLModel, table=True):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    type: str
    period: str
    amount: float
    due_date: str
    status: str = "Upcoming"
    payment_reference: Optional[str] = None
