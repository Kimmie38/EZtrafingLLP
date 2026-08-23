import { NextResponse } from "next/server";
import { Resend } from "resend";

// Default to the actual company inbox unless a different address is configured.
const TO_EMAIL = process.env.CONTACT_TO_EMAIL || "sales@eztradingllp.com";

export async function POST(req: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Mail service is not configured. Add RESEND_API_KEY to the environment." },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);
    const body = await req.json();
    const { name, company, email, phone, product, volume, message } = body;

    // Minimal server-side validation — don't trust the client.
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email and message are required." },
        { status: 400 }
      );
    }

    const { error } = await resend.emails.send({
      // Resend requires this to be a verified sender on your domain once you're
      // out of test mode — see README step 2.
      from: "EZ Trading Website <sales@eztradingllp.com>",
      to: TO_EMAIL,
      replyTo: email,
      subject: `New inquiry — ${product || "General"} (${company || name})`,
      text: [
        `Name: ${name}`,
        `Company: ${company || "—"}`,
        `Email: ${email}`,
        `Phone: ${phone || "—"}`,
        `Product: ${product || "—"}`,
        `Volume: ${volume || "—"}`,
        "",
        "Message:",
        message,
      ].join("\n"),
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ error: "Failed to send." }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact route error:", err);
    return NextResponse.json({ error: "Unexpected error." }, { status: 500 });
  }
}
