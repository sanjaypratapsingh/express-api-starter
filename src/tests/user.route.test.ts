import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import app from "../app.js";
import { users } from "../data/users.js";

describe("User Routes", () => {
  beforeEach(() => {
    // Reset users array before each test
    users.length = 0;
    users.push(
      { id: 1, name: "John Doe", email: "john@example.com", phone: "1234567890", website: "john.com", company: "Acme", city: "NYC" },
      { id: 2, name: "Jane Smith", email: "jane@example.com", phone: "0987654321", website: "jane.com", company: "Acme", city: "LA" }
    );
  });

  describe("GET /api/v1/users", () => {
    it("should return all users", async () => {
      const response = await request(app).get("/api/v1/users");
      
      expect(response.status).toBe(200);
      expect(response.body).toHaveLength(2);
    });

    it("should filter users by name", async () => {
      const response = await request(app).get("/api/v1/users?name=john");
      
      expect(response.status).toBe(200);
      expect(response.body).toHaveLength(1);
      expect(response.body[0].name).toBe("John Doe");
    });

    it("should paginate users", async () => {
      const response = await request(app).get("/api/v1/users?page=1&limit=1");
      
      expect(response.status).toBe(200);
      expect(response.body).toHaveLength(1);
    });
  });

  describe("GET /api/v1/users/:id", () => {
    it("should return user by id", async () => {
      const response = await request(app).get("/api/v1/users/1");
      
      expect(response.status).toBe(200);
      expect(response.body.id).toBe(1);
    });

    it("should return 404 for non-existent user", async () => {
      const response = await request(app).get("/api/v1/users/999");
      
      expect(response.status).toBe(404);
      expect(response.body).toHaveProperty("message", "User not found");
    });

    it("should return 400 for invalid id", async () => {
      const response = await request(app).get("/api/v1/users/invalid");
      
      expect(response.status).toBe(400);
    });
  });

  describe("POST /api/v1/users", () => {
    it("should create a new user", async () => {
      const newUser = {
        name: "Bob Johnson",
        email: "bob@example.com",
        phone: "5555555555",
        website: "bob.com",
        company: "NewCo",
        city: "Boston"
      };
      
      const response = await request(app)
        .post("/api/v1/users")
        .send(newUser);
      
      expect(response.status).toBe(201);
      expect(response.body.name).toBe("Bob Johnson");
      expect(response.body.email).toBe("bob@example.com");
    });

    it("should return 400 for missing required fields", async () => {
      const response = await request(app)
        .post("/api/v1/users")
        .send({ name: "Test" });
      
      expect(response.status).toBe(400);
    });

    it("should return 400 for invalid email", async () => {
      const response = await request(app)
        .post("/api/v1/users")
        .send({
          name: "Test",
          email: "invalid-email",
          phone: "123",
          website: "test.com",
          company: "TestCo",
          city: "TestCity"
        });
      
      expect(response.status).toBe(400);
    });

    it("should return 409 for duplicate email", async () => {
      const response = await request(app)
        .post("/api/v1/users")
        .send({
          name: "Test",
          email: "john@example.com",
          phone: "123",
          website: "test.com",
          company: "TestCo",
          city: "TestCity"
        });
      
      expect(response.status).toBe(409);
      expect(response.body).toHaveProperty("message", "User with this email already exists");
    });
  });

  describe("PATCH /api/v1/users/:id", () => {
    it("should update user partially", async () => {
      const response = await request(app)
        .patch("/api/v1/users/1")
        .send({ name: "John Updated" });
      
      expect(response.status).toBe(200);
      expect(response.body.name).toBe("John Updated");
    });

    it("should return 404 for non-existent user", async () => {
      const response = await request(app)
        .patch("/api/v1/users/999")
        .send({ name: "Test" });
      
      expect(response.status).toBe(404);
    });

    it("should return 409 for duplicate email", async () => {
      const response = await request(app)
        .patch("/api/v1/users/1")
        .send({ email: "jane@example.com" });
      
      expect(response.status).toBe(409);
    });
  });

  describe("PUT /api/v1/users/:id", () => {
    it("should replace user completely", async () => {
      const replacement = {
        name: "Replaced User",
        email: "replaced@example.com",
        phone: "1111111111",
        website: "replaced.com",
        company: "NewCo",
        city: "Boston"
      };
      
      const response = await request(app)
        .put("/api/v1/users/1")
        .send(replacement);
      
      expect(response.status).toBe(200);
      expect(response.body.name).toBe("Replaced User");
    });

    it("should return 400 for missing required fields", async () => {
      const response = await request(app)
        .put("/api/v1/users/1")
        .send({ name: "Test" });
      
      expect(response.status).toBe(400);
    });
  });

  describe("DELETE /api/v1/users/:id", () => {
    it("should delete user", async () => {
      const response = await request(app).delete("/api/v1/users/1");
      
      expect(response.status).toBe(204);
    });

    it("should return 404 for non-existent user", async () => {
      const response = await request(app).delete("/api/v1/users/999");
      
      expect(response.status).toBe(404);
    });
  });
});
