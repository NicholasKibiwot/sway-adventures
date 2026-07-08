// Flutterwave Payment API Mock Client
export async function initiateFlutterwavePayment({
  amount,
  currency,
  email,
  phone,
  txRef,
  redirectUrl,
}: {
  amount: number;
  currency: string;
  email: string;
  phone: string;
  txRef: string;
  redirectUrl: string;
}) {
  // In a real environment, we'd hit https://api.flutterwave.com/v3/payments
  // Headers: { Authorization: `Bearer ${process.env.FLUTTERWAVE_SECRET_KEY}` }
  console.log("Mocking Flutterwave API initiation...");
  
  return {
    status: "success",
    message: "Hosted payment link generated",
    data: {
      link: `https://checkout.flutterwave.com/v3/hosted/pay/mock-${txRef}?amount=${amount}&currency=${currency}&email=${email}&phone=${phone}&redirect=${encodeURIComponent(redirectUrl)}`
    }
  };
}
