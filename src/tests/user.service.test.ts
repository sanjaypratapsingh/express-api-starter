import { describe, it, expect, beforeEach } from "vitest";
import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  replaceUser,
  deleteUser,
} from "../services/user.service.js";
import { NotFoundError } from "../errors/NotFoundError.js";
import { ConflictError } from "../errors/ConflictError.js";
import { users } from "../data/users.js";

describe("User Service", () => {
  beforeEach(() => {
    // Reset users array before each test
    users.length = 0;
    users.push(
      { id: 1, name: "John Doe", email: "john@example.com", phone: "1234567890", website: "john.com", company: "Acme", city: "NYC" },
      { id: 2, name: "Jane Smith", email: "jane@example.com", phone: "0987654321", website: "jane.com", company: "Acme", city: "LA" }
    );
  });

  describe("getUsers", () => {
    it("should return all users", () => {
      const result = getUsers();
      expect(result).toHaveLength(2);
    });

    it("should filter by name", () => {
      const result = getUsers("john");
      expect(result).toHaveLength(1);
      expect(result[0].name).toBe("John Doe");
    });

    it("should filter by email", () => {
      const result = getUsers(undefined, "jane");
      expect(result).toHaveLength(1);
      expect(result[0].email).toBe("jane@example.com");
    });

    it("should search across all fields", () => {
      const result = getUsers(undefined, undefined, undefined, undefined, undefined, undefined, "acme");
      expect(result).toHaveLength(2);
    });

    it("should sort by field", () => {
      const result = getUsers(undefined, undefined, undefined, undefined, undefined, undefined, undefined, "name");
      expect(result[0].name).toBe("Jane Smith");
    });

    it("should paginate results", () => {
      const result = getUsers(undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, "1", "1");
      expect(result).toHaveLength(1);
    });

    it("should limit results", () => {
      const result = getUsers(undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, "1");
      expect(result).toHaveLength(1);
    });

    it("should select specific fields", () => {
      const result = getUsers(undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, "name,email");
      expect(result[0]).toHaveProperty("name");
      expect(result[0]).toHaveProperty("email");
      expect(result[0]).not.toHaveProperty("phone");
    });
  });

  describe("getUserById", () => {
    it("should return user by id", () => {
      const user = getUserById(1);
      expect(user).toBeDefined();
      expect(user.id).toBe(1);
    });

    it("should throw NotFoundError when user not found", () => {
      expect(() => getUserById(999)).toThrow(NotFoundError);
    });
  });

  describe("createUser", () => {
    it("should create a new user", () => {
      const newUser = createUser("Bob", "bob@example.com", "5555555555", "bob.com", "Acme", "Chicago");
      expect(newUser).toBeDefined();
      expect(newUser.id).toBe(3);
      expect(newUser.name).toBe("Bob");
      expect(users).toHaveLength(3);
    });

    it("should throw ConflictError when email exists", () => {
      expect(() => createUser("Bob", "john@example.com", "5555555555", "bob.com", "Acme", "Chicago")).toThrow(ConflictError);
    });
  });

  describe("updateUser", () => {
    it("should update user partially", () => {
      const updated = updateUser(1, "John Updated");
      expect(updated.name).toBe("John Updated");
      expect(updated.email).toBe("john@example.com");
    });

    it("should throw NotFoundError when user not found", () => {
      expect(() => updateUser(999, "Test")).toThrow(NotFoundError);
    });

    it("should throw ConflictError when email exists", () => {
      expect(() => updateUser(1, undefined, "jane@example.com")).toThrow(ConflictError);
    });
  });

  describe("replaceUser", () => {
    it("should replace user completely", () => {
      const replaced = replaceUser(1, "Replaced", "replaced@example.com", "1111111111", "replaced.com", "NewCo", "Boston");
      expect(replaced.name).toBe("Replaced");
      expect(replaced.email).toBe("replaced@example.com");
    });

    it("should throw NotFoundError when user not found", () => {
      expect(() => replaceUser(999, "Test", "test@example.com", "1111111111", "test.com", "TestCo", "TestCity")).toThrow(NotFoundError);
    });

    it("should throw ConflictError when email exists", () => {
      expect(() => replaceUser(1, "Test", "jane@example.com", "1111111111", "test.com", "TestCo", "TestCity")).toThrow(ConflictError);
    });
  });

  describe("deleteUser", () => {
    it("should delete user", () => {
      deleteUser(1);
      expect(users).toHaveLength(1);
      expect(users.find(u => u.id === 1)).toBeUndefined();
    });

    it("should throw NotFoundError when user not found", () => {
      expect(() => deleteUser(999)).toThrow(NotFoundError);
    });
  });
});
