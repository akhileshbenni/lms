import { Request, Response } from "express";
import { ProgressService } from "./progress.service";

export class ProgressController {
  static async updateVideoProgress(req: Request, res: Response) {
    try {
      const videoId = parseInt(req.params.videoId as string);
      const userId = req.user!.userId;
      const { lastPositionSeconds, isCompleted } = req.body;

      const progress = await ProgressService.upsertProgress(userId, videoId, lastPositionSeconds, isCompleted || false);
      res.json(progress);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  static async getVideoProgress(req: Request, res: Response) {
    try {
      const videoId = parseInt(req.params.videoId as string);
      const userId = req.user!.userId;

      const progress = await ProgressService.getVideoProgress(userId, videoId);
      res.json(progress);
    } catch (error: any) {
      res.status(404).json({ message: error.message });
    }
  }

  static async getSubjectProgress(req: Request, res: Response) {
    try {
      const subjectId = parseInt(req.params.subjectId as string);
      const userId = req.user!.userId;

      const progress = await ProgressService.getSubjectProgress(userId, subjectId);
      res.json(progress);
    } catch (error: any) {
      res.status(404).json({ message: error.message });
    }
  }
}
