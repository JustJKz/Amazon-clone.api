const express = require("express");
const router = express.Router();
const controller = require ("../controllers/UsersController");
const auth = require ("../../middlewares/auth")

router.post("/register", controller.login);
router.post("/login", controller.login);
router.post("/logout", controller.logout);
router.post("/profile", auth, controller.profile);
router.post("/profile", auth, controller.updateProfile);

module.exports = router;