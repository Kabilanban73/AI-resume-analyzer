from backend.services.skills_extractor import extract_skills

def recommend_jobs_and_training(resume_skills, missing_skills, all_jobs):
    """
    Match resume skills against available job listings, and recommend training
    resources for missing qualifications.
    """
    job_recommendations = []
    
    # 1. Match against database job postings
    for job in all_jobs:
        job_reqs = job.get('requirements', '')
        job_skills = set(extract_skills(job_reqs))
        
        if job_skills:
            matching = set(resume_skills).intersection(job_skills)
            match_score = (len(matching) / len(job_skills)) * 100
        else:
            match_score = 0.0
            
        # Recommend job if at least 25% matching skills exist
        if match_score >= 25.0:
            job_recommendations.append({
                "id": job.get('id'),
                "title": job.get('title'),
                "company": job.get('company'),
                "match_score": round(match_score, 1)
            })
            
    # Sort recommendations by highest match score
    job_recommendations = sorted(job_recommendations, key=lambda x: x['match_score'], reverse=True)[:5]
    
    # 2. Generate detailed training pathways for missing skills
    training_suggestions = []
    
    # Course Mapping Database
    course_database = {
        "python": "Complete Python Bootcamp (Udemy) or Python for Everybody (Coursera)",
        "javascript": "The Complete JavaScript Course (Udemy) or MDN Modern JS Docs",
        "typescript": "Understanding TypeScript (Udemy) or official TypeScript Handbooks",
        "react": "React - The Complete Guide (Udemy) or Scrimba React Course",
        "angular": "Angular - The Complete Guide (Udemy) or Tour of Heroes tutorial",
        "vue": "Vue - The Complete Guide (Udemy) or Vue Mastery",
        "docker": "Docker and Kubernetes: The Complete Guide (Udemy) or Docker Labs",
        "kubernetes": "Certified Kubernetes Administrator (CKA) prep paths",
        "aws": "AWS Certified Solutions Architect Course (Coursera / Udemy)",
        "azure": "Microsoft Azure AZ-900 Certification courses",
        "gcp": "Google Cloud Associate Cloud Engineer path",
        "postgresql": "SQL and PostgreSQL: The Complete Developer's Guide (Udemy)",
        "mongodb": "MongoDB University (official, free courses)",
        "git": "Git & GitHub Bootcamp by Colt Steele (Udemy)",
        "django": "Python Django Dev To Deployment (Udemy)",
        "flask": "REST APIs with Flask and Python (Udemy)",
        "fastapi": "Official FastAPI Tutorials & TestDriven.io guides",
        "tensorflow": "TensorFlow Developer Certificate course (DeepLearning.AI)",
        "pytorch": "Deep Learning with PyTorch (Udemy or official PyTorch tutorials)",
        "scikit-learn": "Machine Learning A-Z (Udemy / Coursera)",
        "agile": "Agile PM and Scrum Master certification tracks",
        "ui/ux": "Google UX Design Professional Certificate (Coursera)",
        "figma": "Learn Figma: User Interface Design Essentials (Udemy)",
        "sql": "SQL Bootcamps or SQLZoo interactive tutorials"
    }
    
    for skill in missing_skills:
        skill_lower = skill.lower()
        if skill_lower in course_database:
            training_suggestions.append({
                "skill": skill,
                "resource": course_database[skill_lower]
            })
        else:
            training_suggestions.append({
                "skill": skill,
                "resource": f"Search for '{skill}' training and hands-on projects on Coursera, Udemy, or YouTube tutorials"
            })
            
    return {
        "job_recommendations": job_recommendations,
        "training_suggestions": training_suggestions[:5]
    }
