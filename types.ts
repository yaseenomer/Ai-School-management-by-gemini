
export interface Student {
  id: string;
  name: string;
  grade: number; // 1 to 6 for elementary
  className: string;
  gender: 'male' | 'female';
  grades: {
    math: number;
    science: number;
    arabic: number;
    english: number;
    socialStudies: number;
  };
}

export interface Teacher {
  id: string;
  name: string;
  subject: string;
  assignedClasses: string[];
}

export type View = 'dashboard' | 'students' | 'teachers' | 'grades' | 'ai-analysis';
