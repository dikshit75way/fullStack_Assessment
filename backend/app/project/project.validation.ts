import { body } from "express-validator";

export const createProjectValidation = [
  body("title").notEmpty().withMessage("Title is required").trim(),
  body("description").notEmpty().withMessage("Description is required").trim(),
  body("price")
    .isNumeric()
    .withMessage("Price must be a number")
    .custom((value) => value >= 0)
    .withMessage("Price cannot be negative"),
  body("modules")
    .optional()
    .isArray()
    .withMessage("Modules must be an array"),
];
