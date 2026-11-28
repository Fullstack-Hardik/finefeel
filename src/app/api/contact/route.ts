import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    const name = (body.name || "").trim();
    const email = (body.email || "").trim();
    const phone = (body.phone || "").trim();
    const subject = (body.subject || "").trim();
    const message = (body.message || "").trim();

    const errors: Record<string, string> = {};

    if (name.length < 2) {
      errors.name = "Please enter your full name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Please provide a valid email address.";
    }
    if (phone && !/^[+\d\s()-]{7,20}$/.test(phone)) {
      errors.phone = "Please provide a valid phone number.";
    }
    if (subject.length < 3) {
      errors.subject = "Please enter a subject (at least 3 characters).";
    }
    if (message.length < 10) {
      errors.message = "Please enter a detailed message (at least 10 characters).";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { ok: false, error: "Validation failed", errors },
        { status: 400 }
      );
    }

    const referenceId = `FF-${Date.now().toString(36).toUpperCase()}`;

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        message: "Your inquiry has been received by FineFeel Secure Pvt. Ltd.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }
}
