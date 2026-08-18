const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const { authenticate }  = require("../middlewares/authMiddleware");
const { authorizeRoles } = require("../middlewares/authorization");
const { validate } = require("../middlewares/validationMiddleware");
const { createUserSchema, updateUserSchema } = require("../validations/userValidation");

router.get("/",authenticate,authorizeRoles("ADMIN"),userController.getAllUsers);
router.get("/me",authenticate,authorizeRoles("HOST","GUEST","ADMIN"),userController.getCurrentUser);
router.get("/:id",authenticate,authorizeRoles("ADMIN"),userController.getUserById);
/**
 * @swagger
 * /user/register:
 *   post:
 *     summary: Register a new user
 *     security: []
 *     tags:
 *     - Users
 */
router.post("/register",validate(createUserSchema),userController.createUser);
router.patch("/:id",authenticate,authorizeRoles("HOST","GUEST","ADMIN"),validate(updateUserSchema),userController.updateUserById);
router.delete("/:id",authenticate,authorizeRoles("HOST","GUEST","ADMIN"),userController.deleteUserById);

module.exports = router;