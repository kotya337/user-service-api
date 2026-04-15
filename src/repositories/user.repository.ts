import { Prisma, User, UserStatus } from "@prisma/client";

import { prisma } from "../config/prisma";

export class UserRepository {
  create(data: Prisma.UserCreateInput): Promise<User> {
    return prisma.user.create({ data });
  }

  findByEmail(email: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { email } });
  }

  findById(id: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { id } });
  }

  findAll(): Promise<User[]> {
    return prisma.user.findMany({ orderBy: { createdAt: "desc" } });
  }

  updateStatus(id: string, status: UserStatus): Promise<User> {
    return prisma.user.update({ where: { id }, data: { status } });
  }
}
