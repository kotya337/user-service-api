import { Router } from "express";

import { AuthController } from "../controllers/auth.controller";
import { validateRequest } from "../middlewares/validate.middleware";
import { loginValidator, registerValidator } from "../validators/auth.validator";

export const createAuthRouter = (authController: AuthController): Router => {
  const router = Router();

  router.post("/register", registerValidator, validateRequest, authController.register);
  router.post("/login", loginValidator, validateRequest, authController.login);

  return router;
};
