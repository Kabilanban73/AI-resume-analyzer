import requests
import time

url = "http://127.0.0.1:5000"

session = requests.Session()

# 1. Register a test user (OTP verification removed)
username = "testuser_" + str(int(time.time()))
email = f"{username}@gmail.com"
password = "TestPassword123"

print(f"Registering user: {username} with email: {email}...")
try:
    res = session.post(f"{url}/api/auth/register", json={
        "username": username,
        "email": email,
        "password": password
    })
    print("Register Response Code:", res.status_code)
    print("Register Response Data:", res.json())
except Exception as e:
    print("Failed to register:", e)
    exit(1)

# 2. Check if authenticated immediately after registration
print("Checking current user auth status...")
res = session.get(f"{url}/api/auth/me")
print("Auth Status Code:", res.status_code)
print("Auth Status Data:", res.json())
