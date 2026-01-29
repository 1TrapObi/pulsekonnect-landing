import { NextResponse } from "next/server";
import { Resend } from "resend";

import { demoFormSchema } from "@/lib/validations";

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = demoFormSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request", issues: parsed.error.issues },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.RESEND_FROM;
    const to = process.env.RESEND_TO;

    if (!apiKey || !from || !to) {
      return NextResponse.json(
        { error: "Server email configuration is missing" },
        { status: 500 }
      );
    }

    const data = parsed.data;

    const resend = new Resend(apiKey);

    const subject = `PulseKonnect Demo Request — ${data.firstName} ${data.lastName} (${data.companyName})`;

    const html = `
      <div style="font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial; line-height: 1.5;">
        <h2>New Demo Request</h2>
        <p><strong>Name:</strong> ${data.firstName} ${data.lastName}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Phone:</strong> ${data.phone ?? "—"}</p>
        <p><strong>Company:</strong> ${data.companyName}</p>
        <p><strong>Caregiver count:</strong> ${data.caregiverCount}</p>
        <p><strong>Challenges:</strong><br/>${(data.challenges ?? "—").replaceAll("\n", "<br/>")}</p>
      </div>
    `;

    const { error } = await resend.emails.send({
      from,
      to,
      subject,
      html,
      replyTo: data.email,
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unexpected server error" }, { status: 500 });
  }
}
