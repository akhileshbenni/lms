import { prisma } from "../../config/db";

export class VideoService {
  static async getVideoMeta(videoId: number, userId: number) {
    const video = await prisma.video.findUnique({
      where: { id: videoId },
      include: {
        section: {
          include: { subject: true }
        }
      }
    });

    if (!video) throw new Error("Video not found");

    const subjectId = video.section.subjectId;
    
    // Get all videos for strict order
    const subject = await prisma.subject.findUnique({
      where: { id: subjectId },
      include: {
        sections: {
          orderBy: { orderIndex: 'asc' },
          include: { videos: { orderBy: { orderIndex: 'asc' } } }
        }
      }
    });

    const allVideos = subject!.sections.flatMap(s => s.videos);
    const myGlobalIndex = allVideos.findIndex(v => v.id === video.id);

    let previousVideoId: number | null = null;
    let nextVideoId: number | null = null;
    let locked = true;

    if (myGlobalIndex > 0) {
      previousVideoId = allVideos[myGlobalIndex - 1].id;
    }
    if (myGlobalIndex < allVideos.length - 1) {
      nextVideoId = allVideos[myGlobalIndex + 1].id;
    }

    if (previousVideoId === null) {
      locked = false; // first video is always unlocked
    } else {
      const prevProgress = await prisma.videoProgress.findUnique({
        where: { userId_videoId: { userId, videoId: previousVideoId } }
      });
      if (prevProgress?.isCompleted) {
        locked = false;
      }
    }

    return {
      id: video.id,
      title: video.title,
      description: video.description,
      youtubeUrl: video.youtubeUrl,
      orderIndex: video.orderIndex,
      durationSeconds: video.durationSeconds,
      sectionId: video.sectionId,
      sectionTitle: video.section.title,
      subjectId: video.section.subjectId,
      subjectTitle: video.section.subject.title,
      previousVideoId,
      nextVideoId,
      locked,
      unlockReason: locked ? "Complete previous video to unlock" : null
    };
  }
}
