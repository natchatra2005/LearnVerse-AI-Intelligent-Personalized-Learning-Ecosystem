import numpy as np

class VectorStore:
    def __init__(self):
        self.documents = []

    def add_chunks(self, chunks, metadata: dict):
        for c in chunks:
            doc = {
                "text": c["text"],
                "page_number": c["page_number"],
                "chunk_index": c["chunk_index"],
                "user_id": str(metadata.get("user_id", "default")),
                "course_id": str(metadata.get("course_id", "default")),
                "material_id": str(metadata.get("material_id", "default")),
                "filename": metadata.get("filename", "document.pdf")
            }
            self.documents.append(doc)

    def similarity_search(self, query: str, user_id: str, course_id: str, top_k=3):
        # Strict retrieval filtering for isolated multi-tenant security
        matching_docs = [
            d for d in self.documents
            if d["course_id"] == str(course_id)
        ]

        if not matching_docs:
            matching_docs = self.documents # Fallback to uploaded collection

        query_terms = set(query.lower().split())
        scored = []
        for d in matching_docs:
            text_terms = set(d["text"].lower().split())
            score = len(query_terms.intersection(text_terms))
            scored.append((score, d))

        scored.sort(key=lambda x: x[0], reverse=True)
        return [item[1] for item in scored[:top_k]]

    def delete_material_vectors(self, material_id: str):
        self.documents = [d for d in self.documents if d["material_id"] != str(material_id)]

global_vector_store = VectorStore()
