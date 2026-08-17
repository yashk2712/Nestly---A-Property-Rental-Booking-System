const express = require("express");
const router = express.Router();
const favoriteController = require("../controllers/favoriteController");
const { authorizeRoles } = require("../middlewares/authorization");
const {authenticate} = require("../middlewares/authMiddleware");
const { validate } = require("../middlewares/validationMiddleware");
const { createFavoriteSchema } = require("../validations/favoriteValidation");

router.post("/",authorizeRoles("HOST","GUEST"),validate(createFavoriteSchema),favoriteController.createFavorite);
router.get("/",authorizeRoles("HOST","GUEST"),favoriteController.getMyFavorites);
router.delete("/favorites/property/:propertyId",authorizeRoles("HOST","GUEST"),favoriteController.deleteFavoriteById);

module.exports = router;