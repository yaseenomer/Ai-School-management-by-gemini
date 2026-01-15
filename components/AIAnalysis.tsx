
import React, { useState } from 'react';
import { Student } from '../types';
import { getStudentInsights } from '../services/gemini';

interface AIAnalysisProps {
  students: Student[];
}

const AIAnalysis: React.FC<AIAnalysisProps> = ({ students }) => {
  const [selectedStudentId, setSelectedStudentId] = useState<string>('');
  const [analysis, setAnalysis] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleAnalyze = async () => {
    const student = students.find(s => s.id === selectedStudentId);
    if (!student) return;

    setLoading(true);
    setAnalysis('');
    try {
      const result = await getStudentInsights(student);
      setAnalysis(result);
    } catch (error) {
      setAnalysis("فشل التحليل. يرجى التأكد من إعدادات API.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-2xl shadow-xl border border-indigo-50">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-white text-2xl shadow-lg">
            ✨
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800">مساعد الذكاء الاصطناعي الأكاديمي</h3>
            <p className="text-gray-500 text-sm">حلل أداء الطالب واحصل على توصيات ذكية فورية</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">اختر الطالب للمعاينة</label>
            <select
              value={selectedStudentId}
              onChange={(e) => setSelectedStudentId(e.target.value)}
              className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none bg-gray-50"
            >
              <option value="">-- اختر طالباً --</option>
              {students.map(s => (
                <option key={s.id} value={s.id}>{s.name} - الصف {s.grade}</option>
              ))}
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={handleAnalyze}
              disabled={!selectedStudentId || loading}
              className="w-full bg-indigo-600 text-white p-3 rounded-xl font-bold hover:bg-indigo-700 disabled:bg-gray-400 transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  جاري التحليل...
                </>
              ) : 'توليد تقرير الذكاء الاصطناعي'}
            </button>
          </div>
        </div>

        {analysis && (
          <div className="mt-8 bg-indigo-50 rounded-2xl p-6 border border-indigo-100 animate-fade-in">
            <h4 className="text-lg font-bold text-indigo-900 mb-4 flex items-center gap-2">
              <span>📋</span> التقرير الذكي
            </h4>
            <div className="prose prose-indigo max-w-none whitespace-pre-wrap text-indigo-900 leading-relaxed">
              {analysis}
            </div>
          </div>
        )}

        {!analysis && !loading && (
          <div className="text-center py-12 text-gray-400 border-2 border-dashed border-gray-100 rounded-2xl">
            اختر طالباً واضغط على زر التحليل لبدء المعالجة الذكية
          </div>
        )}
      </div>
    </div>
  );
};

export default AIAnalysis;
