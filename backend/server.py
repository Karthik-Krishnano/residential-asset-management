from fastapi import FastAPI, APIRouter, HTTPException, Header
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title="SafeGate Resident Portal API")
api_router = APIRouter(prefix="/api")


# ============== MOCK DATA ==============

MOCK_USER = {
    "id": "user-rahul-001",
    "username": "rahul",
    "password": "safegate123",  # mock auth only
    "name": "Rahul Sharma",
    "email": "rahul.sharma@safegate.app",
    "phone": "+91 98765 43210",
    "avatar": "https://images.unsplash.com/photo-1757744705465-ea08b0ddc38a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzN8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjBwb3J0cmFpdCUyMHNtaWxpbmd8ZW58MHx8fHwxNzgxNzg5NzUxfDA&ixlib=rb-4.1.0&q=85",
    "flat": "A-504",
    "tower": "Tower A",
    "property": "Green Meadows Apartment",
    "member_since": "2022-03-15",
    "household": [
        {"name": "Priya Sharma", "relation": "Spouse", "phone": "+91 98765 11122"},
        {"name": "Aarav Sharma", "relation": "Son", "phone": "—"},
        {"name": "Maya Sharma", "relation": "Daughter", "phone": "—"},
    ],
}

MOCK_TOKEN = "sg_mock_token_rahul_2026"

STATS = [
    {"id": "total_entries", "label": "Total Entries", "value": 312, "change": 12.5, "trend": "up", "tint": "blue"},
    {"id": "visitors", "label": "Visitors This Month", "value": 18, "change": 8.3, "trend": "up", "tint": "green"},
    {"id": "vendors", "label": "Vendors This Month", "value": 12, "change": 9.1, "trend": "up", "tint": "orange"},
    {"id": "deliveries", "label": "Deliveries This Month", "value": 9, "change": -4.2, "trend": "down", "tint": "purple"},
]

QUICK_ACTIONS = [
    {"id": "pre_approve_visitor", "title": "Pre-Approve Visitor", "desc": "Invite and pre-approve your guests in advance for a smooth entry.", "tint": "green", "icon": "user-check", "route": "/pre-approvals"},
    {"id": "add_vehicle", "title": "Add Vehicle", "desc": "Register a new vehicle for your residence.", "tint": "blue", "icon": "car", "route": "/vehicles"},
    {"id": "schedule_vendor", "title": "Schedule Vendor", "desc": "Schedule vendor or service provider visit at your convenience.", "tint": "orange", "icon": "calendar-clock", "route": "/visitors"},
    {"id": "expecting_delivery", "title": "Expecting Delivery", "desc": "Inform security about an expected delivery coming to you.", "tint": "purple", "icon": "package", "route": "/deliveries"},
    {"id": "generate_qr_pass", "title": "Generate QR Pass", "desc": "Generate a QR pass for your approved visitor.", "tint": "green", "icon": "qr-code", "route": "/pre-approvals"},
    {"id": "my_deliveries", "title": "My Deliveries", "desc": "Track and manage all your deliveries in one place.", "tint": "blue", "icon": "map-pin", "route": "/deliveries"},
]

VEHICLES = [
    {"id": "veh-1", "plate": "DL 8C AB 4521", "make": "Honda", "model": "City", "color": "Pearl White", "type": "Car", "year": 2023, "status": "active"},
    {"id": "veh-2", "plate": "DL 9C XZ 0098", "make": "Royal Enfield", "model": "Classic 350", "color": "Stealth Black", "type": "Bike", "year": 2024, "status": "active"},
    {"id": "veh-3", "plate": "HR 26 BR 7712", "make": "Maruti Suzuki", "model": "Swift", "color": "Lucent Orange", "type": "Car", "year": 2021, "status": "active"},
]

VISITORS = [
    {"id": "vis-1", "name": "Ananya Iyer", "purpose": "Personal Visit", "phone": "+91 98201 34567", "time": "Today, 4:30 PM", "status": "approved", "tab": "upcoming"},
    {"id": "vis-2", "name": "Vikram Patel", "purpose": "Family Visit", "phone": "+91 99887 65432", "time": "Tomorrow, 11:00 AM", "status": "pending", "tab": "upcoming"},
    {"id": "vis-3", "name": "Sneha Reddy", "purpose": "Friends Hangout", "phone": "+91 97778 12345", "time": "Sat, 7:00 PM", "status": "approved", "tab": "upcoming"},
    {"id": "vis-4", "name": "Karan Mehra", "purpose": "Office Meeting", "phone": "+91 99000 11122", "time": "02 Jun, 5:00 PM", "status": "approved", "tab": "past"},
    {"id": "vis-5", "name": "Rohan Verma", "purpose": "Tutor", "phone": "+91 90123 45678", "time": "01 Jun, 4:00 PM", "status": "denied", "tab": "past"},
]

