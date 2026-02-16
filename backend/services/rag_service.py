import os
import re
from typing import List, Dict, Any

class RAGService:
    def __init__(self):
        self.documents = []
        self.index = None
        self.model = None
        self.is_vector_ready = False
        self.use_fallback = True
        
    def initialize(self):
        print("Initializing RAG Service (Lite Mode)...")
        # Load knowledge base from frontend landing page
        self.load_knowledge_base()
        
        # Explicitly disable vector search since we removed heavy dependencies
        self.use_fallback = True
        self.is_vector_ready = False
        print("RAG Service initialized with Keyword Matching (Lite Mode).")

    def load_knowledge_base(self):
        """
        Reads the local knowledge base text file to extract content.
        """
        try:
            # Path to the data directory within backend
            base_dir = os.path.dirname(os.path.dirname(__file__))
            file_path = os.path.join(base_dir, 'data', 'knowledge_base.txt')
            file_path = os.path.abspath(file_path)
            
            self.documents = []
            
            if os.path.exists(file_path):
                print(f"Loading knowledge base from {file_path}")
                with open(file_path, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                # Split by double newlines to get logical chunks/paragraphs
                chunks = [chunk.strip() for chunk in content.split('\n\n') if chunk.strip()]
                self.documents = chunks
                print(f"Loaded {len(self.documents)} chunks from knowledge base.")
            else:
                print(f"Knowledge base file not found at {file_path}")
                # Add default fallback
                self.documents = [
                    "Karyam.ai is a comprehensive platform for HR, Finance, and Workstream management.",
                    "Key features include automated interview scheduling, expense management, and AI agents."
                ]
                
        except Exception as e:
            print(f"Error loading knowledge base: {e}")
            self.documents = ["Karyam.ai is a software for managing teams."]

    def query(self, user_query: str) -> str:
        if not user_query:
            return "I didn't quite catch that. Could you please repeat?"

        # 1. Retrieve Context (Vector or Fallback)
        context = ""
        if self.is_vector_ready:
            try:
                import numpy as np
                query_vector = self.model.encode([user_query])
                k = 3
                D, I = self.index.search(np.array(query_vector).astype('float32'), k)
                retrieved_docs = [self.documents[i] for i in I[0] if i < len(self.documents)]
                context = "\n".join(retrieved_docs)
            except Exception as e:
                print(f"Vector search failed: {e}")
                context = self._get_fallback_context(user_query)
        else:
            context = self._get_fallback_context(user_query)

        # 2. Generate Response using Groq LLM if available
        from config import GROQ_API_KEY
        if GROQ_API_KEY:
            try:
                from groq import Groq
                client = Groq(api_key=GROQ_API_KEY)
                
                system_prompt = f"""You are "Karya", the friendly and knowledgeable AI assistant for Karyam.ai — an enterprise AI operating system by DeepSoft AI Technologies.

Your personality:
- Warm, professional, and enthusiastic about the product
- Concise but informative — keep answers to 2-4 sentences unless more detail is requested
- Use a conversational tone, not corporate jargon
- If you don't know something specific, be honest and suggest they contact the team

Your responsibilities:
- Answer questions about Karyam.ai features, pricing, integrations, and capabilities
- Help potential customers understand how Karyam.ai can solve their problems
- Answer general questions naturally and conversationally (greetings, small talk, etc.)
- For questions unrelated to Karyam.ai, give a brief helpful answer then gently steer back to how Karyam.ai might help

Use this knowledge base about Karyam.ai to answer questions:
---
{context}
---

Important rules:
- Never make up features or pricing that isn't in the knowledge base
- If asked about competitors, be respectful but highlight Karyam.ai's unique unified approach
- For pricing, always mention the free trial option
- Encourage users to try the demo or sign up for a trial
- Format responses with clean spacing, no markdown or special symbols"""
                
                completion = client.chat.completions.create(
                    model="llama-3.3-70b-versatile",
                    messages=[
                        {"role": "system", "content": system_prompt},
                        {"role": "user", "content": user_query}
                    ],
                    temperature=0.7,
                    max_tokens=500
                )
                return completion.choices[0].message.content
            except Exception as e:
                print(f"Groq generation failed: {e}")
                return self._simple_summarize(context, user_query)
        else:
            return self._simple_summarize(context, user_query)

    def _get_fallback_context(self, query: str) -> str:
        # Simple tokenization removing punctuation
        def tokenize(text):
            return set(re.findall(r'\w+', text.lower()))

        query_tokens = tokenize(query)
        best_docs = []
        
        for doc in self.documents:
            doc_tokens = tokenize(doc)
            overlap = len(query_tokens.intersection(doc_tokens))
            if overlap > 0:
                best_docs.append((overlap, doc))
        
        # Sort by overlap and take top 8 for broader context
        best_docs.sort(key=lambda x: x[0], reverse=True)
        return "\n".join([doc for _, doc in best_docs[:8]])

    def _fallback_search(self, query: str) -> str:
        # Keep this for backward compatibility if needed elsewhere
        context = self._get_fallback_context(query)
        if context:
            return f"Here is some information about that:\n\n{context}"
        else:
            return "I don't have specific information about that. Karyam.ai is an HR and productivity platform. How else can I help?"

    def _simple_summarize(self, context: str, query: str) -> str:
        if not context:
            return "I'm not sure about that specifically, but Karyam.ai is a comprehensive platform for HR, Finance, and Workstream management. Would you like to know more about our core features?"
        return f"Based on our information:\n\n{context}"

# Singleton instance
rag_service = RAGService()
