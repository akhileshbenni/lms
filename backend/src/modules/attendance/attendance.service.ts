import { Response } from "express";
import { prisma } from "../../config/db";

// Store connected SSE clients
const clients: { userId: number; res: Response }[] = [];

export class AttendanceService {
  
  // --- SSE Connection Logic ---
  static addClient(userId: number, res: Response) {
    // Keep connection alive
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    // Send initial connection event
    res.write(`data: ${JSON.stringify({ type: "CONNECTED", message: "Listening for attendance" })}\n\n`);

    const client = { userId, res };
    clients.push(client);

    // Remove client on close
    res.on("close", () => {
      const index = clients.findIndex(c => c.res === res);
      if (index !== -1) {
        clients.splice(index, 1);
      }
    });
  }

  static broadcastAttendance(session: any) {
    const data = JSON.stringify({
      type: "START_ATTENDANCE",
      session: {
        id: session.id,
        subjectId: session.subjectId,
        expiresAt: session.expiresAt
      }
    });

    clients.forEach(client => {
      client.res.write(`data: ${data}\n\n`);
    });
  }

  // --- Admin Logic ---
  static async invokeAttendance(subjectId: number, createdById: number, durationSeconds: number) {
    const expiresAt = new Date(Date.now() + durationSeconds * 1000);
    
    // Create session in DB
    const session = await prisma.attendanceSession.create({
      data: {
        subjectId,
        createdById,
        expiresAt,
        isActive: true
      }
    });

    // Broadcast to all connected clients
    this.broadcastAttendance(session);

    return session;
  }

  // --- Student Logic ---
  static async markPresent(sessionId: number, studentId: number) {
    // Verify session is active and not expired
    const session = await prisma.attendanceSession.findUnique({ where: { id: sessionId } });
    if (!session) throw new Error("Session not found");
    if (!session.isActive || new Date() > session.expiresAt) {
      throw new Error("Attendance session has expired");
    }

    // Record attendance
    return await prisma.attendanceRecord.upsert({
      where: {
        sessionId_studentId: { sessionId, studentId }
      },
      update: {
        status: "PRESENT",
        markedAt: new Date()
      },
      create: {
        sessionId,
        studentId,
        status: "PRESENT"
      }
    });
  }
}
