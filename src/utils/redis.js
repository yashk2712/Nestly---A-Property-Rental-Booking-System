const { createClient } = require("redis");
const redisClient = createClient({
    socket : {
        host : process.env.REDIS_HOST,
        port : Number(process.env.REDIS_PORT)
    }
});     // creating the Redis client

redisClient.on("error", (err) => {
    console.error(err);
});    // if Redis client fails, Node shouldn't crash

module.exports = redisClient;