import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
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
  });
}
