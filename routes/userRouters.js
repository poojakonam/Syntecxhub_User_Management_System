
const express = require("express");

const router = express.Router();

const {
    registerUser,
    loginUser,
    getUsers,
    getUserById,
    updateUser,
    deleteUser
} = require("../controllers/userController");

const { protect } = require("../middleware/authMiddleware");

// Registration and Login
router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected CRUD operations
router.get("/", protect, getUsers);
router.get("/:id", protect, getUserById);
router.put("/:id", protect, updateUser);
router.delete("/:id", protect, deleteUser);

module.exports = router;
