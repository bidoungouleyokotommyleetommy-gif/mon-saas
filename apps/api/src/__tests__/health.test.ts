import request from "supertest";
import { describe, expect, it } from "vitest";
import { app } from "../app.js";

describe("health", () => {
  it("expose un endpoint de sante", async () => {
    const res = await request(app).get("/api/health");
    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
  });
});
