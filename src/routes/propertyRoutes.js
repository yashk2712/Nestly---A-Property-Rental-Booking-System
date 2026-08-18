const express = require("express");
const router = express.Router();
const propertyController = require("../controllers/propertyController");
const { authenticate } = require("../middlewares/authMiddleware");
const { authorizeRoles } = require("../middlewares/authorization");
const { validate } = require("../middlewares/validationMiddleware");
const {
    createPropertySchema,
    updatePropertySchema
} = require("../validations/propertyValidation");
const upload = require("../middlewares/uploadMiddleware");

/**
 * @swagger
 * /property:
 *   post:
 *     tags:
 *       - Properties
 *     summary: Create a new property
 *     description: Creates a new property. Only authenticated users with the HOST role can create properties. An optional property image can be uploaded.
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             allOf:
 *               - $ref: '#/components/schemas/PropertyInput'
 *               - type: object
 *                 properties:
 *                   image:
 *                     type: string
 *                     format: binary
 *                     description: Property image (JPG, PNG, or WebP, maximum 5MB)
 *     responses:
 *       201:
 *         description: Property created successfully
 *       400:
 *         description: Invalid property data
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Only HOST users can create properties
 */
router.post(
    "/",
    authenticate,
    authorizeRoles("HOST"),
    upload.single("image"),
    validate(createPropertySchema),
    propertyController.createProperty
);

/**
 * @swagger
 * /property:
 *   get:
 *     tags:
 *       - Properties
 *     summary: Get all properties
 *     description: Retrieves a list of available properties.
 *     security: []
 *     responses:
 *       200:
 *         description: Successfully retrieved properties
 *       500:
 *         description: Server error
 */
router.get(
    "/",
    propertyController.getAllProperties
);

/**
 * @swagger
 * /property/{id}:
 *   get:
 *     tags:
 *       - Properties
 *     summary: Get a property by ID
 *     description: Retrieves detailed information about a specific property.
 *     security: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique ID of the property
 *     responses:
 *       200:
 *         description: Property retrieved successfully
 *       404:
 *         description: Property not found
 *       500:
 *         description: Server error
 */
router.get(
    "/:id",
    propertyController.getPropertyById
);

/**
 * @swagger
 * /property/{id}:
 *   patch:
 *     tags:
 *       - Properties
 *     summary: Update a property
 *     description: Updates an existing property. HOST users can update their own properties, while ADMIN users can update properties.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique ID of the property
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Property'
 *     responses:
 *       200:
 *         description: Property updated successfully
 *       400:
 *         description: Invalid property data
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Insufficient permissions
 *       404:
 *         description: Property not found
 */
router.patch(
    "/:id",
    authenticate,
    authorizeRoles("HOST", "ADMIN"),
    validate(updatePropertySchema),
    propertyController.updatePropertyById
);

/**
 * @swagger
 * /property/{id}:
 *   delete:
 *     tags:
 *       - Properties
 *     summary: Delete a property
 *     description: Deletes an existing property. HOST users can delete their own properties, while ADMIN users can delete properties.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique ID of the property
 *     responses:
 *       200:
 *         description: Property deleted successfully
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Insufficient permissions
 *       404:
 *         description: Property not found
 */
router.delete(
    "/:id",
    authenticate,
    authorizeRoles("HOST", "ADMIN"),
    propertyController.deletePropertyById
);

module.exports = router;