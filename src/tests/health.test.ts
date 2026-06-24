import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../app.js";

describe("Health Check Endpoint", () => {
  it("should return 200 and health status", async () => {
    const response = await request(app).get("/api/v1/health");

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("status", "ok");
    expect(response.body).toHaveProperty("uptime");
    expect(response.body).toHaveProperty("timestamp");
  });
});