PRE_APPROVALS = [
    {"id": "pa-1", "name": "Ananya Iyer", "type": "Guest", "valid_from": "05 Jun 2025, 4:00 PM", "valid_to": "05 Jun 2025, 9:00 PM", "pass_code": "SG-94821", "status": "active"},
    {"id": "pa-2", "name": "Sneha Reddy", "type": "Guest", "valid_from": "07 Jun 2025, 6:30 PM", "valid_to": "07 Jun 2025, 11:00 PM", "pass_code": "SG-77103", "status": "active"},
    {"id": "pa-3", "name": "BlueDart Courier", "type": "Delivery", "valid_from": "06 Jun 2025, 10:00 AM", "valid_to": "06 Jun 2025, 2:00 PM", "pass_code": "SG-55509", "status": "active"},
]

DELIVERIES = [
    {"id": "del-1", "courier": "Amazon", "item": "Wireless Headphones", "expected": "Today, 3:00 PM", "status": "at_gate", "tracking": "AMZ-X7K4Q9"},
    {"id": "del-2", "courier": "Flipkart", "item": "Kitchen Blender", "expected": "Today, 6:00 PM", "status": "out_for_delivery", "tracking": "FK-PL-22318"},
    {"id": "del-3", "courier": "Zomato", "item": "Dinner — Theobroma", "expected": "Today, 8:30 PM", "status": "pending", "tracking": "ZO-883291"},
    {"id": "del-4", "courier": "BlueDart", "item": "Documents", "expected": "Yesterday, 11:00 AM", "status": "collected", "tracking": "BD-119087"},
    {"id": "del-5", "courier": "FedEx", "item": "Books", "expected": "02 Jun, 4:30 PM", "status": "collected", "tracking": "FX-44782X"},
]

ACCESS_LOGS = [
    {"id": "log-1", "name": "Rahul Sharma", "type": "Resident", "vehicle": "DL 8C AB 4521", "direction": "in", "time": "Today, 9:14 AM", "gate": "Main Gate"},
    {"id": "log-2", "name": "Ananya Iyer", "type": "Visitor", "vehicle": "—", "direction": "in", "time": "Today, 4:32 PM", "gate": "Main Gate"},
    {"id": "log-3", "name": "Amazon Courier", "type": "Delivery", "vehicle": "DL 1AB 9923", "direction": "in", "time": "Today, 3:02 PM", "gate": "Service Gate"},
    {"id": "log-4", "name": "Rahul Sharma", "type": "Resident", "vehicle": "DL 8C AB 4521", "direction": "out", "time": "Today, 8:45 AM", "gate": "Main Gate"},
    {"id": "log-5", "name": "Vikram Patel", "type": "Visitor", "vehicle": "HR 51 PQ 8821", "direction": "in", "time": "Yesterday, 6:10 PM", "gate": "Main Gate"},
    {"id": "log-6", "name": "Maid — Lata Devi", "type": "Staff", "vehicle": "—", "direction": "in", "time": "Yesterday, 7:30 AM", "gate": "Service Gate"},
]

NOTICES = [
    {"id": "n-1", "title": "Water tank cleaning scheduled", "body": "Tower A water supply will be paused from 10 AM to 2 PM on Saturday, 7 June.", "category": "Maintenance", "time": "2 hours ago", "unread": True, "priority": "high"},
    {"id": "n-2", "title": "Pool maintenance — closed today", "body": "The swimming pool will remain closed today for routine chemical treatment.", "category": "Amenities", "time": "Yesterday", "unread": True, "priority": "medium"},
    {"id": "n-3", "title": "Annual General Meeting", "body": "AGM scheduled for 15 June at the Community Hall. All residents requested to attend.", "category": "Community", "time": "2 days ago", "unread": False, "priority": "medium"},
    {"id": "n-4", "title": "New security protocol", "body": "All visitors must now carry a valid government ID. QR-based entry encouraged.", "category": "Security", "time": "4 days ago", "unread": False, "priority": "high"},
    {"id": "n-5", "title": "Diwali celebration in lawn", "body": "Festival lighting and music night this Friday from 7 PM at the central lawn.", "category": "Community", "time": "1 week ago", "unread": False, "priority": "low"},
]

