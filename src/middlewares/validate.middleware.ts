import { NextFunction, Request, Response } from "express";
import { validationResult } from "express-validator";

export const validateRequest = (req: Request, res: Response, next: NextFunction): void => {
  const result = validationResult(req);
  if (result.isEmpty()) {
    next();
    return;
  }

  res.status(400).json({
    message: "Ошибка валидации входных данных",
    errors: result.array().map((item) => ({
      field: item.type === "field" ? item.path : "unknown",
      message: item.msg
    }))
  });
};
