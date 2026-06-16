import requests
import time
import os

url = "http://127.0.0.1:5000"

# Use session to preserve cookies
session = requests.Session()

# 1. Login with a fresh user
username = "homeuser_" + str(int(time.time()))
email = f"{username}@gmail.com"
password = "TestPassword123"

# Register
res = session.post(f"{url}/api/auth/register", json={
    "username": username,
    "email": email,
    "password": password
})
print("Register response:", res.status_code, res.json())

# Wait 2 seconds for server to write the OTP to the debug file
time.sleep(2.0)

# Read debug OTP
debug_file_path = r"c:\Users\kabil\OneDrive\Documents\New folder\AI resume analyzer\backend\otp_debug.txt"
with open(debug_file_path, "r", encoding="utf-8") as f:
    content = f.read().strip()
file_email, otp = content.split(":")
print(f"Read OTP: {otp} for email: {file_email}")

# Verify
res = session.post(f"{url}/api/auth/verify-otp", json={"otp": otp})
print("Verify response:", res.status_code, res.json())

# 2. Get dashboard stats for the fresh user (should have 0 analyses)
res = session.get(f"{url}/api/dashboard/stats")
print("Stats for fresh user (should be 0):", res.status_code, res.json())

# 3. Simulate an analysis scan so the user has 1 report using a real valid PDF from the workspace
real_pdf_path = r"c:\Users\kabil\OneDrive\Documents\New folder\AI resume analyzer\backend\uploads\resumes\user_1_D_kabilanban_Resume_.pdf"

# Fallback: if user_1_D_kabilanban_Resume_.pdf is not found, search in uploads directory
if not os.path.exists(real_pdf_path):
    uploads_dir = r"c:\Users\kabil\OneDrive\Documents\New folder\AI resume analyzer\backend\uploads\resumes"
    if os.path.exists(uploads_dir):
        files = [os.path.join(uploads_dir, f) for f in os.listdir(uploads_dir) if f.endswith(".pdf")]
        if files:
            real_pdf_path = files[0]
            print(f"Using fallback PDF found at: {real_pdf_path}")

if not os.path.exists(real_pdf_path):
    print("No PDF files available in uploads directory for E2E testing!")
else:
    # Upload resume
    with open(real_pdf_path, "rb") as f:
        res = session.post(f"{url}/api/resumes/upload", files={"file": ("test_resume.pdf", f, "application/pdf")})
    print("Upload response:", res.status_code, res.json())
    resume_id = res.json()["resume"]["id"]

    # Trigger analysis (job_id = None for general review)
    res = session.post(f"{url}/api/analysis", json={"resume_id": resume_id, "job_id": None})
    print("Analysis response:", res.status_code, res.json())

    # 4. Get stats again (should have 1 analysis report now)
    res = session.get(f"{url}/api/dashboard/stats")
    print("Stats after scan (should have 1 report):", res.status_code, res.json())
    stats_data = res.json()
    latest_analysis = stats_data["recent_analyses"][0]
    print(f"Latest Analysis target values:\n  Filename: {latest_analysis['filename']}\n  Score: {latest_analysis['ats_score']}\n  Job Title: {latest_analysis['job_title']}")
