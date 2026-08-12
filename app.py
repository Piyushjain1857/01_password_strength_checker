from fastapi import FastAPI, Request
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
import string

app = FastAPI()
app.mount("/static", StaticFiles(directory="static"), name="static")

class PasswordReq(BaseModel):
    password: str

@app.get('/')
def index():
    return FileResponse('templates/index.html')

@app.post('/api/check')
def check(req: PasswordReq):
    password = req.password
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

    return {"score": score, "strength": strength, "feedback": feedback}
