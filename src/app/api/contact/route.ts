import { NextResponse } from "next/server";
import { submitContact } from "@/lib/firebase/submissions";
import { contactSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();

    if (typeof body === "object" && body !== null && "website" in body) {
      const honeypot = (body as { website?: string }).website;
      if (honeypot && honeypot.trim().length > 0) {
        return NextResponse.json({
          ok: true,
          message: "Thank you for reaching out. We will get back to you shortly.",
        });
      }
    }

    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, message: "Please check your details and try again." },
        { status: 400 },
      );
    }

    const result = await submitContact(parsed.data);
    if (!result.ok) {
      return NextResponse.json(
        { ok: false, message: result.error ?? "Unable to process your message." },
        { status: 500 },
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Thank you for reaching out. We will get back to you shortly.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Something went wrong. Please try again later." },
      { status: 500 },
    );
  }
}
