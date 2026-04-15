import { body } from "express-validator";

export const registerValidator = [
  body("fullName")
    .trim()
    .notEmpty()
    .withMessage("Поле ФИО обязательно")
    .isLength({ min: 3, max: 120 })
    .withMessage("ФИО должно быть от 3 до 120 символов"),
  body("birthDate")
    .notEmpty()
    .withMessage("Дата рождения обязательна")
    .isISO8601()
    .withMessage("Дата рождения должна быть в формате ISO 8601"),
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email обязателен")
    .isEmail()
    .withMessage("Некорректный email")
    .normalizeEmail(),
  body("password")
    .notEmpty()
    .withMessage("Пароль обязателен")
    .isLength({ min: 6, max: 64 })
    .withMessage("Пароль должен быть от 6 до 64 символов"),
  body("role")
    .optional()
    .isIn(["admin", "user"])
    .withMessage("Роль должна быть admin или user")
];

export const loginValidator = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email обязателен")
    .isEmail()
    .withMessage("Некорректный email")
    .normalizeEmail(),
  body("password").notEmpty().withMessage("Пароль обязателен")
];
