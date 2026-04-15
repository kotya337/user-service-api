import express from "express";

import { AuthController } from "./controllers/auth.controller";
import { UserController } from "./controllers/user.controller";
import { errorMiddleware, notFoundMiddleware } from "./middlewares/error.middleware";
import { UserRepository } from "./repositories/user.repository";
import { createAuthRouter } from "./routes/auth.routes";
import { createUserRouter } from "./routes/user.routes";
import { AuthService } from "./services/auth.service";
import { UserService } from "./services/user.service";

const userRepository = new UserRepository();
const authService = new AuthService(userRepository);
const userService = new UserService(userRepository);
const authController = new AuthController(authService);
const userController = new UserController(userService);

export const app = express();

app.use(express.json());
app.get("/health", (_req, res) => res.status(200).json({ message: "Сервис работает" }));
app.use("/auth", createAuthRouter(authController));
app.use("/users", createUserRouter(userController));

app.use(notFoundMiddleware);
app.use(errorMiddleware);
