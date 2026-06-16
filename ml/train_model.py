import os
import pickle

# Check if scikit-learn and pandas are installed, otherwise use a lightweight fallback
try:
    import pandas as pd
    from sklearn.feature_extraction.text import TfidfVectorizer
    from sklearn.linear_model import LogisticRegression
    from sklearn.pipeline import Pipeline
    SKLEARN_AVAILABLE = True
except ImportError:
    SKLEARN_AVAILABLE = False

def train_model():
    base_dir = os.path.abspath(os.path.dirname(__file__))
    csv_path = os.path.join(base_dir, "skills_dataset.csv")
    pkl_path = os.path.join(base_dir, "ats_model.pkl")

    if not os.path.exists(csv_path):
        print(f"Dataset not found at {csv_path}")
        return

    if not SKLEARN_AVAILABLE:
        print("scikit-learn/pandas not available. Generating a rule-based domain inference model fallback...")
        # Rule-based inference engine mock saved as dict
        fallback_model = {
            "rules": {
                "Software Engineering": ["python", "javascript", "typescript", "react", "next.js", "django", "flask", "fastapi", "spring", "c++", "c#", "java", "sql", "git", "rest api"],
                "Data Science": ["python", "pandas", "numpy", "scikit-learn", "tensorflow", "pytorch", "keras", "machine learning", "deep learning", "nlp", "r", "data analysis", "tableau", "power bi"],
                "DevOps": ["docker", "kubernetes", "jenkins", "terraform", "ansible", "aws", "azure", "gcp", "linux", "bash", "ci/cd"],
                "Design": ["figma", "sketch", "adobe xd", "photoshop", "ui/ux", "user experience", "user interface", "wireframing"],
                "Management": ["agile", "scrum", "jira", "product management", "communication", "leadership", "confluence"]
            }
        }
        with open(pkl_path, 'wb') as f:
            pickle.dump(fallback_model, f)
        print(f"Fallback model written to {pkl_path}")
        return

    print("Loading skills dataset...")
    df = pd.read_csv(csv_path)
    X = df['skills']
    y = df['domain']

    print("Building classification pipeline...")
    pipeline = Pipeline([
        ('tfidf', TfidfVectorizer(token_pattern=r'(?u)\b[\w\.\+#\-]+\b')), # preserve skills like C++, C#, .NET
        ('clf', LogisticRegression(C=1.0, solver='liblinear'))
    ])

    print("Fitting model...")
    pipeline.fit(X, y)

    print(f"Saving model to {pkl_path}...")
    with open(pkl_path, 'wb') as f:
        pickle.dump(pipeline, f)

    print("Model training completed successfully.")

if __name__ == '__main__':
    train_model()
