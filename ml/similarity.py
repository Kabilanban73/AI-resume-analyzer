import os
import sys

# Add backend to path to reuse similarity services
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))
from backend.services.similarity_service import calculate_cosine_similarity
from ml.embeddings import get_embeddings

def calculate_match_score(text1, text2):
    vecs, _ = get_embeddings([text1, text2])
    return calculate_cosine_similarity(vecs[0], vecs[1])

if __name__ == '__main__':
    t1 = "Experienced Python backend engineer using Flask, Docker, and PostgreSQL."
    t2 = "We need a backend developer with python experience, Docker, and relational databases."
    score = calculate_match_score(t1, t2)
    print(f"Test similarity match: {round(score * 100, 2)}%")
