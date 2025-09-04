import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js";
import { validate } from "../middlewares/validateMiddleware.js";
import { body } from "express-validator";

const router = express.Router();

// Registro
router.post(
    "/register",
    [
        body("name").notEmpty().withMessage("Name is required"),
        body("email").isEmail().withMessage("Valid email required"),
        body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
    ],
    validate,
    registerUser
);

// Login
router.post(
    "/login",
    [
        body("email").isEmail().withMessage("Valid email required"),
        body("password").notEmpty().withMessage("Password is required"),
    ],
    validate,
    loginUser
);

export default router;
