from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

# Models
class Appointment(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: str
    date: str
    time_slot: str
    service: str
    message: Optional[str] = ""
    status: str = "pending"
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class AppointmentCreate(BaseModel):
    name: str
    email: str
    phone: str
    date: str
    time_slot: str
    service: str
    message: Optional[str] = ""

class ContactInquiry(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: str
    subject: str
    message: str
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class ContactCreate(BaseModel):
    name: str
    email: str
    phone: str
    subject: str
    message: str

# Routes
@api_router.get("/")
async def root():
    return {"message": "Skin Studio API"}

@api_router.post("/appointments", response_model=Appointment)
async def create_appointment(input: AppointmentCreate):
    appointment = Appointment(**input.model_dump())
    doc = appointment.model_dump()
    await db.appointments.insert_one(doc)
    doc.pop("_id", None)
    return appointment

@api_router.get("/appointments", response_model=List[Appointment])
async def get_appointments():
    appointments = await db.appointments.find({}, {"_id": 0}).to_list(1000)
    return appointments

@api_router.post("/contact", response_model=ContactInquiry)
async def create_contact(input: ContactCreate):
    inquiry = ContactInquiry(**input.model_dump())
    doc = inquiry.model_dump()
    await db.contact_inquiries.insert_one(doc)
    doc.pop("_id", None)
    return inquiry

@api_router.get("/contact", response_model=List[ContactInquiry])
async def get_contacts():
    contacts = await db.contact_inquiries.find({}, {"_id": 0}).to_list(1000)
    return contacts

@api_router.get("/services")
async def get_services():
    return {
        "categories": [
            {
                "id": "skin",
                "name": "Skin Treatments",
                "description": "Advanced dermatological solutions for radiant, healthy skin",
                "treatments": [
                    {"name": "Skin Rejuvenation", "description": "Restore youthful glow with advanced laser and light therapies", "duration": "45 min"},
                    {"name": "Acne & Scar Treatment", "description": "CO2 fractional laser and chemical peels for clear skin", "duration": "30-60 min"},
                    {"name": "Skin Tag Removal", "description": "Safe and precise removal of unwanted skin tags", "duration": "15-30 min"},
                    {"name": "Vitiligo Treatment", "description": "Targeted therapies for pigmentation restoration", "duration": "30 min"},
                    {"name": "Wrinkle Treatment", "description": "Anti-aging solutions including botox and fillers", "duration": "30-45 min"},
                    {"name": "Chemical Peels", "description": "Exfoliation for brighter, smoother complexion", "duration": "30 min"},
                ]
            },
            {
                "id": "hair",
                "name": "Hair Treatments",
                "description": "Comprehensive hair restoration and care solutions",
                "treatments": [
                    {"name": "Hair Transplant", "description": "Advanced FUE/FUT techniques for natural hair restoration", "duration": "4-8 hrs"},
                    {"name": "PRP Therapy", "description": "Platelet-rich plasma for hair regrowth stimulation", "duration": "45 min"},
                    {"name": "Trichology Consultation", "description": "Expert diagnosis of hair and scalp conditions", "duration": "30 min"},
                    {"name": "Hair Fall Treatment", "description": "Customized protocols for hair loss management", "duration": "30 min"},
                    {"name": "Mesotherapy for Hair", "description": "Microinjections of vitamins for hair nourishment", "duration": "30 min"},
                ]
            },
            {
                "id": "cosmetology",
                "name": "Cosmetology",
                "description": "Aesthetic procedures for enhanced beauty and confidence",
                "treatments": [
                    {"name": "Dermabrasion", "description": "Skin resurfacing for texture improvement", "duration": "45 min"},
                    {"name": "Mesotherapy", "description": "Rejuvenating micro-injections for face and body", "duration": "30-45 min"},
                    {"name": "Ear Lobe Correction", "description": "Precise surgical repair of ear lobe deformities", "duration": "30 min"},
                    {"name": "Skin Peeling", "description": "Advanced peeling treatments for age spots and uneven tone", "duration": "30 min"},
                    {"name": "Anti-Aging Treatments", "description": "Comprehensive anti-aging protocols for lasting results", "duration": "45-60 min"},
                ]
            }
        ]
    }

@api_router.get("/testimonials")
async def get_testimonials():
    return {
        "testimonials": [
            {"name": "Verified Patient", "rating": 5, "text": "Dr. Kathyayani mam is very helpful and explains things very well. I felt very comfortable with her during the consultation.", "treatment": "General Consultation", "date": "2 months ago"},
            {"name": "Verified Patient", "rating": 5, "text": "We were very satisfied with Dr. Kathyayani A's treatment and her clear analysis of our skin problem. She explained everything well.", "treatment": "Skin Treatment", "date": "3 months ago"},
            {"name": "Verified Patient", "rating": 5, "text": "I came for acne treatment and within 2 sittings of CO2 fractional laser I saw results. A must-go clinic for skin issues.", "treatment": "Acne Scars / CO2 Laser", "date": "4 months ago"},
            {"name": "Verified Patient", "rating": 5, "text": "The doctor gave good explanations about my skin allergy and was friendly. The clinic hygiene and staff behavior were also good.", "treatment": "Skin Allergy", "date": "1 month ago"},
            {"name": "Verified Patient", "rating": 5, "text": "Excellent treatment for my hair fall issue. Dr. Kathyayani's PRP therapy showed visible results within weeks.", "treatment": "Hair Fall / PRP", "date": "5 months ago"},
            {"name": "Verified Patient", "rating": 5, "text": "Best dermatologist in Vizag. Professional, knowledgeable, and very patient with all my questions about vitiligo treatment.", "treatment": "Vitiligo Treatment", "date": "2 months ago"},
        ],
        "stats": {
            "total_reviews": 689,
            "recommendation_rate": 98,
            "years_experience": 14
        }
    }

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
