import { Router } from "express";

import { AuthController } from "../controllers/auth.controller";
import { UserController } from "../controllers/user.controller";
import { UserRepository } from "../repositories/user.repository";
import { AuthService } from "../services/auth.service";
import { UserService } from "../services/user.service";
import { createAuthRouter } from "./auth.routes";
import { createUserRouter } from "./user.routes";

export const createRootRouter = (): Router => {
  const rootRouter = Router();
  const userRepository = new UserRepository();
  const authService = new AuthService(userRepository);
  const userService = new UserService(userRepository);
  const authController = new AuthController(authService);
  const userController = new UserController(userService);

  rootRouter.use("/auth", createAuthRouter(authController));
  rootRouter.use("/users", createUserRouter(userController));

  return rootRouter;
};
