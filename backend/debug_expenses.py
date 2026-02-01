
from sqlmodel import Session, select
from database import engine
from models.finance import Expense

def check_expenses():
    try:
        with Session(engine) as session:
            expenses = session.exec(select(Expense)).all()
            print(f"Successfully fetched {len(expenses)} expenses.")
            for e in expenses:
                print(f"- {e.description} ({e.status})")
    except Exception as e:
        print(f"Error fetching expenses: {e}")

if __name__ == "__main__":
    check_expenses()
