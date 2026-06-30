// PayPal Orders API — International clients
const PAYPAL_BASE =
  process.env.PAYPAL_MODE === "live"
    ? "https://api-m.paypal.com"
    : "https://api-m.sandbox.paypal.com";

async function getPaypalToken(): Promise<string> {
  const res = await fetch(`${PAYPAL_BASE}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(
        `${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`
      ).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });
  const data = await res.json();
  return data.access_token;
}

export async function createPaypalOrder({
  amount,
  currency = "USD",
  bookingRef,
}: {
  amount: number;
  currency?: string;
  bookingRef: string;
}) {
  const token = await getPaypalToken();
  const res = await fetch(`${PAYPAL_BASE}/v2/checkout/orders`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      intent: "CAPTURE",
      purchase_units: [
        {
          reference_id: bookingRef,
          amount: { currency_code: currency, value: amount.toFixed(2) },
          description: "SWAY Adventures Booking",
        },
      ],
      application_context: {
        return_url: `${process.env.NEXT_PUBLIC_BASE_URL}/booking/confirm`,
        cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/booking/cancel`,
      },
    }),
  });
  return res.json();
}
