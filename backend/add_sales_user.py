from sqlmodel import Session, select
from database import engine
from models.auth import User

def add_sales_user():
    with Session(engine) as session:
        # Check if sales user already exists
        sales_user = session.get(User, "sales1")
        if sales_user:
            print("Sales user already exists.")
            # Optional: update password if needed
            if sales_user.password != "SALES1":
                print("Updating password for sales user.")
                sales_user.password = "SALES1"
                session.add(sales_user)
                session.commit()
            return

        print("Adding Sales user...")
        new_user = User(
            id="sales1",
            name="Sales Manager",
            email="sales@karyam.ai",
            role="manager",
            department="Sales",
            position="Sales Director",
            avatar="https://ui-avatars.com/api/?name=Sales+Manager&background=2563eb&color=fff",
            password="SALES1"
        )
        session.add(new_user)
        session.commit()
        print("Sales user added successfully.")

if __name__ == "__main__":
    add_sales_user()
