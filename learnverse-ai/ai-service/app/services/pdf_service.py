import PyPDF2
import io
import re

class PDFProcessor:
    @staticmethod
    def extract_text_from_pdf_bytes(pdf_bytes: bytes):
        reader = PyPDF2.PdfReader(io.BytesIO(pdf_bytes))
        pages_content = []
        for idx, page in enumerate(reader.pages):
            text = page.extract_text() or ""
            cleaned = PDFProcessor.clean_text(text)
            if cleaned:
                pages_content.append({"page_number": idx + 1, "text": cleaned})
        return pages_content

    @staticmethod
    def clean_text(text: str) -> str:
        text = re.sub(r'\s+', ' ', text)
        text = re.sub(r'[^\x00-\x7F]+', ' ', text)
        return text.strip()

    @staticmethod
    def chunk_pages(pages_content, chunk_size=500, overlap=50):
        chunks = []
        chunk_idx = 0
        for p in pages_content:
            text = p["text"]
            words = text.split(" ")
            for i in range(0, len(words), chunk_size - overlap):
                chunk_words = words[i:i + chunk_size]
                if not chunk_words:
                    continue
                chunk_text = " ".join(chunk_words)
                chunks.append({
                    "chunk_index": chunk_idx,
                    "page_number": p["page_number"],
                    "text": chunk_text
                })
                chunk_idx += 1
        return chunks
