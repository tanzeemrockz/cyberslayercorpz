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
    receivedAt: new Date().toISOString(),
  };

  // Optional webhook forwarding (e.g. Discord, Slack, Zapier, or custom endpoint)
  const webhookUrl = process.env.LEADS_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const forwardRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
      if (!forwardRes.ok) {
        console.error("Lead webhook returned non-OK status:", forwardRes.status);
        return NextResponse.json(
          { error: "Unable to deliver your request right now." },
          { status: 502 }
        );
      }
    } catch (err) {
      console.error("Lead webhook delivery failed:", err);
      return NextResponse.json(
        { error: "Unable to deliver your request right now." },
        { status: 502 }
      );
    }
  } else {
    console.log("New lead received:", lead);
  }

  return NextResponse.json({ ok: true });
}
