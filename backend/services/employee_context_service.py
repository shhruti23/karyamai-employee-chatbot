import json
from sqlmodel import Session, select
from models.employee import Employee
from models.leave import LeaveRequest
from models.attendance import Attendance
from models.workstream import Task

class EmployeeContextService:
    @staticmethod
    def get_employee_context(session: Session, employee_id: str) -> str:
        """
        Retrieves real-time DB context for a specific employee 
        and formats it as a JSON string for the LLM prompt.
        """
        # 1. Fetch Profile
        employee = session.exec(select(Employee).where(Employee.id == employee_id)).first()
        if not employee:
            return "{}"

        # 2. Fetch Recent Leaves (Pending & Approved)
        leaves = session.exec(
            select(LeaveRequest)
            .where(LeaveRequest.employee_id == employee_id)
            .order_by(LeaveRequest.start_date.desc())
            .limit(5)
        ).all()

        # 3. Fetch Recent Attendance
        attendance_logs = session.exec(
            select(Attendance)
            .where(Attendance.employee_id == employee_id)
            .order_by(Attendance.date.desc())
            .limit(3)
        ).all()

        # 4. Fetch Active Tasks
        # Safely handling task assignment based on existing Task model
        try:
            tasks = session.exec(
                select(Task)
                .where(Task.assignee_id == employee_id)
                .where(Task.status != "done")
            ).all()
            task_list = [{"title": t.title, "status": t.status} for t in tasks]
        except AttributeError:
            # If assignee_id isn't on the Task model, skip tasks for now
            task_list = []

        # Construct Context Dictionary
        context_data = {
            "profile": {
                "name": employee.name,
                "role": employee.role,
                "department": employee.department,
                "manager_id": employee.manager_id,
                "status": employee.status
            },
            "recent_leaves": [
                {
                    "type": l.leave_type, 
                    "start": l.start_date, 
                    "end": l.end_date, 
                    "status": l.status
                } for l in leaves
            ],
            "recent_attendance": [
                {
                    "date": a.date, 
                    "status": a.status, 
                    "hours": a.total_hours
                } for a in attendance_logs
            ],
            "active_tasks": task_list
        }

        return json.dumps(context_data)