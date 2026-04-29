import { prisma } from "../../config/db";
import { hashPassword, comparePassword } from "../../utils/password";
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from "../../utils/jwt";
import crypto from "crypto";

export class AuthService {
  static async register(email: string, password: string, name: string, role: string = "STUDENT") {
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      throw new Error("Email already in use");
    }

    const passwordHash = await hashPassword(password);
    const user = await prisma.user.create({
      data: { email, passwordHash, name, role },
    });

    return this.createTokens(user.id, user.role);
  }

  static async login(email: string, password: string) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      throw new Error("Invalid credentials");
    }

    const isValid = await comparePassword(password, user.passwordHash);
    if (!isValid) {
      throw new Error("Invalid credentials");
    }

    return this.createTokens(user.id, user.role);
  }

  static async refresh(token: string) {
    try {
      const payload = verifyRefreshToken(token);
      
      const tokenRecord = await prisma.refreshToken.findFirst({
        where: { tokenHash: this.hashToken(token), userId: payload.userId, revokedAt: null }
      });

      if (!tokenRecord || tokenRecord.expiresAt < new Date()) {
        throw new Error("Invalid or expired refresh token");
      }

      const user = await prisma.user.findUnique({ where: { id: payload.userId } });
      if (!user) throw new Error("User not found");

      const accessToken = generateAccessToken(user.id, user.role);
      return { accessToken };
    } catch (e) {
      throw new Error("Invalid refresh token");
    }
  }

  static async logout(token: string) {
    const hash = this.hashToken(token);
    await prisma.refreshToken.updateMany({
      where: { tokenHash: hash },
      data: { revokedAt: new Date() }
    });
  }

  private static async createTokens(userId: number, role: string) {
    const accessToken = generateAccessToken(userId, role);
    const refreshToken = generateRefreshToken(userId);

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 30); // 30 days

    await prisma.refreshToken.create({
      data: {
        userId,
        tokenHash: this.hashToken(refreshToken),
        expiresAt
      }
    });

    return { accessToken, refreshToken, user: { id: userId, role } };
  }

  private static hashToken(token: string) {
    return crypto.createHash("sha256").update(token).digest("hex");
  }
}
