
import { GoogleGenAI, Type } from "@google/genai";

export async function generateSlideContent(topic: string) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `أنت خبير محتوى إبداعي في الهيئات الحكومية السعودية. قم بإنشاء محتوى إنفوجرافيك احترافي حول: "${topic}".
  يجب أن يكون النص بأسلوب رسمي، طموح، ومختصر جداً.
  التركيز على القيمة والأثر (اقتصادياً، اجتماعياً، تقنياً، وطنياً).
  
  القواعد:
  - العنوان الرئيسي: لا يتجاوز 4 كلمات (مثال: مستقبل الرياضة الرقمية).
  - العنوان الفرعي: جملة ملهمة واحدة.
  - الأقسام: 4 أقسام رئيسية بأسماء مجالات واضحة.
  - النقاط: نقطتين لكل قسم، كل نقطة لا يتجاوز 5 كلمات.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          mainTitle: { type: Type.STRING },
          subTitle: { type: Type.STRING },
          sectionTitle: { type: Type.STRING },
          items: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                iconType: { 
                  type: Type.STRING,
                  description: "One of: health, economy, social, growth, competition, job"
                },
                points: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                }
              },
              required: ["title", "iconType", "points"]
            }
          }
        },
        required: ["mainTitle", "subTitle", "sectionTitle", "items"]
      }
    }
  });

  // Safe text extraction from the GenerateContentResponse object
  const jsonStr = response.text?.trim() || "{}";
  return JSON.parse(jsonStr);
}
