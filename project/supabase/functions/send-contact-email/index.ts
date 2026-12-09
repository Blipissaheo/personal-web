const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const RECIPIENT = "navydevsolutions@gmail.com";
const DEFAULT_SENDER = "hello@demomailtrap.co";
const SENDER_NAME = "Portfolio Contact";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    const map: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return map[char];
  });
}

function isValidPayload(payload: Record<string, unknown>) {
  const { name, email, message } = payload;
  if (typeof name !== "string" || typeof email !== "string" || typeof message !== "string") return false;
  if (name.trim().length < 1 || name.trim().length > 100) return false;
  if (email.trim().length > 254 || !EMAIL_PATTERN.test(email.trim())) return false;
  if (message.trim().length < 10 || message.trim().length > 2000) return false;
  return true;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const apiToken = Deno.env.get("MAILTRAP_TOKEN");
    if (!apiToken) {
      return json({ error: "Email delivery is not configured" }, 500);
    }

    const payload = await req.json();
    if (!payload || typeof payload !== "object" || !isValidPayload(payload)) {
      return json({ error: "Invalid message details" }, 400);
    }

    const name = (payload.name as string).trim();
    const email = (payload.email as string).trim();
    const message = (payload.message as string).trim();
    const senderEmail = Deno.env.get("MAILTRAP_SENDER_EMAIL") ?? DEFAULT_SENDER;

    const response = await fetch("https://send.api.mailtrap.io/api/send", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: { email: senderEmail, name: SENDER_NAME },
        to: [{ email: RECIPIENT }],
        subject: `New portfolio message from ${name}`,
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #1f2937;">
            <h2 style="margin: 0 0 16px;">New message from your portfolio</h2>
            <p><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
          </div>
        `,
        text: `New message from your portfolio\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        category: "Portfolio Contact Form",
      }),
    });

    if (!response.ok) {
      return json({ error: "The email provider could not send the message" }, 502);
    }

    return json({ ok: true });
  } catch {
    return json({ error: "Unexpected error while sending the message" }, 500);
  }
});
