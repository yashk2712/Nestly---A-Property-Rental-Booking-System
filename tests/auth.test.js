const prisma = require("../src/config/prismaClient");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { authenticate } = require("../src/middlewares/authMiddleware");
const { loginUser } = require("../src/services/authService");

jest.mock("../src/config/prismaClient", () => ({
  user: {
    findUnique: jest.fn(),
  },
}));

jest.mock("bcrypt");
jest.mock("jsonwebtoken");
describe("loginUser", () => {
  test("should reject login when user does not exist", async () => {
    prisma.user.findUnique.mockResolvedValue(null);

    const loginData = {
      email: "unknown@gmail.com",
      password: "password123",
    };

    await expect(loginUser(loginData)).rejects.toThrow("Invalid credentials.");

    expect(bcrypt.compare).not.toHaveBeenCalled();
    expect(jwt.sign).not.toHaveBeenCalled();
  });

  test("should reject login when password is incorrect", async () => {
    prisma.user.findUnique.mockResolvedValue({
      id: 1,
      email: "test@gmail.com",
      password: "hashedPassword",
      role: "GUEST",
    });

    bcrypt.compare.mockResolvedValue(false);

    const loginData = {
      email: "test@gmail.com",
      password: "wrongPassword",
    };

    await expect(loginUser(loginData)).rejects.toThrow("Invalid credentials.");

    expect(bcrypt.compare).toHaveBeenCalledWith(
      "wrongPassword",
      "hashedPassword",
    );

    expect(jwt.sign).not.toHaveBeenCalled();
  });

  test("should login successfully and return a JWT token", async () => {
    prisma.user.findUnique.mockResolvedValue({
      id: 1,
      email: "test@gmail.com",
      password: "hashedPassword",
      role: "GUEST",
    });

    bcrypt.compare.mockResolvedValue(true);

    jwt.sign.mockReturnValue("fake-jwt-token");

    const loginData = {
      email: "test@gmail.com",
      password: "correctPassword",
    };

    const result = await loginUser(loginData);

    expect(bcrypt.compare).toHaveBeenCalledWith(
      "correctPassword",
      "hashedPassword",
    );

    expect(jwt.sign).toHaveBeenCalledWith(
      {
        id: 1,
        role: "GUEST",
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "15m",
      },
    );

    expect(result).toEqual({
      token: "fake-jwt-token",
    });
  });

  describe("authenticate middleware", () => {
    test("should reject request when authorization header is missing", () => {
      const req = {
        headers: {},
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      const next = jest.fn();

      authenticate(req, res, next);

      expect(res.status).toHaveBeenCalledWith(401);

      expect(res.json).toHaveBeenCalledWith({
        success: false,
        message: "user unauthenticated.",
      });

      expect(next).not.toHaveBeenCalled();
    });

    test("should reject request when JWT is invalid", () => {
      jwt.verify.mockImplementation(() => {
        throw new Error("Invalid token");
      });

      const req = {
        headers: {
          authorization: "Bearer invalid-token",
        },
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      const next = jest.fn();

      authenticate(req, res, next);

      expect(jwt.verify).toHaveBeenCalledWith(
        "invalid-token",
        process.env.JWT_SECRET,
      );

      expect(res.status).toHaveBeenCalledWith(401);

      expect(res.json).toHaveBeenCalledWith({
        success: false,
        message: "Invalid token",
      });

      expect(next).not.toHaveBeenCalled();
    });

    test("should authenticate user with a valid JWT", () => {
      jwt.verify.mockReturnValue({
        id: 1,
        role: "GUEST",
      });

      const req = {
        headers: {
          authorization: "Bearer valid-token",
        },
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      const next = jest.fn();

      authenticate(req, res, next);

      expect(jwt.verify).toHaveBeenCalledWith(
        "valid-token",
        process.env.JWT_SECRET,
      );

      expect(req.user).toEqual({
        id: 1,
        role: "GUEST",
      });

      expect(next).toHaveBeenCalled();

      expect(res.status).not.toHaveBeenCalled();
    });

    test("should reject malformed authorization header", () => {
      const req = {
        headers: {
          authorization: "NotBearer some-token",
        },
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      const next = jest.fn();

      authenticate(req, res, next);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(next).not.toHaveBeenCalled();
    });
  });
});
