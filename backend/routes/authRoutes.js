
const express = require("express");
const router = express.Router();

const { 
    registerUser,
    loginUser,getProfile,updateProfile,
    changePassword
} = require("../controllers/authController");

const protect=require("../middleware/authMiddleware");


router.post("/register", registerUser);
router.post("/login",loginUser);
router.get("/me",protect,getProfile);
router.patch("/me",protect,updateProfile);
router.patch("/change-password",protect,changePassword);

module.exports = router;
