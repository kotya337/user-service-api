import { UserRole, UserStatus } from "@prisma/client";

export type JwtPayloadData = {
  userId: string;
  role: UserRole;
};

export type SafeUser = {
  id: string;
  fullName: string;
  birthDate: Date;
  email: string;
  role: UserRole;
  status: UserStatus;
  createdAt: Date;
  updatedAt: Date;
};
