import dotenv from "dotenv";

dotenv.config();

const requiredVars = ["JWT_SECRET"] as const;

for (const name of requiredVars) {
  if (!process.env[name]) {
    throw new Error(`Отсутствует обязательная переменная окружения: ${name}`);
  }
}

export const env = {
  port: Number(process.env.PORT) || 3000,
  jwtSecret: process.env.JWT_SECRET as string,
  jwtExpiresIn: (process.env.JWT_EXPIRES_IN || "1d") as `${number}${"s" | "m" | "h" | "d"}` | number
};
