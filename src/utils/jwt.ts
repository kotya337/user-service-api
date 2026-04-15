import jwt from "jsonwebtoken";

import { env } from "../config/env";
import { JwtPayloadData } from "../types/auth";

export const signToken = (payload: JwtPayloadData) =>
  jwt.sign(payload, env.jwtSecret, { expiresIn: env.jwtExpiresIn });

export const verifyToken = (token: string) =>
  jwt.verify(token, env.jwtSecret) as JwtPayloadData;
