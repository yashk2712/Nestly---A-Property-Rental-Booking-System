const swaggerJSDoc = require("swagger-jsdoc");

const options = {
    definition: {
        openapi: "3.0.0",

        info: {
            title: "Nestly API",
            version: "1.0.0",
            description:
                "REST API for property discovery, user authentication, and property bookings."
        },

        security: [
            {
                bearerAuth: []
            }
        ],

        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT"
                }
            },

            schemas: {
                PropertyInput: {
                    type: "object",
                    required: [
                        "title",
                        "description",
                        "pricePerNight",
                        "bedrooms",
                        "bathrooms",
                        "street",
                        "state",
                        "country",
                        "city",
                        "zipCode",
                        "maxGuests",
                        "propertyType"
                    ],
                    properties: {
                        title: {
                            type: "string",
                            minLength: 3,
                            maxLength: 100,
                            example: "Luxury Villa"
                        },
                        description: {
                            type: "string",
                            maxLength: 50,
                            example: "Beautiful villa near the beach"
                        },
                        pricePerNight: {
                            type: "integer",
                            minimum: 1,
                            example: 4500
                        },
                        bedrooms: {
                            type: "integer",
                            minimum: 1,
                            example: 3
                        },
                        bathrooms: {
                            type: "integer",
                            minimum: 1,
                            example: 2
                        },
                        street: {
                            type: "string",
                            example: "Palm Street"
                        },
                        city: {
                            type: "string",
                            example: "Pune"
                        },
                        state: {
                            type: "string",
                            example: "Maharashtra"
                        },
                        country: {
                            type: "string",
                            example: "India"
                        },
                        zipCode: {
                            type: "string",
                            example: "411001"
                        },
                        maxGuests: {
                            type: "integer",
                            minimum: 1,
                            example: 6
                        },
                        propertyType: {
                            type: "string",
                            enum: [
                                "APARTMENT",
                                "HOUSE",
                                "VILLA",
                                "CITYHOME"
                            ],
                            example: "VILLA"
                        },
                        amenities: {
                            type: "string",
                            example: "WiFi, Parking, Pool"
                        }
                    }
                },

                Property: {
                    type: "object",
                    properties: {
                        id: {
                            type: "integer",
                            example: 1
                        },
                        ownerId: {
                            type: "integer",
                            example: 5
                        },
                        title: {
                            type: "string",
                            example: "Luxury Villa"
                        },
                        description: {
                            type: "string",
                            example: "Beautiful villa near the beach"
                        },
                        pricePerNight: {
                            type: "integer",
                            example: 4500
                        },
                        bedrooms: {
                            type: "integer",
                            example: 3
                        },
                        bathrooms: {
                            type: "integer",
                            example: 2
                        },
                        maxGuests: {
                            type: "integer",
                            example: 6
                        },
                        propertyType: {
                            type: "string",
                            example: "VILLA"
                        },
                        street: {
                            type: "string",
                            example: "Palm Street"
                        },
                        city: {
                            type: "string",
                            example: "Pune"
                        },
                        state: {
                            type: "string",
                            example: "Maharashtra"
                        },
                        country: {
                            type: "string",
                            example: "India"
                        },
                        zipCode: {
                            type: "string",
                            example: "411001"
                        },
                        amenities: {
                            type: "string",
                            nullable: true,
                            example: "WiFi, Parking, Pool"
                        },
                        image: {
                            type: "string",
                            nullable: true,
                            example: "uploads/properties/property-123.webp"
                        },
                        createdAt: {
                            type: "string",
                            format: "date-time"
                        },
                        updatedAt: {
                            type: "string",
                            format: "date-time"
                        }
                    }
                },

                User: {
                    type: "object",
                    properties: {
                        id: {
                            type: "integer",
                            example: 1
                        },
                        firstName: {
                            type: "string",
                            example: "Yash"
                        },
                        lastName: {
                            type: "string",
                            example: "Kulkarni"
                        },
                        email: {
                            type: "string",
                            format: "email",
                            example: "yash@example.com"
                        },
                        role: {
                            type: "string",
                            enum: [
                                "HOST",
                                "GUEST",
                                "ADMIN"
                            ],
                            example: "GUEST"
                        },
                        phoneNumber: {
                            type: "string",
                            nullable: true,
                            example: "+919876543210"
                        },
                        createdAt: {
                            type: "string",
                            format: "date-time"
                        },
                        updatedAt: {
                            type: "string",
                            format: "date-time"
                        }
                    }
                },

                Booking: {
                    type: "object",
                    properties: {
                        id: {
                            type: "integer",
                            example: 1
                        },
                        userId: {
                            type: "integer",
                            example: 5
                        },
                        propertyId: {
                            type: "integer",
                            example: 1
                        },
                        checkIn: {
                            type: "string",
                            format: "date-time",
                            example: "2026-09-10T00:00:00.000Z"
                        },
                        checkOut: {
                            type: "string",
                            format: "date-time",
                            example: "2026-09-14T00:00:00.000Z"
                        },
                        numberOfGuests: {
                            type: "integer",
                            minimum: 1,
                            example: 2
                        },
                        totalPrice: {
                            type: "integer",
                            example: 18000
                        },
                        bookingStatus: {
                            type: "string",
                            example: "CONFIRMED"
                        },
                        paymentStatus: {
                            type: "string",
                            example: "PENDING"
                        },
                        createdAt: {
                            type: "string",
                            format: "date-time"
                        },
                        updatedAt: {
                            type: "string",
                            format: "date-time"
                        }
                    }
                }
            }
        }
    },

    apis: [
        "./src/routes/propertyRoutes.js",
        "./src/routes/userRoutes.js",
        "./src/routes/authRoutes.js",
        "./src/routes/bookingRoutes.js"
    ]
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;