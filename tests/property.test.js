const prisma = require("../src/config/prismaClient");
const redisClient = require("../src/utils/redis");

const {
    createProperty,
    getAllProperties,
    updatePropertyById
} = require("../src/services/propertyService");

jest.mock("../src/config/prismaClient", () => ({
    user: {
        findUnique: jest.fn()
    },
    property: {
        create: jest.fn(),
        findUnique: jest.fn(),
        findMany: jest.fn(),
        update: jest.fn(),
        delete: jest.fn()
    }
}));

jest.mock("../src/utils/redis", () => ({
    get: jest.fn(),
    set: jest.fn(),
    del: jest.fn()
}));

describe("Property Service", () => {

    // 1. Invalid owner ID
    test("should reject property creation with invalid owner id", async () => {

        await expect(
            createProperty({
                title: "Luxury Apartment"
            }, "abc")
        ).rejects.toThrow("Invalid owner id.");

        expect(prisma.user.findUnique).not.toHaveBeenCalled();
    });


    // 2. Owner does not exist
    test("should reject property creation when owner does not exist", async () => {

        prisma.user.findUnique.mockResolvedValue(null);

        await expect(
            createProperty({
                title: "Luxury Apartment"
            }, 10)
        ).rejects.toThrow("Owner not found.");

        expect(prisma.property.create).not.toHaveBeenCalled();
    });


    // 3. Unauthorized property update
    test("should reject property update by unauthorized user", async () => {

        prisma.property.findUnique.mockResolvedValue({
            id: 10,
            ownerId: 5
        });

        const user = {
            id: 7,
            role: "GUEST"
        };

        await expect(
            updatePropertyById(
                10,
                user,
                {
                    title: "Updated Apartment"
                }
            )
        ).rejects.toThrow(
            "You are not authorized to update this property."
        );

        expect(prisma.property.update).not.toHaveBeenCalled();
    });


    // 4. Cache HIT
    test("should return cached properties when cache exists", async () => {

        const cachedProperties = [
            {
                id: 1,
                title: "Luxury Apartment"
            }
        ];

        redisClient.get.mockResolvedValue(
            JSON.stringify(cachedProperties)
        );

        const result = await getAllProperties();

        expect(redisClient.get).toHaveBeenCalledWith(
            "properties"
        );

        expect(prisma.property.findMany).not.toHaveBeenCalled();

        expect(result).toEqual(cachedProperties);
    });


    // 5. Cache MISS
    test("should fetch properties from database when cache is empty", async () => {

        redisClient.get.mockResolvedValue(null);

        const properties = [
            {
                id: 1,
                title: "Luxury Apartment"
            }
        ];

        prisma.property.findMany.mockResolvedValue(properties);

        const result = await getAllProperties();

        expect(prisma.property.findMany).toHaveBeenCalled();

        expect(redisClient.set).toHaveBeenCalledWith(
            "properties",
            JSON.stringify(properties),
            {
                EX: 300
            }
        );

        expect(result).toEqual(properties);
    });

});