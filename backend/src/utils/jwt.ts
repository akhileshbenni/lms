import jwt from "jsonwebtoken";
import { config } from "../config/env";

export const generateAccessToken = (userId: number, role: string) => {
  return jwt.sign({ userId, role }, config.jwtSecret, { expiresIn: "15m" });
};

export const generateRefreshToken = (userId: number) => {
  return jwt.sign({ userId }, config.jwtRefreshSecret, { expiresIn: "30d" });
};

export const verifyAccessToken = (token: string) => {
  return jwt.verify(token, config.jwtSecret) as { userId: number; role: string };
};

export const verifyRefreshToken = (token: string) => {
  return jwt.verify(token, config.jwtRefreshSecret) as { userId: number };
};
