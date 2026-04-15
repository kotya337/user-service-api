import { Request, Response, NextFunction } from "express";

import { AuthService } from "../services/auth.service";

export class AuthController {
  constructor(private readonly authService: AuthService) {}

  register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { fullName, birthDate, email, password, role } = req.body;
      const result = await this.authService.register({
        fullName,
        birthDate: new Date(birthDate),
        email,
        password,
        role
      });

      res.status(201).json({
        message: "Регистрация прошла успешно",
        data: result
      });
    } catch (error) {
      next(error);
    }
  };

  login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { email, password } = req.body;
      const result = await this.authService.login({ email, password });
      res.status(200).json({
        message: "Авторизация выполнена успешно",
        data: result
      });
    } catch (error) {
      next(error);
    }
  };
}
