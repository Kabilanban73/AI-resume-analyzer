import math
import re

try:
    from sklearn.feature_extraction.text import TfidfVectorizer
except ImportError:
    TfidfVectorizer = None

def clean_text(text):
    if not text:
        return ""
    # Lowercase, clean punctuation
    text = text.lower()
    text = re.sub(r'[^\w\s]', ' ', text)
    return text

def get_embeddings(texts):
    """
    Generate vector representations for a list of texts.
    Returns:
        vectors (list of lists of floats): The text vectors.
        vocab (list of strings): Feature names.
    """
    cleaned_texts = [clean_text(t) for t in texts]

    if TfidfVectorizer is not None:
        try:
            vectorizer = TfidfVectorizer(stop_words='english')
            matrix = vectorizer.fit_transform(cleaned_texts)
            return matrix.toarray().tolist(), vectorizer.get_feature_names_out().tolist()
        except Exception as e:
            print(f"sklearn TF-IDF failed, falling back to manual: {e}")

    # Manual fallback TF-IDF
    # 1. Tokenize texts
    docs_tokens = [t.split() for t in cleaned_texts]
    
    # 2. Get unique words (vocabulary)
    vocab_set = set()
    for tokens in docs_tokens:
        vocab_set.update(tokens)
    
    # Exclude very short words/numbers to behave like standard stop_words
    vocab = sorted([w for w in vocab_set if len(w) > 2 and not w.isdigit()])
    
    if not vocab:
        return [[0.0] for _ in texts], ["empty"]

    # 3. Calculate IDF
    num_docs = len(texts)
    idf = {}
    for word in vocab:
        doc_count = sum(1 for tokens in docs_tokens if word in tokens)
        # Smooth IDF
        idf[word] = math.log((1 + num_docs) / (1 + doc_count)) + 1

    # 4. Calculate TF-IDF vectors
    vectors = []
    for tokens in docs_tokens:
        vector = []
        doc_len = len(tokens) or 1
        for word in vocab:
            tf = tokens.count(word) / doc_len
            vector.append(tf * idf[word])
        
        # Normalize vector (L2 norm)
        norm = math.sqrt(sum(v**2 for v in vector))
        if norm > 0:
            vector = [v / norm for v in vector]
        vectors.append(vector)
        
    return vectors, vocab
