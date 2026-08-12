# Password Strength Checker

A web application that evaluates password security based on length, character variety, and common patterns. Built with a FastAPI backend and a modern React frontend.

## Overview

This project is part of a Cyber Security Mini Projects suite. It provides a clean, professional web interface built with **React and Vite** for the frontend, and a **FastAPI** backend for handling the API logic and serving the static assets.

## Technologies Used

- **Backend**: Python 3.9+, FastAPI, Uvicorn
- **Frontend**: React, Vite, Tailwind-like custom CSS styling, Lucide Icons

## File Structure

```text
01_password_strength_checker/
├── app.py                 # FastAPI backend application
├── requirements.txt       # Python dependencies
├── saved_passwords.txt    # Saved test data file
├── README.md              # Project documentation
├── LICENSE                # Project License
└── frontend/              # React frontend directory
    ├── package.json       # Node.js dependencies
    ├── vite.config.js     # Vite configuration
    ├── index.html         # Frontend entry HTML
    ├── src/               # React source code
    │   ├── App.jsx        # Main UI component
    │   ├── main.jsx       # React DOM entry
    │   └── index.css      # Custom styles
    └── dist/              # Built frontend assets
```

## How to Run

### 1. Backend Setup (FastAPI)

1. Ensure you have Python installed.
2. Install the required backend dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Run the FastAPI development server:
   ```bash
   uvicorn app:app --reload
   ```
4. Open your web browser and navigate to: [http://127.0.0.1:8000](http://127.0.0.1:8000)

### 2. Frontend Development (React/Vite)

If you want to modify the UI, you can use the Vite development server for hot-reloading:

1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install the Node dependencies:
   ```bash
   npm install
   ```
3. Start the Vite dev server:
   ```bash
   npm run dev
   ```

### 3. Building for Production

When you are done making changes to the frontend, you need to build it so the FastAPI server can serve the updated files:

1. In the `frontend` directory, run:
   ```bash
   npm run build
   ```
2. The built assets will be placed in `frontend/dist/`.
3. Restart your FastAPI server, and it will serve the newly built React app on `http://127.0.0.1:8000`.
