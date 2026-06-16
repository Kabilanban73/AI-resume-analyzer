import zipfile
import xml.etree.ElementTree as ET

def extract_text_from_docx(filepath):
    """
    Extract text paragraphs from a .docx file without any external dependencies.
    """
    try:
        with zipfile.ZipFile(filepath) as docx:
            xml_content = docx.read('word/document.xml')
            root = ET.fromstring(xml_content)
            
            # Find all text nodes under paragraph elements
            ns = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
            paragraphs = []
            
            for para in root.iter(f'{ns}p'):
                texts = [node.text for node in para.iter(f'{ns}t') if node.text]
                if texts:
                    paragraphs.append("".join(texts))
            
            return "\n".join(paragraphs).strip()
    except Exception as e:
        print(f"Error parsing DOCX: {e}")
        return f"Error: Failed to parse DOCX file: {str(e)}"
