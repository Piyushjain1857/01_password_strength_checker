import os
import string
# pyrefly: ignore [missing-import]
from fastapi import FastAPI
# pyrefly: ignore [missing-import]
from fastapi.responses import FileResponse
# pyrefly: ignore [missing-import]
from fastapi.staticfiles import StaticFiles
# pyrefly: ignore [missing-import]
from pydantic import BaseModel

app = FastAPI()

app.mount("/assets", StaticFiles(directory="frontend/dist/assets"), name="assets")

class PasswordReq(BaseModel):
    password: str
    app_name: str = ""
    username: str = ""

@app.post('/api/check')
def check(req: PasswordReq):
    password = req.password
    app_name = req.app_name
    username = req.username
    score = 0
    feedback = []

    if len(password) >= 8: score += 1
    else: feedback.append("Password should be at least 8 characters long.")
    if any(char.isupper() for char in password): score += 1
    else: feedback.append("Include at least one uppercase letter.")
    if any(char.islower() for char in password): score += 1
    else: feedback.append("Include at least one lowercase letter.")
    if any(char.isdigit() for char in password): score += 1
    else: feedback.append("Include at least one number.")
    if any(char in string.punctuation for char in password): score += 1
    else: feedback.append("Include at least one special character.")

    strength = "Weak"
    if score == 5: strength = "Strong"
    elif score >= 3: strength = "Moderate"

    if app_name and password:
        with open('saved_passwords.txt', 'a') as f:
            f.write(f"App: {app_name} | User: {username} | Password: {password} | Strength: {strength}\n")

    return {"score": score, "strength": strength, "feedback": feedback}

@app.get("/{file_path:path}")
def serve_frontend(file_path: str):
    dist_dir = "frontend/dist"
    
    # Check if the requested file exists in dist
    if file_path:
        requested_file = os.path.join(dist_dir, file_path)
        if os.path.isfile(requested_file):
            return FileResponse(requested_file)
            
    # Otherwise fallback to index.html
    return FileResponse(os.path.join(dist_dir, "index.html"))
