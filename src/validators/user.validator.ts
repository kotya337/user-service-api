import { param } from "express-validator";

export const userIdParamValidator = [
  param("id")
    .trim()
    .notEmpty()
    .withMessage("Идентификатор пользователя обязателен")
    .isLength({ min: 10 })
    .withMessage("Некорректный идентификатор пользователя")
];
