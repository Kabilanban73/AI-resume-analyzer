import os
from flask import Blueprint, request, jsonify, session, current_app
from werkzeug.utils import secure_filename
from backend.database.models import ResumeModel
from backend.services.pdf_service import extract_text_from_pdf
from backend.services.docx_service import extract_text_from_docx
from backend.services.txt_service import extract_text_from_txt
from backend.services.skills_extractor import extract_skills

resume_bp = Blueprint('resume', __name__, url_prefix='/api/resumes')

def allowed_file(filename):
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in current_app.config['ALLOWED_EXTENSIONS']

@resume_bp.route('/upload', methods=['POST'])
def upload_resume():
    user_id = session.get('user_id')
    if not user_id:
        return jsonify({"error": "Unauthorized. Please log in."}), 401

    if 'file' not in request.files:
        return jsonify({"error": "No file part in the request"}), 400

    file = request.files['file']
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400

    if not file or not allowed_file(file.filename):
        return jsonify({"error": "Invalid file type. Only PDF, DOCX, and TXT resumes are accepted."}), 400

    try:
        filename = secure_filename(file.filename)
        # Unique prefix using user_id
        unique_filename = f"user_{user_id}_{filename}"
        
        upload_folder = current_app.config['UPLOAD_FOLDER']
        os.makedirs(upload_folder, exist_ok=True)
        
        filepath = os.path.join(upload_folder, unique_filename)
        file.save(filepath)

        # Parse text based on file format extension
        ext = filename.rsplit('.', 1)[1].lower() if '.' in filename else ''
        if ext == 'pdf':
            raw_text = extract_text_from_pdf(filepath)
        elif ext == 'docx':
            raw_text = extract_text_from_docx(filepath)
        elif ext == 'txt':
            raw_text = extract_text_from_txt(filepath)
        else:
            return jsonify({"error": "Unsupported file format."}), 400

        if not raw_text or raw_text.startswith("Error:"):
            return jsonify({"error": raw_text or "Failed to extract text from file."}), 422

        # Extract skills
        skills = extract_skills(raw_text)

        # Save to DB
        resume_id = ResumeModel.create(
            user_id=user_id,
            filename=filename,
            filepath=filepath,
            raw_text=raw_text,
            skills=skills
        )

        return jsonify({
            "message": "Resume uploaded and analyzed successfully",
            "resume": {
                "id": resume_id,
                "filename": filename,
                "skills": skills
            }
        }), 201

    except Exception as e:
        return jsonify({"error": f"Upload processing failed: {str(e)}"}), 500


@resume_bp.route('/submit-text', methods=['POST'])
def submit_text():
    user_id = session.get('user_id')
    if not user_id:
        return jsonify({"error": "Unauthorized. Please log in."}), 401

    data = request.get_json() or {}
    raw_text = data.get('text')
    
    if not raw_text or not raw_text.strip():
        return jsonify({"error": "Pasted text content is empty."}), 400

    try:
        # Extract skills
        skills = extract_skills(raw_text)

        # Save to DB as a virtual resume record
        resume_id = ResumeModel.create(
            user_id=user_id,
            filename="Pasted_Resume_Text",
            filepath="database_stored",
            raw_text=raw_text.strip(),
            skills=skills
        )

        return jsonify({
            "message": "Resume text submitted successfully",
            "resume": {
                "id": resume_id,
                "filename": "Pasted_Resume_Text",
                "skills": skills
            }
        }), 201

    except Exception as e:
        return jsonify({"error": f"Pasted text submission failed: {str(e)}"}), 500


@resume_bp.route('', methods=['GET'])
def list_resumes():
    user_id = session.get('user_id')
    if not user_id:
        return jsonify({"error": "Unauthorized"}), 401

    try:
        resumes = ResumeModel.get_by_user_id(user_id)
        # Format for front-end (removing local server filepaths for privacy)
        for r in resumes:
            r.pop('filepath', None)
        return jsonify(resumes), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@resume_bp.route('/<int:resume_id>', methods=['GET'])
def get_resume(resume_id):
    user_id = session.get('user_id')
    if not user_id:
        return jsonify({"error": "Unauthorized"}), 401

    resume = ResumeModel.get_by_id(resume_id)
    if not resume or resume['user_id'] != user_id:
        return jsonify({"error": "Resume not found"}), 404

    resume.pop('filepath', None)
    return jsonify(resume), 200


@resume_bp.route('/<int:resume_id>', methods=['DELETE'])
def delete_resume(resume_id):
    user_id = session.get('user_id')
    if not user_id:
        return jsonify({"error": "Unauthorized"}), 401

    resume = ResumeModel.get_by_id(resume_id)
    if not resume or resume['user_id'] != user_id:
        return jsonify({"error": "Resume not found"}), 404

    try:
        # Delete the actual file from disk
        filepath = resume.get('filepath')
        if filepath and os.path.exists(filepath):
            try:
                os.remove(filepath)
            except OSError as e:
                print(f"Error removing file from disk: {e}")

        # Delete from Database
        ResumeModel.delete(resume_id, user_id)
        return jsonify({"message": "Resume deleted successfully"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500
