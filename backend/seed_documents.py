from sqlmodel import Session
from database import engine
from models.document import Document
import os
from datetime import datetime
import uuid



UPLOAD_DIR = "uploads"

def create_simple_pdf(filepath, title, content_lines=None):
    """
    Creates a simple single-page PDF with a title and optional text.
    Uses basic PDF structure with Helvetica font.
    """
    if content_lines is None:
        content_lines = ["This is a placeholder template for:", title, "", "Content goes here."]

    # Escape text for PDF string (simplistic)
    def escape_text(s):
        return s.replace('\\', '\\\\').replace('(', '\\(').replace(')', '\\)')

    # Build stream content
    # Text positioning involves Td (move text position) and Tj (show text)
    # y=750 is top, y=50 is bottom
    current_y = 750
    stream_ops = ["BT", "/F1 18 Tf"] # Begin Text, Set Font Size 18
    
    # Title
    stream_ops.append(f"50 {current_y} Td")
    stream_ops.append(f"({escape_text(title)}) Tj")
    current_y -= 30 # Move down for body
    
    # Body
    stream_ops.append("/F1 12 Tf") # Set Font Size 12
    stream_ops.append(f"0 -30 Td") # Relative move down
    
    for line in content_lines:
        stream_ops.append(f"0 -15 Td") # Move down line by line
        if line:
            stream_ops.append(f"({escape_text(line)}) Tj")
            
    stream_ops.append("ET") # End Text
    
    stream_content = "\n".join(stream_ops)
    stream_len = len(stream_content)
    
    # Objects
    header = b"%PDF-1.1\n"
    
    # Obj 1: Catalog
    obj1 = b"1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n"
    
    # Obj 2: Pages
    obj2 = b"2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n"
    
    # Obj 3: Page (Resources define F1 as Helvetica)
    obj3 = b"3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> >> >> /Contents 4 0 R >>\nendobj\n"
    
    # Obj 4: Content Stream
    obj4_start = f"4 0 obj\n<< /Length {stream_len} >>\nstream\n".encode('latin1')
    obj4_end = b"\nendstream\nendobj\n"
    
    # Calculate offsets
    current_offset = len(header)
    offsets = {}
    
    offsets[1] = current_offset
    current_offset += len(obj1)
    
    offsets[2] = current_offset
    current_offset += len(obj2)
    
    offsets[3] = current_offset
    current_offset += len(obj3)
    
    offsets[4] = current_offset
    current_offset += len(obj4_start) + len(stream_content) + len(obj4_end)
    
    # Xref
    xref = b"xref\n0 5\n0000000000 65535 f \n"
    for i in range(1, 5):
        xref += f"{offsets[i]:010d} 00000 n \n".encode('latin1')
        
    trailer = b"trailer\n<< /Size 5 /Root 1 0 R >>\nstartxref\n"
    startxref = f"{current_offset}\n".encode('latin1')
    eof = b"%%EOF"
    
    with open(filepath, "wb") as f:
        f.write(header)
        f.write(obj1)
        f.write(obj2)
        f.write(obj3)
        f.write(obj4_start)
        f.write(stream_content.encode('latin1'))
        f.write(obj4_end)
        f.write(xref)
        f.write(trailer)
        f.write(startxref)
        f.write(eof)

