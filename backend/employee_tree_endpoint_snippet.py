
@router.get("/org-tree", response_model=Optional[dict])
async def get_org_tree(
    department: str = Query(..., description="Department to get tree for"),
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Get organization tree for a department."""
    # Fetch all employees in the department
    employees = session.exec(select(Employee).where(Employee.department == department)).all()
    
    if not employees:
        return None
    
    # Build nodes
    nodes = {}
    for emp in employees:
        nodes[emp.id] = {
            "id": emp.id,
            "name": emp.name,
            "role": emp.position or emp.role,
            "department": emp.department,
            "email": emp.email,
            "phone": emp.phone or "",
            "avatar": emp.avatar or "",
            "ringColor": "bg-gradient-to-br from-blue-400 to-blue-600", # Default color
            "children": []
        }
    
    # helper to find ring color based on role/level (optional polish)
    
    # Build hierarchy
    roots = []
    for emp in employees:
        node = nodes[emp.id]
        if emp.manager_id and emp.manager_id in nodes:
            parent = nodes[emp.manager_id]
            parent["children"].append(node)
        else:
            roots.append(node)
            
    # For the frontend which expects a SINGLE root node for the department
    # We need to find the "Department Head" or create a fake root if multiple roots exist
    
    if len(roots) == 1:
        return roots[0]
    elif len(roots) > 1:
        # Create a virtual department root
        return {
            "id": "dept_root",
            "name": f"{department} Department",
            "role": "Department Head",
            "department": department,
            "email": "",
            "phone": "",
            "avatar": "",
            "ringColor": "bg-gradient-to-br from-gray-400 to-gray-600",
            "children": roots
        }
    
    return None
