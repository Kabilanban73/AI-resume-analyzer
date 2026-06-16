import random
import os
import smtplib
import time
import hashlib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from flask import Blueprint, request, jsonify, session
from werkzeug.security import generate_password_hash, check_password_hash
from backend.database.models import UserModel
from backend.utils.validator import validate_email_format, verify_email_domain

auth_bp = Blueprint('auth', __name__, url_prefix='/api/auth')

def generate_otp():
    """Generate a random 6-digit numeric OTP code."""
    return "".join([str(random.randint(0, 9)) for _ in range(6)])

def send_otp_email(email, otp):
    """
    Attempt to send verification OTP code via SMTP if configured in .env.
    Otherwise, fallback to printing the code in the terminal logs.
    """
    smtp_host = os.getenv("SMTP_HOST")
    smtp_port = os.getenv("SMTP_PORT", "587")
    smtp_user = os.getenv("SMTP_USER")
    smtp_pass = os.getenv("SMTP_PASS")
    
    # Check if configured credentials are placeholders
    is_placeholder = (
        not smtp_user or 
        "your-email@gmail.com" in smtp_user or 
        "your-gmail-app-password" in smtp_pass or 
        smtp_user.strip() == "" or 
        smtp_pass.strip() == ""
    )
    
    if not (smtp_host and smtp_user and smtp_pass) or is_placeholder:
        print("\n" + "="*60)
        print(f" [SMTP] SMTP credentials not set or placeholder detected. Caching session in memory.")
        print(f" [SMTP] VERIFICATION OTP CODE FOR {email}: {otp}")
        print("="*60 + "\n")
        
        # Write to a debug file for easy test verification
        try:
            debug_path = os.path.join(os.path.dirname(__file__), "..", "otp_debug.txt")
            with open(debug_path, "w") as f:
                f.write(f"{email}:{otp}")
        except Exception as e:
            print(f"[Debug] Failed to write OTP debug file: {e}")
            
        return False
        
    try:
        msg = MIMEMultipart()
        msg['From'] = smtp_user
        msg['To'] = email
        msg['Subject'] = "Verify Your Email - AI Resume Analyzer"
        
        body = f"""
        <html>
            <body style="font-family: 'Plus Jakarta Sans', Arial, sans-serif; background-color: #05070c; color: #f8fafc; padding: 2rem;">
                <div style="max-width: 460px; margin: 0 auto; background-color: rgba(10, 15, 30, 0.9); padding: 2.5rem; border-radius: 12px; border: 1px solid rgba(255,255,255,0.05); text-align: center; box-shadow: 0 10px 30px rgba(0,0,0,0.3);">
                    <h2 style="color: #6366f1; margin-bottom: 1rem; font-weight: 800; letter-spacing: -0.5px;">AI Resume Analyzer</h2>
                    <h3 style="color: #f8fafc; margin-bottom: 1.5rem; font-weight: 600;">Verification Code</h3>
                    <p style="font-size: 0.95rem; line-height: 1.6; color: #94a3b8; text-align: left;">
                        Hello, thank you for registering with AI Resume Analyzer. Please enter the following 6-digit One-Time Password (OTP) code in your browser to verify your email and activate your account:
                    </p>
                    <div style="margin: 2.2rem 0;">
                        <span style="font-size: 2.2rem; font-weight: 800; letter-spacing: 6px; color: #06b6d4; background-color: #05070c; padding: 0.8rem 2rem; border-radius: 6px; border: 1px solid rgba(255,255,255,0.06); display: inline-block;">
                            {otp}
                        </span>
                    </div>
                    <p style="font-size: 0.8rem; color: #64748b; margin-top: 1.5rem;">
                        This code was requested for registration verification. If you did not make this request, please ignore this email.
                    </p>
                </div>
            </body>
        </html>
        """
        msg.attach(MIMEText(body, 'html'))
        
        # Connect and Send
        server = smtplib.SMTP(smtp_host, int(smtp_port))
        server.starttls()
        server.login(smtp_user, smtp_pass)
        server.sendmail(smtp_user, email, msg.as_string())
        server.close()
        
        print(f"[SMTP] Verification OTP successfully sent to {email}")
        return True
    except Exception as e:
        print(f"[SMTP] Failed to send email: {e}. Fallback code printed below:")
        print(f" [SMTP] VERIFICATION OTP CODE FOR {email}: {otp}\n")
        
        # Write to a debug file for easy test verification
        try:
            debug_path = os.path.join(os.path.dirname(__file__), "..", "otp_debug.txt")
            with open(debug_path, "w") as f:
                f.write(f"{email}:{otp}")
        except Exception as file_err:
            print(f"[Debug] Failed to write OTP debug file: {file_err}")
            
        return False


