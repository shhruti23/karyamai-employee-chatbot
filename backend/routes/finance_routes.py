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
from models.notification import Notification
from schemas import (
    GLAccountCreate, GLAccountUpdate, GLAccountResponse,
    JournalEntryCreate, JournalEntryUpdate, JournalEntryResponse,
    VendorCreate, VendorUpdate, VendorResponse,
    CustomerCreate, CustomerUpdate, CustomerResponse,
    InvoiceCreate, InvoiceUpdate, InvoiceResponse,
    PaymentCreate, PaymentResponse,
    BudgetCreate, BudgetUpdate, BudgetResponse,
    ExpenseCreate, ExpenseStatusUpdate, ExpenseUpdate, ExpenseResponse,
    PayrollRecordCreate, PayrollRecordUpdate, PayrollRecordResponse, PayrollRunRequest,
    TaxRecordCreate, TaxRecordUpdate, TaxRecordResponse,
    FinanceDashboardStats
)
from auth import get_current_user, get_current_manager, get_account_manager
from routes.notification_routes import create_notification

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
    department: Optional[str] = Query(None, description="Filter by department"),
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """List employee expenses.
    - Employees: Can only see their own expenses
    - Account Managers (Finance) & Admins: Can see all expenses with filtering options
    """
    query = select(Expense)
    
    # Check if user is account manager or admin
    is_account_manager = current_user.department in ["Finance", "Accounts"] or current_user.role == "admin"
    
    # Regular employees can only see their own expenses
    if not is_account_manager:
        query = query.where(Expense.employee_id == current_user.id)
    else:
        # Account managers can filter by employee
        if employee_id:
            query = query.where(Expense.employee_id == employee_id)
        # Filter by department if specified
        if department:
            query = query.where(Expense.department == department)
    
    # Status filter available to all
    if status:
        query = query.where(Expense.status == status)
    
    # Order by submitted date desc (most recent first)
    results = session.exec(query).all()
    # Sort in Python since we're using string dates
    return sorted(results, key=lambda x: x.submitted_date or x.date, reverse=True)


