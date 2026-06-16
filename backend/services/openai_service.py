import os

try:
    import google.generativeai as genai
except ImportError:
    genai = None

try:
    import openai
except ImportError:
    openai = None

def generate_resume_feedback(resume_text, job_description=None):
    """
    Generate structured feedback for the resume. Uses Gemini or OpenAI if credentials exist,
    otherwise falls back to an intelligent rule-based parsing engine.
    """
    gemini_key = os.getenv("GEMINI_API_KEY")
    openai_key = os.getenv("OPENAI_API_KEY")
    
    job_desc_prompt = f"Job Description:\n{job_description}" if job_description else ""
    compare_prompt = "Compare it against the provided job description and evaluate the alignment." if job_description else "Provide a general ATS audit."

    prompt = f"""
    Analyze the following resume text.
    {compare_prompt}
    
    Resume Text:
    {resume_text}
    
    {job_desc_prompt}
    
    Generate a well-structured feedback report in HTML format.
    Do NOT include standard markdown backticks (e.g., ```html). Just output the raw HTML inside a main wrapper `div`.
    Structure:
    - <h3><i class="fas fa-check-circle"></i> Key Strengths</h3> (3-4 bullet points in an <ul>)
    - <h3><i class="fas fa-exclamation-triangle"></i> Areas for Improvement</h3> (3-4 bullet points in an <ul>)
    - <h3><i class="fas fa-file-alt"></i> Formatting & Style Suggestions</h3> (2-3 bullet points in an <ul>)
    - <h3><i class="fas fa-bullseye"></i> Keyword Optimization</h3> (List missing skills or terms to add)
    """

    # 1. Try Gemini
    if gemini_key and genai:
        try:
            genai.configure(api_key=gemini_key)
            model = genai.GenerativeModel("gemini-2.5-flash")
            response = model.generate_content(prompt)
            # Clean possible markdown wrap
            resp_text = response.text.strip()
            if resp_text.startswith("```html"):
                resp_text = resp_text[7:]
            if resp_text.endswith("```"):
                resp_text = resp_text[:-3]
            return resp_text.strip()
        except Exception as e:
            print(f"Gemini API Call failed: {e}. Trying OpenAI...")

    # 2. Try OpenAI
    if openai_key and openai:
        try:
            # Check version and set accordingly
            if hasattr(openai, 'ChatCompletion'):
                openai.api_key = openai_key
                response = openai.ChatCompletion.create(
                    model="gpt-4o-mini",
                    messages=[
                        {"role": "system", "content": "You are a professional HR specialist and ATS Optimization Assistant."},
                        {"role": "user", "content": prompt}
                    ]
                )
                resp_text = response.choices[0].message['content']
            else:
                client = openai.OpenAI(api_key=openai_key)
                response = client.chat.completions.create(
                    model="gpt-4o-mini",
                    messages=[
                        {"role": "system", "content": "You are a professional HR specialist and ATS Optimization Assistant."},
                        {"role": "user", "content": prompt}
                    ]
                )
                resp_text = response.choices[0].message.content
            
            if resp_text.startswith("```html"):
                resp_text = resp_text[7:]
            if resp_text.endswith("```"):
                resp_text = resp_text[:-3]
            return resp_text.strip()
        except Exception as e:
            print(f"OpenAI API Call failed: {e}. Falling back to Rule Engine...")

    # 3. Rule Engine Fallback
    return generate_rule_based_feedback(resume_text, job_description)


def generate_rule_based_feedback(resume_text, job_description=None):
    resume_lower = resume_text.lower()
    
    # Check section headers
    has_exp = any(w in resume_lower for w in ["experience", "work history", "employment", "professional background"])
    has_edu = any(w in resume_lower for w in ["education", "academic", "university", "college"])
    has_skills = any(w in resume_lower for w in ["skills", "technologies", "expertise", "competencies"])
    has_contact = any(w in resume_lower for w in ["contact", "email", "phone", "linkedin", "portfolio"])
    
    # Check contact details format
    has_email = "@" in resume_lower
    has_phone = any(c.isdigit() for c in resume_lower) and len([c for c in resume_lower if c.isdigit()]) >= 7

    strengths = []
    improvements = []
    formatting = []
    keywords_suggestion = []

    # Strengths
    if has_skills:
        strengths.append("Dedicated Skills section detected, aiding parsing systems in indexing your technical proficiencies.")
    if has_exp:
        strengths.append("Professional work experience history is structured under standard headings.")
    if has_edu:
        strengths.append("Academic background details are present in the profile.")
    if len(resume_text.split()) >= 150:
        strengths.append("The density of content is sufficient to detail your roles and achievements.")

    # Improvements
    if not has_contact or not (has_email and has_phone):
        improvements.append("Ensure your contact details (professional email and phone number) are fully visible in the header.")
    if not has_exp:
        improvements.append("Consider adding a 'Professional Experience' section detailing achievements with metrics (e.g., 'increased sales by 20%').")
    if not has_skills:
        improvements.append("Create a structured technical skills block categorized by domain (e.g., Programming, Tools, Soft Skills).")

    # Formatting
    word_count = len(resume_text.split())
    if word_count < 150:
        formatting.append("The resume is too brief. Standard resumes should have between 200 and 600 words to score well in keyword parsers.")
    elif word_count > 750:
        formatting.append("The resume is quite long. Aim for a concise 1 to 2-page format to increase readability.")
    else:
        formatting.append("The length of the document lies within the ideal ATS density index (200-600 words).")
        
    formatting.append("Use a clean, standard sans-serif font (like Arial or Calibri) and avoid tables or text columns, which confuse older parsing engines.")

    # Keywords matching if job description is provided
    if job_description:
        # Extract skills present in Job description but missing in Resume
        from backend.services.skills_extractor import extract_skills
        job_skills = extract_skills(job_description)
        resume_skills = extract_skills(resume_text)
        
        missing_skills = [s for s in job_skills if s not in resume_skills]
        if missing_skills:
            keywords_suggestion = f"Missing core technical keywords: <strong>{', '.join(missing_skills[:8])}</strong>. Consider incorporating these naturally inside your professional achievements or skills list."
        else:
            keywords_suggestion = "Excellent keyword coverage! Your resume matches the key technology stacks listed in the job specification."

    html_result = f"""
    <div class="feedback-container">
        <div class="feedback-section">
            <h3><i class="fas fa-check-circle text-success" style="color: var(--neon-cyan); margin-right: 8px;"></i> Key Strengths</h3>
            <ul>
                {"".join(f"<li>{s}</li>" for s in strengths) if strengths else "<li>Basic readability matches general ATS rules.</li>"}
            </ul>
        </div>
        
        <div class="feedback-section">
            <h3><i class="fas fa-exclamation-triangle text-warning" style="color: var(--neon-violet); margin-right: 8px;"></i> Areas for Improvement</h3>
            <ul>
                {"".join(f"<li>{i}</li>" for i in improvements) if improvements else "<li>No critical missing sections detected. Great job!</li>"}
            </ul>
        </div>

        <div class="feedback-section">
            <h3><i class="fas fa-file-alt text-info" style="color: #60a5fa; margin-right: 8px;"></i> Formatting & Style Suggestions</h3>
            <ul>
                {"".join(f"<li>{f}</li>" for f in formatting)}
            </ul>
        </div>
    """
    
    if job_description:
        html_result += f"""
        <div class="feedback-section">
            <h3><i class="fas fa-bullseye text-danger" style="color: #f87171; margin-right: 8px;"></i> Keyword Optimization</h3>
            <p>{keywords_suggestion}</p>
        </div>
        """
        
    html_result += "</div>"
    return html_result
