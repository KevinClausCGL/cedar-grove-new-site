import { validateContactForm } from "@/lib/validate-contact";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = validateContactForm(body);

    if (!result.valid) {
      return NextResponse.json(
        {
          success: false,
          message: "Please correct the errors below.",
          errors: result.errors,
        },
        { status: 400 }
      );
    }

    // Placeholder: wire to email service (Resend, SendGrid, etc.) in production
    console.info("[contact]", result.data);

    return NextResponse.json({
      success: true,
      message:
        "Thank you for reaching out! We'll get back to you within one business day.",
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong. Please try again later.",
      },
      { status: 500 }
    );
  }
}
