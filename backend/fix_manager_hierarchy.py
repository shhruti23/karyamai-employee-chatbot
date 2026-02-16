
from sqlmodel import Session, select
from database import engine
from models.employee import Employee

def fix_hierarchy():
    with Session(engine) as session:
        # 1. Accounts Manager
        am = session.exec(select(Employee).where(Employee.name == "Accounts Manager")).first()
        if am:
            print(f"Assigning employees to {am.name} ({am.id})...")
            # Update AE1, AE2, AE3
            aes = session.exec(select(Employee).where(Employee.department == "Accounts", Employee.role == "employee")).all()
            for ae in aes:
                ae.manager_id = am.id
                session.add(ae)
                print(f" - Linked {ae.name} to {am.name}")
        
        # 2. HR Manager
        hrm = session.exec(select(Employee).where(Employee.name == "HR Manager")).first()
        if hrm:
             print(f"Assigning employees to {hrm.name} ({hrm.id})...")
             hres = session.exec(select(Employee).where(Employee.department == "HR", Employee.role == "employee")).all()
             for hre in hres:
                 hre.manager_id = hrm.id
                 session.add(hre)
                 print(f" - Linked {hre.name} to {hrm.name}")

        session.commit()
        print("Hierarchy updated successfully.")

if __name__ == "__main__":
    fix_hierarchy()
