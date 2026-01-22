"""
Finance Routes - GL, AP, AR, Budgeting, Expenses, Payroll, Taxes
"""
from fastapi import APIRouter, HTTPException, status, Depends, Query
from typing import List, Optional
import uuid
from datetime import datetime
from sqlmodel import Session, select

from database import get_session
from models.finance import (
    GLAccount, JournalEntry, Vendor, Customer, Invoice, InvoiceItem,
    Payment, Budget, BudgetLineItem, Expense, PayrollRecord, TaxRecord
)
from models.employee import Employee
from schemas import (
    GLAccountCreate, GLAccountUpdate, GLAccountResponse,
    JournalEntryCreate, JournalEntryUpdate, JournalEntryResponse,
    VendorCreate, VendorUpdate, VendorResponse,
    CustomerCreate, CustomerUpdate, CustomerResponse,
    InvoiceCreate, InvoiceUpdate, InvoiceResponse,
    PaymentCreate, PaymentResponse,
    BudgetCreate, BudgetUpdate, BudgetResponse,
    ExpenseCreate, ExpenseStatusUpdate, ExpenseResponse,
    PayrollRecordCreate, PayrollRecordUpdate, PayrollRecordResponse, PayrollRunRequest,
    TaxRecordCreate, TaxRecordUpdate, TaxRecordResponse,
    FinanceDashboardStats
)
from auth import get_current_user, get_current_manager

router = APIRouter(prefix="/finance", tags=["Finance"])


def generate_id() -> str:
    return str(uuid.uuid4())


# ============== DASHBOARD STATS ==============

