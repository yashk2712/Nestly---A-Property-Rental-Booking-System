const prisma = require("../src/config/prismaClient");
const { createBooking } = require("../src/services/bookingService");

jest.mock("../src/config/prismaClient", () => ({
    user: {
        findUnique: jest.fn()
    },
    property: {
        findUnique: jest.fn()
    },
    booking: {
        findFirst: jest.fn(),
        create: jest.fn()
    }
}));

describe("createBooking", () => {

    test("should reject booking when checkout is before checkin", async () => {

        prisma.user.findUnique.mockResolvedValue({
            id: 1
        });

        prisma.property.findUnique.mockResolvedValue({
            id: 10,
            ownerId: 2,
            maxGuests: 4,
            pricePerNight: 5000
        });

        const bookingData = {
            propertyId: 10,
            checkIn: "2026-08-20",
            checkOut: "2026-08-18",
            numberOfGuests: 2
        };

        const user = {
            id: 1
        };

        await expect(
            createBooking(bookingData, user)
        ).rejects.toThrow("Invalid booking information.");
    });

    test("should reject booking when guest count exceeds property capacity", async () => {

    prisma.user.findUnique.mockResolvedValue({
        id: 1
    });

    prisma.property.findUnique.mockResolvedValue({
        id: 10,
        ownerId: 2,
        maxGuests: 4,
        pricePerNight: 5000
    });

    const bookingData = {
        propertyId: 10,
        checkIn: "2026-08-20",
        checkOut: "2026-08-23",
        numberOfGuests: 5
    };

    const user = {
        id: 1
    };

    await expect(
        createBooking(bookingData, user)
    ).rejects.toThrow(
        "Number of guests exceeds property capacity."
    );
});
    
    test("should create a booking successfully", async () => {

    prisma.user.findUnique.mockResolvedValue({
        id: 1
    });

    prisma.property.findUnique.mockResolvedValue({
        id: 10,
        ownerId: 2,
        maxGuests: 4,
        pricePerNight: 5000
    });

    prisma.booking.findFirst.mockResolvedValue(null);

    prisma.booking.create.mockResolvedValue({
        id: 100,
        propertyId: 10,
        userId: 1,
        checkIn: new Date("2026-08-20"),
        checkOut: new Date("2026-08-23"),
        numberOfGuests: 2,
        totalPrice: 15000,
        bookingStatus: "CONFIRMED",
        paymentStatus: "PENDING"
    });

    const bookingData = {
        propertyId: 10,
        checkIn: "2026-08-20",
        checkOut: "2026-08-23",
        numberOfGuests: 2
    };

    const user = {
        id: 1
    };

    const result = await createBooking(bookingData, user);

    expect(result).toBeDefined();
    expect(result.totalPrice).toBe(15000);
    expect(result.bookingStatus).toBe("CONFIRMED");
    expect(result.paymentStatus).toBe("PENDING");

});

    test("should reject booking when property is already reserved", async () => {

    prisma.user.findUnique.mockResolvedValue({
        id: 1
    });

    prisma.property.findUnique.mockResolvedValue({
        id: 10,
        ownerId: 2,
        maxGuests: 4,
        pricePerNight: 5000
    });

    prisma.booking.findFirst.mockResolvedValue({
        id: 99,
        propertyId: 10,
        bookingStatus: "CONFIRMED"
    });

    const bookingData = {
        propertyId: 10,
        checkIn: "2026-08-20",
        checkOut: "2026-08-23",
        numberOfGuests: 2
    };

    const user = {
        id: 1
    };

    await expect(
        createBooking(bookingData, user)
    ).rejects.toThrow(
        "Property is already reserved for the selected dates."
    );
});

    test("should reject booking when user tries to book their own property", async () => {

    prisma.user.findUnique.mockResolvedValue({
        id: 1
    });

    prisma.property.findUnique.mockResolvedValue({
        id: 10,
        ownerId: 1,
        maxGuests: 4,
        pricePerNight: 5000
    });

    const bookingData = {
        propertyId: 10,
        checkIn: "2026-08-20",
        checkOut: "2026-08-23",
        numberOfGuests: 2
    };

    const user = {
        id: 1
    };

    await expect(
        createBooking(bookingData, user)
    ).rejects.toThrow(
        "You can't reserve your own property."
    );
});

});