from sqlmodel import Session, select
from database import engine
from models.auth import User

def update_users_emails():
    with Session(engine) as session:
        # 1. Update/Set HR Manager
        # Looking for existing HR Manager (usually HRM1 or by role manager + department HR)
        hr_manager = session.exec(select(User).where(User.department == "HR", User.role == "manager")).first()
        if not hr_manager:
            print("Creating HR Manager...")
            hr_manager = User(
                id="HRM1", 
                name="HR Manager", 
                role="manager", 
                department="HR", 
                email="hrmanager@deepsoft.io",
                password="HRM1",
                avatar="https://ui-avatars.com/api/?name=HR+Manager&background=random"
            )
            session.add(hr_manager)
        else:
            print(f"Updating HR Manager {hr_manager.id} email...")
            hr_manager.email = "hrmanager@deepsoft.io"
            session.add(hr_manager)

        # 2. Update/Set Finance Head (Account Manager)
        # Using AM1 as the identifier if it exists, otherwise role/dept
        finance_head = session.exec(select(User).where(User.department.in_(["Finance", "Accounts"]), User.role == "manager")).first()
        if not finance_head:
            # Try finding AM1 specifically
            finance_head = session.exec(select(User).where(User.id == "AM1")).first()
            
        if not finance_head:
            print("Creating Finance Head...")
            finance_head = User(
                id="AM1", 
                name="Accounts Manager", 
                role="manager", 
                department="Finance", 
                email="accounthead@deepsoft.io",
                password="AM1",
                avatar="https://ui-avatars.com/api/?name=Accounts+Manager&background=random"
            )
            session.add(finance_head)
        else:
            print(f"Updating Finance Head {finance_head.id} email...")
            finance_head.email = "accounthead@deepsoft.io"
            session.add(finance_head)

        # 3. Update/Set Employee (Finance Employee - AE1)
        # User specified "use AE1"
        ae1 = session.exec(select(User).where(User.id == "AE1")).first()
        if not ae1:
            print("Creating Finance Employee (AE1)...")
            ae1 = User(
                id="AE1",
                name="Accounts Employee 1",
                role="employee",
                department="Finance",
                email="employee@deepsoft.io",
                password="AE1",
                avatar="https://ui-avatars.com/api/?name=Accounts+Employee&background=random"
            )
            session.add(ae1)
        else:
            print(f"Updating Finance Employee {ae1.id} email to employee@deepsoft.io...")
            ae1.email = "employee@deepsoft.io"
            session.add(ae1)

        session.commit()
        print("User emails updated successfully.")

if __name__ == "__main__":
    update_users_emails()
