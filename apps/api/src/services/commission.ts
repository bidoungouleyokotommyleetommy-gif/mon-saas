import { calculateCommission } from "@stay/shared";
import { config } from "../config.js";

export const buildCommission = (totalAmount: number, agencyRate?: number | null) => {
  return calculateCommission(totalAmount, agencyRate ?? config.defaultCommissionRate);
};
