import os

try:
    from pypdf import PdfReader
except ImportError:
    try:
        from PyPDF2 import PdfReader
    except ImportError:
        PdfReader = None

def extract_text_from_pdf(filepath):
    if not os.path.exists(filepath):
        raise FileNotFoundError(f"File not found at {filepath}")

    if PdfReader is None:
        return "Error: pypdf library is not installed. Please run pip install pypdf."

    try:
        reader = PdfReader(filepath)
        text = []
        for page in reader.pages:
            page_text = page.extract_text()
            if page_text:
                text.append(page_text)
        return "\n".join(text).strip()
    except Exception as e:
        print(f"Error parsing PDF: {e}")
        return ""
