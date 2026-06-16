import math

def calculate_cosine_similarity(vec1, vec2):
    """
    Compute the cosine similarity between two numeric lists (vectors).
    """
    if not vec1 or not vec2:
        return 0.0
        
    if len(vec1) != len(vec2):
        # Fallback if dimensions mismatch
        min_len = min(len(vec1), len(vec2))
        vec1 = vec1[:min_len]
        vec2 = vec2[:min_len]

    dot_product = sum(a * b for a, b in zip(vec1, vec2))
    norm_a = sum(a * a for a in vec1)
    norm_b = sum(b * b for b in vec2)

    if norm_a == 0.0 or norm_b == 0.0:
        return 0.0

    return dot_product / (math.sqrt(norm_a) * math.sqrt(norm_b))
