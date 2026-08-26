# 🎓 Student Attendance Management System

A full-stack application for managing, tracking, and analyzing student attendance in real time. Built with a React frontend, Python Flask backend API, and a robust database structure.

---

## 🛠️ Tech Stack

* **Frontend:** React, TypeScript, React Router DOM, Tailwind CSS, Axios
* **Backend:** Python (Flask RESTful API)
* **Database:** MongoDB 

---

## 🔄 Project Flow & System Architecture
┌────────────────────────────────────────────────────────┐
│                   User Interface                       │
│             (React + TypeScript + Tailwind)            │
└──────────────────────────┬─────────────────────────────┘
│   HTTP Requests (JSON)
▼
┌────────────────────────────────────────────────────────┐
│                    Fast API                      │
│            (Authentication, Logic & Routes)            │
└──────────────────────────┬─────────────────────────────┘
│   CRUD Operations
▼
┌────────────────────────────────────────────────────────┐
│                       Database                         │
│                 (Student Data & Logs)                  │
└────────────────────────────────────────────────────────┘


---

## 🚀 System Workflow

1. **Authentication & Authorization**
   * Users log in with role-based access (Admin, Teacher, or Student).
   * JWT/Session tokens are stored securely to validate requests.

2. **Class & Student Setup**
   * Teachers manage course rosters, add new students, and set up daily subject schedules.

3. **Attendance Entry**
   * Teachers fetch class lists dynamically via API endpoints.
   * Mark statuses (*Present*, *Absent*) with real-time UI validation.

4. **Data Sync & Reporting**
   * Attendance payloads are posted to Flask endpoints and persisted to the database.
   * Automated percentage calculations render analytics for student dashboards.

---

## ⚡ Local Setup Instructions

### 1. Clone the Repository
```bash
git clone [https://github.com/samruddhi0106/Assignment_1.git](https://github.com/samruddhi0106/Assignment_1.git)
cd student-attendance-app

2. Backend Setup (Flask)
Bash
cd backend
python -m venv venv

# On Windows:
.\venv\Scripts\activate
pip install -r requirements.txt
python app.py

3. Frontend Setup (React)
Bash
cd frontend
npm install
npm run dev