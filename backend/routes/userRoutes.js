const express = require("express");
const {
  getOtherUsers,
  loginUser,
  logout,
  registerUser,
  getMyProfile
} = require("../controllers/userController");
const isAuthenticated = require("../middleware/isAuthenticated");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get(
  "/profile",
  isAuthenticated,
  getMyProfile
);
router.post("/logout", isAuthenticated, logout);
router.get("/users", isAuthenticated, getOtherUsers);

module.exports = router;