def seed_documents():
    if not os.path.exists(UPLOAD_DIR):
        os.makedirs(UPLOAD_DIR)

    templates = [
        {
            "title": "Employee Handbook 2026",
            "category": "Policy",
            "description": "Comprehensive guide to company culture, expectations, and rules.",
            "filename": "Employee_Handbook_2026.pdf",
            "size": "12 KB"
        },
        {
            "title": "Anti-Ragging and Harassment Policy",
            "category": "Compliance",
            "description": "Zero-tolerance policy towards ragging and workplace harassment.",
            "filename": "Anti_Ragging_Policy.pdf",
            "size": "12 KB"
        },
        {
            "title": "POSH Policy Guide",
            "category": "Compliance",
            "description": "Prevention of Sexual Harassment at Workplace (POSH) - Guidelines and Redressal.",
            "filename": "POSH_Policy_Guide.pdf",
            "size": "12 KB"
        },
        {
            "title": "Health Insurance Benefits 2026",
            "category": "Benefits",
            "description": "Detailed coverage information for corporate health insurance.",
            "filename": "Health_Insurance_Benefits.pdf",
            "size": "12 KB"
        },
        {
            "title": "Holiday Calendar 2026",
            "category": "General",
            "description": "List of all gazetted and restricted holidays for the year 2026.",
            "filename": "Holiday_Calendar_2026.pdf",
            "size": "12 KB"
        },
        {
            "title": "Leave and Attendance Policy",
            "category": "Policy",
            "description": "Standardized rules for sick leave, casual leave, and work hours.",
            "filename": "Leave_Policy.pdf",
            "size": "12 KB"
        },
        {
            "title": "Code of Conduct",
            "category": "Policy",
            "description": "General code of conduct and ethics for all employees.",
            "filename": "Code_of_Conduct.pdf",
            "size": "12 KB"
        }
    ]

    # Content dictionary for realistic templates
    document_contents = {
        "Employee Handbook 2026": [
            "Welcome to the Karyam.ai Family!",
            "1. Introduction",
            "This handbook contains key policies, goals, and benefits.",
            "",
            "2. Employment Basics",
            "- Work Hours: 9:00 AM to 6:00 PM",
            "- Probation Period: 3 or 6 months as per offer",
            "- Notice Period: 2 months for full-time employees",
            "",
            "3. Code of Ethics",
            "All employees are expected to maintain high ethical standards.",
            "Confidentiality of company data is paramount.",
            "",
            "4. Technology Use",
            "Company devices are for business use only.",
            "Install only approved software.",
            "",
            "We are excited to have you on board!"
        ],
        "Anti-Ragging and Harassment Policy": [
            "Policy on Anti-Ragging and Harassment",
            "",
            "1. Zero Tolerance",
            "Karyam.ai has a zero-tolerance approach to bullying/ragging.",
            "",
            "2. Definitions",
            "Harassment includes verbal, physical, or psychological abuse.",
            "Cyber-bullying is also strictly prohibited.",
            "",
            "3. Reporting Mechanism",
            "Victims should report to HR or the Grievance Committee immediately.",
            "Reports can be made anonymously via the whistle-blower portal.",
            "",
            "4. Consequences",
            "Violations will lead to disciplinary action, up to termination."
        ],
        "POSH Policy Guide": [
            "Prevention of Sexual Harassment (POSH) Policy",
            "",
            "1. Objective",
            "To provide a safe, secure, and dignified work environment for women.",
            "",
            "2. Scope",
            "Applicable to all employees, contractors, and visitors.",
            "",
            "3. Internal Complaints Committee (ICC)",
            "An ICC has been constituted to address complaints.",
            "Presiding Officer: Senior Woman Employee.",
            "",
            "4. Redressal Process",
            "Submit complaint in writing within 3 months of incident.",
            "Confidentiality will be maintained strictly.",
            "Conciliation is an option before inquiry."
        ],
        "Health Insurance Benefits 2026": [
            "Group Health Insurance Plan - 2026",
            "",
            "1. Coverage Details",
            "Sum Insured: INR 5,00,000 per family per year.",
            "Family Floater: Employee + Spouse + 2 Children.",
            "",
            "2. Key Benefits",
            "- Cashless hospitalization at network hospitals",
            "- Pre/Post hospitalization coverage (30/60 days)",
            "- Maternity Limit: INR 50,000 for normal, INR 75,000 for C-sec",
            "- Day care procedures covered",
            "",
            "3. Claim Process",
            "Contact TPA Desk at hospital for cashless.",
            "Submit original bills within 15 days for reimbursement.",
            "",
            "Emergency Contact: 1800-INSURE-HELP"
        ],
        "Holiday Calendar 2026": [
            "Official Holiday Calendar - 2026",
            "",
            "Jan 26 - Republic Day (Monday)",
            "Mar 17 - Holi (Monday)",
            "Apr 14 - Ambedkar Jayanti (Monday)",
            "May 01 - Labour Day (Thursday)",
            "Aug 15 - Independence Day (Friday)",
            "Oct 02 - Gandhi Jayanti (Thursday)",
            "Oct 20 - Diwali (Monday)",
            "Dec 25 - Christmas (Thursday)",
            "",
            "Note: Employees can avail 2 Optional Holidays (RH) from the list.",
            "Please apply for RH at least 1 week in advance."
        ],
        "Leave and Attendance Policy": [
            "Leave and Attendance Policy",
            "",
            "1. Leave Types",
            "- Privilege Leave (PL): 18 days/year (accrued monthly)",
            "- Casual Leave (CL): 8 days/year",
            "- Sick Leave (SL): 8 days/year",
            "- Maternity/Paternity Leave as per statutory statutes",
            "",
            "2. Attendance",
            "Standard check-in: 9:30 AM. Late marks after 10:00 AM.",
            "Biometric/App attendance is mandatory.",
            "",
            "3. Leave Application",
            "Apply via portal. PL requires approval 1 week prior.",
            "Unplanned leave must be informed by 9:00 AM on the day."
        ],
        "Code of Conduct": [
            "Code of Professional Conduct",
            "",
            "1. Integrity",
            "Act with honesty in all business dealings.",
            "Avoid conflicts of interest.",
            "",
            "2. Professionalism",
            "Maintain professional decorum in office and communications.",
            "Dress code: Business Casual (Mon-Thu), Casual (Fri).",
            "",
            "3. Asset Protection",
            "Protect intellectual property and physical assets.",
            "Do not share passwords or access cards.",
            "",
            "4. Workplace Respect",
            "Respect diversity and inclusion.",
            "Discrimination based on any ground is prohibited."
        ]
    }

    with Session(engine) as session:
        print("Seeding documents...")
        for t in templates:
            file_path = os.path.join(UPLOAD_DIR, t["filename"])
            
            # Get specific content or fall back to a default
            specific_content = document_contents.get(t["title"])
            
            # Create (or overwrite) dummy PDF file
            print(f"Generating PDF for {t['title']}...")
            create_simple_pdf(file_path, t['title'], content_lines=specific_content)
            
            # Check if document already exists
            existing = session.query(Document).filter(Document.title == t["title"]).first()
            if existing:
                print(f"Document {t['title']} entry already exists. File updated.")
                continue

            file_url = f"/static/documents/{t['filename']}"
            
            new_doc = Document(
                id=str(uuid.uuid4()),
                title=t["title"],
                category=t["category"],
                description=t["description"],
                file_path=file_path,
                file_url=file_url,
                file_size=t["size"],
                uploaded_by="HR System Master",
                uploaded_at=datetime.utcnow()
            )
            session.add(new_doc)
            print(f"Added entry for {t['title']}")
        
        session.commit()
        print("Documents seeded successfully.")

if __name__ == "__main__":
    seed_documents()

