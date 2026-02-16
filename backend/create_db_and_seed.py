from sqlmodel import Session, select
from database import engine, create_db_and_tables
from models import (
    User, Employee, PerformanceReview, Candidate, OnboardingChecklist, OnboardingTask,
    GLAccount, JournalEntry, Vendor, Customer, Invoice, InvoiceItem, Payment, Budget, BudgetLineItem, Expense, PayrollRecord, TaxRecord,
    Project, Epic, Sprint, Task,
    CalendarEvent
)
from models.notification import Notification  # Import to ensure table is created
from mock_data import (
    USERS, EMPLOYEES, PERFORMANCE_REVIEWS, CANDIDATES, ONBOARDING_CHECKLISTS,
    GL_ACCOUNTS, JOURNAL_ENTRIES, VENDORS, CUSTOMERS, INVOICES, PAYMENTS, BUDGETS, EXPENSES, PAYROLL_RECORDS, TAX_RECORDS,
    WORKSTREAM_PROJECTS, EPICS, SPRINTS, WORKSTREAM_TASKS,
    CALENDAR_EVENTS
)
import json

def seed_data():
    create_db_and_tables()
    
    # Always seed/regenerate documents to ensure files exist on ephemeral filesystems
    try:
        from seed_documents import seed_documents
        print("Running document seeding/restoration...")
        seed_documents()
    except Exception as e:
        print(f"Document seeding skipped: {e}")

    with Session(engine) as session:
        # Check if users exist to avoid duplicate seeding if run multiple times
        existing_user = session.exec(select(User)).first()
        if existing_user:
            print("Database already contains data. Skipping main seed.")
            return

        print("Seeding database...")

        # Auth
        for u in USERS:
            session.add(User(**u))
            
        # Employees
        for e in EMPLOYEES:
            session.add(Employee(**e))
            
        # HR
        for pr in PERFORMANCE_REVIEWS:
            # Handle list fields by joining
            pr_data = pr.copy()
            pr_data['strengths'] = ",".join(pr['strengths']) if isinstance(pr['strengths'], list) else pr['strengths']
            pr_data['improvements'] = ",".join(pr['improvements']) if isinstance(pr['improvements'], list) else pr['improvements']
            session.add(PerformanceReview(**pr_data))
            
        for c in CANDIDATES:
            session.add(Candidate(**c))
            
        for oc in ONBOARDING_CHECKLISTS:
            oc_data = oc.copy()
            tasks = oc_data.pop("tasks", [])
            session.add(OnboardingChecklist(**oc_data))
            for task in tasks:
                session.add(OnboardingTask(checklist_id=oc["id"], **task))
            
        # Finance
        for gl in GL_ACCOUNTS:
            session.add(GLAccount(**gl))
            
        for je in JOURNAL_ENTRIES:
            session.add(JournalEntry(**je))
            
        for v in VENDORS:
            session.add(Vendor(**v))
            
        for c in CUSTOMERS:
            session.add(Customer(**c))
            
        for inv in INVOICES:
            inv_data = inv.copy()
            items = inv_data.pop("items", [])
            session.add(Invoice(**inv_data))
            for item in items:
                session.add(InvoiceItem(invoice_id=inv["id"], **item))
                
        for pay in PAYMENTS:
            pay_data = pay.copy()
            # Handle empty strings mapping to None if necessary, but SQLModel might be fine
            if pay_data.get("invoice_id") == "": pay_data["invoice_id"] = None
            if pay_data.get("invoice_number") == "": pay_data["invoice_number"] = None
            session.add(Payment(**pay_data))
            
        for b in BUDGETS:
            b_data = b.copy()
            lines = b_data.pop("line_items", [])
            session.add(Budget(**b_data))
            for line in lines:
                session.add(BudgetLineItem(budget_id=b["id"], **line))
                
        for exp in EXPENSES:
            session.add(Expense(**exp))
            
        for pr in PAYROLL_RECORDS:
            session.add(PayrollRecord(**pr))
            
        for tr in TAX_RECORDS:
            session.add(TaxRecord(**tr))
            
        # Workstream
        for p in WORKSTREAM_PROJECTS:
            session.add(Project(**p))
            
        for ep in EPICS:
            session.add(Epic(**ep))
            
        for sp in SPRINTS:
            session.add(Sprint(**sp))
            
        for t in WORKSTREAM_TASKS:
            t_data = t.copy()
            # Flatten nested objects
            if t_data.get("assignee"):
                t_data["assignee_id"] = t_data["assignee"]["id"]
                t_data["assignee_name"] = t_data["assignee"]["name"]
                t_data["assignee_avatar"] = t_data["assignee"]["avatar"]
            del t_data["assignee"]
            
            if t_data.get("reporter"):
                t_data["reporter_id"] = t_data["reporter"]["id"]
                t_data["reporter_name"] = t_data["reporter"]["name"]
                t_data["reporter_avatar"] = t_data["reporter"]["avatar"]
            del t_data["reporter"]
            
            # Handle labels
            if t_data.get("labels"):
                t_data["labels"] = ",".join(t_data["labels"])
             
            # Remove comments/attachments counts if they are not in model or handle them
            if "comments" in t_data:
                t_data["comments_count"] = t_data.pop("comments")
            if "attachments" in t_data:
                t_data["attachments_count"] = t_data.pop("attachments")
                
            session.add(Task(**t_data))
            
        # Calendar
        for ev in CALENDAR_EVENTS:
            ev_data = ev.copy()
            if ev_data.get("attendees"):
                ev_data["attendees"] = ",".join(ev_data["attendees"])
            session.add(CalendarEvent(**ev_data))
            
        session.commit()
        print("Seeding complete.")



if __name__ == "__main__":
    seed_data()
