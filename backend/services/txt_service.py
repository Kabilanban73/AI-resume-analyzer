def extract_text_from_txt(filepath):
    """
    Extract text contents from a plain text .txt file.
    """
    try:
        with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
            return f.read().strip()
    except Exception as e:
        print(f"Error parsing TXT: {e}")
        return f"Error: Failed to parse TXT file: {str(e)}"
