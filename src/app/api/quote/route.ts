import { NextResponse } from "next/server";
import { submitQuote } from "@/lib/firebase/submissions";
import { quoteSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();

    if (typeof body === "object" && body !== null && "website" in body) {
      const honeypot = (body as { website?: string }).website;
      if (honeypot && honeypot.trim().length > 0) {
        return NextResponse.json({
          ok: true,
          message: "Thank you for your inquiry. Our team will review it and respond soon.",
        });
      }
    }

    const parsed = quoteSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, message: "Please check your project details and try again." },
        { status: 400 },
      );
    }

    const result = await submitQuote(parsed.data);
    if (!result.ok) {
      return NextResponse.json(
        { ok: false, message: result.error ?? "Unable to process your inquiry." },
        { status: 500 },
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Thank you for your inquiry. Our team will review it and respond soon.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Something went wrong. Please try again later." },
      { status: 500 },
    );
  }
}
