import { prisma } from "../../config/db";

export class SubjectService {
  static async getAllPublished() {
    return prisma.subject.findMany({
      where: { isPublished: true },
      include: {
        _count: {
          select: { sections: true, enrollments: true }
        }
      }
    });
  }

  static async getSubjectTree(subjectId: number, userId: number) {
    const subject = await prisma.subject.findUnique({
      where: { id: subjectId },
      include: {
        sections: {
          orderBy: { orderIndex: 'asc' },
          include: {
            videos: {
              orderBy: { orderIndex: 'asc' }
            }
          }
        }
      }
    });

    if (!subject) throw new Error("Subject not found");

    // Get user progress to compute locked/unlocked state
    const progress = await prisma.videoProgress.findMany({
      where: { userId, video: { section: { subjectId } } }
    });

    const progressMap = new Map(progress.map(p => [p.videoId, p]));

    // Flatten videos to compute locking
    const allVideos = subject.sections.flatMap(s => s.videos);
    
    const tree = subject.sections.map(section => {
      return {
        id: section.id,
        title: section.title,
        orderIndex: section.orderIndex,
        videos: section.videos.map((video, idx) => {
          const isFirstVideo = section.orderIndex === 1 && idx === 0;
          
          let locked = true;
          if (isFirstVideo) {
            locked = false;
          } else {
            // Find previous video in global order
            const myGlobalIndex = allVideos.findIndex(v => v.id === video.id);
            if (myGlobalIndex > 0) {
              const prevVideo = allVideos[myGlobalIndex - 1];
              const prevProgress = progressMap.get(prevVideo.id);
              if (prevProgress?.isCompleted) {
                locked = false;
              }
            } else {
              locked = false; // fallback if it's somehow the first global video
            }
          }

          const myProgress = progressMap.get(video.id);

          return {
            id: video.id,
            title: video.title,
            orderIndex: video.orderIndex,
            isCompleted: myProgress?.isCompleted || false,
            locked
          };
        })
      };
    });

    return { id: subject.id, title: subject.title, sections: tree };
  }

  static async assignSubjectToStudent(subjectId: number, studentId: number, assignedById: number) {
    return prisma.enrollment.create({
      data: {
        subjectId,
        studentId,
        assignedById
      }
    });
  }

  static async getAssignedSubjects(studentId: number) {
    return prisma.enrollment.findMany({
      where: { studentId },
      include: {
        subject: true,
        assignedBy: { select: { name: true, email: true } }
      }
    });
  }
}
