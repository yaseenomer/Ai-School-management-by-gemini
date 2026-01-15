
import { GoogleGenAI, Type } from "@google/genai";
import { Student } from "../types";

export const getStudentInsights = async (student: Student): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `
    حلل أداء الطالب التالي في المدرسة الابتدائية وقدم تقريراً باللغة العربية:
    الاسم: ${student.name}
    الصف: ${student.grade}
    الدرجات:
    الرياضيات: ${student.grades.math}/100
    العلوم: ${student.grades.science}/100
    اللغة العربية: ${student.grades.arabic}/100
    اللغة الإنجليزية: ${student.grades.english}/100
    الدراسات الاجتماعية: ${student.grades.socialStudies}/100

    يرجى تقديم:
    1. ملخص للأداء العام.
    2. نقاط القوة.
    3. مجالات التحسين.
    4. نصيحة قصيرة للمعلم أو ولي الأمر.
    اجعل الأسلوب تشجيعياً ومهنياً.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "عذراً، لم نتمكن من توليد التحليل حالياً.";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "حدث خطأ أثناء محاولة تحليل البيانات.";
  }
};
