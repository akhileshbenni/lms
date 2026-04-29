import { Router } from "express";
import { ProgressController } from "./progress.controller";
import { authenticate } from "../../middleware/authMiddleware";

const router = Router();

router.get("/subjects/:subjectId", authenticate, ProgressController.getSubjectProgress);
router.get("/videos/:videoId", authenticate, ProgressController.getVideoProgress);
router.post("/videos/:videoId", authenticate, ProgressController.updateVideoProgress);

export default router;
