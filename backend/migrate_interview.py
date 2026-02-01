"""
Database migration script for Automated Interviewer Allocation feature
Adds new columns to existing tables using raw SQL ALTER statements
"""

from sqlmodel import Session, text
from database import engine, create_db_and_tables
import sqlite3

# Import all models to ensure they're registered
from models import (
    User, Employee, PerformanceReview, Candidate, 
    OnboardingChecklist, OnboardingTask,
    GLAccount, JournalEntry, Vendor, Customer, Invoice, InvoiceItem, 
    Payment, Budget, BudgetLineItem, Expense, PayrollRecord, TaxRecord,
    Project, Epic, Sprint, Task,
    CalendarEvent, Notification,
    InterviewSlot, InterviewRequest
)


def add_column_if_not_exists(cursor, table_name, column_name, column_type, default_value=None):
    """Add a column to a table if it doesn't already exist."""
    # Check if column exists
    cursor.execute(f"PRAGMA table_info({table_name})")
    columns = [row[1] for row in cursor.fetchall()]
    
    if column_name not in columns:
        if default_value is not None:
            cursor.execute(f"ALTER TABLE {table_name} ADD COLUMN {column_name} {column_type} DEFAULT {default_value}")
        else:
            cursor.execute(f"ALTER TABLE {table_name} ADD COLUMN {column_name} {column_type}")
        print(f"  ✅ Added column {column_name} to {table_name}")
        return True
    else:
        print(f"  ⏭️ Column {column_name} already exists in {table_name}")
        return False


def migrate():
    """Run database migration to create new tables and add columns."""
    print("Starting database migration for Automated Interviewer Allocation...")
    
    # Create all tables (including new ones)
    create_db_and_tables()
    print("✅ Ensured all tables exist")
    
    # Now add new columns to existing tables using raw SQL
    print("\nAdding new columns to existing tables...")
    
    conn = sqlite3.connect('database.db')
    cursor = conn.cursor()
    
    try:
        # Employee table updates
        add_column_if_not_exists(cursor, 'employee', 'skills', 'TEXT')
        add_column_if_not_exists(cursor, 'employee', 'interview_level', 'TEXT')
        add_column_if_not_exists(cursor, 'employee', 'is_interviewer', 'BOOLEAN', '0')
        
        # Candidate table updates
        add_column_if_not_exists(cursor, 'candidate', 'skills', 'TEXT')
        add_column_if_not_exists(cursor, 'candidate', 'interview_stage', 'TEXT')
        
        conn.commit()
        print("\n✅ Database migration complete!")
        
    except Exception as e:
        print(f"\n❌ Error during migration: {e}")
        conn.rollback()
        raise
    finally:
        conn.close()
    

def seed_interviewer_data():
    """Add sample interviewer data for testing."""
    print("\nSeeding sample interviewer data...")
    
    conn = sqlite3.connect('database.db')
    cursor = conn.cursor()
    
    try:
        # Get all employees
        cursor.execute("SELECT id, name FROM employee LIMIT 4")
        employees = cursor.fetchall()
        
        if not employees:
            print("⚠️ No employees found in database. Run create_db_and_seed.py first.")
            return
        
        # Make the first few employees interviewers with different levels
        sample_skills = [
            ("Python,SQL,Data Analysis", "L2"),
            ("React,TypeScript,Node.js", "Senior"),
            ("Python,React,Machine Learning", "Lead"),
            ("Project Management,Agile,Communication", "Manager"),
        ]
        
        for i, (emp_id, emp_name) in enumerate(employees):
            if i < len(sample_skills):
                skills, level = sample_skills[i]
                cursor.execute(
                    "UPDATE employee SET skills = ?, interview_level = ?, is_interviewer = 1 WHERE id = ?",
                    (skills, level, emp_id)
                )
                print(f"  ✅ {emp_name} - Skills: {skills}, Level: {level}")
        
        # Also add skills to some candidates for testing
        cursor.execute("SELECT id, name FROM candidate LIMIT 3")
        candidates = cursor.fetchall()
        
        candidate_skills = [
            ("Python,SQL", "L1"),
            ("React,JavaScript", "L2"),
            ("Python,Machine Learning", "Senior"),
        ]
        
        for i, (cand_id, cand_name) in enumerate(candidates):
            if i < len(candidate_skills):
                skills, stage = candidate_skills[i]
                cursor.execute(
                    "UPDATE candidate SET skills = ?, interview_stage = ? WHERE id = ?",
                    (skills, stage, cand_id)
                )
                print(f"  ✅ Candidate {cand_name} - Skills: {skills}, Stage: {stage}")
        
        conn.commit()
        
        print(f"\n✅ Updated employees as interviewers")
        print("✅ Updated candidates with required skills")
        
    except Exception as e:
        print(f"\n❌ Error seeding data: {e}")
        conn.rollback()
        raise
    finally:
        conn.close()


if __name__ == "__main__":
    import sys
    
    migrate()
    
    # Ask if user wants to seed data
    if len(sys.argv) > 1 and sys.argv[1] == "--seed":
        seed_interviewer_data()
    else:
        print("\nRun with --seed flag to add sample interviewer data:")
        print("  python migrate_interview.py --seed")
