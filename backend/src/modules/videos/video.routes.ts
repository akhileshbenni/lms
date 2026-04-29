import { Router } from "express";
import { VideoController } from "./video.controller";
import { authenticate } from "../../middleware/authMiddleware";

const router = Router();

router.get("/:videoId", authenticate, VideoController.getMeta);

export default router;
