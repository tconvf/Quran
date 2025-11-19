import { GoogleGenAI } from "@google/genai";

export const getAyahInsight = async (ayahText: string, surahName: string): Promise<string> => {
  if (!process.env.API_KEY) {
    console.warn("API Key is missing");
    return "عذراً، خدمة الذكاء الاصطناعي غير مفعلة حالياً (مفتاح API مفقود).";
  }

  try {
    // Initialize with the specific named parameter object
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const model = "gemini-2.5-flash";
    
    const prompt = `
      دورك: معلم قرآن كريم تربوي رحيم يخاطب طالباً (طفل أو كبير سن).
      المهمة: اشرح الآية التالية شرحاً مبسطاً جداً (تفسير ميسر) في جملتين قصيرتين فقط.
      ثم أضف "فائدة تربوية" واحدة عملية في سطر منفصل.
      
      الآية: "${ayahText}"
      السورة: ${surahName}
      
      الأسلوب: لغة عربية فصحى سهلة، دافئة، ومباشرة. تجنب المصطلحات المعقدة.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "لم يتوفر شرح حالياً.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "حدث خطأ أثناء الاتصال بالمعلم الذكي. يرجى التحقق من الاتصال والمحاولة مرة أخرى.";
  }
};