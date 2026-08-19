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
app.get("/", (req,res) => {
    res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Nestly API</title>

    <style>
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }

        body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI",
                         Roboto, Helvetica, Arial, sans-serif;
            background: #fafafa;
            color: #18181b;
            min-height: 100vh;
            display: flex;
            justify-content: center;
            padding: 70px 24px;
        }

        .container {
            width: 100%;
            max-width: 820px;
        }

        /* Header */

        .header {
            margin-bottom: 42px;
        }

        .brand {
            display: flex;
            align-items: center;
            gap: 14px;
            margin-bottom: 12px;
        }

        .logo {
            width: 42px;
            height: 42px;
            border-radius: 10px;
            background: #2563eb;
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 20px;
            font-weight: 700;
        }

        h1 {
            font-size: 36px;
            letter-spacing: -1.2px;
        }

        .subtitle {
            color: #666;
            font-size: 17px;
            line-height: 1.6;
            max-width: 650px;
        }

        /* Status */

        /* Status */

.status {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    margin-top: 18px;
    font-size: 16px;
    font-weight: 600;
    color: 
}

.status-dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: #22c55e;
}


/* Features */

.features {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 34px;
}

.feature {
    border: 1px solid #bfdbfe;
    background: #eff6ff;
    color: #2563eb;
    border-radius: 8px;
    padding: 10px 15px;
    font-size: 15px;
    font-weight: 600;
}


/* Documentation */

.docs {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border: 1px solid #dedede;
    background: white;
    border-radius: 10px;
    padding: 20px 22px;
    text-decoration: none;
    color: inherit;
    transition: border-color 0.2s ease,
                box-shadow 0.2s ease;
    margin-bottom: 38px;
}

.docs:hover {
    border-color: #93c5fd;
    box-shadow: 0 4px 16px rgba(37, 99, 235, 0.08);
}

.docs-title {
    font-size: 17px;
    font-weight: 700;
    color: #2563eb;
    margin-bottom: 4px;
}

.docs-description {
    font-size: 14px;
    color: #777;
}

.arrow {
    font-size: 21px;
    color: #2563eb;
}


/* Footer */

footer {
    margin-top: 55px;
    color: #999;
    font-size: 16px;
}

footer a {
    color: #2563eb;
    text-decoration: none;
    font-weight: bold;
}

footer a:hover {
    color : blue;
    transition : 0.2s;
}
        }
    </style>
</head>

<body>

    <main class="container">

        <section class="header">

            <div class="brand">
                <div class="logo">N</div>
                <h1>Nestly API</h1>
            </div>

            <p class="subtitle">
                A production-oriented REST API for property discovery,
                authentication, and bookings.
            </p>

            <div class="status">
                <span class="status-dot"></span>
                API is LIVE
            </div>

        </section>


        <section class="features">

            <span class="feature">Node.js</span>
            <span class="feature">Express.js</span>
            <span class="feature">PostgreSQL</span>
            <span class="feature">Prisma</span>
            <span class="feature">Redis</span>
            <span class="feature">JWT</span>
            <span class="feature">Docker</span>

        </section>


        <a class="docs" href="/api-docs">

            <div>
                <div class="docs-title">
                    API Documentation
                </div>

                <div class="docs-description">
                    Explore and test the Nestly REST API with Swagger.
                </div>
            </div>

            <div class="arrow">
                →
            </div>

        </a>


        <section class="tech">

            <strong>Nestly</strong> is production-level product built to demonstrate how a real-world backend comes together — combining secure authentication, role-based access control, validation, centralized error handling, Redis caching, rate limiting, relational data modeling, and containerization into a clean, maintainable architecture.
        </section>


        <footer>
           <b>
            <a href="https://github.com/yashk2712/Nestly---A-Property-Rental-Booking-System" target="_blank">
                View source on GitHub
            </a>
            </b>
        </footer>

    </main>

</body>
</html>
    
`
    );
});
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
