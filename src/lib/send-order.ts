import { createServerFn } from "@tanstack/react-start";

type OrderInput = {
  name: string;
  phone: string;
  address: string;
  items: { name: string; qty: number; price: number }[];
  total: number;
  website?: string;
};

function validateOrder(input: OrderInput): OrderInput {
  if (
    typeof input.name !== "string" ||
    input.name.trim().length < 2 ||
    input.name.length > 80 ||
    typeof input.phone !== "string" ||
    input.phone.trim().length < 5 ||
    input.phone.length > 40 ||
    typeof input.address !== "string" ||
    input.address.trim().length < 5 ||
    input.address.length > 300 ||
    !Array.isArray(input.items) ||
    input.items.length < 1 ||
    input.items.length > 50 ||
    typeof input.total !== "number" ||
    !Number.isFinite(input.total) ||
    (input.website !== undefined &&
      (typeof input.website !== "string" || input.website.length > 200))
  )
    throw new Error("Invalid order");

  for (const item of input.items) {
    if (
      !item ||
      typeof item.name !== "string" ||
      item.name.trim().length < 1 ||
      item.name.length > 120 ||
      !Number.isInteger(item.qty) ||
      item.qty < 1 ||
      item.qty > 99 ||
      typeof item.price !== "number" ||
      !Number.isFinite(item.price) ||
      item.price < 0 ||
      item.price > 1_000_000
    )
      throw new Error("Invalid order item");
  }
  return input;
}

export const sendOrder = createServerFn({ method: "POST" })
  .validator(validateOrder)
  .handler(async ({ data }): Promise<{ ok: boolean; error?: string }> => {
    if (data.website?.trim()) return { ok: true };
    const apiKey = process.env.RESEND_API_KEY;
    const recipient = process.env.ORDER_EMAIL;
    if (!apiKey || !recipient) {
      console.error(
        "Order email is not configured: RESEND_API_KEY or ORDER_EMAIL is missing",
      );
      return {
        ok: false,
        error: "We couldn't place your order right now. Please try again.",
      };
    }

    const total = data.items.reduce(
      (sum, item) => sum + item.qty * item.price,
      0,
    );
    const itemLines = data.items.map(
      (item) =>
        `${item.name} x ${item.qty} — £${(item.qty * item.price).toFixed(2)}`,
    );
    const text = [
      `Customer: ${data.name.trim()}`,
      `Phone: ${data.phone.trim()}`,
      `Address: ${data.address.trim()}`,
      "",
      "Items:",
      ...itemLines,
      `Order total: £${total.toFixed(2)}`,
      "Payment: Cash on delivery",
      `Order time: ${new Date().toISOString()}`,
    ].join("\n");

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
          subject: `New order from ${data.name.trim()}`,
          text,
        }),
      });
      if (!response.ok)
        throw new Error(
          `Resend returned ${response.status}: ${await response.text()}`,
        );
      return { ok: true };
    } catch (error) {
      console.error("Failed to send order notification", error);
      return {
        ok: false,
        error: "We couldn't place your order right now. Please try again.",
      };
    }
  });
