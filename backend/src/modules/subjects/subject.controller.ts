import { Request, Response } from "express";
import { SubjectService } from "./subject.service";

export class SubjectController {
  static async getAll(req: Request, res: Response) {
    try {
      const subjects = await SubjectService.getAllPublished();
      res.json(subjects);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  static async getTree(req: Request, res: Response) {
    try {
      const subjectId = parseInt(req.params.subjectId as string);
      const userId = req.user!.userId;
      
      const tree = await SubjectService.getSubjectTree(subjectId, userId);
      res.json(tree);
    } catch (error: any) {
      res.status(404).json({ message: error.message });
    }
  }

  static async assign(req: Request, res: Response) {
    try {
      const { subjectId, studentId } = req.body;
      const assignedById = req.user!.userId;

      const enrollment = await SubjectService.assignSubjectToStudent(subjectId, studentId, assignedById);
      res.status(201).json(enrollment);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  static async getMyAssigned(req: Request, res: Response) {
    try {
      const userId = req.user!.userId;
      const enrollments = await SubjectService.getAssignedSubjects(userId);
      res.json(enrollments);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }
}
