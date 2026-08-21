import { NextResponse } from "next/server";
import { submitNewsletter } from "@/lib/firebase/submissions";
import { newsletterSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();

    if (typeof body === "object" && body !== null && "website" in body) {
      const honeypot = (body as { website?: string }).website;
      if (honeypot && honeypot.trim().length > 0) {
        return NextResponse.json({
          ok: true,
          message: "You are subscribed. Welcome aboard!",
        });
      }
    }

    const parsed = newsletterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, message: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    const result = await submitNewsletter(parsed.data);
    if (!result.ok) {
      return NextResponse.json(
        { ok: false, message: result.error ?? "Unable to complete your subscription." },
        { status: 500 },
      );
    }

    return NextResponse.json({
      ok: true,
      message: "You are subscribed. Welcome aboard!",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Something went wrong. Please try again later." },
      { status: 500 },
    );
  }
}