@router.post("/expenses", response_model=ExpenseResponse, status_code=status.HTTP_201_CREATED)
async def create_expense(
    expense: ExpenseCreate,
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Submit a new expense claim.
    - If status is 'Submitted', automatically set submitted_date and notify account managers
    - If status is 'Draft', save without notifications
    """
    expense_data = expense.model_dump()
    
    # Set submitted_date if status is Submitted
    if expense_data.get("status") == "Submitted":
        expense_data["submitted_date"] = datetime.now().strftime("%Y-%m-%d")
    
    # Auto-populate department from employee if not set
    if not expense_data.get("department"):
        expense_data["department"] = current_user.department
    
    new_expense = Expense(id=generate_id(), **expense_data)
    session.add(new_expense)
    session.commit()
    session.refresh(new_expense)
    
    # Send notification to account managers if submitted
    if new_expense.status == "Submitted":
        # Get all finance department users (account managers)
        account_managers = session.exec(
            select(Employee).where(Employee.department.in_(["Finance", "Accounts"]))
        ).all()
        
        for manager in account_managers:
            create_notification(
                session=session,
                user_id=manager.id,
                title="New Expense Submitted",
                message=f"{new_expense.employee_name} submitted a {new_expense.category} expense for ${new_expense.amount:.2f}: {new_expense.description}",
                notification_type="expense_submitted",
                reference_type="expense",
                reference_id=new_expense.id
            )
    
    return new_expense


@router.put("/expenses/{expense_id}", response_model=ExpenseResponse)
async def update_expense(
    expense_id: str,
    expense_update: ExpenseUpdate,
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Update expense details (non-status updates).
    - Employees can update their own expenses only if status is Draft or Submitted.
    - Managers (Finance) can update any expense.
    """
    expense = session.get(Expense, expense_id)
    if not expense:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Expense not found")
    
    is_finance = current_user.department in ["Finance", "Accounts"] or current_user.role == "admin"
    
    # Permission check
    if not is_finance and expense.employee_id != current_user.id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Cannot update other employee's expense")
    
    # Status check for employees
    if not is_finance and expense.status not in ["Draft", "Submitted"]:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Cannot update expense after it has been processed")
        
    expense_data = expense_update.model_dump(exclude_unset=True)
    for key, value in expense_data.items():
        setattr(expense, key, value)
        
    session.add(expense)
    session.commit()
    session.refresh(expense)
    return expense


@router.put("/expenses/{expense_id}/status", response_model=ExpenseResponse)
async def update_expense_status(
    expense_id: str,
    status_update: ExpenseStatusUpdate,
    current_user: dict = Depends(get_account_manager),  # Only account managers
    session: Session = Depends(get_session)
):
    """Approve/Reject expense claim. Account Managers (Finance) or Admins only.
    
    When approved:
    - Creates a Journal Entry in the General Ledger
    - Debits Employee Expense account (5400)
    - Credits Accounts Payable (2100) - until reimbursed
    - Sends notification to the employee
    
    When rejected:
    - Requires a rejection_reason (from predefined list)
    - If reason is 'Other', requires rejection_comment
    - Sends notification to the employee with detailed rejection reason
    """
    expense = session.get(Expense, expense_id)
    if not expense:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Expense not found")
    
    # Validation for rejection
    if status_update.status == "Rejected":
        if not status_update.rejection_reason:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="rejection_reason is required when rejecting an expense"
            )
        if status_update.rejection_reason == "Other" and not status_update.rejection_comment:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="rejection_comment is required when rejection_reason is 'Other'"
            )
    
    # Update expense status
    old_status = expense.status
    expense.status = status_update.status
    expense.approved_by = status_update.approved_by
    expense.approval_date = datetime.now().strftime("%Y-%m-%d")
    
    # Update rejection fields
    if status_update.rejection_reason:
        expense.rejection_reason = status_update.rejection_reason
    if status_update.rejection_comment:
        expense.rejection_comment = status_update.rejection_comment
    # Keep legacy notes field for backward compatibility
    if status_update.notes:
        expense.notes = status_update.notes
    
    session.add(expense)
    
    # If approved, create journal entry and update GL accounts
    if status_update.status == "Approved" and old_status != "Approved":
        # Category to GL Account mapping
        EXPENSE_GL_MAPPING = {
            "Travel": "5100",
            "Meals": "5200",
            "Office Supplies": "5300",
            "Software": "5600",
            "Equipment": "5600",
            "Training": "5500",
            "Other": "5000"
        }
        gl_account_code = EXPENSE_GL_MAPPING.get(expense.category, "5400")
        
        # Create Journal Entry
        # Debit: Specific Expense Account | Credit: Accounts Payable (2100)
        journal_entry = JournalEntry(
            id=generate_id(),
            date=datetime.now().strftime("%Y-%m-%d"),
            description=f"Employee expense: {expense.description} - {expense.employee_name}",
            debit_account=gl_account_code,  # Specific expense category
            credit_account="2100",  # Accounts Payable (until reimbursed)
            amount=expense.amount,
            reference=f"EXP-{expense.id[:8].upper()}",
            status="Posted",
            created_by=status_update.approved_by or current_user.name
        )
        session.add(journal_entry)
        
        # Update GL Account balances
        # Increase Expense account balance (debit increases expenses)
        expense_account = session.exec(
            select(GLAccount).where(GLAccount.code == gl_account_code)
        ).first()
        if expense_account:
            expense_account.balance += expense.amount
            session.add(expense_account)
        else:
            # Create the expense account if it doesn't exist
            category_names = {
                "5100": "Travel Expenses",
                "5200": "Meal Expenses",
                "5300": "Office Supplies",
                "5500": "Training & Education",
                "5600": "Software & Equipment",
                "5000": "General Expenses",
                "5400": "Employee Reimbursements"
            }
            new_expense_account = GLAccount(
                id=generate_id(),
                code=gl_account_code,
                name=category_names.get(gl_account_code, "Employee Expenses"),
                type="Expense",
                balance=expense.amount,
                currency="USD",
                status="Active"
            )
            session.add(new_expense_account)
        
        # Increase Accounts Payable balance (credit increases liabilities)
        ap_account = session.exec(
            select(GLAccount).where(GLAccount.code == "2100")
        ).first()
        if ap_account:
            ap_account.balance += expense.amount
            session.add(ap_account)
        else:
            # Create AP account if it doesn't exist
            new_ap_account = GLAccount(
                id=generate_id(),
                code="2100",
                name="Accounts Payable - Employee Reimbursements",
                type="Liability",
                balance=expense.amount,
                currency="USD",
                status="Active"
            )
            session.add(new_ap_account)
        
        # Create notification for the employee
        create_notification(
            session=session,
            user_id=expense.employee_id,
            title="✅ Expense Approved",
            message=f"Your {expense.category} expense '{expense.description}' for ${expense.amount:.2f} has been approved by {status_update.approved_by}. Reimbursement will be processed shortly.",
            notification_type="expense_approved",
            reference_type="expense",
            reference_id=expense.id
        )
    
    elif status_update.status == "Rejected" and old_status != "Rejected":
        # Build detailed rejection message
        rejection_message = f"Your {expense.category} expense '{expense.description}' for ${expense.amount:.2f} has been rejected by {status_update.approved_by}.\n\n"
        rejection_message += f"Reason: {status_update.rejection_reason}"
        
        if status_update.rejection_reason == "Other" and status_update.rejection_comment:
            rejection_message += f" - {status_update.rejection_comment}"
        elif status_update.rejection_comment:
            rejection_message += f"\nAdditional notes: {status_update.rejection_comment}"
        
        # Create notification for the employee about rejection
        create_notification(
            session=session,
            user_id=expense.employee_id,
            title="❌ Expense Rejected",
            message=rejection_message,
            notification_type="expense_rejected",
            reference_type="expense",
            reference_id=expense.id
        )
    
    session.commit()
    session.refresh(expense)
    return expense


@router.get("/expenses/stats")
async def get_expense_stats(
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Get expense statistics for the current user or all expenses for account managers."""
    is_account_manager = current_user.department in ["Finance", "Accounts"] or current_user.role == "admin"
    
    # Get appropriate expenses
    if is_account_manager:
        expenses = session.exec(select(Expense)).all()
    else:
        expenses = session.exec(select(Expense).where(Expense.employee_id == current_user.id)).all()
    
    # Calculate stats
    stats = {
        "total_count": len(expenses),
        "pending_count": len([e for e in expenses if e.status == "Submitted"]),
        "approved_count": len([e for e in expenses if e.status == "Approved"]),
        "rejected_count": len([e for e in expenses if e.status == "Rejected"]),
        "draft_count": len([e for e in expenses if e.status == "Draft"]),
        "pending_amount": sum(e.amount for e in expenses if e.status == "Submitted"),
        "approved_amount": sum(e.amount for e in expenses if e.status in ["Approved", "Reimbursed"]),
        "rejected_amount": sum(e.amount for e in expenses if e.status == "Rejected"),
        "total_amount": sum(e.amount for e in expenses)
    }
    
    return stats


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
