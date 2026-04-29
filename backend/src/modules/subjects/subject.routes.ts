import { Router } from "express";
import { SubjectController } from "./subject.controller";
import { authenticate, requireRole } from "../../middleware/authMiddleware";

const router = Router();

// Publicly accessible list
router.get("/", SubjectController.getAll);

// Protected student endpoints
router.get("/assigned", authenticate, requireRole("STUDENT"), SubjectController.getMyAssigned);
router.get("/:subjectId/tree", authenticate, SubjectController.getTree);

// Protected trainer endpoints
router.post("/assign", authenticate, requireRole("TRAINER"), SubjectController.assign);

export default router;