@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json() or {}
    username = data.get('username')
    email = data.get('email')
    password = data.get('password')

    if not username or not email or not password:
        return jsonify({"error": "Missing username, email, or password"}), 400

    # Verify Email Format
    if not validate_email_format(email):
        return jsonify({"error": "The email format is invalid. Please double check your input."}), 400

    # Verify Email Domain Exists (Real World Check)
    if not verify_email_domain(email):
        return jsonify({"error": "The email domain does not exist in the real world. Please enter a valid email."}), 400

    # Check if user already exists in Database
    if UserModel.get_by_username(username):
        return jsonify({"error": "Username is already taken"}), 400
    if UserModel.get_by_email(email):
        return jsonify({"error": "Email is already registered"}), 400

    try:
        pw_hash = generate_password_hash(password)
        
        # Save user to DB immediately (No OTP verification)
        user_id = UserModel.create(username, email, pw_hash)
        
        # Authenticate session immediately
        session['user_id'] = user_id

        return jsonify({
            "message": "Registration successful! Welcome.",
            "user": {
                "id": user_id,
                "username": username,
                "email": email
            }
        }), 201
        
    except Exception as e:
        return jsonify({"error": f"Registration failed: {str(e)}"}), 500


@auth_bp.route('/verify-otp', methods=['POST'])
def verify_otp():
    data = request.get_json() or {}
    submitted_otp = data.get('otp')
    
    pending_user = session.get('pending_user')
    if not pending_user:
        return jsonify({"error": "No active registration session found. Please register again."}), 400

    # 1. Expiration Check (5 minutes expiry)
    expires_at = pending_user.get('expires_at', 0)
    if time.time() > expires_at:
        session.pop('pending_user', None)
        return jsonify({"error": "Verification code has expired. Please register again."}), 400

    # 2. Limit attempts check (max 5 attempts)
    attempts = pending_user.get('attempts', 0)
    if attempts >= 5:
        session.pop('pending_user', None)
        return jsonify({"error": "Too many invalid attempts. Please register again."}), 400

    if not submitted_otp:
        return jsonify({"error": "Verification code is required."}), 400

    # Increment attempts count
    attempts += 1
    pending_user['attempts'] = attempts
    session['pending_user'] = pending_user

    # 3. Hash Comparison
    submitted_hash = hashlib.sha256(submitted_otp.strip().encode()).hexdigest()
    expected_hash = pending_user.get('otp_hash')

    if submitted_hash != expected_hash:
        remaining = 5 - attempts
        if remaining <= 0:
            session.pop('pending_user', None)
            return jsonify({"error": "Too many invalid attempts. Please register again."}), 400
        return jsonify({"error": f"Invalid verification code. {remaining} attempts remaining."}), 400

    try:
        username = pending_user['username']
        email = pending_user['email']
        password_hash = pending_user['password_hash']

        # Save verified user to DB
        user_id = UserModel.create(username, email, password_hash)
        
        # Authenticate session
        session['user_id'] = user_id
        
        # Invalidate OTP immediately upon successful verification
        session.pop('pending_user', None)

        return jsonify({
            "message": "Email verified successfully! Welcome.",
            "user": {
                "id": user_id,
                "username": username,
                "email": email
            }
        }), 201
        
    except Exception as e:
        return jsonify({"error": f"User activation failed: {str(e)}"}), 500


@auth_bp.route('/resend-otp', methods=['POST'])
def resend_otp():
    pending_user = session.get('pending_user')
    if not pending_user:
        return jsonify({"error": "No active registration session found. Please register again."}), 400

    # Cooldown Check (30 seconds)
    last_sent_at = pending_user.get('last_sent_at', 0)
    time_elapsed = time.time() - last_sent_at
    if time_elapsed < 30:
        return jsonify({"error": f"Please wait {int(30 - time_elapsed)} seconds before requesting a new code."}), 429

    try:
        otp = generate_otp()
        otp_hash = hashlib.sha256(otp.encode()).hexdigest()
        
        pending_user['otp_hash'] = otp_hash
        pending_user['expires_at'] = time.time() + 300 # Reset expiry to 5 min
        pending_user['last_sent_at'] = time.time()
        pending_user['attempts'] = 0 # Reset attempts count
        session['pending_user'] = pending_user
        
        email_sent = send_otp_email(pending_user['email'], otp)
        resp_data = {"message": "Verification code resent successfully."}
        if not email_sent:
            resp_data["debug_otp"] = otp
        return jsonify(resp_data), 200
        
    except Exception as e:
        return jsonify({"error": f"Failed to resend code: {str(e)}"}), 500


@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json() or {}
    email = data.get('email')
    password = data.get('password')

    if not email or not password:
        return jsonify({"error": "Missing email or password"}), 400

    user = UserModel.get_by_email(email)
    if not user:
        user = UserModel.get_by_username(email)

    if not user or not check_password_hash(user['password_hash'], password):
        return jsonify({"error": "Invalid email/username or password"}), 401

    session['user_id'] = user['id']
    return jsonify({
        "message": "Login successful",
        "user": {
            "id": user['id'],
            "username": user['username'],
            "email": user['email']
        }
    }), 200


@auth_bp.route('/logout', methods=['POST', 'GET'])
def logout():
    session.pop('user_id', None)
    return jsonify({"message": "Logout successful"}), 200


@auth_bp.route('/me', methods=['GET'])
def me():
    user_id = session.get('user_id')
    if not user_id:
        return jsonify({"authenticated": False}), 401

    user = UserModel.get_by_id(user_id)
    if not user:
        session.pop('user_id', None)
        return jsonify({"authenticated": False}), 401

    return jsonify({
        "authenticated": True,
        "user": {
            "id": user['id'],
            "username": user['username'],
            "email": user['email']
        }
    }), 200
