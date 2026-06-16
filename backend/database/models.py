import json
from backend.database.db import get_db

class UserModel:
    @staticmethod
    def create(username, email, password_hash):
        db = get_db()
        cursor = db.cursor()
        try:
            cursor.execute(
                "INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)",
                (username, email, password_hash)
            )
            db.commit()
            return cursor.lastrowid
        except Exception as e:
            db.rollback()
            raise e

    @staticmethod
    def get_by_id(user_id):
        db = get_db()
        row = db.execute("SELECT * FROM users WHERE id = ?", (user_id,)).fetchone()
        return dict(row) if row else None

    @staticmethod
    def get_by_username(username):
        db = get_db()
        row = db.execute("SELECT * FROM users WHERE username = ?", (username,)).fetchone()
        return dict(row) if row else None

    @staticmethod
    def get_by_email(email):
        db = get_db()
        row = db.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()
        return dict(row) if row else None


class ResumeModel:
    @staticmethod
    def create(user_id, filename, filepath, raw_text, skills=None):
        db = get_db()
        cursor = db.cursor()
        skills_str = json.dumps(skills) if skills else "[]"
        try:
            cursor.execute(
                "INSERT INTO resumes (user_id, filename, filepath, raw_text, skills) VALUES (?, ?, ?, ?, ?)",
                (user_id, filename, filepath, raw_text, skills_str)
            )
            db.commit()
            return cursor.lastrowid
        except Exception as e:
            db.rollback()
            raise e

    @staticmethod
    def get_by_id(resume_id):
        db = get_db()
        row = db.execute("SELECT * FROM resumes WHERE id = ?", (resume_id,)).fetchone()
        if row:
            res = dict(row)
            res['skills'] = json.loads(res['skills']) if res['skills'] else []
            return res
        return None

    @staticmethod
    def get_by_user_id(user_id):
        db = get_db()
        rows = db.execute("SELECT * FROM resumes WHERE user_id = ? ORDER BY created_at DESC", (user_id,)).fetchall()
        results = []
        for r in rows:
            res = dict(r)
            res['skills'] = json.loads(res['skills']) if res['skills'] else []
            results.append(res)
        return results

    @staticmethod
    def delete(resume_id, user_id):
        db = get_db()
        try:
            db.execute("DELETE FROM resumes WHERE id = ? AND user_id = ?", (resume_id, user_id))
            db.commit()
            return True
        except Exception as e:
            db.rollback()
            raise e


class JobModel:
    @staticmethod
    def create(title, company, description, requirements):
        db = get_db()
        cursor = db.cursor()
        try:
            cursor.execute(
                "INSERT INTO jobs (title, company, description, requirements) VALUES (?, ?, ?, ?)",
                (title, company, description, requirements)
            )
            db.commit()
            return cursor.lastrowid
        except Exception as e:
            db.rollback()
            raise e

    @staticmethod
    def get_all():
        db = get_db()
        rows = db.execute("SELECT * FROM jobs ORDER BY created_at DESC").fetchall()
        return [dict(r) for r in rows]

    @staticmethod
    def get_by_id(job_id):
        db = get_db()
        row = db.execute("SELECT * FROM jobs WHERE id = ?", (job_id,)).fetchone()
        return dict(row) if row else None


class AnalysisModel:
    @staticmethod
    def create(user_id, resume_id, job_id, ats_score, match_percentage, feedback, missing_skills):
        db = get_db()
        cursor = db.cursor()
        missing_skills_str = json.dumps(missing_skills) if missing_skills else "[]"
        try:
            cursor.execute(
                "INSERT INTO analysis (user_id, resume_id, job_id, ats_score, match_percentage, feedback, missing_skills) VALUES (?, ?, ?, ?, ?, ?, ?)",
                (user_id, resume_id, job_id, ats_score, match_percentage, feedback, missing_skills_str)
            )
            db.commit()
            return cursor.lastrowid
        except Exception as e:
            db.rollback()
            raise e

    @staticmethod
    def get_by_id(analysis_id):
        db = get_db()
        row = db.execute(
            """
            SELECT a.*, r.filename, j.title as job_title, j.company as job_company 
            FROM analysis a
            JOIN resumes r ON a.resume_id = r.id
            LEFT JOIN jobs j ON a.job_id = j.id
            WHERE a.id = ?
            """,
            (analysis_id,)
        ).fetchone()
        if row:
            res = dict(row)
            res['missing_skills'] = json.loads(res['missing_skills']) if res['missing_skills'] else []
            return AnalysisModel.map_standard_job(res)
        return None

    @staticmethod
    def get_by_user_id(user_id):
        db = get_db()
        rows = db.execute(
            """
            SELECT a.*, r.filename, j.title as job_title, j.company as job_company 
            FROM analysis a
            JOIN resumes r ON a.resume_id = r.id
            LEFT JOIN jobs j ON a.job_id = j.id
            WHERE a.user_id = ?
            ORDER BY a.created_at DESC
            """,
            (user_id,)
        ).fetchall()
        results = []
        for r in rows:
            res = dict(r)
            res['missing_skills'] = json.loads(res['missing_skills']) if res['missing_skills'] else []
            results.append(AnalysisModel.map_standard_job(res))
        return results

    @staticmethod
    def map_standard_job(res):
        job_id = res.get('job_id')
        if isinstance(job_id, str) and job_id.startswith("std_"):
            from backend.utils.constants import ROLE_PROFILES
            try:
                index = int(job_id.split("_")[1])
                key = list(ROLE_PROFILES.keys())[index]
                profile = ROLE_PROFILES[key]
                res['job_title'] = profile['title']
                res['job_company'] = profile['company']
            except Exception:
                res['job_title'] = "Unknown Profile"
                res['job_company'] = "N/A"
        elif not job_id and res.get('match_percentage', 0.0) > 0.0:
            res['job_title'] = "Custom Job Match"
            res['job_company'] = "User Provided"
        return res
