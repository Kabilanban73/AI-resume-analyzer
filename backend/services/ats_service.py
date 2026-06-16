from backend.services.skills_extractor import extract_skills
from backend.services.embedding_service import get_embeddings
from backend.services.similarity_service import calculate_cosine_similarity

def calculate_ats_score(resume_text, job_description=None):
    """
    Calculate the overall ATS score of a resume.
    
    Returns:
        score (int): 0-100 overall score.
        match_percentage (float): 0-100 match percentage compared to job description.
        missing_skills (list of strings): Key skills from job desc missing in resume.
    """
    if not resume_text:
        return 0, 0.0, []

    score = 0
    resume_lower = resume_text.lower()
    
    # 1. Structure Verification (Max 40 points)
    # Checks presence of standard sections
    structure_metrics = {
        "experience": ["experience", "work history", "employment", "professional background", "positions held"],
        "education": ["education", "academic", "university", "college", "degree", "diploma"],
        "skills": ["skills", "technologies", "expertise", "competencies", "skills overview"],
        "contact": ["contact", "email", "phone", "linkedin", "portfolio", "@"]
    }
    
    structure_points = 0
    for section, keywords in structure_metrics.items():
        if any(kw in resume_lower for kw in keywords):
            structure_points += 10
            
    score += structure_points
    
    # 2. Length & Formatting Audit (Max 20 points)
    word_count = len(resume_text.split())
    if 200 <= word_count <= 600:
        score += 20
    elif 100 <= word_count < 200 or 600 < word_count <= 800:
        score += 10
    else:
        score += 5
        
    # 3. Match & Keyword Alignment (Max 40 points)
    match_percentage = 0.0
    missing_skills = []
    
    if job_description:
        # Extract skills
        resume_skills = set(extract_skills(resume_text))
        job_skills = set(extract_skills(job_description))
        
        # Skill Match Ratio
        if job_skills:
            matching_skills = resume_skills.intersection(job_skills)
            skill_match_ratio = len(matching_skills) / len(job_skills)
            missing_skills = sorted(list(job_skills.difference(resume_skills)))
        else:
            skill_match_ratio = 1.0
            
        # Cosine Similarity via embeddings
        try:
            vectors, _ = get_embeddings([resume_text, job_description])
            cosine_sim = calculate_cosine_similarity(vectors[0], vectors[1])
        except Exception as e:
            print(f"Error calculating embeddings similarity: {e}")
            cosine_sim = skill_match_ratio
            
        # Composite score
        match_percentage = (skill_match_ratio * 0.6 + cosine_sim * 0.4) * 100.0
        match_percentage = min(100.0, match_percentage)
        
        score += int(match_percentage * 0.4)
    else:
        # General analysis matching (based on general skills count)
        resume_skills = extract_skills(resume_text)
        skills_count = len(resume_skills)
        if skills_count >= 12:
            score += 40
        elif skills_count >= 6:
            score += 25
        else:
            score += 10
            
        match_percentage = 0.0
        
    return min(100, score), round(match_percentage, 1), missing_skills
