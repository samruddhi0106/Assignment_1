import os
import motor.motor_asyncio
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

MONGO_URI = os.getenv("MONGO_URI", "mongodb+srv://admin:Teacher1234@cluster0.7cuokdc.mongodb.net/?appName=Cluster0")
DATABASE_NAME = os.getenv("DATABASE_NAME", "attendance_db")

# Initialize Motor Async Client
client = motor.motor_asyncio.AsyncIOMotorClient(MONGO_URI)

# Export database instance
db = client[DATABASE_NAME]