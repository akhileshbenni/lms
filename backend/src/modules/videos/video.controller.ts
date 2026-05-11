import { Request, Response } from "express";
import { VideoService } from "./video.service";

export class VideoController {
  static async getMeta(req: Request, res: Response) {
    try {
      const videoId = parseInt(req.params.videoId as string);
      const userId = req.user!.userId;
      
      const meta = await VideoService.getVideoMeta(videoId, userId);
      res.json(meta);
    } catch (error: any) {
      res.status(404).json({ message: error.message });
    }
  }
}
