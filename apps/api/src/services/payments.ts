export interface PaymentIntentInput {
  bookingId: string;
  amount: number;
  currency?: "MAD";
  provider?: "cash" | "stripe" | "moroccan-gateway";
}

export const createPaymentIntent = async (input: PaymentIntentInput) => {
  return {
    bookingId: input.bookingId,
    amount: input.amount,
    currency: input.currency ?? "MAD",
    provider: input.provider ?? "cash",
    status: "CASH_ON_ARRIVAL",
    instructions: "Le client paie en cash a l'arrivee apres confirmation par l'equipe interne.",
    clientSecret: null
  };
};
