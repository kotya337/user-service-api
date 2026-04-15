import { UserStatus } from "@prisma/client";

import { UserRepository } from "../repositories/user.repository";
import { SafeUser } from "../types/auth";
import { HttpError } from "../utils/http-error";

const toSafeUser = (user: {
  id: string;
  fullName: string;
  birthDate: Date;
  email: string;
  role: "admin" | "user";
  status: "active" | "blocked";
  createdAt: Date;
  updatedAt: Date;
}): SafeUser => ({
  id: user.id,
  fullName: user.fullName,
  birthDate: user.birthDate,
  email: user.email,
  role: user.role,
  status: user.status,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt
});

export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  async getById(id: string): Promise<SafeUser> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new HttpError(404, "Пользователь не найден");
    }

    return toSafeUser(user);
  }

  async getAll(): Promise<SafeUser[]> {
    const users = await this.userRepository.findAll();
    return users.map(toSafeUser);
  }

  async blockById(id: string): Promise<SafeUser> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new HttpError(404, "Пользователь не найден");
    }

    const blockedUser = await this.userRepository.updateStatus(id, UserStatus.blocked);
    return toSafeUser(blockedUser);
  }
}
