import { NextFunction, Request, Response } from "express";

import { HttpError } from "../utils/http-error";

export const notFoundMiddleware = (_req: Request, _res: Response, next: NextFunction): void => {
  next(new HttpError(404, "Маршрут не найден"));
};

export const errorMiddleware = (
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  if (error instanceof HttpError) {
    res.status(error.statusCode).json({ message: error.message });
    return;
  }

  res.status(500).json({ message: "Внутренняя ошибка сервера" });
};
