# Nestly — Property Rental & Booking System

**A production-oriented REST API for property discovery, bookings, reviews, favorites, and user management.**

[![Node.js](https://img.shields.io/badge/Node.js-v22-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-v5.2-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-v16-336791?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Prisma](https://img.shields.io/badge/Prisma-v6.19-2D3748?logo=prisma&logoColor=white)](https://www.prisma.io/)
[![Redis](https://img.shields.io/badge/Redis-v7-DC382D?logo=redis&logoColor=white)](https://redis.io/)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)
[![JWT](https://img.shields.io/badge/JWT-Auth-000000?logo=jsonwebtokens&logoColor=white)](https://jwt.io/)
[![Zod](https://img.shields.io/badge/Zod-Validation-3068D6)](https://zod.dev/)
[![Jest](https://img.shields.io/badge/Jest-Testing-C21325?logo=jest&logoColor=white)](https://jestjs.io/)

**[Quick Start](#quick-start)** · **[API Docs](#api-overview)** · **[Architecture](#architecture)** · **[Security](#security)**

---
## Live API: https://nestly-property-rental-booking-system.onrender.com/
## Swagger Docs: https://nestly-property-rental-booking-system.onrender.com/api-docs/

---
## Why Nestly?

Nestly demonstrates practical backend engineering across the full stack: **layered architecture** with clear separation of concerns, **JWT authentication** with role-based access control, **PostgreSQL relational modeling** with Prisma, **Redis caching** and rate limiting, **Zod input validation**, **centralized error handling**, **Swagger API documentation**, **automated testing**, and **Docker containerization**. Each feature is implemented and grounded in actual code, not theory.

---

## Engineering Highlights

This project demonstrates solid backend engineering practices across multiple domains:

| Concept | Implementation |
|---------|-----------------|
| **Layered Architecture** | Routes → Middleware → Controllers → Services → Data Layer (Prisma + Redis) |
| **Authentication** | JWT-based with role-based access control (GUEST, HOST, ADMIN) |
| **Data Validation** | Zod schemas with strong password rules, email validation, date logic |
| **Error Handling** | Centralized error middleware with custom AppError class |
| **Caching Strategy** | Redis for property data (5-min TTL) + cache invalidation on mutations |
| **Rate Limiting** | Redis-backed centralized rate limiter (100 requests/min per IP) |
| **Database Design** | Relational PostgreSQL schema with Prisma ORM, constraints, and migrations |
| **API Documentation** | Swagger/OpenAPI 3.0 with interactive endpoint explorer |
| **Containerization** | Docker + Docker Compose with health checks and persistent volumes |
| **Testing** | Jest unit tests for auth, validation, rate limiting, and email services |
| **Security** | JWT + bcrypt password hashing, Helmet headers, input sanitization |

---

## Project Status

| Component | Status |
|-----------|--------|
| REST API | ✅ Complete |
| Authentication & RBAC | ✅ Complete |
| Database & Migrations | ✅ Complete |
| Redis Caching | ✅ Complete |
| Rate Limiting | ✅ Complete |
| Input Validation | ✅ Complete |
| Docker Compose | ✅ Complete |
| Unit Tests | ✅ Complete |
| Deployment | ✅ Complete  |


## Architecture

**Request Flow**: Routes → Middleware (Auth/Validation/Rate Limit) → Controllers → Services → Database/Cache

```
Client Request
    ↓
[Rate Limiter] ← Redis
    ↓
[JWT Auth Middleware] ← Authorization checks
    ↓
[Input Validation] ← Zod schemas
    ↓
[Controllers]
    ↓
[Services] ← Business logic
    ├→ PostgreSQL (Prisma ORM)
    └→ Redis Cache (properties, rate limits)
    ↓
[Global Error Handler]
    ↓
JSON Response
```

**Design Principle**: Each layer has a single responsibility. Middleware handles cross-cutting concerns, controllers extract request data, services implement business logic, and error handling is centralized.

---

## Core Features

- **Property Management**: CRUD operations with image uploads (JPG/PNG/WebP, 5MB limit)
- **Booking System**: Reservation with booking-clashes management and date validation
- **Reviews & Ratings**: Guest feedback linked to bookings (one review per booking)
- **Favorites**: Bookmark properties with unique user-property constraint
- **User Roles**: GUEST, HOST, ADMIN with granular access control
- **Email Notifications**: Welcome emails on registration (Nodemailer + Gmail)
- **Interactive API Docs**: Swagger UI at `/api-docs` with authentication support

---

## Database Design

**Models**: User, Property, Booking, Review, Payment, Favorite

**Key Relationships & Constraints**:
- User ← (owns) → Property (one-to-many)
- User ← (creates) → Booking (one-to-many)
- Property ← (has) → Booking (one-to-many)
- Booking ← (1:1) → Review (unique `bookingId`)
- Booking ← (1:1) → Payment (unique `bookingId`)
- User ← (favorites) → Property (unique `userId + propertyId` pair)
- **Email uniqueness**: No duplicate user emails
- **Booking validation**: Check-out date must be after check-in date

```
User ──── (1:N) ──── Property
  ├──── (1:N) ──── Booking
  └──── (1:N) ──── Favorite

Property ──── (1:N) ──── Booking
                     ├──── (1:1) ──── Review
                     └──── (1:1) ──── Payment
```
---

## Security

| Feature | Implementation |
|---------|-----------------|
| **Authentication** | JWT with 15-minute expiry; payload contains `{ id, role }` |
| **Password Hashing** | bcrypt with async verification |
| **Authorization** | Role-based middleware checks (GUEST, HOST, ADMIN) |
| **Input Validation** | Zod schemas for all endpoints; strong password requirements |
| **Rate Limiting** | Redis-backed: 100 requests per IP per 60 seconds |
| **HTTP Headers** | Helmet middleware for security headers |
| **Error Handling** | Centralized middleware; never exposes stack traces in responses |
| **File Uploads** | MIME type validation; file size limit (5MB) |

---

## Redis & Caching

Redis is used for two critical purposes:

1. **Property Data Cache**: All properties cached for 5 minutes (TTL: 300 seconds). Cache invalidated on create, update, or delete operations. Reduces repeated database queries for frequently browsed listings.

2. **Rate Limiting**: Tracks request count per IP address (100 requests/60 seconds). Prevents abuse and API misuse without requiring external services.

### Implementation

- **Properties Caching**: All properties are cached for 5 minutes after initial database fetch
- **Cache Invalidation**: Cache is cleared on property create, update, or delete
- **Rate Limiter**: Redis tracks request count per IP address (60-second window)

### Configuration

```javascript
// Cache key: "properties"
// TTL: 300 seconds (5 minutes)
// Rate limit: 100 requests per IP per 60 seconds
```
---

## API Overview

| Module | Example Operations | Authentication |
|--------|-------------------|-----------------|
| **Authentication** | Login | Public |
| **Users** | Register, profile, management | Public / Auth / Admin |
| **Properties** | CRUD, browse, filter | Public (read) / Host (write) |
| **Bookings** | Create, retrieve, cancel | Auth (Guest/Host/Admin) |
| **Reviews** | Create, update, delete | Guest / Admin |
| **Favorites** | Add, remove, list | Guest / Host |

**Full API documentation**: `GET http://localhost:3000/api-docs` (Swagger UI)

---

### Services
- **PostgreSQL 16**: Database with persistent volume
- **Redis 7**: Cache and rate limiter
- **API**: Node.js backend (port 3000)

### Quick Start
```bash
docker compose up --build
```

**Services Running**:
- API: `http://localhost:3000`
- Swagger Docs: `http://localhost:3000/api-docs`
- PostgreSQL: `localhost:5432` (health-checked)
- Redis: `localhost:6379`

**Build Process**: Dockerfile generates Prisma client, applies migrations, and starts the server.
--

## Tech Stack

| Layer | Technologies |
|-------|--------------|
| **Runtime** | Node.js v22 |
| **Framework** | Express.js v5.2 |
| **Database** | PostgreSQL 16 + Prisma ORM |
| **Cache & Rate Limiting** | Redis 7 |
| **Authentication** | JWT (jsonwebtoken) + bcrypt |
| **Validation** | Zod |
| **File Upload** | Multer |
| **API Documentation** | Swagger JSDoc + Swagger UI |
| **Email** | Nodemailer (Gmail SMTP) |
| **Security** | Helmet |
| **Logging** | Morgan |
| **Testing** | Jest |
| **Container** | Docker + Docker Compose |

## Architecture & Project Structure

```
Nestly/
├── src/
│   ├── app.js                      # Express app setup, middleware configuration
│   ├── server.js                   # Server entry point, Redis connection
│   ├── config/
│   │   └── prismaClient.js         # Prisma client initialization
│   ├── routes/                     # Route definitions
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── propertyRoutes.js
│   │   ├── bookingRoutes.js
│   │   ├── reviewRoutes.js
│   │   └── favoriteRoutes.js
│   ├── controllers/                # Request handlers
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── propertyController.js
│   │   ├── bookingController.js
│   │   ├── reviewController.js
│   │   └── favoriteController.js
│   ├── services/                   # Business logic layer
│   │   ├── authService.js
│   │   ├── userService.js
│   │   ├── propertyService.js
│   │   ├── bookingService.js
│   │   ├── reviewService.js
│   │   └── favoriteService.js
│   ├── middlewares/                # Express middlewares
│   │   ├── authMiddleware.js       # JWT verification
│   │   ├── authorization.js        # Role-based access control
│   │   ├── validationMiddleware.js # Zod schema validation
│   │   ├── rateLimiter.js          # Redis-backed rate limiting
│   │   └── uploadMiddleware.js     # Multer file upload configuration
│   ├── validations/                # Zod validation schemas
│   │   ├── userValidation.js
│   │   ├── propertyValidation.js
│   │   ├── bookingValidation.js
│   │   ├── reviewValidation.js
│   │   └── favoriteValidation.js
│   ├── errors/                     # Error handling
│   │   ├── AppError.js             # Custom error class
│   │   └── errorHandler.js         # Global error middleware
│   ├── utils/
│   │   ├── asyncHandler.js         # Async error wrapper for controllers
│   │   ├── redis.js                # Redis client initialization
│   │   ├── mailer.js               # Email service setup
│   │   └── swagger.js              # Swagger configuration
│   └── generated/
│       └── prisma/                 # Auto-generated Prisma types
├── prisma/
│   ├── schema.prisma               # Database schema
│   └── migrations/                 # Database migrations
├── tests/                          # Jest unit tests
├── uploads/properties/             # Uploaded property images
├── docker-compose.yml              # Multi-container orchestration
├── Dockerfile                      # Container image definition
└── package.json                    # Dependencies and scripts
```

### Data Flow

**Request → Middleware (Auth/Validation/Rate Limit) → Controller → Service → Database/Cache → Response**

---

## Authentication & Authorization

### JWT Authentication

Protected endpoints require a Bearer token in the `Authorization` header:

```
Authorization: Bearer <your_jwt_token>
```

**Token Details:**
- Payload: `{ id: userId, role: userRole }`
- Expiry: 15 minutes
- Secret: `JWT_SECRET` environment variable

### Role-Based Access Control (RBAC)

| Role | Permissions |
|------|-----------|
| **GUEST** | Browse properties, create bookings, write reviews, manage favorites |
| **HOST** | Create/manage own properties, view bookings, manage favorites |
| **ADMIN** | Full access to all resources |

### Public Endpoints

- `POST /auth/login` - User login
- `POST /users/register` - User registration
- `GET /property` - Browse all properties
- `GET /property/:id` - View property details
- `GET /review` - View all reviews (not booking-specific)

## Input Validation & Error Handling

### Validation Schema (Zod)

All request payloads are validated against Zod schemas before reaching services:

| Endpoint | Validation |
|----------|-----------|
| User Registration | Email format, strong password (8+ chars, uppercase, lowercase, digit, special char), phone format with country code |
| Property Creation | Title, description, pricing, location required |
| Booking | Property ID, check-in/check-out dates, guest count, date logic validation |
| Review | Booking ID, rating, optional comment |
| Favorite | Property ID, user authorization |

### Error Handling Pattern

```javascript
// Service throws AppError with statusCode
throw new AppError(404, "Resource not found");

// Global error handler sends JSON response
{
  "success": false,
  "message": "Resource not found"
}
```

**Status Codes Used:**
- `400` - Validation error, invalid input
- `401` - Unauthenticated (missing/invalid token)
- `403` - Unauthorized (insufficient permissions)
- `404` - Resource not found
- `429` - Rate limit exceeded
- `500` - Server error

## API Documentation

### Swagger/OpenAPI

Interactive API documentation is available at:

```
http://localhost:3000/api-docs
```

**Features:**
- Full endpoint documentation
- Request/response schemas
- Bearer authentication integration
- Try-it-out functionality (requires valid JWT token)

### API Endpoint Categories

#### Authentication (Public)
```
POST   /auth/login
```

#### User Management
```
POST   /users/register              (Public)
GET    /users                       (ADMIN)
GET    /users/me                    (Authenticated)
GET    /users/:id                   (ADMIN)
PATCH  /users/:id                   (Authenticated)
DELETE /users/:id                   (Authenticated)
```

#### Property Management
```
GET    /property                    (Public)
POST   /property                    (HOST only)
GET    /property/:id                (Public)
PATCH  /property/:id                (HOST/ADMIN)
DELETE /property/:id                (HOST/ADMIN)
```

#### Bookings
```
POST   /bookings                    (HOST/GUEST)
GET    /bookings                    (HOST/GUEST/ADMIN)
GET    /bookings/:id                (HOST/GUEST/ADMIN)
DELETE /bookings/:id                (GUEST/ADMIN - cancel)
```

#### Reviews
```
POST   /review                      (GUEST only)
GET    /review                      (Public)
GET    /review/:id                  (Public)
PATCH  /review/:id                  (GUEST/ADMIN)
DELETE /review/:id                  (Public)
```

#### Favorites
```
POST   /favorites                   (HOST/GUEST)
GET    /favorites                   (HOST/GUEST - my favorites)
DELETE /favorites/property/:propertyId (HOST/GUEST)
```

#### Static Files
```
GET    /uploads/properties/*        (Property images)
GET    /api-docs                    (Swagger documentation)
```

## Docker & Containerization

### Services Defined

| Service | Image | Port | Purpose |
|---------|-------|------|---------|
| **postgres** | postgres:16 | 5432 | Database server |
| **redis** | redis:7 | 6379 | Cache & rate limiting |
| **api** | Built from Dockerfile | 3000 | Node.js application |

### Quick Start with Docker Compose

**Prerequisites:**
- Docker and Docker Compose installed
- `.env` file with required environment variables

**Start all services:**

```bash
docker compose up --build
```

**Stop services:**

```bash
docker compose down
```

**Access the API:**

```
http://localhost:3000
```

**Database runs on:**

```
postgresql://nestly:nestly_password@localhost:5432/nestly
```

**Redis runs on:**

```
localhost:6379
```

### Build Details

**Dockerfile:**
- Base: Node.js 22
- Install dependencies with `npm ci`
- Generate Prisma client: `npx prisma generate`
- Run migrations on startup
- Expose port 3000

**Docker Compose:**
- PostgreSQL health check (waits for DB to be ready)
- Redis auto-starts
- API depends on healthy PostgreSQL
- Volumes persist database data

## Environment Variables

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL=postgresql://nestly:nestly_password@localhost:5432/nestly

# Server
PORT=3000

# JWT
JWT_SECRET=your_secure_jwt_secret_key

# Email (Gmail SMTP)
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_app_password

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
```

### Variable Details

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://user:pass@host:port/db` |
| `PORT` | Server port | `3000` |
| `JWT_SECRET` | Secret key for signing JWTs | Must be strong and unique |
| `EMAIL_USER` | Gmail address for sending emails | `your-email@gmail.com` |
| `EMAIL_PASS` | Gmail app-specific password | See Gmail Account Security settings |
| `REDIS_HOST` | Redis server hostname | `localhost` or service name |
| `REDIS_PORT` | Redis server port | `6379` |

### Important Security Notes

⚠️ **Never commit `.env` file to version control.** The `.gitignore` file already excludes it.

To use Gmail for email notifications:
1. Enable 2-factor authentication on your Gmail account
2. Generate an app-specific password
3. Use the app password in `EMAIL_PASS` (not your Gmail password)

## Local Development Setup

### Prerequisites

- Node.js v22+
- PostgreSQL 16+
- Redis 7+ (required for the complete application)

### Installation

1. **Clone and install:**

```bash
git clone <repository-url>
cd nestly
npm install
```

2. **Set up environment:**

```bash
cp .env.example .env
# Edit .env with your configuration
```

3. **Database setup:**

```bash
npx prisma migrate deploy      # Apply all migrations
npx prisma db seed             # (Optional) Seed with sample data
```

4. **Start development server:**

```bash
npm run dev
```

Server runs at `http://localhost:3000`

### Available Scripts

```bash
npm start                    # Production: Start server
npm run dev                  # Development: Start with hot reload (nodemon)
npm test                     # Run Jest unit tests
npm run db:deploy            # Apply Prisma migrations
```

### Database Migrations

View all migrations:

```bash
ls prisma/migrations/
```

Create a new migration after schema changes:

```bash
npx prisma migrate dev --name description_of_change
```

## Testing

### Test Coverage

Unit tests are included for:

- **Authentication** (`tests/auth.test.js`) - Login flow, JWT verification, invalid credentials
- **Bookings** (`tests/booking.test.js`) - Booking creation and validation
- **Emails** (`tests/email.test.js`) - Welcome email generation
- **Favorites** (`tests/favorite.test.js`) - Favorite CRUD operations
- **Properties** (`tests/property.test.js`) - Property management
- **Rate Limiting** (`tests/rateLimiter.test.js`) - Rate limit enforcement
- **Reviews** (`tests/review.test.js`) - Review creation and management

### Run Tests

```bash
npm test                     # Run all tests
npm test -- --coverage       # Generate coverage report
npm test -- <test-file>      # Run specific test file
```

### Testing Pattern

Tests use Jest with mocked dependencies:

```javascript
jest.mock("../src/config/prismaClient");
jest.mock("bcrypt");
jest.mock("jsonwebtoken");

describe("Feature", () => {
  test("should handle success case", async () => {
    // Test implementation
  });
});
```

## Deployment Status

- ✅ **REST API**: Fully functional and tested
- ✅ **Docker Compose**: Complete with PostgreSQL, Redis, and API services
- ✅ **Development Environment**: Ready for local deployment
- 🚧 **Render Deployment**: Successfully completed

The application is containerized and structured for deployment to Render or similar cloud platforms.

## Future Improvements

- [ ] **AWS S3 Integration**: Move property image storage to S3
- [ ] **Email Queue**: Implement background job queue for email sending (Bull, RabbitMQ)
- [ ] **Advanced Search**: Elasticsearch integration for property search
- [ ] **Notification System**: Real-time notifications (Socket.io)
- [ ] **Payment Integration**: Stripe/Razorpay webhook handling
- [ ] **API Versioning**: Implement v1, v2 endpoint versioning
- [ ] **Database Optimization**: Add strategic indexes for heavy queries
- [ ] **Monitoring**: Integrate Application Performance Monitoring (New Relic, DataDog)
- [ ] **GraphQL**: Add GraphQL endpoint alongside REST API
- [ ] **Documentation**: OpenAPI schema export for SDK generation
- [ ] **Load Testing**: Performance benchmarking and optimization
- [ ] **Request Logging**: Centralized logging system (Winston, ELK)

## Author

**Yash Kulkarni**

---

## License

ISC

---

## Project Metadata

- **Name**: Nestly
- **Version**: 1.0.0
- **Repository**: GitHub
- **Type**: CommonJS (Node.js backend)
- **Main Entry**: `src/server.js`
