import { Router } from "express";
import { AttendanceController } from "./attendance.controller";
import { authenticate, requireRole } from "../../middleware/authMiddleware";

const router = Router();

// Student routes
router.get("/stream", authenticate, AttendanceController.stream);
router.post("/mark", authenticate, requireRole("STUDENT"), AttendanceController.mark);

// Admin routes
router.post("/invoke", authenticate, requireRole("TRAINER"), AttendanceController.invoke);

export default router;
