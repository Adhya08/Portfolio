import { NextRequest, NextResponse } from "next/server";
import { PROFILE } from "@/data/profile";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const { name, email, domain, message, website } = body as Record<string, unknown>;

    // Honeypot spam protection: bots often fill hidden fields
    if (typeof website === "string" && website.trim().length > 0) {
      return NextResponse.json({ ok: false, error: "Spam detected." }, { status: 400 });
    }

    if (typeof name !== "string" || name.trim().length < 2 || name.trim().length > 120) {
      return NextResponse.json(
        { ok: false, error: "Please enter your name (2–120 characters)." },
        { status: 400 }
      );
    }

    if (typeof email !== "string" || !EMAIL_RE.test(email.trim()) || email.trim().length > 180) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (typeof message !== "string" || message.trim().length < 10 || message.trim().length > 4000) {
      return NextResponse.json(
        { ok: false, error: "Please enter a message (10–4000 characters)." },
        { status: 400 }
      );
    }

    const safeDomain = typeof domain === "string" ? domain.trim().slice(0, 60) : "general";

    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || PROFILE.email;
    const fromEmail = process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

    if (!resendApiKey) {
      return NextResponse.json(
        {
          ok: false,
          configured: false,
          fallbackEmail: PROFILE.email,
          error:
            "Direct form delivery is not configured yet. Please send your message using your email client.",
        },
        { status: 503 }
      );
    }

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email.trim(),
        subject: `[Portfolio Inquiry · ${safeDomain}] From ${name.trim()}`,
        text: `Name: ${name.trim()}\nEmail: ${email.trim()}\nTopic: ${safeDomain}\n\nMessage:\n${message.trim()}`,
      }),
    });

    if (!resendRes.ok) {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          fallbackEmail: PROFILE.email,
          error: "Could not deliver message right now. Please use direct email instead.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        fallbackEmail: PROFILE.email,
        error: "Unexpected error while sending your message.",
      },
      { status: 500 }
    );
  }
}
