import { Request, Response, NextFunction } from "express";

import { UserService } from "../services/user.service";

export class UserController {
  constructor(private readonly userService: UserService) {}

  getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const user = await this.userService.getById(String(req.params.id));
      res.status(200).json({
        message: "Пользователь найден",
        data: user
      });
    } catch (error) {
      next(error);
    }
  };

  getAll = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const users = await this.userService.getAll();
      res.status(200).json({
        message: "Список пользователей получен",
        data: users
      });
    } catch (error) {
      next(error);
    }
  };

  blockById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const user = await this.userService.blockById(String(req.params.id));
      res.status(200).json({
        message: "Пользователь заблокирован",
        data: user
      });
    } catch (error) {
      next(error);
    }
  };
}
