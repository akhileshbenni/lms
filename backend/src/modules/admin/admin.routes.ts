import { Router } from "express";
import { AdminController } from "./admin.controller";
import { authenticate, requireRole } from "../../middleware/authMiddleware";

const router = Router();

// Middleware to ensure only ADMIN and TRAINER can access these routes
router.use(authenticate);
router.use(requireRole("TRAINER"));

// Courses
router.post("/courses", AdminController.createCourse);

// Practice
router.post("/practice-sets", AdminController.createPracticeSet);
router.post("/practice-questions", AdminController.createPracticeQuestion);

// Assessments
router.post("/assessments", AdminController.createAssessment);
router.post("/assessment-questions", AdminController.createAssessmentQuestion);

export default router;
