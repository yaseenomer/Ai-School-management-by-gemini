
import React from 'react';
import { Student } from '../types';

interface GradeManagerProps {
  students: Student[];
}

const GradeManager: React.FC<GradeManagerProps> = ({ students }) => {
  return (
    <div className="space-y-6">
      <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 flex items-center gap-3">
        <span className="text-2xl">💡</span>
        <p className="text-indigo-800 text-sm">
          يمكنك هنا رصد درجات الطلاب للفصل الدراسي الحالي. سيتم استخدام هذه الدرجات في تحليلات الذكاء الاصطناعي.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-right">
          <thead className="bg-gray-50 text-gray-600 text-sm">
            <tr>
              <th className="px-6 py-4 font-medium">اسم الطالب</th>
              <th className="px-6 py-4 font-medium">لغة عربية</th>
              <th className="px-6 py-4 font-medium">رياضيات</th>
              <th className="px-6 py-4 font-medium">علوم</th>
              <th className="px-6 py-4 font-medium">إنجليزي</th>
              <th className="px-6 py-4 font-medium">اجتماعيات</th>
              <th className="px-6 py-4 font-medium">المتوسط</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {students.map((student) => {
              const avg = Object.values(student.grades).reduce((a, b) => a + b, 0) / 5;
              return (
                <tr key={student.id}>
                  <td className="px-6 py-4 font-medium text-gray-900">{student.name}</td>
                  <td className="px-6 py-4">
                    <input 
                      type="number" 
                      defaultValue={student.grades.arabic} 
                      className="w-16 border rounded p-1 text-center focus:ring-2 focus:ring-indigo-500 outline-none" 
                    />
                  </td>
                  <td className="px-6 py-4">
                    <input 
                      type="number" 
                      defaultValue={student.grades.math} 
                      className="w-16 border rounded p-1 text-center focus:ring-2 focus:ring-indigo-500 outline-none" 
                    />
                  </td>
                  <td className="px-6 py-4">
                    <input 
                      type="number" 
                      defaultValue={student.grades.science} 
                      className="w-16 border rounded p-1 text-center focus:ring-2 focus:ring-indigo-500 outline-none" 
                    />
                  </td>
                  <td className="px-6 py-4">
                    <input 
                      type="number" 
                      defaultValue={student.grades.english} 
                      className="w-16 border rounded p-1 text-center focus:ring-2 focus:ring-indigo-500 outline-none" 
                    />
                  </td>
                  <td className="px-6 py-4">
                    <input 
                      type="number" 
                      defaultValue={student.grades.socialStudies} 
                      className="w-16 border rounded p-1 text-center focus:ring-2 focus:ring-indigo-500 outline-none" 
                    />
                  </td>
                  <td className="px-6 py-4 font-bold text-indigo-600">{avg.toFixed(1)}%</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="flex justify-end">
        <button className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 shadow-md">
          حفظ التغييرات
        </button>
      </div>
    </div>
  );
};

export default GradeManager;
