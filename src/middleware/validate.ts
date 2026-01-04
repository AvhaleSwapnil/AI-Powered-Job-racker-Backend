import { validationResult } from "express-validator";
import type { NextFunction, Request, Response } from "express";

export const validate = (req: Request, res: Response, next: NextFunction) => {
  const validateResult = validationResult(req);
  if (!validateResult.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation Error",
      errors: validateResult.array().map((error) => ({
        field: error.type === "field" ? error.path : error.type,
        message: error.msg,
      })),
    });
  }
  next();
};
