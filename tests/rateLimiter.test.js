const redisClient = require("../src/utils/redis");

const rateLimiter = require("../src/middlewares/rateLimiter");

jest.mock("../src/utils/redis", () => ({
    incr: jest.fn(),
    expire: jest.fn()
}));

describe("Rate Limiter Middleware", () => {

    // 1. Request within limit
    test("should allow request when limit is not exceeded", async () => {

        redisClient.incr.mockResolvedValue(50);

        const req = {
            ip: "127.0.0.1"
        };

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };

        const next = jest.fn();

        await rateLimiter(req, res, next);

        expect(redisClient.incr).toHaveBeenCalledWith(
            "rate-limit:127.0.0.1"
        );

        expect(next).toHaveBeenCalled();

        expect(res.status).not.toHaveBeenCalled();
    });


    // 2. Request exceeds limit
    test("should reject request when rate limit is exceeded", async () => {

        redisClient.incr.mockResolvedValue(101);

        const req = {
            ip: "127.0.0.1"
        };

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };

        const next = jest.fn();

        await rateLimiter(req, res, next);

        expect(res.status).toHaveBeenCalledWith(429);

        expect(res.json).toHaveBeenCalledWith({
            success: false,
            message: "Too many requests!"
        });

        expect(next).not.toHaveBeenCalled();
    });


    // 3. First request sets expiry
    test("should set expiry when request count is 1", async () => {

        redisClient.incr.mockResolvedValue(1);

        const req = {
            ip: "127.0.0.1"
        };

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };

        const next = jest.fn();

        await rateLimiter(req, res, next);

        expect(redisClient.expire).toHaveBeenCalledWith(
            "rate-limit:127.0.0.1",
            60
        );

        expect(next).toHaveBeenCalled();
    });

});