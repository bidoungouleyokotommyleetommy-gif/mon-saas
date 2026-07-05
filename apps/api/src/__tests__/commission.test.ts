import { describe, expect, it } from "vitest";
import { buildCommission } from "../services/commission.js";

describe("commission", () => {
  it("calcule la commission par defaut de 15%", () => {
    expect(buildCommission(1000)).toEqual({
      totalAmount: 1000,
      commissionRate: 0.15,
      commissionAmount: 150,
      agencyPayout: 850
    });
  });

  it("supporte une commission agence specifique", () => {
    expect(buildCommission(2000, 0.15).commissionAmount).toBe(300);
  });
});
