import os
import json
from typing import Optional
from sqlmodel import Session
from services.rag_service import rag_service
from services.employee_context_service import EmployeeContextService

class EmployeeAssistantService:
    def __init__(self):
        # Ensure knowledge base chunks are loaded
        if not rag_service.documents:
            rag_service.initialize()

    def generate_response(self, session: Session, employee_id: str, user_query: str) -> str:
        if not user_query or not user_query.strip():
            return "Please provide a valid query."

        # 1. Fetch real-time employee data from DB
        employee_context_json = EmployeeContextService.get_employee_context(session, employee_id)

        # 2. Retrieve relevant company policy chunks
        policy_context = rag_service._get_fallback_context(user_query)
        if not policy_context:
            policy_context = "No specific company policy document matched the query."

        # 3. Formulate the enterprise grounded prompt
        system_prompt = f"""You are "Karya Assistant", the personalized internal AI companion for employees at Karyam.ai / DeepSoft AI.

Your role:
- Provide accurate, personalized information regarding the employee's leaves, attendance, profile, and active tasks.
- Synthesize dynamic employee records with relevant company policies (e.g., leave limits, office timings, approvals).
- Maintain a helpful, clear, professional, and empathetic tone.

Security & Grounding Rules:
- STRICT PRIVACY: Only use the Employee Record provided below. Never assume or fabricate details about other staff members.
- FACTUAL ACCURACY: If the requested employee data or policy is not present in the provided context, state clearly that the record is not found or direct them to HR. Never hallucinate balances, dates, or approval statuses.
- Use clear bullet points or structured summaries when providing multi-part answers.

[AUTHENTICATED EMPLOYEE RECORD]
{employee_context_json}

[COMPANY POLICY KNOWLEDGE BASE]
{policy_context}
"""

        # 4. Invoke Groq LLM
        from config import GROQ_API_KEY
        if GROQ_API_KEY:
            try:
                from groq import Groq
                client = Groq(api_key=GROQ_API_KEY)
                
                completion = client.chat.completions.create(
                    model="llama-3.3-70b-versatile",
                    messages=[
                        {"role": "system", "content": system_prompt},
                        {"role": "user", "content": user_query.strip()}
                    ],
                    temperature=0.4,
                    max_tokens=600
                )
                return completion.choices[0].message.content
            except Exception as e:
                print(f"[EmployeeAssistantService] Groq LLM invocation failed: {e}")
                return self._deterministic_fallback(employee_context_json, user_query)
        else:
            return self._deterministic_fallback(employee_context_json, user_query)

    def _deterministic_fallback(self, employee_context_json: str, user_query: str) -> str:
        try:
            data = json.loads(employee_context_json)
            profile = data.get("profile", {})
            name = profile.get("name", "Employee")
            return (
                f"Hello {name}, our AI reasoning engine is running in fallback mode. "
                f"Here is your direct profile summary: Department: {profile.get('department', 'N/A')}, "
                f"Role: {profile.get('role', 'N/A')}. "
                f"For full queries regarding '{user_query}', please verify that the GROQ_API_KEY is configured."
            )
        except Exception:
            return "Karya Assistant is currently operating in offline mode. Please contact system administration."

# Singleton instance
employee_assistant_service = EmployeeAssistantService()