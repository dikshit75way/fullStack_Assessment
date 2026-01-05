import { body, param } from "express-validator";

export const addReviewValidation = [
  param("projectId").isMongoId().withMessage("Invalid project ID format"),
  body("rating")
    .isInt({ min: 1, max: 5 })
    .withMessage("Rating must be an integer between 1 and 5"),
  body("comment")
    .notEmpty()
    .withMessage("Comment is required")
    .trim(),
];
