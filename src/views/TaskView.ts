import { Response } from "express";

export class TaskView {
  // 🔹 Método para respostas de sucesso
  static success(res: Response, data: any, status: number = 200): void {
    res.status(status).json({ success: true, data });
  }

  // 🔹 Método para respostas de erro
  static error(res: Response, message: string, status: number = 400): void {
    res.status(status).json({ success: false, error: message });
  }
}
