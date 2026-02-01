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
        print("Initializing RAG Service...")
        # Load knowledge base from frontend landing page
        self.load_knowledge_base()
        
        try:
            from sentence_transformers import SentenceTransformer
            import faiss
            import numpy as np
            
            print("Loading SentenceTransformer model...")
            self.model = SentenceTransformer('all-MiniLM-L6-v2')
            self.dimension = 384
            self.index = faiss.IndexFlatL2(self.dimension)
            self.use_fallback = False
            self.is_vector_ready = True
            
            # Embed documents
            if self.documents:
                print(f"Embedding {len(self.documents)} text chunks...")
                embeddings = self.model.encode(self.documents)
                if len(embeddings) > 0:
                    self.index.add(np.array(embeddings).astype('float32'))
            
            print("RAG Service initialized with Vector DB support.")
            
        except ImportError as e:
            print(f"RAG dependencies not found ({e}). Using fallback keyword matching.")
            self.use_fallback = True

    def load_knowledge_base(self):
        """
        Reads the landing page file to extract text content.
        In a real scenario, this would be more sophisticated (HTML parsing).
        For now, we just read the file and do some basic cleanup.
        """
        try:
            file_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), '../landing/src/App.tsx')
            file_path = os.path.abspath(file_path)
            
            if os.path.exists(file_path):
                with open(file_path, 'r', encoding='utf-8') as f:
                    content = f.read()
                    
                # Basic cleanup: Remove import statements, simple parsing
                # This is a heuristic to get "content" from the specialized Next.js page
                lines = content.split('\n')
                text_chunks = []
                current_chunk = []
                
                for line in lines:
                    line = line.strip()
                    # Skip code-heavy lines
                    if line.startswith('import') or line.startswith('export'):
                        continue
                        
                    # Clean up TSX/HTML syntax
                    # Replace tags with space
                    clean_line = re.sub(r'<[^>]+>', ' ', line)
                    # Replace braces and other code chars with space
                    clean_line = re.sub(r'[{}[\](),;:]', ' ', clean_line)
                    # Remove quotes
                    clean_line = re.sub(r'["\']', ' ', clean_line)
                    
                    # Normalize whitespace
                    clean_line = " ".join(clean_line.split())
                    
                    if len(clean_line) < 4:
                        continue
                        
                    # Filter out purely code artifacts that survived
                    if clean_line in ['const', 'return', 'false', 'true', 'null', 'undefined']:
                        continue
                    
                    if clean_line:
                        current_chunk.append(clean_line)
                        # Accumulate a reasonable amount of text for a chunk
                        if len(current_chunk) >= 8: 
                            text_chunks.append(" ".join(current_chunk))
                            current_chunk = []
                
                if current_chunk:
                    text_chunks.append(" ".join(current_chunk))
                
                self.documents = text_chunks
                # Add some hardcoded knowledge about Karyam.ai if extraction is poor
                self.documents.append("Karyam.ai is an advanced corporate management platform designed to streamline HR, Finance, and Workstream operations.")
                self.documents.append("Key features include automated interview scheduling, expense management with approval workflows, and real-time productivity analytics.")
                self.documents.append("The platform uses AI agents to help managers make data-driven decisions and automate routine tasks.")
                self.documents.append("Employees can access their dashboard to view tasks, check-in for attendance, and manage their profile.")
                self.documents.append("Contact us at support@karyam.ai or call +1-800-KARYAM-AI for enterprise pricing.")
                
            else:
                print(f"Could not find landing page at {file_path}")
                self.documents = ["Karyam.ai is a software for managing teams."]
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
                
                system_prompt = f"""
                You are the Karyam.ai Assistant. You are friendly, professional, and helpful.
                Use the following context from our landing page to answer the user's question.
                If the answer isn't in the context, use your general knowledge but stay focused on Karyam.ai.
                Context:
                {context}
                """
                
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
        
        # Sort by overlap and take top 5
        best_docs.sort(key=lambda x: x[0], reverse=True)
        return "\n".join([doc for _, doc in best_docs[:5]])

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
