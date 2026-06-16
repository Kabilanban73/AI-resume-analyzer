import re

# Comprehensive dictionary of technical, soft, and professional skills
SKILLS_DICTIONARY = {
    # Programming Languages
    "python", "javascript", "typescript", "java", "c++", "c#", "ruby", "go", "golang", "rust", "php", "swift", 
    "kotlin", "scala", "r", "html", "css", "sql", "shell", "bash", "perl", "dart", "matlab",
    
    # Frontend Frameworks & Web Tech
    "react", "angular", "vue", "next.js", "nextjs", "nuxt", "svelte", "jquery", "bootstrap", "tailwind", 
    "sass", "less", "html5", "css3", "webpack", "vite", "babel",
    
    # Backend Frameworks
    "django", "flask", "fastapi", "spring", "spring boot", "express", "express.js", "nest.js", "nestjs", 
    "laravel", "symfony", "asp.net", "rails", "ruby on rails", "koa",
    
    # Data Science, ML & AI
    "pandas", "numpy", "scikit-learn", "sklearn", "tensorflow", "pytorch", "keras", "opencv", "nltk", "spacy", 
    "deep learning", "machine learning", "artificial intelligence", "nlp", "computer vision", "llm", "bert", 
    "gpt", "langchain", "data analysis", "data visualization", "matplotlib", "seaborn", "tableau", "power bi",
    
    # Databases
    "mysql", "postgresql", "postgres", "mongodb", "redis", "sqlite", "oracle", "sql server", "cassandra", 
    "dynamodb", "elasticsearch", "neo4j", "mariadb", "firebase", "firestore",
    
    # Cloud, DevOps & Tools
    "aws", "azure", "gcp", "google cloud", "docker", "kubernetes", "jenkins", "git", "github", "gitlab", 
    "ci/cd", "terraform", "ansible", "linux", "unix", "nginx", "apache", "vagrant", "heroku", "netlify", "vercel",
    
    # Software Engineering Concepts & Architecture
    "rest api", "graphql", "microservices", "system design", "oop", "functional programming", "tdd", 
    "solid principles", "websockets", "oauth", "jwt", "mvc", "soap", "serverless",
    
    # Project Management & Agile
    "scrum", "agile", "project management", "product management", "jira", "confluence", "trello", 
    "business analysis", "sdlc", "kanban",
    
    # Design / UI/UX
    "figma", "sketch", "adobe xd", "photoshop", "illustrator", "ui/ux", "user interface", "user experience",
    
    # Soft Skills
    "communication", "leadership", "teamwork", "problem solving", "critical thinking", "time management", 
    "adaptability", "creativity", "collaboration", "presentation", "negotiation"
}

def extract_skills(text):
    if not text:
        return []

    # Convert text to lowercase and replace line breaks/tabs with spaces
    text_clean = " " + text.lower().replace("\n", " ").replace("\t", " ") + " "
    
    # Clean standard punctuation but preserve symbols that are part of skills (e.g. C++, C#, .NET)
    text_clean = re.sub(r'[,;:\(\)\[\]\{\}\*\?\!\|]', ' ', text_clean)

    extracted = set()
    for skill in SKILLS_DICTIONARY:
        # For matching Next.js, nextjs etc.
        escaped_skill = re.escape(skill)
        
        # Word boundary helpers
        start_boundary = r'\b' if skill[0].isalnum() else r'(?<=[\s/])'
        end_boundary = r'\b' if skill[-1].isalnum() else r'(?=[\s/])'
        
        pattern = f"{start_boundary}{escaped_skill}{end_boundary}"
        
        if re.search(pattern, text_clean):
            # Normalize display name (e.g., nextjs -> next.js)
            display_name = skill
            if skill == "nextjs":
                display_name = "next.js"
            elif skill == "nestjs":
                display_name = "nest.js"
            elif skill == "express.js":
                display_name = "express"
            elif skill == "postgres":
                display_name = "postgresql"
            elif skill == "sklearn":
                display_name = "scikit-learn"
                
            extracted.add(display_name)

    return sorted(list(extracted))
