import os
from dotenv import load_dotenv

# Load variables from .env file
load_dotenv()

class Config:
    # Flask configuration
    SECRET_KEY = os.getenv("SECRET_KEY", "f9f8c8d8b8a808f8e8d8c8b8a8")
    
    # Path configuration
    BASE_DIR = os.path.abspath(os.path.dirname(__file__))
    DATABASE_PATH = os.getenv("DATABASE_PATH", os.path.join(BASE_DIR, "database", "database.db"))
    UPLOAD_FOLDER = os.getenv("UPLOAD_FOLDER", os.path.join(BASE_DIR, "uploads", "resumes"))
    
    # Upload limits
    MAX_CONTENT_LENGTH = 10 * 1024 * 1024 # 10 MB maximum upload
    ALLOWED_EXTENSIONS = {'pdf', 'docx', 'txt'}
