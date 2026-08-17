const prisma = require("../src/config/prismaClient");

const {
    createReview
} = require("../src/services/reviewService");

jest.mock("../src/config/prismaClient", () => ({
    booking: {
        findUnique: jest.fn()
    },
    review: {
        findUnique: jest.fn(),
        create: jest.fn()
    }
}));

test("should reject review when booking does not exist", async () => {

    prisma.booking.findUnique.mockResolvedValue(null);

    const reviewData = {
        bookingId: 10,
        rating: 5,
        comment: "Amazing stay!"
    };

    const user = {
        id: 1
    };

    await expect(
        createReview(reviewData, user)
    ).rejects.toThrow("Booking not found.");
});

test("should reject review when user did not make the booking", async () => {

    prisma.booking.findUnique.mockResolvedValue({
        id: 10,
        userId: 2,
        bookingStatus: "COMPLETED"
    });

    const reviewData = {
        bookingId: 10,
        rating: 5,
        comment: "Amazing stay!"
    };

    const user = {
        id: 1
    };

    await expect(
        createReview(reviewData, user)
    ).rejects.toThrow(
        "You are not authorized to create a review."
    );
});

test("should reject review when booking is not completed", async () => {

    prisma.booking.findUnique.mockResolvedValue({
        id: 10,
        userId: 1,
        bookingStatus: "CONFIRMED"
    });

    const reviewData = {
        bookingId: 10,
        rating: 5,
        comment: "Amazing stay!"
    };

    const user = {
        id: 1
    };

    await expect(
        createReview(reviewData, user)
    ).rejects.toThrow(
        "You can only review completed bookings."
    );
});

test("should reject review when booking already has a review", async () => {

    prisma.booking.findUnique.mockResolvedValue({
        id: 10,
        userId: 1,
        bookingStatus: "COMPLETED"
    });

    prisma.review.findUnique.mockResolvedValue({
        id: 50,
        bookingId: 10
    });

    const reviewData = {
        bookingId: 10,
        rating: 5,
        comment: "Amazing stay!"
    };

    const user = {
        id: 1
    };

    await expect(
        createReview(reviewData, user)
    ).rejects.toThrow(
        "Booking has already been reviewed."
    );
});

test("should reject review when rating is outside 1 to 5", async () => {

    prisma.booking.findUnique.mockResolvedValue({
        id: 10,
        userId: 1,
        bookingStatus: "COMPLETED"
    });

    prisma.review.findUnique.mockResolvedValue(null);

    const reviewData = {
        bookingId: 10,
        rating: 6,
        comment: "Amazing stay!"
    };

    const user = {
        id: 1
    };

    await expect(
        createReview(reviewData, user)
    ).rejects.toThrow(
        "Rating must be between 1 and 5."
    );
});
test("should create a review successfully", async () => {

    prisma.booking.findUnique.mockResolvedValue({
        id: 10,
        userId: 1,
        bookingStatus: "COMPLETED"
    });

    prisma.review.findUnique.mockResolvedValue(null);

    prisma.review.create.mockResolvedValue({
        id: 50,
        bookingId: 10,
        rating: 5,
        comment: "Amazing stay!"
    });

    const reviewData = {
        bookingId: 10,
        rating: 5,
        comment: "Amazing stay!"
    };

    const user = {
        id: 1
    };

    const result = await createReview(reviewData, user);

    expect(result).toEqual({
        id: 50,
        bookingId: 10,
        rating: 5,
        comment: "Amazing stay!"
    });

    expect(prisma.review.create).toHaveBeenCalledWith({
        data: reviewData
    });

});