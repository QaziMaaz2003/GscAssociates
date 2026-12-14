import Stripe from "stripe";
import { priceOrder } from "@/lib/order";
import { shippingCarrier } from "@/lib/shipping";

const json = (body: object, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

/**
 * Creates a Stripe Checkout Session. Prices and postage are recomputed here from the server-side
 * catalogue and `src/content/shipping-rates.json`; nothing price-related is trusted from the browser.
 */
export async function POST(request: Request) {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    return json({ error: "Online ordering is not available yet. Please order by e-mail." }, 503);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid order." }, 400);
  }

  const priced = priceOrder((body as { lines?: unknown } | null)?.lines);
  if (!priced.ok) return json({ error: priced.error }, 400);
  const { order } = priced;

  const origin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? new URL(request.url).origin;
  const stripe = new Stripe(secretKey);

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: order.lines.map((l) => ({
        quantity: l.quantity,
        price_data: {
          currency: "usd",
          unit_amount: l.unitCents,
          product_data: { name: `${l.product.catalog} - ${l.product.title}` },
        },
      })),
      shipping_address_collection: { allowed_countries: ["US"] },
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            display_name: order.shippingCents === 0 ? "Shipping included" : `${shippingCarrier} postage`,
            fixed_amount: { amount: order.shippingCents, currency: "usd" },
          },
        },
      ],
      metadata: {
        items: order.lines.map((l) => `${l.product.catalog} x${l.quantity}`).join(", ").slice(0, 490),
        cds_shipped: String(order.shippingCds),
      },
      success_url: `${origin}/order/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cart`,
    });
    if (!session.url) throw new Error("Stripe returned no checkout URL");
    return json({ url: session.url });
  } catch (error) {
    console.error("Stripe checkout failed", error);
    return json({ error: "We could not start the checkout. Please try again or order by e-mail." }, 502);
  }
}
