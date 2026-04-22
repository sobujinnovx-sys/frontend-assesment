export interface QuestionOption {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  prompt: string;
  options: QuestionOption[];
  correctOptionId: string;
}

export interface Exam {
  id: string;
  title: string;
  description: string;
  durationMinutes: number;
  questions: Question[];
}

export interface ExamAttempt {
  id: string;
  examId: string;
  userEmail: string;
  answers: Record<string, string>;
  score: number;
  totalQuestions: number;
  submittedAt: string;
}