AMENITIES = [
    {"id": "am-1", "name": "Swimming Pool", "icon": "waves", "status": "open", "hours": "6:00 AM – 10:00 PM", "fee": "Free for residents", "image": "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=800"},
    {"id": "am-2", "name": "Clubhouse Gym", "icon": "dumbbell", "status": "open", "hours": "5:00 AM – 11:00 PM", "fee": "Free for residents", "image": "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800"},
    {"id": "am-3", "name": "Tennis Court", "icon": "circle-dot", "status": "open", "hours": "6:00 AM – 9:00 PM", "fee": "₹100 / hour", "image": "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=800"},
    {"id": "am-4", "name": "Community Hall", "icon": "users", "status": "by_booking", "hours": "On request", "fee": "₹2,500 / event", "image": "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800"},
    {"id": "am-5", "name": "Kids Play Area", "icon": "baby", "status": "open", "hours": "6:00 AM – 8:00 PM", "fee": "Free for residents", "image": "https://images.unsplash.com/photo-1597207438859-ca36a3f917a3?w=800"},
    {"id": "am-6", "name": "Yoga Deck", "icon": "flower", "status": "open", "hours": "5:30 AM – 8:00 AM", "fee": "Free for residents", "image": "https://images.unsplash.com/photo-1593810450967-f9c42742e326?w=800"},
]

NOTIFICATIONS = [
    {"id": "nt-1", "title": "Ananya Iyer arrived at the gate", "time": "2 min ago", "unread": True, "type": "visitor"},
    {"id": "nt-2", "title": "Amazon delivery waiting at gate", "time": "12 min ago", "unread": True, "type": "delivery"},
    {"id": "nt-3", "title": "Maintenance bill due in 3 days", "time": "1 hr ago", "unread": True, "type": "billing"},
    {"id": "nt-4", "title": "Pool maintenance — closed today", "time": "5 hr ago", "unread": False, "type": "notice"},
    {"id": "nt-5", "title": "Your QR pass for Sneha Reddy was used", "time": "Yesterday", "unread": False, "type": "visitor"},
]

WEATHER = {"temp_c": 29, "condition": "Partly Cloudy", "icon": "cloud-sun", "city": "Bengaluru"}


# ============== MODELS ==============

class LoginRequest(BaseModel):
    username: str
    password: str


class LoginResponse(BaseModel):
    token: str
    user: dict


# ============== AUTH ==============

def require_auth(authorization: Optional[str] = Header(None)):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing or invalid token")
    token = authorization.split(" ", 1)[1]
    if token != MOCK_TOKEN:
        raise HTTPException(status_code=401, detail="Invalid token")
    return MOCK_USER


# ============== ROUTES ==============

@api_router.get("/")
async def root():
    return {"message": "SafeGate API is running", "version": "1.0.0"}


@api_router.post("/auth/login", response_model=LoginResponse)
async def login(payload: LoginRequest):
    if payload.username.strip().lower() != MOCK_USER["username"] or payload.password != MOCK_USER["password"]:
        raise HTTPException(status_code=401, detail="Invalid username or password")
    safe_user = {k: v for k, v in MOCK_USER.items() if k != "password"}
    return {"token": MOCK_TOKEN, "user": safe_user}


@api_router.get("/auth/me")
async def me(authorization: Optional[str] = Header(None)):
    user = require_auth(authorization)
    return {k: v for k, v in user.items() if k != "password"}


@api_router.post("/auth/logout")
async def logout():
    return {"ok": True}


@api_router.get("/dashboard/stats")
async def dashboard_stats(authorization: Optional[str] = Header(None)):
    require_auth(authorization)
    return STATS


@api_router.get("/dashboard/quick-actions")
async def dashboard_quick_actions(authorization: Optional[str] = Header(None)):
    require_auth(authorization)
    return QUICK_ACTIONS


@api_router.get("/weather")
async def weather(authorization: Optional[str] = Header(None)):
    require_auth(authorization)
    return WEATHER


@api_router.get("/vehicles")
async def vehicles(authorization: Optional[str] = Header(None)):
    require_auth(authorization)
    return VEHICLES


@api_router.get("/visitors")
async def visitors(authorization: Optional[str] = Header(None)):
    require_auth(authorization)
    return VISITORS


@api_router.get("/pre-approvals")
async def pre_approvals(authorization: Optional[str] = Header(None)):
    require_auth(authorization)
    return PRE_APPROVALS


@api_router.get("/deliveries")
async def deliveries(authorization: Optional[str] = Header(None)):
    require_auth(authorization)
    return DELIVERIES


@api_router.get("/access-logs")
async def access_logs(authorization: Optional[str] = Header(None)):
    require_auth(authorization)
    return ACCESS_LOGS


@api_router.get("/notices")
async def notices(authorization: Optional[str] = Header(None)):
    require_auth(authorization)
    return NOTICES


@api_router.get("/amenities")
async def amenities(authorization: Optional[str] = Header(None)):
    require_auth(authorization)
    return AMENITIES


@api_router.get("/notifications")
async def notifications(authorization: Optional[str] = Header(None)):
    require_auth(authorization)
    return NOTIFICATIONS


@api_router.get("/profile")
async def profile(authorization: Optional[str] = Header(None)):
    user = require_auth(authorization)
    return {k: v for k, v in user.items() if k != "password"}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
