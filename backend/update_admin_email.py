"""
Script to update admin user email in the database
"""
from sqlmodel import Session, select
from database import engine
from models.auth import User

def update_admin_email():
    with Session(engine) as session:
        # Find admin user
        statement = select(User).where(User.id == "admin1")
        admin = session.exec(statement).first()
        
        if admin:
            admin.name = "IT Administrator"
            admin.email = "itadmin@deepsoft.io"
            admin.avatar = "https://ui-avatars.com/api/?name=IT+Admin&background=dc2626&color=fff"
            session.add(admin)
            session.commit()
            print(f"✅ Updated admin user: {admin.email}")
        else:
            # Create admin if not exists
            new_admin = User(
                id="admin1",
                name="IT Administrator",
                email="itadmin@deepsoft.io",
                role="admin",
                department="Admin",
                position="System Administrator",
                avatar="https://ui-avatars.com/api/?name=IT+Admin&background=dc2626&color=fff",
                password="ABC123"
            )
            session.add(new_admin)
            session.commit()
            print(f"✅ Created admin user: {new_admin.email}")

if __name__ == "__main__":
    update_admin_email()
