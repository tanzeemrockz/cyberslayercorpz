import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const record = body as Record<string, unknown>;
  const name = cleanString(record.name, 120);
  const email = cleanString(record.email, 200);
  const description = cleanString(record.description, 4000);

  if (!name) {
    return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }
  if (!description) {
    return NextResponse.json(
      { error: "Please include a short project description." },
      { status: 400 }
    );
  }

  const lead = {
    name,
    email,
    company: cleanString(record.company, 160),
    phone: cleanString(record.phone, 40),
    service: cleanString(record.service, 80),
    description,
    budget: cleanString(record.budget, 80),
    timeline: cleanString(record.timeline, 80),
  };

  const apiOrigin = process.env.CSC_LEADS_API_ORIGIN?.trim();
  const siteKey = process.env.NEXT_PUBLIC_CSC_TURNSTILE_SITE_KEY?.trim();
  if (Boolean(apiOrigin) !== Boolean(siteKey)) {
    console.error("CSC inquiry API and Turnstile site key must be configured together.");
    return NextResponse.json({ error: "The inquiry form is temporarily unavailable." }, { status: 503 });
  }
  if (apiOrigin) {
    const submissionId = cleanString(record.submissionId, 36);
    const turnstileToken = cleanString(record.turnstileToken, 2048);
    if (!submissionId || !turnstileToken) {
      return NextResponse.json({ error: "Complete the security check and try again." }, { status: 400 });
    }
    try {
      const upstream = await fetch(new URL("/api/v1/public/inquiries", apiOrigin), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...lead, submissionId, turnstileToken }),
        signal: AbortSignal.timeout(8_000),
        redirect: "error",
        cache: "no-store",
      });
      if (upstream.ok) return NextResponse.json({ ok: true });
      if (upstream.status === 400 || upstream.status === 429) {
        const result = await upstream.json().catch(() => null);
        return NextResponse.json(
          { error: typeof result?.error === "string" ? result.error : "Unable to submit the inquiry." },
          { status: upstream.status },
        );
      }
      console.error("CSC inquiry API returned non-OK status:", upstream.status);
    } catch {
      console.error("CSC inquiry API request failed.");
    }
    return NextResponse.json({ error: "Unable to deliver your request right now." }, { status: 502 });
  }

  const webhookUrl = process.env.LEADS_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    console.error("Lead webhook is not configured.");
    return NextResponse.json(
      { error: "The inquiry form is temporarily unavailable." },
      { status: 503 }
    );
  }

  try {
    const forwardRes = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...lead, receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(8_000),
      redirect: "error",
    });
    if (!forwardRes.ok) {
      console.error("Lead webhook returned non-OK status:", forwardRes.status);
      return NextResponse.json(
        { error: "Unable to deliver your request right now." },
        { status: 502 }
      );
    }
  } catch {
    console.error("Lead webhook delivery failed.");
    return NextResponse.json(
      { error: "Unable to deliver your request right now." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
