/**
 * Receives an inquiry from the site forms and forwards it to a Telegram chat
 * through a bot. Enabled by three settings (see .env.example):
 * TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID on the server, and
 * NEXT_PUBLIC_INQUIRY_ENDPOINT=/api/inquiry so the forms post here.
 */

const MAX_TEXT = 2000;
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;

/** Per-address send times. In memory: enough for one server process. */
const recent = new Map<string, number[]>();

function tooMany(address: string): boolean {
  const now = Date.now();
  const times = (recent.get(address) ?? []).filter((time) => now - time < WINDOW_MS);
  if (times.length >= MAX_PER_WINDOW) {
    recent.set(address, times);
    return true;
  }
  times.push(now);
  recent.set(address, times);
  if (recent.size > 5000) recent.clear();
  return false;
}

export async function POST(request: Request) {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chatId) {
    return Response.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "bad_request" }, { status: 400 });
  }
  const data = (body ?? {}) as Record<string, unknown>;

  // Honeypot: real visitors never see or fill this field. Pretend it worked.
  if (typeof data.website === "string" && data.website.length > 0) {
    return Response.json({ ok: true });
  }

  const text = typeof data.text === "string" ? data.text.trim() : "";
  if (!text || text.length > MAX_TEXT) {
    return Response.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  const address =
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (tooMany(address)) {
    return Response.json({ ok: false, error: "too_many" }, { status: 429 });
  }

  const locale = typeof data.locale === "string" ? data.locale.slice(0, 5) : "";
  const message = locale ? `${text}\n\n— ${locale}` : text;

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Plain text on purpose: visitor input is never parsed as markup.
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
          link_preview_options: { is_disabled: true },
        }),
        signal: AbortSignal.timeout(10_000),
      },
    );
    if (!response.ok) {
      console.error("Inquiry: Telegram answered", response.status, await response.text());
      return Response.json({ ok: false, error: "delivery" }, { status: 502 });
    }
  } catch (error) {
    console.error("Inquiry: Telegram unreachable", error);
    return Response.json({ ok: false, error: "delivery" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
