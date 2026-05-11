import { Request, Response } from "express";
import { AttendanceService } from "./attendance.service";

export class AttendanceController {
  
  static stream(req: Request, res: Response) {
    const userId = req.user!.userId;
    AttendanceService.addClient(userId, res);
  }

  static async invoke(req: Request, res: Response) {
    try {
      const { subjectId, durationSeconds } = req.body;
      const createdById = req.user!.userId;

      const session = await AttendanceService.invokeAttendance(parseInt(subjectId), createdById, parseInt(durationSeconds));
      res.status(201).json({ message: "Attendance invoked", session });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  static async mark(req: Request, res: Response) {
    try {
      const { sessionId } = req.body;
      const studentId = req.user!.userId;

      const record = await AttendanceService.markPresent(parseInt(sessionId), studentId);
      res.json({ message: "Attendance marked successfully", record });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }
}
