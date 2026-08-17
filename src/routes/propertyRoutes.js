const express = require("express");
const router = express.Router();
const propertyController = require("../controllers/propertyController");
const { authenticate } = require("../middlewares/authMiddleware");
const { authorizeRoles } = require("../middlewares/authorization");
const { validate } = require("../middlewares/validationMiddleware");
const { createPropertySchema, updatePropertySchema } = require("../validations/propertyValidation");
const upload = require("../middlewares/uploadMiddleware");

/**
 * @swagger
 * /property:
 *   post:
 *     summary: Create a property
 *     security:
 *       - bearerAuth: []
 */

router.post("/",authenticate,authorizeRoles("HOST"),upload.single("image"),validate(createPropertySchema),propertyController.createProperty);
/**
 * @swagger
 * /property:
 *   get:
 *     summary: Get all properties
 *      
 *     responses:
 *       200:
 *         description: Successfully retrieved properties
 */
router.get("/",propertyController.getAllProperties);
router.get("/:id",propertyController.getPropertyById);
router.patch("/:id",authenticate,authorizeRoles("HOST","ADMIN"),validate(updatePropertySchema),propertyController.updatePropertyById);
router.delete("/:id",authenticate,authorizeRoles("HOST","ADMIN"),propertyController.deletePropertyById);

module.exports = router;