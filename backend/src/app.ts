import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { config } from "./config/env";
import authRoutes from "./modules/auth/auth.routes";
import subjectRoutes from "./modules/subjects/subject.routes";
import videoRoutes from "./modules/videos/video.routes";
import progressRoutes from "./modules/progress/progress.routes";
import healthRoutes from "./modules/health/health.routes";
import adminRoutes from "./modules/admin/admin.routes";
import attendanceRoutes from "./modules/attendance/attendance.routes";

const app = express();

app.use(cors({ origin: config.corsOrigin, credentials: true }));
app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/api/health", healthRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/subjects", subjectRoutes);
app.use("/api/videos", videoRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/attendance", attendanceRoutes);

export default app;
