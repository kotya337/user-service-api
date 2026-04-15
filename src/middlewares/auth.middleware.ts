import { UserRole } from "@prisma/client";
import { NextFunction, Request, Response } from "express";

import { HttpError } from "../utils/http-error";
import { verifyToken } from "../utils/jwt";

export const authMiddleware = (req: Request, _res: Response, next: NextFunction): void => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new HttpError(401, "Требуется авторизация");
    }

    const token = authHeader.replace("Bearer ", "").trim();
    const payload = verifyToken(token);
    req.user = payload;
    next();
  } catch {
    next(new HttpError(401, "Недействительный токен"));
  }
};

export const requireRole = (roles: UserRole[]) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      return next(new HttpError(401, "Требуется авторизация"));
    }
    if (!roles.includes(req.user.role)) {
      return next(new HttpError(403, "Недостаточно прав"));
    }
    return next();
  };
};

export const requireAdminOrSelfByParamId = (paramName: string) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      return next(new HttpError(401, "Требуется авторизация"));
    }

    const targetId = req.params[paramName];
    const isAdmin = req.user.role === UserRole.admin;
    const isSelf = req.user.userId === targetId;

    if (!isAdmin && !isSelf) {
      return next(new HttpError(403, "Недостаточно прав"));
    }

    return next();
  };
};
