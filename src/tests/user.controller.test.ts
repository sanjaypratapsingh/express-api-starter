import { describe, it, expect, beforeEach, vi } from "vitest";
import { Request, Response } from "express";
import { User } from "../types/user.type.js";
import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  replaceUser,
  deleteUser,
} from "../controllers/user.controller.js";
import * as userService from "../services/user.service.js";

// Mock the service layer
vi.mock("../services/user.service.js");

describe("User Controller", () => {
  let mockReq: Partial<Request>;
  let mockRes: Partial<Response>;
  let jsonMock: vi.Mock;
  let statusMock: vi.Mock;

  beforeEach(() => {
    jsonMock = vi.fn();
    statusMock = vi.fn(() => ({ json: jsonMock, send: vi.fn() }));
    
    mockReq = {};
    mockRes = {
      json: jsonMock,
      status: statusMock,
      send: vi.fn(),
    };
    
    vi.clearAllMocks();
  });

  describe("getUsers", () => {
    it("should return users from service", () => {
      const mockUsers: User[] = [{ id: 1, name: "John", email: "john@example.com", phone: "123", website: "john.com", company: "Acme", city: "NYC" }];
      vi.mocked(userService.getUsers).mockReturnValue(mockUsers);

      mockReq.query = {};
      getUsers(mockReq as Request, mockRes as Response);

      expect(userService.getUsers).toHaveBeenCalledWith(
        undefined, undefined, undefined, undefined, undefined, undefined,
        undefined, undefined, undefined, undefined, undefined, undefined
      );
      expect(jsonMock).toHaveBeenCalledWith(mockUsers);
    });

    it("should pass query parameters to service", () => {
      const mockUsers: User[] = [];
      vi.mocked(userService.getUsers).mockReturnValue(mockUsers);

      mockReq.query = { name: "John", page: "1", limit: "10" };
      getUsers(mockReq as Request, mockRes as Response);

      expect(userService.getUsers).toHaveBeenCalledWith(
        "John", undefined, undefined, undefined, undefined, undefined,
        undefined, undefined, undefined, "1", "10", undefined
      );
    });
  });

  describe("getUserById", () => {
    it("should return user from service", () => {
      const mockUser: User = { id: 1, name: "John", email: "john@example.com", phone: "123", website: "john.com", company: "Acme", city: "NYC" };
      vi.mocked(userService.getUserById).mockReturnValue(mockUser);

      mockReq.params = { id: "1" };
      getUserById(mockReq as Request, mockRes as Response);

      expect(userService.getUserById).toHaveBeenCalledWith(1);
      expect(jsonMock).toHaveBeenCalledWith(mockUser);
    });
  });

  describe("createUser", () => {
    it("should create user and return 201", () => {
      const mockUser: User = { id: 1, name: "John", email: "john@example.com", phone: "123", website: "john.com", company: "Acme", city: "NYC" };
      vi.mocked(userService.createUser).mockReturnValue(mockUser);

      mockReq.body = { name: "John", email: "john@example.com", phone: "123", website: "john.com", company: "Acme", city: "NYC" };
      createUser(mockReq as Request, mockRes as Response);

      expect(userService.createUser).toHaveBeenCalledWith(
        "John", "john@example.com", "123", "john.com", "Acme", "NYC"
      );
      expect(statusMock).toHaveBeenCalledWith(201);
      expect(jsonMock).toHaveBeenCalledWith(mockUser);
    });
  });

  describe("updateUser", () => {
    it("should update user and return result", () => {
      const mockUser: User = { id: 1, name: "John Updated", email: "john@example.com", phone: "123", website: "john.com", company: "Acme", city: "NYC" };
      vi.mocked(userService.updateUser).mockReturnValue(mockUser);

      mockReq.params = { id: "1" };
      mockReq.body = { name: "John Updated" };
      updateUser(mockReq as Request, mockRes as Response);

      expect(userService.updateUser).toHaveBeenCalledWith(
        1, "John Updated", undefined, undefined, undefined, undefined, undefined
      );
      expect(jsonMock).toHaveBeenCalledWith(mockUser);
    });
  });

  describe("replaceUser", () => {
    it("should replace user and return result", () => {
      const mockUser: User = { id: 1, name: "Replaced", email: "replaced@example.com", phone: "123", website: "replaced.com", company: "NewCo", city: "Boston" };
      vi.mocked(userService.replaceUser).mockReturnValue(mockUser);

      mockReq.params = { id: "1" };
      mockReq.body = { name: "Replaced", email: "replaced@example.com", phone: "123", website: "replaced.com", company: "NewCo", city: "Boston" };
      replaceUser(mockReq as Request, mockRes as Response);

      expect(userService.replaceUser).toHaveBeenCalledWith(
        1, "Replaced", "replaced@example.com", "123", "replaced.com", "NewCo", "Boston"
      );
      expect(jsonMock).toHaveBeenCalledWith(mockUser);
    });
  });

  describe("deleteUser", () => {
    it("should delete user and return 204", () => {
      vi.mocked(userService.deleteUser).mockImplementation(() => {});

      mockReq.params = { id: "1" };
      deleteUser(mockReq as Request, mockRes as Response);

      expect(userService.deleteUser).toHaveBeenCalledWith(1);
      expect(statusMock).toHaveBeenCalledWith(204);
      expect(mockRes.send).toHaveBeenCalled();
    });
  });
});
