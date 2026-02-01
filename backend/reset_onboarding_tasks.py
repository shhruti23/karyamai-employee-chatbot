
from sqlmodel import Session, select
from database import engine
from models.employee import OnboardingTask, OnboardingChecklist

def reset_tasks():
    with Session(engine) as session:
        # Get all tasks
        tasks = session.exec(select(OnboardingTask)).all()
        for task in tasks:
            task.status = "pending"
            session.add(task)
            
        # Reset checklist progress
        checklists = session.exec(select(OnboardingChecklist)).all()
        for cl in checklists:
            cl.progress = 0
            session.add(cl)
            
        session.commit()
        print(f"Reset {len(tasks)} tasks to pending.")

if __name__ == "__main__":
    reset_tasks()
