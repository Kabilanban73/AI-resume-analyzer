from flask import Blueprint, jsonify, session
from backend.database.models import ResumeModel, AnalysisModel, UserModel

dashboard_bp = Blueprint('dashboard', __name__, url_prefix='/api/dashboard')

@dashboard_bp.route('/stats', methods=['GET'])
def get_stats():
    user_id = session.get('user_id')
    if not user_id:
        return jsonify({"error": "Unauthorized"}), 401

    try:
        user = UserModel.get_by_id(user_id)
        if not user:
            return jsonify({"error": "User not found"}), 404

        resumes = ResumeModel.get_by_user_id(user_id)
        analyses = AnalysisModel.get_by_user_id(user_id)

        total_resumes = len(resumes)
        total_analyses = len(analyses)

        # Average ATS Score calculation
        avg_score = 0
        if total_analyses > 0:
            avg_score = sum(a['ats_score'] for a in analyses) / total_analyses

        # Get latest analysis score
        latest_score = 0
        if total_analyses > 0:
            latest_score = analyses[0]['ats_score']

        # Get recent 5 analyses
        recent_analyses = []
        for a in analyses[:5]:
            recent_analyses.append({
                "id": a['id'],
                "resume_id": a['resume_id'],
                "filename": a['filename'],
                "job_title": a['job_title'] or "General ATS Review",
                "job_company": a['job_company'] or "N/A",
                "ats_score": a['ats_score'],
                "match_percentage": a['match_percentage'],
                "created_at": a['created_at']
            })

        return jsonify({
            "user": {
                "username": user['username'],
                "email": user['email']
            },
            "stats": {
                "total_resumes": total_resumes,
                "total_analyses": total_analyses,
                "average_score": round(avg_score, 1),
                "latest_score": latest_score
            },
            "recent_analyses": recent_analyses
        }), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500
