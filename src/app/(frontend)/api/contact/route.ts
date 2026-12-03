import { createHash } from "node:crypto"

export const runtime = "nodejs"

// Best-effort per-instance throttling; no visitor messages or IP addresses are stored.
const attempts = new Map<string, number>()
const cooldownMs = 60_000

export async function POST(request: Request) {
  const origin = request.headers.get("origin")
  const allowedOrigins = [
    new URL(request.url).origin,
    process.env.FIGMA_PUBLIC_URL,
    process.env.NEXT_PUBLIC_SITE_URL,
  ].filter(Boolean).map((value) => {
    try { return new URL(value!).origin } catch { return "" }
  })
  if (origin && !allowedOrigins.includes(origin)) {
    return Response.json({ error: "Please submit the form from this website." }, { status: 403 })
  }
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return Response.json({ error: "Invalid request format." }, { status: 415 })
  }

  let input: Record<string, unknown>
  try {
    const text = await request.text()
    if (text.length > 16_000) {
      return Response.json({ error: "Your message is too long." }, { status: 413 })
    }
    const parsed = JSON.parse(text)
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error()
    input = parsed
  } catch {
    return Response.json({ error: "Invalid form data." }, { status: 400 })
  }

  if (input.website) {
    return Response.json({ error: "Unable to submit this form." }, { status: 400 })
  }
  const name = typeof input.name === "string" ? input.name.trim() : ""
  const email = typeof input.email === "string" ? input.email.trim() : ""
  const message = typeof input.message === "string" ? input.message.trim() : ""
  if (name.length < 2 || name.length > 100 || /[\r\n]/.test(name)) {
    return Response.json({ error: "Please enter a name between 2 and 100 characters." }, { status: 400 })
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 })
  }
  if (message.length < 10 || message.length > 5000) {
    return Response.json({ error: "Please enter a message between 10 and 5,000 characters." }, { status: 400 })
  }

  const now = Date.now()
  for (const [id, timestamp] of attempts) {
    if (now - timestamp >= cooldownMs) attempts.delete(id)
  }
  const id = createHash("sha256").update(email.toLowerCase()).digest("hex")
  if (attempts.has(id)) {
    return Response.json({ error: "Please wait a minute before sending another message." }, {
      status: 429,
      headers: { "Retry-After": "60" },
    })
  }
  attempts.set(id, now)

  try {
    const response = await fetch("https://web3forms.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: "8ddbf5cf-f3f9-4423-ac48-4cb9daf94ea2",
        subject: `Portfolio enquiry from ${name}`,
        from_name: "Fenny Portfolio",
        name,
        email,
        message,
      }),
      signal: AbortSignal.timeout(15_000),
    })

    const result = await response.json().catch(() => null)
    if (!response.ok || !result?.success) {
      attempts.delete(id)
      return Response.json({
        error: "The email service could not send your message. Please try again later or email fennytirta4@gmail.com directly.",
      }, { status: 502 })
    }

    return Response.json({ ok: true })
  } catch {
    attempts.delete(id)
    return Response.json({
      error: "Email delivery timed out or is unavailable. Please try again later or email fennytirta4@gmail.com directly.",
    }, { status: 502 })
  }
}
