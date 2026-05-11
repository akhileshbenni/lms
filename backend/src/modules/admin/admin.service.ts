import { prisma } from "../../config/db";

export class AdminService {
  // --- COURSES ---
  static async createCourse(title: string, description: string) {
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    return await prisma.subject.create({
      data: {
        title,
        description,
        slug,
        isPublished: true
      }
    });
  }

  // --- PRACTICE ---
  static async createPracticeSet(title: string, description: string, level: string) {
    return await prisma.practiceSet.create({
      data: {
        title,
        description,
        level
      }
    });
  }

  static async createPracticeQuestion(practiceSetId: number, title: string, content: string, points: number) {
    const question = await prisma.practiceQuestion.create({
      data: {
        practiceSetId,
        title,
        content,
        points
      }
    });

    // Update total points
    const set = await prisma.practiceSet.findUnique({ where: { id: practiceSetId }, include: { questions: true } });
    if (set) {
      const total = set.questions.reduce((sum, q) => sum + q.points, 0);
      await prisma.practiceSet.update({
        where: { id: practiceSetId },
        data: { totalPoints: total }
      });
    }

    return question;
  }

  // --- ASSESSMENTS ---
  static async createAssessment(title: string, description: string, durationMin: number) {
    return await prisma.assessment.create({
      data: {
        title,
        description,
        durationMin
      }
    });
  }

  static async createAssessmentQuestion(assessmentId: number, question: string, options: string[], answer: string, points: number) {
    return await prisma.assessmentQuestion.create({
      data: {
        assessmentId,
        question,
        options: JSON.stringify(options),
        answer,
        points
      }
    });
  }
}
