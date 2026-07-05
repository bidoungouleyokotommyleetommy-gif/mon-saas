export type UserRole = "TRAVELER" | "OWNER" | "ADMIN";
export type BookingStatus = "PENDING_OWNER_CONFIRMATION" | "OWNER_ACCEPTED" | "OWNER_REFUSED" | "CANCELLED" | "CONFIRMED_BY_TEAM" | "COMPLETED";

export interface MoneyBreakdown {
  totalAmount: number;
  commissionRate: number;
  commissionAmount: number;
  agencyPayout: number;
}

export const calculateCommission = (totalAmount: number, commissionRate = 0.15): MoneyBreakdown => {
  const commissionAmount = Math.round(totalAmount * commissionRate);
  return {
    totalAmount,
    commissionRate,
    commissionAmount,
    agencyPayout: totalAmount - commissionAmount
  };
};
