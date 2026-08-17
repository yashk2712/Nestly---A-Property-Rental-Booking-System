const redisClient = require("../utils/redis");

const rateLimiter = async (req, res, next) => {
  const ip = req.ip;
  const key = `rate-limit:${ip}`;
  const limit = 100;

  try {
    const count = await redisClient.incr(key);

    if (count === 1) {
      await redisClient.expire(key, 60);
    }
    if (count > limit) {
      return res.status(429).json({
        success: false,
        message: "Too many requests!",
      });
    }
    next();
  } catch (error) {
    console.log("Rate limiter error : ", error.message);
    next();
  }
};

module.exports = rateLimiter;
