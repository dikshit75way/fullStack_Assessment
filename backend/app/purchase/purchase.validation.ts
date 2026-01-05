import { param } from "express-validator";

export const buyProjectValidation = [
  param("projectId").isMongoId().withMessage("Invalid project ID format"),
];
