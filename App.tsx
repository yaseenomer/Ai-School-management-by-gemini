
import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import StudentList from './components/StudentList';
import GradeManager from './components/GradeManager';
import AIAnalysis from './components/AIAnalysis';
import { View, Student } from './types';

// Initial dummy data
const INITIAL_STUDENTS: Student[] = [
  { 
    id: '1', name: 'أحمد محمد علي', grade: 4, className: '4/أ', gender: 'male',
    grades: { math: 85, science: 92, arabic: 78, english: 88, socialStudies: 90 }
  },
  { 
    id: '2', name: 'سارة خالد محمود', grade: 4, className: '4/أ', gender: 'female',
    grades: { math: 95, science: 88, arabic: 96, english: 94, socialStudies: 92 }
  },
  { 
    id: '3', name: 'يوسف إبراهيم سعيد', grade: 5, className: '5/ب', gender: 'male',
    grades: { math: 65, science: 70, arabic: 82, english: 60, socialStudies: 75 }
  },
  { 
    id: '4', name: 'ليلى ناصر العبدالله', grade: 6, className: '6/ج', gender: 'female',
    grades: { math: 80, science: 85, arabic: 89, english: 82, socialStudies: 88 }
  },
  { 
    id: '5', name: 'عمر فهد القحطاني', grade: 1, className: '1/د', gender: 'male',
    grades: { math: 98, science: 96, arabic: 99, english: 95, socialStudies: 97 }
  },
];

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS);

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard students={students} />;
      case 'students':
        return <StudentList students={students} />;
      case 'grades':
        return <GradeManager students={students} />;
      case 'ai-analysis':
        return <AIAnalysis students={students} />;
      default:
        return <Dashboard students={students} />;
    }
  };

  return (
    <Layout activeView={activeView} onViewChange={setActiveView}>
      {renderContent()}
    </Layout>
  );
};

export default App;
