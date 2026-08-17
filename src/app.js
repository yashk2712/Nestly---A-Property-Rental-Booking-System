const express = require("express");
const morgan = require("morgan");
const path = require("path");
const helmet = require("helmet");
const userRoutes = require("./routes/userRoutes");
const propertyRoutes = require("./routes/propertyRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const authRoutes = require("./routes/authRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const favoriteRoutes = require("./routes/favoriteRoutes");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./utils/swagger");
const { authenticate } = require("./middlewares/authMiddleware");
const errorHandler = require("./errors/errorHandler");
const rateLimiter = require("./middlewares/rateLimiter");

const app = express();

app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());
app.use(rateLimiter);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/users",userRoutes);
app.use("/auth",authRoutes);
app.use("/property",propertyRoutes);
app.use("/bookings",authenticate,bookingRoutes);
app.use("/review",authenticate,reviewRoutes);
app.use("/favorites",authenticate,favoriteRoutes);
app.use("/uploads",express.static(path.join(__dirname,"../uploads")));

app.use(errorHandler);


module.exports = app;
