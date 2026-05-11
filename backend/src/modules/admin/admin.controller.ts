import { Request, Response } from "express";
import { AdminService } from "./admin.service";

export class AdminController {
  // --- COURSES ---
  static async createCourse(req: Request, res: Response) {
    try {
      const { title, description } = req.body;
      const course = await AdminService.createCourse(title, description);
      res.status(201).json(course);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  // --- PRACTICE ---
  static async createPracticeSet(req: Request, res: Response) {
    try {
      const { title, description, level } = req.body;
      const practiceSet = await AdminService.createPracticeSet(title, description, level);
      res.status(201).json(practiceSet);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  static async createPracticeQuestion(req: Request, res: Response) {
    try {
      const { practiceSetId, title, content, points } = req.body;
      const question = await AdminService.createPracticeQuestion(parseInt(practiceSetId), title, content, parseInt(points));
      res.status(201).json(question);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  // --- ASSESSMENTS ---
  static async createAssessment(req: Request, res: Response) {
    try {
      const { title, description, durationMin } = req.body;
      const assessment = await AdminService.createAssessment(title, description, parseInt(durationMin));
      res.status(201).json(assessment);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  static async createAssessmentQuestion(req: Request, res: Response) {
    try {
      const { assessmentId, question, options, answer, points } = req.body;
      const q = await AdminService.createAssessmentQuestion(parseInt(assessmentId), question, options, answer, parseInt(points));
      res.status(201).json(q);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }
}
