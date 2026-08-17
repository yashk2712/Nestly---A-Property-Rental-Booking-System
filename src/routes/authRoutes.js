const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

/**
 * @swagger
 * /user/login:
 *   post:
 *     summary: Login user
 *     security: []
 *     responses:
 *       200:
 *         description: Login successful
 */
router.post("/login",authController.loginUser);
module.exports = router;