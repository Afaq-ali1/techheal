import { createServerFn } from "@tanstack/react-start";

type ContactInput = {
  name: string;
  email: string;
  message: string;
  website?: string;
};

function validateContact(input: ContactInput): ContactInput {
  if (
    typeof input.name !== "string" ||
    input.name.trim().length < 2 ||
    input.name.length > 80 ||
    typeof input.email !== "string" ||
    input.email.length > 120 ||
    !/^\S+@\S+\.\S+$/.test(input.email.trim()) ||
    typeof input.message !== "string" ||
    input.message.trim().length < 10 ||
    input.message.length > 1000 ||
    (input.website !== undefined &&
      (typeof input.website !== "string" || input.website.length > 200))
  )
    throw new Error("Invalid contact message");
  return input;
}

export const sendContactMessage = createServerFn({ method: "POST" })
  .validator(validateContact)
  .handler(async ({ data }): Promise<{ ok: boolean; error?: string }> => {
    if (data.website?.trim()) return { ok: true };
    const apiKey = process.env.RESEND_API_KEY;
    const recipient = process.env.ORDER_EMAIL;
    if (!apiKey || !recipient) {
      console.error(
        "Contact email is not configured: RESEND_API_KEY or ORDER_EMAIL is missing",
      );
      return {
        ok: false,
        error: "We couldn't send your message right now. Please try again.",
      };
    }
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Tech Heal <orders@techheal.info>",
          to: [recipient],
          subject: `New message from ${data.name.trim()}`,
          text: [
            `Name: ${data.name.trim()}`,
            `Email: ${data.email.trim()}`,
            "",
            data.message.trim(),
          ].join("\n"),
          reply_to: data.email.trim(),
        }),
      });
      if (!response.ok)
        throw new Error(
          `Resend returned ${response.status}: ${await response.text()}`,
        );
      return { ok: true };
    } catch (error) {
      console.error("Failed to send contact notification", error);
      return {
        ok: false,
        error: "We couldn't send your message right now. Please try again.",
      };
    }
  });
