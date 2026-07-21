export type CourseDifficulty = 'Principiante' | 'Intermedio' | 'Avanzado' | 'Ejecutivo';

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  type: 'lectura' | 'practica' | 'evaluacion';
  content: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  iconName: string; // Used to dynamic resolve Lucide icon
  duration: string;
  difficulty: CourseDifficulty;
  skills: string[];
  lessons: Lesson[];
  syllabusDownloadUrl?: string;
}

export interface Instructor {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
}

export interface StudentState {
  enrolledCourses: string[]; // List of Course IDs
  completedLessons: string[]; // List of Lesson IDs
  hoursCompleted: number;
  streakDays: number;
  certifiedSkills: string[];
  quizzesPassed: { [courseId: string]: number }; // Score out of 100
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // Index of options (0-3)
  explanation: string;
}
