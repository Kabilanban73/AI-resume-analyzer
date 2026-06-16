import requests
import time
import os

url = "http://127.0.0.1:5000"
session = requests.Session()

# 1. Register a fresh user
username = "builderuser_" + str(int(time.time()))
email = f"{username}@gmail.com"
password = "TestPassword123"

# Register
res = session.post(f"{url}/api/auth/register", json={
    "username": username,
    "email": email,
    "password": password
})
print("Register response:", res.status_code, res.json())

# Wait for OTP write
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

# 2. POST resume text to submit-text endpoint (simulate saving from the builder)
resume_text = """Sophia Walton
Senior Full Stack Engineer
sophia@example.com | +1-202-555-0143 | London, UK | linkedin.com/in/sophia | github.com/sophia

SUMMARY
Innovative Product Architect and Full Stack Engineer with 5+ years of experience constructing intuitive SaaS interfaces and scalable databases.

EXPERIENCE
Senior Web Developer at Tech Solutions Ltd | 2023 - Present
- Designed and optimized microservices APIs resulting in 25% throughput reduction.
- Pioneered clean component libraries which accelerated UI development speeds by 40%.

EDUCATION
M.S. in Computer Science at University of London | 2021 - 2023
- Specialized in Distributed Web Systems
- Graduated with Distinction

SKILLS
JavaScript, HTML, CSS, React, Node.js, Python, SQL, Git, Figma
"""

res = session.post(f"{url}/api/resumes/submit-text", json={"text": resume_text})
print("Submit Text response:", res.status_code, res.json())
assert res.status_code == 201, "Failed to submit resume text"
data = res.json()
resume_id = data["resume"]["id"]
print(f"Resume created in builder with ID: {resume_id}")

# 3. Retrieve resume details by ID
res = session.get(f"{url}/api/resumes/{resume_id}")
print("Get Resume details response:", res.status_code)
assert res.status_code == 200, "Failed to retrieve resume details"
resume_details = res.json()
print("Resume raw text starts with:", resume_details["raw_text"][:100].replace("\n", " "))

# 4. Trigger analysis for this resume
res = session.post(f"{url}/api/analysis", json={"resume_id": resume_id, "job_id": None})
print("Analysis response:", res.status_code, res.json())
assert res.status_code == 201, "Failed to analyze resume"

# 5. Fetch stats and check if resume_id is correctly mapped
res = session.get(f"{url}/api/dashboard/stats")
print("Stats response:", res.status_code)
assert res.status_code == 200, "Failed to retrieve dashboard stats"
stats = res.json()
latest_analysis = stats["recent_analyses"][0]
print(f"Latest Analysis report details:")
print(f"  ID: {latest_analysis['id']}")
print(f"  Resume ID: {latest_analysis.get('resume_id')}")
print(f"  ATS Score: {latest_analysis['ats_score']}%")

assert latest_analysis.get('resume_id') == resume_id, "Resume ID mismatch or not returned in stats!"
print("E2E Integration Test passed successfully!")
