import { createServerFn } from "@tanstack/react-start";
import { getRequestIP } from "@tanstack/react-start/server";
import { z } from "zod";

function sanitizeText(value: string, preserveLineBreaks = false) {
  const sanitized = Array.from(value, (character) => {
    const code = character.charCodeAt(0);
    if (code === 9 || code === 10 || code === 13) return preserveLineBreaks ? character : " ";
    return code <= 31 || code === 127 ? "" : character;
  })
    .join("")
    .trim();

  return preserveLineBreaks ? sanitized : sanitized.replace(/\s+/g, " ");
}

const contactMessageSchema = z
  .object({
    name: z
      .string()
      .transform((value) => sanitizeText(value))
      .pipe(z.string().min(2).max(100)),
    email: z.string().trim().email().max(254),
    subject: z
      .string()
      .transform((value) => sanitizeText(value))
      .pipe(z.string().min(3).max(200)),
    message: z
      .string()
      .transform((value) => sanitizeText(value, true))
      .pipe(z.string().min(12).max(5000)),
    website: z.string().max(200).optional(),
  })
  .strict();

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_MESSAGES = 5;
const requestsByIp = new Map<string, { count: number; resetAt: number }>();

function enforceRateLimit() {
  const now = Date.now();
  const clientIp = getRequestIP({ xForwardedFor: true });
  const ip = clientIp ?? (process.env["NODE_ENV"] === "production" ? undefined : "local");

  if (!ip) throw new Error("Unable to verify the request source. Please try again later.");

  for (const [key, entry] of requestsByIp) {
    if (entry.resetAt <= now) requestsByIp.delete(key);
  }

  const current = requestsByIp.get(ip);
  if (current && current.resetAt > now) {
    if (current.count >= RATE_LIMIT_MAX_MESSAGES) {
      throw new Error("Too many messages have been sent. Please try again in 15 minutes.");
    }
    current.count += 1;
    return;
  }

  requestsByIp.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
}

export const sendContactMessage = createServerFn({ method: "POST" })
  .validator((data: unknown) => contactMessageSchema.parse(data))
  .handler(async ({ data }) => {
    if (data.website) throw new Error("Unable to verify this request.");
    enforceRateLimit();

    const apiKey = process.env["RESEND_API_KEY"];
    const from = process.env["RESEND_FROM_EMAIL"];
    const recipient = process.env["CONTACT_EMAIL"];

    if (!apiKey) throw new Error("RESEND_API_KEY is not configured.");
    if (!from) throw new Error("RESEND_FROM_EMAIL is not configured.");
    if (!recipient) throw new Error("CONTACT_EMAIL is not configured.");

    const { Resend } = await import("resend");
    const { data: email, error } = await new Resend(apiKey).emails.send({
      from,
      to: [recipient],
      replyTo: data.email,
      subject: `Portfolio contact: ${data.subject}`,
      text: `Name: ${data.name}\nEmail: ${data.email}\nSubject: ${data.subject}\n\n${data.message}`,
    });

    if (error) {
      console.error("Resend contact email request failed:", error);
      throw new Error("Email delivery failed.");
    }
    if (!email) throw new Error("Resend did not confirm email delivery.");

    return { success: true };
  });
