"""
Workstream Routes - Project Management (Jira-like)
"""
from fastapi import APIRouter, HTTPException, status, Depends, Query
from typing import List, Optional
from datetime import datetime
from sqlmodel import Session, select
import uuid

from database import get_session
from schemas import (
    WorkstreamProjectCreate, WorkstreamProjectResponse,
    WorkstreamTaskCreate, WorkstreamTaskUpdate, WorkstreamTaskResponse,
    SprintCreate, SprintResponse
)
from models.workstream import Project, Task, Sprint, Epic
from auth import get_current_user

router = APIRouter(prefix="/workstream", tags=["Workstream"])

def generate_id() -> str:
    return str(uuid.uuid4())

def task_to_response(task: Task) -> WorkstreamTaskResponse:
    t_dict = task.model_dump()
    
    # Construct assignee object
    if task.assignee_id:
        t_dict["assignee"] = {
            "id": task.assignee_id,
            "name": task.assignee_name,
            "avatar": task.assignee_avatar
        }
    else:
        t_dict["assignee"] = None
        
    # Construct reporter object
    t_dict["reporter"] = {
        "id": task.reporter_id,
        "name": task.reporter_name,
        "avatar": task.reporter_avatar
    }
    
    # Construct labels list
    t_dict["labels"] = task.labels.split(",") if task.labels else []
    
    return WorkstreamTaskResponse(**t_dict)


# ============== PROJECTS ==============

