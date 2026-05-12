import { NextResponse } from "next/server";
import { saveBookingInquiry, type BookingInquiry } from "@/lib/supabase";

const requiredFields: Array<keyof BookingInquiry> = [
  "fullName",
  "email",
  "eventType",
  "message",
];

export async function POST(request: Request) {
  const body = (await request.json()) as BookingInquiry;

  const missingField = requiredFields.find((field) => !body[field]);
  if (missingField) {
    return NextResponse.json(
      { error: `Missing required field: ${missingField}` },
      { status: 400 },
    );
  }

  try {
    const result = await saveBookingInquiry(body);
    return NextResponse.json({
      ok: true,
      savedToSupabase: result.configured,
    });
  } catch (error) {
    console.error("Booking inquiry failed", error);
    return NextResponse.json(
      { error: "Unable to save booking inquiry" },
      { status: 500 },
    );
  }
}
