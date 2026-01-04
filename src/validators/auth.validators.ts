import { body } from "express-validator";

export const signupValidator = [
  body("fullName").trim().notEmpty().withMessage("Full name is required"),

  body("email").trim().notEmpty().withMessage("Email is required"),

  body("password")
    .trim()
    .isLength({ min: 6, max: 12 })
    .withMessage("Password must be at least 6 characters long"),
];
