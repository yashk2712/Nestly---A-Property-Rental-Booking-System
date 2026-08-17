require("dotenv").config();
const app = require("./app");
const redisClient = require("./utils/redis");
const PORT = process.env.PORT;

async function startServer(){
    try {
        await redisClient.connect();
        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        })
    } catch (error) {
        console.log("Error while starting server : "+ error.message);
    }
}

startServer();
