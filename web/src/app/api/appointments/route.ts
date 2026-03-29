import { NextResponse } from "next/server";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";
const PUBLIC_CLINIC_SLUG = process.env.NEXT_PUBLIC_CLINIC_SLUG || "default";

export async function GET() {
  return NextResponse.json(
    { error: "Appointment listing is not exposed from the public clinic portal." },
    { status: 405 }
  );
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const response = await fetch(
      `${API_BASE}/appointments/request?clinic=${encodeURIComponent(PUBLIC_CLINIC_SLUG)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }
    );

    const payload = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: payload.detail || payload.message || "Failed to create appointment request" },
        { status: response.status }
      );
    }

    return NextResponse.json(payload, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to create appointment request" }, { status: 500 });
  }
}
