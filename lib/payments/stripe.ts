// Stripe Payment Intent — International clients
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-04-10",
});

export async function createStripePaymentIntent({
  amount, // in USD cents
  currency = "usd",
  metadata,
}: {
  amount: number;
  currency?: string;
  metadata: Record<string, string>;
}) {
  const intent = await stripe.paymentIntents.create({
    amount,
    currency,
    metadata,
    automatic_payment_methods: { enabled: true },
  });
  return { clientSecret: intent.client_secret, intentId: intent.id };
}

export async function constructStripeEvent(
  payload: Buffer,
  sig: string
): Promise<Stripe.Event> {
  return stripe.webhooks.constructEvent(
    payload,
    sig,
    process.env.STRIPE_WEBHOOK_SECRET!
  );
}
