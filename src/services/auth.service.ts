import { UserRole, UserStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

import { UserRepository } from "../repositories/user.repository";
import { SafeUser } from "../types/auth";
import { HttpError } from "../utils/http-error";
import { signToken } from "../utils/jwt";

type RegisterInput = {
  fullName: string;
  birthDate: Date;
  email: string;
  password: string;
  /** Defaults to `user` when omitted. */
  role?: UserRole;
};

type LoginInput = {
  email: string;
  password: string;
};

const toSafeUser = (user: {
  id: string;
  fullName: string;
  birthDate: Date;
  email: string;
  role: UserRole;
  status: UserStatus;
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

export class AuthService {
  constructor(private readonly userRepository: UserRepository) {}

  async register(input: RegisterInput): Promise<{ user: SafeUser; token: string }> {
    const existingUser = await this.userRepository.findByEmail(input.email);
    if (existingUser) {
      throw new HttpError(400, "Пользователь с таким email уже существует");
    }

    const hashedPassword = await bcrypt.hash(input.password, 10);
    const role = input.role ?? UserRole.user;
    const user = await this.userRepository.create({
      fullName: input.fullName,
      birthDate: input.birthDate,
      email: input.email,
      password: hashedPassword,
      role,
      status: UserStatus.active
    });

    const token = signToken({ userId: user.id, role: user.role });
    return { user: toSafeUser(user), token };
  }

  async login(input: LoginInput): Promise<{ user: SafeUser; token: string }> {
    const user = await this.userRepository.findByEmail(input.email);
    if (!user) {
      throw new HttpError(401, "Неверный email или пароль");
    }

    const passwordMatches = await bcrypt.compare(input.password, user.password);
    if (!passwordMatches) {
      throw new HttpError(401, "Неверный email или пароль");
    }

    if (user.status === UserStatus.blocked) {
      throw new HttpError(403, "Пользователь заблокирован");
    }

    const token = signToken({ userId: user.id, role: user.role });
    return { user: toSafeUser(user), token };
  }
}
