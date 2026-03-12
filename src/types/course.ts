export interface Course {
  id: string;
  title: string;
  description: string;
  platform: string;
  url: string;
  level: "Básico" | "Intermedio" | "Avanzado";
  technology: string[];
  duration?: string;
  rating?: number;
  enrollments?: string;
}
