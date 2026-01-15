
import React from 'react';
import { View } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeView: View;
  onViewChange: (view: View) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, onViewChange }) => {
  const menuItems = [
    { id: 'dashboard', label: 'لوحة التحكم', icon: '📊' },
    { id: 'students', label: 'إدارة الطلاب', icon: '👨‍🎓' },
    { id: 'teachers', label: 'إدارة المعلمين', icon: '👩‍🏫' },
    { id: 'grades', label: 'رصد الدرجات', icon: '📝' },
    { id: 'ai-analysis', label: 'تحليل الذكاء الاصطناعي', icon: '✨' },
  ];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-indigo-900 text-white flex flex-col transition-all duration-300">
        <div className="p-6 text-2xl font-bold border-b border-indigo-800 flex items-center gap-2">
          <span className="bg-white text-indigo-900 p-1 rounded">🏫</span>
          منارة المعرفة
        </div>
        <nav className="flex-1 mt-6">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id as View)}
              className={`w-full text-right px-6 py-4 flex items-center gap-3 transition-colors ${
                activeView === item.id ? 'bg-indigo-700 border-l-4 border-white' : 'hover:bg-indigo-800'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="p-6 text-sm text-indigo-300 text-center border-t border-indigo-800">
          © 2024 نظام إدارة المدارس
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-auto">
        <header className="h-16 bg-white shadow-sm flex items-center justify-between px-8">
          <h2 className="text-xl font-bold text-gray-800">
            {menuItems.find((i) => i.id === activeView)?.label}
          </h2>
          <div className="flex items-center gap-4">
            <span className="text-gray-600">أهلاً، مدير المدرسة</span>
            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-900 font-bold">
              م
            </div>
          </div>
        </header>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
