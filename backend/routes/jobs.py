from flask import Blueprint, request, jsonify, session
from backend.database.models import JobModel

jobs_bp = Blueprint('jobs', __name__, url_prefix='/api/jobs')

@jobs_bp.route('', methods=['GET'])
def list_jobs():
    user_id = session.get('user_id')
    if not user_id:
        return jsonify({"error": "Unauthorized"}), 401

    try:
        # Get custom database jobs
        db_jobs = JobModel.get_all()
        
        # Merge standard role profiles
        from backend.utils.constants import ROLE_PROFILES
        std_jobs = []
        for index, (key, value) in enumerate(ROLE_PROFILES.items()):
            std_jobs.append({
                "id": f"std_{index}",
                "title": value["title"],
                "company": value["company"],
                "description": value["description"],
                "requirements": value["requirements"]
            })
            
        return jsonify(db_jobs + std_jobs), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@jobs_bp.route('', methods=['POST'])
def create_job():
    user_id = session.get('user_id')
    if not user_id:
        return jsonify({"error": "Unauthorized"}), 401

    data = request.get_json() or {}
    title = data.get('title')
    company = data.get('company')
    description = data.get('description')
    requirements = data.get('requirements')

    if not title or not company or not description or not requirements:
        return jsonify({"error": "Missing title, company, description, or requirements"}), 400

    try:
        job_id = JobModel.create(title, company, description, requirements)
        return jsonify({
            "message": "Job profile created successfully",
            "job_id": job_id
        }), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@jobs_bp.route('/<job_id>', methods=['GET'])
def get_job(job_id):
    user_id = session.get('user_id')
    if not user_id:
        return jsonify({"error": "Unauthorized"}), 401

    try:
        if isinstance(job_id, str) and job_id.startswith("std_"):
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
                return jsonify(job), 200
            except Exception:
                return jsonify({"error": "Standard job profile not found"}), 404
        else:
            try:
                job_id_int = int(job_id)
                job = JobModel.get_by_id(job_id_int)
                if not job:
                    return jsonify({"error": "Job profile not found"}), 404
                return jsonify(job), 200
            except ValueError:
                return jsonify({"error": "Invalid job ID format"}), 400
    except Exception as e:
        return jsonify({"error": str(e)}), 500
