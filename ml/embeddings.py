import os
import sys

# Add backend to path to reuse embedding services
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))
from backend.services.embedding_service import get_embeddings

if __name__ == '__main__':
    # Simple CLI Test
    test_texts = [
        "Python developer with experience in React and Docker.",
        "Looking for a software engineer skilled in Python, React, and containerization."
    ]
    vecs, vocab = get_embeddings(test_texts)
    print(f"Generated {len(vecs)} vectors with vocab size of {len(vocab)}.")
