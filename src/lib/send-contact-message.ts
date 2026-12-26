import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const contactMessageSchema = z
  .object({
    name: z.string().trim().min(2).max(100),
    email: z.string().trim().email().max(254),
    subject: z.string().trim().min(3).max(200),
    message: z.string().trim().min(12).max(5000),
  })
  .strict();

export const sendContactMessage = createServerFn({ method: "POST" })
  .validator((data: unknown) => contactMessageSchema.parse(data))
  .handler(async ({ data }) => {
    const apiKey = process.env["RESEND_API_KEY"];
    const from = process.env["RESEND_FROM_EMAIL"];

    if (!apiKey) throw new Error("RESEND_API_KEY is not configured.");
    if (!from) throw new Error("RESEND_FROM_EMAIL is not configured.");

    const { Resend } = await import("resend");
    const { data: email, error } = await new Resend(apiKey).emails.send({
      from,
      to: ["nikama235@gmail.com"],
      replyTo: data.email,
      subject: `Portfolio contact: ${data.subject}`,
      text: `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`,
    });

    if (error) {
      console.error("Resend contact email request failed:", error);
      throw new Error("Email delivery failed.");
    }
    if (!email) throw new Error("Resend did not confirm email delivery.");

    return { success: true };
  });
