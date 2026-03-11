import { describe, it, expect } from "vitest";
import request from "supertest";
import { app } from "../index";

describe("API tests for dog routes", () => {
  it("Test 1: GET /api/dogs/random returns 200 and valid payload", async () => {
    const res = await request(app).get("/api/dogs/random");

    expect(res.status).toBe(200);

    expect(res.body.success).toBe(true);

    expect(res.body.data).toBeTruthy();

    expect(res.body.data.imageUrl).toBeTruthy();

    expect(typeof res.body.data.imageUrl).toBe("string");
  });

  it("Test 2: GET /api/dogs/invalid returns 404 with correct error message", async () => {
    const res = await request(app).get("/api/dogs/invalid");

    expect(res.status).toBe(404);

    expect(res.body.success).toBe(false);
    
    expect(res.body.error).toBe("Route not found");
  });
});