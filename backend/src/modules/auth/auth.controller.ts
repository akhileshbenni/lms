import { Request, Response } from "express";
import { AuthService } from "./auth.service";

const setRefreshCookie = (res: Response, token: string) => {
  res.cookie("refreshToken", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 30 * 24 * 60 * 60 * 1000 // 30 days
  });
};

export class AuthController {
  static async register(req: Request, res: Response) {
    try {
      const { email, password, name, role } = req.body;
      const { accessToken, refreshToken, user } = await AuthService.register(email, password, name, role);
      
      setRefreshCookie(res, refreshToken);
      res.status(201).json({ accessToken, user });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  static async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;
      const { accessToken, refreshToken, user } = await AuthService.login(email, password);
      
      setRefreshCookie(res, refreshToken);
      res.json({ accessToken, user });
    } catch (error: any) {
      res.status(401).json({ message: error.message });
    }
  }

  static async refresh(req: Request, res: Response) {
    try {
      const token = req.cookies?.refreshToken;
      if (!token) return res.status(401).json({ message: "No refresh token provided" });

      const { accessToken } = await AuthService.refresh(token);
      res.json({ accessToken });
    } catch (error: any) {
      res.status(401).json({ message: error.message });
    }
  }

  static async logout(req: Request, res: Response) {
    try {
      const token = req.cookies?.refreshToken;
      if (token) {
        await AuthService.logout(token);
      }
      res.clearCookie("refreshToken");
      res.json({ message: "Logged out successfully" });
    } catch (error: any) {
      res.status(500).json({ message: "Error during logout" });
    }
  }
}