@router.get("/dashboard-stats", response_model=FinanceDashboardStats)
async def get_dashboard_stats(
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Get finance dashboard statistics."""
    revenue_accounts = session.exec(select(GLAccount).where(GLAccount.type == "Revenue")).all()
    expense_accounts = session.exec(select(GLAccount).where(GLAccount.type == "Expense")).all()
    
    total_revenue = sum(a.balance for a in revenue_accounts)
    total_expenses = sum(a.balance for a in expense_accounts)
    
    ar_account = session.exec(select(GLAccount).where(GLAccount.code == "1100")).first()
    ap_account = session.exec(select(GLAccount).where(GLAccount.code == "2000")).first()
    cash_account = session.exec(select(GLAccount).where(GLAccount.code == "1000")).first()
    
    return FinanceDashboardStats(
        total_revenue=total_revenue,
        total_expenses=total_expenses,
        net_income=total_revenue - total_expenses,
        accounts_receivable=ar_account.balance if ar_account else 0,
        accounts_payable=ap_account.balance if ap_account else 0,
        cash_balance=cash_account.balance if cash_account else 0
    )


# ============== GENERAL LEDGER ==============

@router.get("/gl/accounts", response_model=List[GLAccountResponse])
async def list_gl_accounts(
    type: Optional[str] = Query(None, description="Filter by account type"),
    status: Optional[str] = Query(None, description="Filter by status"),
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """List Chart of Accounts."""
    query = select(GLAccount)
    if type:
        query = query.where(GLAccount.type == type)
    if status:
        query = query.where(GLAccount.status == status)
    
    return session.exec(query).all()


@router.post("/gl/accounts", response_model=GLAccountResponse, status_code=status.HTTP_201_CREATED)
async def create_gl_account(
    account: GLAccountCreate,
    current_user: dict = Depends(get_current_manager),
    session: Session = Depends(get_session)
):
    """Create a new GL account. Managers only."""
    new_account = GLAccount(id=generate_id(), **account.model_dump())
    session.add(new_account)
    session.commit()
    session.refresh(new_account)
    return new_account


@router.put("/gl/accounts/{account_id}", response_model=GLAccountResponse)
async def update_gl_account(
    account_id: str,
    account_update: GLAccountUpdate,
    current_user: dict = Depends(get_current_manager),
    session: Session = Depends(get_session)
):
    """Update GL account details. Managers only."""
    account = session.get(GLAccount, account_id)
    if not account:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Account not found")
    
    update_data = account_update.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(account, key, value)
    
    session.add(account)
    session.commit()
    session.refresh(account)
    return account


@router.delete("/gl/accounts/{account_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_gl_account(
    account_id: str,
    current_user: dict = Depends(get_current_manager),
    session: Session = Depends(get_session)
):
    """Delete/Archive a GL account. Managers only."""
    account = session.get(GLAccount, account_id)
    if not account:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Account not found")
    
    session.delete(account)
    session.commit()
    return


@router.get("/gl/journal-entries", response_model=List[JournalEntryResponse])
async def list_journal_entries(
    status: Optional[str] = Query(None, description="Filter by status"),
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """List all journal entries."""
    query = select(JournalEntry)
    if status:
        query = query.where(JournalEntry.status == status)
    return session.exec(query).all()


@router.post("/gl/journal-entries", response_model=JournalEntryResponse, status_code=status.HTTP_201_CREATED)
async def create_journal_entry(
    entry: JournalEntryCreate,
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Post a new journal entry."""
    new_entry = JournalEntry(id=generate_id(), **entry.model_dump())
    session.add(new_entry)
    session.commit()
    session.refresh(new_entry)
    return new_entry


@router.put("/gl/journal-entries/{entry_id}", response_model=JournalEntryResponse)
async def update_journal_entry(
    entry_id: str,
    entry_update: JournalEntryUpdate,
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Update a journal entry (if not locked)."""
    entry = session.get(JournalEntry, entry_id)
    if not entry:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Entry not found")
    
    if entry.status == "Posted":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Cannot modify posted journal entries"
        )
        
    update_data = entry_update.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(entry, key, value)
        
    session.add(entry)
    session.commit()
    session.refresh(entry)
    return entry


# ============== VENDORS ==============

@router.get("/vendors", response_model=List[VendorResponse])
async def list_vendors(
    status: Optional[str] = Query(None),
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """List all vendors."""
    query = select(Vendor)
    if status:
        query = query.where(Vendor.status == status)
    return session.exec(query).all()


@router.post("/vendors", response_model=VendorResponse, status_code=status.HTTP_201_CREATED)
async def create_vendor(
    vendor: VendorCreate,
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Add a new vendor."""
    new_vendor = Vendor(id=generate_id(), **vendor.model_dump())
    session.add(new_vendor)
    session.commit()
    session.refresh(new_vendor)
    return new_vendor


@router.put("/vendors/{vendor_id}", response_model=VendorResponse)
async def update_vendor(
    vendor_id: str,
    vendor_update: VendorUpdate,
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Update vendor details."""
    vendor = session.get(Vendor, vendor_id)
    if not vendor:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Vendor not found")
        
    update_data = vendor_update.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(vendor, key, value)
        
    session.add(vendor)
    session.commit()
    session.refresh(vendor)
    return vendor


# ============== CUSTOMERS ==============

@router.get("/customers", response_model=List[CustomerResponse])
async def list_customers(
    status: Optional[str] = Query(None),
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """List all customers."""
    query = select(Customer)
    if status:
        query = query.where(Customer.status == status)
    return session.exec(query).all()


@router.post("/customers", response_model=CustomerResponse, status_code=status.HTTP_201_CREATED)
async def create_customer(
    customer: CustomerCreate,
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Add a new customer."""
    new_customer = Customer(id=generate_id(), **customer.model_dump())
    session.add(new_customer)
    session.commit()
    session.refresh(new_customer)
    return new_customer


# ============== INVOICES ==============

@router.get("/invoices/payable", response_model=List[InvoiceResponse])
async def list_payable_invoices(
    status: Optional[str] = Query(None),
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """List accounts payable invoices."""
    query = select(Invoice).where(Invoice.type == "Payable")
    if status:
        query = query.where(Invoice.status == status)
    return session.exec(query).all()


@router.get("/invoices/receivable", response_model=List[InvoiceResponse])
async def list_receivable_invoices(
    status: Optional[str] = Query(None),
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """List accounts receivable invoices."""
    query = select(Invoice).where(Invoice.type == "Receivable")
    if status:
        query = query.where(Invoice.status == status)
    return session.exec(query).all()


@router.post("/invoices", response_model=InvoiceResponse, status_code=status.HTTP_201_CREATED)
async def create_invoice(
    invoice: InvoiceCreate,
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Create a new invoice (Payable/Receivable)."""
    # Create invoice record
    invoice_data = invoice.model_dump()
    items_data = invoice_data.pop("items")
    
    new_invoice = Invoice(id=generate_id(), **invoice_data)
    session.add(new_invoice)
    session.flush() # Flush to get new_invoice.id available if we used database-generated IDs, though we generated one ourself.
    
    # Create invoice items
    for item in items_data:
        new_item = InvoiceItem(invoice_id=new_invoice.id, **item)
        session.add(new_item)
    
    session.commit()
    session.refresh(new_invoice)
    return new_invoice


# ============== PAYMENTS ==============

@router.get("/payments", response_model=List[PaymentResponse])
async def list_payments(
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """List all payments."""
    return session.exec(select(Payment)).all()


@router.post("/payments", response_model=PaymentResponse, status_code=status.HTTP_201_CREATED)
async def record_payment(
    payment: PaymentCreate,
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Record a payment to a vendor."""
    new_payment = Payment(id=generate_id(), **payment.model_dump())
    session.add(new_payment)
    
    # Update invoice status if linked
    if payment.invoice_id:
        invoice = session.get(Invoice, payment.invoice_id)
        if invoice:
            invoice.paid_amount += payment.amount
            if invoice.paid_amount >= invoice.amount:
                invoice.status = "Paid"
            session.add(invoice)
    
    session.commit()
    session.refresh(new_payment)
    return new_payment


# ============== BUDGETS ==============

@router.get("/budgets", response_model=List[BudgetResponse])
async def list_budgets(
    department: Optional[str] = Query(None),
    status: Optional[str] = Query(None),
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """List budgets."""
    query = select(Budget)
    if department:
        query = query.where(Budget.department == department)
    if status:
        query = query.where(Budget.status == status)
    return session.exec(query).all()


@router.post("/budgets", response_model=BudgetResponse, status_code=status.HTTP_201_CREATED)
async def create_budget(
    budget: BudgetCreate,
    current_user: dict = Depends(get_current_manager),
    session: Session = Depends(get_session)
):
    """Create a new budget. Managers only."""
    budget_data = budget.model_dump()
    line_items_data = budget_data.pop("line_items")
    
    new_budget = Budget(id=generate_id(), **budget_data)
    session.add(new_budget)
    session.flush()
    
    for item in line_items_data:
        new_item = BudgetLineItem(budget_id=new_budget.id, **item)
        session.add(new_item)
        
    session.commit()
    session.refresh(new_budget)
    return new_budget


@router.put("/budgets/{budget_id}", response_model=BudgetResponse)
async def update_budget(
    budget_id: str,
    budget_update: BudgetUpdate,
    current_user: dict = Depends(get_current_manager),
    session: Session = Depends(get_session)
):
    """Update budget details/allocation. Managers only."""
    budget = session.get(Budget, budget_id)
    if not budget:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Budget not found")
    
    budget_data = budget_update.model_dump(exclude_unset=True)
    line_items_data = budget_data.pop("line_items", None)
    
    for key, value in budget_data.items():
        setattr(budget, key, value)
    
    if line_items_data is not None:
        # Simplification: Delete old line items and replace with new ones
        # Real-app would probably update existing ones by ID
        existing_items = session.exec(select(BudgetLineItem).where(BudgetLineItem.budget_id == budget_id)).all()
        for item in existing_items:
            session.delete(item)
            
        for item in line_items_data:
            new_item = BudgetLineItem(budget_id=budget.id, **item)
            session.add(new_item)
            
    session.add(budget)
    session.commit()
    session.refresh(budget)
    return budget


# ============== EXPENSES ==============

@router.get("/expenses", response_model=List[ExpenseResponse])
async def list_expenses(
    status: Optional[str] = Query(None, description="Filter by status"),
    employee_id: Optional[str] = Query(None, description="Filter by employee"),
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """List employee expenses."""
    query = select(Expense)
    
    # Non-managers can only see their own expenses
    if current_user.get("role") != "manager":
        query = query.where(Expense.employee_id == current_user.get("id"))
    elif employee_id:
        query = query.where(Expense.employee_id == employee_id)
    
    if status:
        query = query.where(Expense.status == status)
    
    return session.exec(query).all()


@router.post("/expenses", response_model=ExpenseResponse, status_code=status.HTTP_201_CREATED)
async def create_expense(
    expense: ExpenseCreate,
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Submit a new expense claim."""
    new_expense = Expense(id=generate_id(), **expense.model_dump())
    session.add(new_expense)
    session.commit()
    session.refresh(new_expense)
    return new_expense


@router.put("/expenses/{expense_id}/status", response_model=ExpenseResponse)
async def update_expense_status(
    expense_id: str,
    status_update: ExpenseStatusUpdate,
    current_user: dict = Depends(get_current_manager),
    session: Session = Depends(get_session)
):
    """Approve/Reject expense claim. Managers only."""
    expense = session.get(Expense, expense_id)
    if not expense:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Expense not found")
        
    expense.status = status_update.status
    expense.approved_by = status_update.approved_by
    expense.approval_date = datetime.now().strftime("%Y-%m-%d")
    if status_update.notes:
        expense.notes = status_update.notes
        
    session.add(expense)
    session.commit()
    session.refresh(expense)
    return expense


# ============== PAYROLL ==============

@router.get("/payroll", response_model=List[PayrollRecordResponse])
async def list_payroll(
    period: Optional[str] = Query(None),
    status: Optional[str] = Query(None),
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """List payroll records."""
    query = select(PayrollRecord)
    if period:
        query = query.where(PayrollRecord.period == period)
    if status:
        query = query.where(PayrollRecord.status == status)
    return session.exec(query).all()


@router.post("/payroll/run")
async def run_payroll(
    request: PayrollRunRequest,
    current_user: dict = Depends(get_current_manager),
    session: Session = Depends(get_session)
):
    """Generate/Run payroll for a period. Managers only."""
    new_records = []
    
    # Get employees
    if request.employee_ids:
        employees = session.exec(select(Employee).where(Employee.id.in_(request.employee_ids))).all()
    else:
        employees = session.exec(select(Employee)).all()
    
    for emp in employees:
        record = PayrollRecord(
            id=generate_id(),
            employee_id=emp.id,
            employee_name=emp.name,
            period=request.period,
            basic_salary=7000,  # Mock salary logic
            allowances=500,
            deductions=200,
            tax_withheld=1300,
            net_pay=6000,
            status="Pending",
            payment_date=None
        )
        session.add(record)
        new_records.append(record)
    
    session.commit()
    
    return {"message": f"Payroll generated for {len(new_records)} employees", "records": new_records}


@router.put("/payroll/{record_id}", response_model=PayrollRecordResponse)
async def update_payroll_record(
    record_id: str,
    record_update: PayrollRecordUpdate,
    current_user: dict = Depends(get_current_manager),
    session: Session = Depends(get_session)
):
    """Update specific payroll record. Managers only."""
    record = session.get(PayrollRecord, record_id)
    if not record:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Payroll record not found")
        
    update_data = record_update.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(record, key, value)
        
    session.add(record)
    session.commit()
    session.refresh(record)
    return record


# ============== TAXES ==============

@router.get("/taxes", response_model=List[TaxRecordResponse])
async def list_taxes(
    type: Optional[str] = Query(None),
    status: Optional[str] = Query(None),
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """List tax records."""
    query = select(TaxRecord)
    if type:
        query = query.where(TaxRecord.type == type)
    if status:
        query = query.where(TaxRecord.status == status)
    return session.exec(query).all()


@router.post("/taxes", response_model=TaxRecordResponse, status_code=status.HTTP_201_CREATED)
async def create_tax_record(
    record: TaxRecordCreate,
    current_user: dict = Depends(get_current_manager),
    session: Session = Depends(get_session)
):
    """Record tax payment/filing. Managers only."""
    new_record = TaxRecord(id=generate_id(), **record.model_dump())
    session.add(new_record)
    session.commit()
    session.refresh(new_record)
    return new_record