@router.get("/projects", response_model=List[WorkstreamProjectResponse])
async def list_projects(
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """List all projects."""
    return session.exec(select(Project)).all()


@router.post("/projects", response_model=WorkstreamProjectResponse, status_code=status.HTTP_201_CREATED)
async def create_project(
    project: WorkstreamProjectCreate,
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Create a new project."""
    new_project = Project(id=generate_id(), **project.model_dump())
    session.add(new_project)
    session.commit()
    session.refresh(new_project)
    return new_project


# ============== TASKS ==============

@router.get("/tasks", response_model=List[WorkstreamTaskResponse])
async def list_tasks(
    project_id: Optional[str] = Query(None, description="Filter by project"),
    sprint_id: Optional[str] = Query(None, description="Filter by sprint"),
    assignee_id: Optional[str] = Query(None, description="Filter by assignee"),
    status: Optional[str] = Query(None, description="Filter by status"),
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """List tasks with optional filters."""
    query = select(Task)
    
    if project_id:
        query = query.where(Task.project_id == project_id)
    
    if sprint_id:
        query = query.where(Task.sprint_id == sprint_id)
    
    if assignee_id:
        query = query.where(Task.assignee_id == assignee_id)
    
    if status:
        query = query.where(Task.status == status)
        
    tasks = session.exec(query).all()
    
    return [task_to_response(t) for t in tasks]


@router.post("/tasks", response_model=WorkstreamTaskResponse, status_code=status.HTTP_201_CREATED)
async def create_task(
    task: WorkstreamTaskCreate,
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Create a new task/issue."""
    # Generate task key logic
    project = session.get(Project, task.project_id)
    if not project:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Project not found")
        
    existing_count = len(session.exec(select(Task).where(Task.project_id == task.project_id)).all())
    task_key = f"{project.key}-{100 + existing_count + 1}"
    
    # Flatten data
    task_data = task.model_dump()
    assignee = task_data.pop("assignee", None)
    reporter = task_data.pop("reporter")
    labels = task_data.pop("labels", [])
    
    now = datetime.now().strftime("%b %d")
    
    new_task = Task(
        id=generate_id(),
        key=task_key,
        created_at=now,
        updated_at=now,
        **task_data
    )
    
    # Handle nested fields manually
    if assignee:
        new_task.assignee_id = assignee["id"]
        new_task.assignee_name = assignee["name"]
        new_task.assignee_avatar = assignee["avatar"]
        
    new_task.reporter_id = reporter["id"]
    new_task.reporter_name = reporter["name"]
    new_task.reporter_avatar = reporter["avatar"]
    
    if labels:
        new_task.labels = ",".join(labels)
        
    session.add(new_task)
    session.commit()
    session.refresh(new_task)
    
    return task_to_response(new_task)


@router.get("/tasks/{task_id}", response_model=WorkstreamTaskResponse)
async def get_task(
    task_id: str, 
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Get task details."""
    task = session.get(Task, task_id)
    if not task:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Task not found")
    return task_to_response(task)


@router.put("/tasks/{task_id}", response_model=WorkstreamTaskResponse)
async def update_task(
    task_id: str,
    task_update: WorkstreamTaskUpdate,
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Update task (status, assignee, etc.)."""
    task = session.get(Task, task_id)
    if not task:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Task not found")
        
    update_data = task_update.model_dump(exclude_unset=True)
    
    # Handle special fields
    if "assignee" in update_data:
        assignee = update_data.pop("assignee")
        if assignee:
            task.assignee_id = assignee["id"]
            task.assignee_name = assignee["name"]
            task.assignee_avatar = assignee["avatar"]
        else:
            task.assignee_id = None
            task.assignee_name = None
            task.assignee_avatar = None
            
    if "labels" in update_data:
        labels = update_data.pop("labels")
        task.labels = ",".join(labels) if labels else None
        
    # Update regular fields
    for key, value in update_data.items():
        setattr(task, key, value)
        
    task.updated_at = datetime.now().strftime("%b %d")
    
    session.add(task)
    session.commit()
    session.refresh(task)
    
    return task_to_response(task)


@router.delete("/tasks/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_task(
    task_id: str, 
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Delete a task."""
    task = session.get(Task, task_id)
    if not task:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Task not found")
    
    session.delete(task)
    session.commit()


# ============== SPRINTS ==============

@router.get("/sprints", response_model=List[SprintResponse])
async def list_sprints(
    project_id: Optional[str] = Query(None),
    status: Optional[str] = Query(None),
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """List sprints."""
    query = select(Sprint)
    if project_id:
        query = query.where(Sprint.project_id == project_id)
    if status:
        query = query.where(Sprint.status == status)
    return session.exec(query).all()


@router.post("/sprints", response_model=SprintResponse, status_code=status.HTTP_201_CREATED)
async def create_sprint(
    sprint: SprintCreate,
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Create/Start a new sprint."""
    new_sprint = Sprint(id=generate_id(), **sprint.model_dump())
    session.add(new_sprint)
    session.commit()
    session.refresh(new_sprint)
    return new_sprint


# ============== EPICS ==============

@router.get("/epics")
async def list_epics(
    project_id: Optional[str] = Query(None),
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """List epics."""
    query = select(Epic)
    if project_id:
        query = query.where(Epic.project_id == project_id)
    return session.exec(query).all()


# ============== REPORTS ==============

@router.get("/reports/sprint-progress")
async def get_sprint_progress(
    sprint_id: str = Query(..., description="Sprint ID"),
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Get sprint progress report."""
    sprint_tasks = session.exec(select(Task).where(Task.sprint_id == sprint_id)).all()
    
    if not sprint_tasks:
        return {"total": 0, "completed": 0, "percentage": 0, "by_status": {}}
    
    completed = sum(1 for t in sprint_tasks if t.status == "done")
    
    by_status = {}
    for task in sprint_tasks:
        status = task.status
        by_status[status] = by_status.get(status, 0) + 1
    
    return {
        "total": len(sprint_tasks),
        "completed": completed,
        "percentage": round((completed / len(sprint_tasks)) * 100, 1),
        "by_status": by_status
    }


@router.get("/reports/team-velocity")
async def get_team_velocity(
    project_id: str = Query(..., description="Project ID"),
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Get team velocity report."""
    project_sprints = session.exec(select(Sprint).where(Sprint.project_id == project_id)).all()
    
    velocity_data = []
    for sprint in project_sprints:
        # Get tasks for this sprint that are done
        # Ideally we check if they were done WITHIN the sprint, but for now just status=done
        sprint_tasks = session.exec(
            select(Task).where(Task.sprint_id == sprint.id).where(Task.status == "done")
        ).all()
        
        completed_points = sum(t.story_points or 0 for t in sprint_tasks)
        
        velocity_data.append({
            "sprint_name": sprint.name,
            "completed_points": completed_points,
            "status": sprint.status
        })
    
    return velocity_data
