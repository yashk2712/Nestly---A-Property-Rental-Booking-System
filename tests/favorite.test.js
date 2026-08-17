const prisma = require("../src/config/prismaClient");

const {
    createFavorite
} = require("../src/services/favoriteService");

jest.mock("../src/config/prismaClient", () => ({
    property: {
        findUnique: jest.fn()
    },
    favorite: {
        findUnique: jest.fn(),
        create: jest.fn()
    }
}));

describe("Favorite Service", () => {

    // 1. Property does not exist
    test("should reject favorite when property does not exist", async () => {

        prisma.property.findUnique.mockResolvedValue(null);

        const user = {
            id: 1
        };

        const favoriteData = {
            propertyId: 10
        };

        await expect(
            createFavorite(user, favoriteData)
        ).rejects.toThrow("Property not found.");

        expect(prisma.favorite.findUnique).not.toHaveBeenCalled();
        expect(prisma.favorite.create).not.toHaveBeenCalled();
    });


    // 2. Property already favorited
    test("should reject favorite when property is already in user's favorites", async () => {

        prisma.property.findUnique.mockResolvedValue({
            id: 10
        });

        prisma.favorite.findUnique.mockResolvedValue({
            id: 50,
            userId: 1,
            propertyId: 10
        });

        const user = {
            id: 1
        };

        const favoriteData = {
            propertyId: 10
        };

        await expect(
            createFavorite(user, favoriteData)
        ).rejects.toThrow(
            "This property is already in your favorites."
        );

        expect(prisma.favorite.create).not.toHaveBeenCalled();
    });


    // 3. Successful favorite
    test("should create a favorite successfully", async () => {

        prisma.property.findUnique.mockResolvedValue({
            id: 10
        });

        prisma.favorite.findUnique.mockResolvedValue(null);

        prisma.favorite.create.mockResolvedValue({
            id: 50,
            userId: 1,
            propertyId: 10
        });

        const user = {
            id: 1
        };

        const favoriteData = {
            propertyId: 10
        };

        const result = await createFavorite(
            user,
            favoriteData
        );

        expect(prisma.favorite.create).toHaveBeenCalledWith({
            data: {
                userId: 1,
                propertyId: 10
            }
        });

        expect(result).toEqual({
            id: 50,
            userId: 1,
            propertyId: 10
        });
    });

});