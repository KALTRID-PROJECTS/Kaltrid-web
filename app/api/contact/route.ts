import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";

type Payload = {
  name?: string;
  businessName?: string;
  email?: string;
  phone?: string;
  requirementType?: string;
  description?: string;
  budgetRange?: string;
  preferredContact?: string;
  website?: string;
};

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid request payload." }, { status: 400 });
  }

  // Silently accept honeypot submissions without writing
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json({ message: "Your enquiry has been received." });
  }

  const name = (body.name || "").trim();
  const businessName = (body.businessName || "").trim();
  const email = (body.email || "").trim().toLowerCase();
  const phone = (body.phone || "").trim();
  const requirementType = (body.requirementType || "").trim();
  const description = (body.description || "").trim();
  const budgetRange = (body.budgetRange || "").trim() || null;
  const preferredContact = (body.preferredContact || "").trim();

  const errors: Record<string, string> = {};
  if (name.length < 2 || name.length > 120) errors.name = "Please enter your name.";
  if (businessName.length < 2 || businessName.length > 150) errors.businessName = "Please enter your business name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please enter a valid email address.";
  if (phone.replace(/[^\d+]/g, "").length < 7 || phone.length > 30) errors.phone = "Please enter a valid contact number.";
  if (!requirementType) errors.requirementType = "Please select a requirement type.";
  if (description.length < 20 || description.length > 4000)
    errors.description = "Please provide at least 20 characters describing your requirement.";
  if (!preferredContact) errors.preferredContact = "Please choose a preferred contact method.";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ message: "Please check the highlighted fields.", errors }, { status: 422 });
  }

  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    const { error } = await supabase.from("contact_inquiries").insert({
      name,
      business_name: businessName,
      email,
      phone,
      requirement_type: requirementType,
      description,
      budget_range: budgetRange,
      preferred_contact: preferredContact,
    });

    if (error) {
      console.error("[contact_inquiries insert]", error.message);
      return NextResponse.json(
        { message: "We couldn't save your enquiry right now. Please try again shortly." },
        { status: 503 }
      );
    }

    return NextResponse.json({ message: "Your enquiry has been logged securely." }, { status: 201 });
  } catch (err) {
    console.error("[contact route]", err);
    return NextResponse.json(
      { message: "An unexpected error occurred. Please try again shortly." },
      { status: 500 }
    );
  }
}
