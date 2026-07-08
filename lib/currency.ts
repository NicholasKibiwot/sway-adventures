export function formatCurrency(amount: number, currency: string = "KES"): string {
  if (currency === "USD") {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  }
  
  return `Ksh ${new Intl.NumberFormat("en-KE", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)}`;
}

export function convertCurrency(amount: number, from: string, to: string, rate: number = 130): number {
  if (from === to) return amount;
  if (from === "KES" && to === "USD") return amount / rate;
  if (from === "USD" && to === "KES") return amount * rate;
  return amount;
}
