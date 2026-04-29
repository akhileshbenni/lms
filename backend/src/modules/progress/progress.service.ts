import { prisma } from "../../config/db";

export class ProgressService {
  static async upsertProgress(userId: number, videoId: number, lastPositionSeconds: number, isCompleted: boolean) {
    const video = await prisma.video.findUnique({ where: { id: videoId } });
    if (!video) throw new Error("Video not found");

    // Cap position if duration is known
    let cappedPosition = lastPositionSeconds;
    if (video.durationSeconds && lastPositionSeconds > video.durationSeconds) {
      cappedPosition = video.durationSeconds;
    }
    if (cappedPosition < 0) cappedPosition = 0;

    const data = {
      userId,
      videoId,
      lastPositionSeconds: cappedPosition,
      isCompleted,
      completedAt: isCompleted ? new Date() : null,
    };

    return prisma.videoProgress.upsert({
      where: { userId_videoId: { userId, videoId } },
      update: {
        lastPositionSeconds: cappedPosition,
        // Once completed, don't un-complete it easily via progress ping
        isCompleted: isCompleted ? true : undefined,
        completedAt: isCompleted ? new Date() : undefined,
      },
      create: data,
    });
  }

  static async getVideoProgress(userId: number, videoId: number) {
    const progress = await prisma.videoProgress.findUnique({
      where: { userId_videoId: { userId, videoId } }
    });
    return progress || { lastPositionSeconds: 0, isCompleted: false };
  }

  static async getSubjectProgress(userId: number, subjectId: number) {
    const subject = await prisma.subject.findUnique({
      where: { id: subjectId },
      include: {
        sections: {
          include: {
            videos: { select: { id: true } }
          }
        }
      }
    });

    if (!subject) throw new Error("Subject not found");

    const allVideoIds = subject.sections.flatMap(s => s.videos.map(v => v.id));
    const totalVideos = allVideoIds.length;

    const completedCount = await prisma.videoProgress.count({
      where: {
        userId,
        videoId: { in: allVideoIds },
        isCompleted: true
      }
    });

    const percentComplete = totalVideos === 0 ? 0 : Math.round((completedCount / totalVideos) * 100);

    return { totalVideos, completedVideos: completedCount, percentComplete };
  }
}
