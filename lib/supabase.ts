import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export function getSupabaseClient() {
  if (!supabaseUrl || !supabaseAnonKey) {
    return null;
  }

  return createClient(supabaseUrl, supabaseAnonKey);
}

export type BookingInquiry = {
  fullName: string;
  email: string;
  phone?: string;
  eventType: string;
  eventDate?: string;
  guestCount?: string;
  location?: string;
  packageInterest?: string;
  message: string;
};

export async function saveBookingInquiry(inquiry: BookingInquiry) {
  const supabase = getSupabaseClient();

  if (!supabase) {
    console.info("Supabase is not configured. Inquiry placeholder:", inquiry);
    return { configured: false };
  }

  const { error } = await supabase.from("booking_inquiries").insert({
    full_name: inquiry.fullName,
    email: inquiry.email,
    phone: inquiry.phone,
    event_type: inquiry.eventType,
    event_date: inquiry.eventDate || null,
    guest_count: inquiry.guestCount,
    location: inquiry.location,
    package_interest: inquiry.packageInterest,
    message: inquiry.message,
  });

  if (error) {
    throw error;
  }

  return { configured: true };
}
