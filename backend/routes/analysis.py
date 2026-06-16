from flask import Blueprint, request, jsonify, session
from backend.database.models import ResumeModel, JobModel, AnalysisModel
from backend.services.ats_service import calculate_ats_score
from backend.services.openai_service import generate_resume_feedback
from backend.services.recommendation_service import recommend_jobs_and_training

analysis_bp = Blueprint('analysis', __name__, url_prefix='/api/analysis')

@analysis_bp.route('', methods=['POST'])
def run_analysis():
    user_id = session.get('user_id')
    if not user_id:
        return jsonify({"error": "Unauthorized"}), 401

    data = request.get_json() or {}
    resume_id = data.get('resume_id')
    job_id = data.get('job_id') # Can be None for general review
    job_description_text = data.get('job_description_text') # Custom pasted text

    if not resume_id:
        return jsonify({"error": "Missing resume_id"}), 400

    # Retrieve Resume
    resume = ResumeModel.get_by_id(resume_id)
    if not resume or resume['user_id'] != user_id:
        return jsonify({"error": "Resume not found"}), 404

    # Retrieve Job if requested
    job_desc = None
    job = None
    if job_id:
        if isinstance(job_id, str) and job_id.startswith("role_"):
            from backend.utils.role_profiles import ROLE_PROFILES
            role_name = job_id.replace("role_", "")
            profile = ROLE_PROFILES.get(role_name)
            if not profile:
                return jsonify({"error": f"Role profile '{role_name}' not found"}), 404
            job = {
                "id": job_id,
                "title": profile["title"],
                "company": "Industry Standard Profile",
                "description": profile["description"],
                "requirements": profile["requirements"]
            }
        elif isinstance(job_id, str) and job_id.startswith("std_"):
            from backend.utils.constants import ROLE_PROFILES
            try:
                index = int(job_id.split("_")[1])
                key = list(ROLE_PROFILES.keys())[index]
                profile = ROLE_PROFILES[key]
                job = {
                    "id": job_id,
                    "title": profile["title"],
                    "company": profile["company"],
                    "description": profile["description"],
                    "requirements": profile["requirements"]
                }
            except Exception:
                return jsonify({"error": "Standard job profile not found"}), 404
        else:
            try:
                job_id_int = int(job_id)
                job = JobModel.get_by_id(job_id_int)
            except ValueError:
                return jsonify({"error": "Invalid job ID format"}), 400
                
        if not job:
            return jsonify({"error": "Job profile not found"}), 404
        # Combine title, description, requirements for rich comparison
        job_desc = f"Job Title: {job['title']}\nCompany: {job['company']}\nDescription: {job['description']}\nRequirements: {job['requirements']}"
    elif job_description_text and job_description_text.strip():
        job_desc = job_description_text.strip()

    try:
        # Calculate ATS Score, match percentage, and identify missing skills
        ats_score, match_percentage, missing_skills = calculate_ats_score(
            resume['raw_text'], 
            job_desc
        )

        # Generate Detailed AI Critique
        feedback_html = generate_resume_feedback(resume['raw_text'], job_desc)

        # Save to DB
        analysis_id = AnalysisModel.create(
            user_id=user_id,
            resume_id=resume_id,
            job_id=job_id,
            ats_score=ats_score,
            match_percentage=match_percentage,
            feedback=feedback_html,
            missing_skills=missing_skills
        )

        # Generate dynamic suggestions
        all_jobs = JobModel.get_all()
        rec_data = recommend_jobs_and_training(
            resume['skills'], 
            missing_skills, 
            all_jobs
        )

        return jsonify({
            "message": "Analysis completed successfully",
            "analysis_id": analysis_id,
            "report": {
                "id": analysis_id,
                "ats_score": ats_score,
                "match_percentage": match_percentage,
                "feedback": feedback_html,
                "missing_skills": missing_skills,
                "job_recommendations": rec_data['job_recommendations'],
                "training_suggestions": rec_data['training_suggestions']
            }
        }), 201

    except Exception as e:
        import traceback
        traceback.print_exc()
        return jsonify({"error": f"Analysis failed: {str(e)}"}), 500


@analysis_bp.route('', methods=['GET'])
def get_user_analyses():
    user_id = session.get('user_id')
    if not user_id:
        return jsonify({"error": "Unauthorized"}), 401

    try:
        analyses = AnalysisModel.get_by_user_id(user_id)
        return jsonify(analyses), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@analysis_bp.route('/<int:analysis_id>', methods=['GET'])
def get_analysis_detail(analysis_id):
    user_id = session.get('user_id')
    if not user_id:
        return jsonify({"error": "Unauthorized"}), 401

    try:
        analysis = AnalysisModel.get_by_id(analysis_id)
        if not analysis or analysis['user_id'] != user_id:
            return jsonify({"error": "Analysis report not found"}), 404

        # Retrieve resume skills
        resume = ResumeModel.get_by_id(analysis['resume_id'])
        resume_skills = resume['skills'] if resume else []

        # Recalculate recommendation data dynamically
        all_jobs = JobModel.get_all()
        rec_data = recommend_jobs_and_training(
            resume_skills, 
            analysis['missing_skills'], 
            all_jobs
        )

        analysis['job_recommendations'] = rec_data['job_recommendations']
        analysis['training_suggestions'] = rec_data['training_suggestions']

        return jsonify(analysis), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500
