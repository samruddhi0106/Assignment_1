from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from db import db, client

app = FastAPI(title="Attendance System API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic Schema for Student
class StudentSchema(BaseModel):
    name: str
    rollNo: str

@app.on_event("startup")
async def startup_db_client():
    await db["students"].create_index("rollNo", unique=True)
    await db["teachers"].create_index("email", unique=True)
    print("Connected to MongoDB Atlas & Indexes Created Successfully!")

@app.get("/api/health")
async def check_health():
    return {"status": "Connected to MongoDB Atlas successfully!"}

# --- ADD STUDENT ROUTE ---
@app.post("/api/students", status_code=status.HTTP_201_CREATED)
async def create_student(student: StudentSchema):
    # Check if student with same rollNo already exists
    existing = await db["students"].find_one({"rollNo": student.rollNo})
    if existing:
        raise HTTPException(status_code=400, detail="Student with this Roll Number already exists")
    
    new_student = {
        "name": student.name,
        "rollNo": student.rollNo
    }
    
    result = await db["students"].insert_one(new_student)
    return {"message": "Student created successfully", "id": str(result.inserted_id)}

# --- GET ALL STUDENTS ROUTE ---
@app.get("/api/students")
async def get_students():
    students = []
    cursor = db["students"].find({}, {"_id": 0})
    async for document in cursor:
        students.append(document)
    return students

# --- DELETE STUDENT ROUTE ---
@app.delete("/api/students/{rollNo}")
async def delete_student(rollNo: str):
    # Search and delete student by roll number
    result = await db["students"].delete_one({"rollNo": rollNo})
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail=f"No student found with Roll No: {rollNo}")
        
    return {"message": f"Student with Roll No {rollNo} deleted successfully"}

# --- ATTENDANCE SCHEMA & ROUTES ---
class AttendanceRecord(BaseModel):
    date: str
    attendance: dict  # Example: {"rollNo1": "Present", "rollNo2": "Absent"}

@app.post("/api/attendance")
async def save_attendance(record: AttendanceRecord):
    # Update attendance for the given date or insert a new record
    await db["attendance"].update_one(
        {"date": record.date},
        {"$set": {"date": record.date, "records": record.attendance}},
        upsert=True
    )
    return {"message": f"Attendance saved successfully for {record.date}"}

@app.get("/api/attendance/{date}")
async def get_attendance_by_date(date: str):
    record = await db["attendance"].find_one({"date": date}, {"_id": 0})
    if not record:
        return {"date": date, "records": {}}
    return record

# --- ATTENDANCE SCHEMA & ROUTES ---
class AttendanceRecord(BaseModel):
    date: str
    attendance: dict  # Example: {"rollNo1": "Present", "rollNo2": "Absent"}

@app.post("/api/attendance")
async def save_attendance(record: AttendanceRecord):
    # Update attendance for the given date or insert a new record
    await db["attendance"].update_one(
        {"date": record.date},
        {"$set": {"date": record.date, "records": record.attendance}},
        upsert=True
    )
    return {"message": f"Attendance saved successfully for {record.date}"}

@app.get("/api/attendance/{date}")
async def get_attendance_by_date(date: str):
    record = await db["attendance"].find_one({"date": date}, {"_id": 0})
    if not record:
        return {"date": date, "records": {}}
    return record

# --- GET ALL ATTENDANCE RECORDS FOR REPORTS ---
@app.get("/api/attendance-reports")
async def get_all_attendance_reports():
    cursor = db["attendance"].find({}, {"_id": 0})
    records = []
    async for doc in cursor:
        records.append(doc)
    return records