import { UserRole } from "@prisma/client";
import { Router } from "express";

import { UserController } from "../controllers/user.controller";
import {
  authMiddleware,
  requireAdminOrSelfByParamId,
  requireRole
} from "../middlewares/auth.middleware";
import { validateRequest } from "../middlewares/validate.middleware";
import { userIdParamValidator } from "../validators/user.validator";

export const createUserRouter = (userController: UserController): Router => {
  const router = Router();

  router.use(authMiddleware);

  router.get("/:id", userIdParamValidator, validateRequest, requireAdminOrSelfByParamId("id"), userController.getById);
  router.get("/", requireRole([UserRole.admin]), userController.getAll);
  router.patch(
    "/:id/block",
    userIdParamValidator,
    validateRequest,
    requireAdminOrSelfByParamId("id"),
    userController.blockById
  );

  return router;
};
