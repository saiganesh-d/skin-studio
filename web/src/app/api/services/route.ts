import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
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
  });
}
