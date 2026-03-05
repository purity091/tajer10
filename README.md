<div align="center">
  <img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# مصمم الكاروسيل الاحترافي | وزارة الرياضة

منصة احترافية لتصميم شرائح التواصل الاجتماعي لوزارة الرياضة باستخدام الذكاء الاصطناعي.

<div dir="rtl">

## ✨ الميزات

- 🤖 **توليد محتوى بالذكاء الاصطناعي**: استخدام Google Gemini لتوليد محتوى الشرائح تلقائياً
- 🎨 **ثيمات جاهزة**: مجموعة متنوعة من الثيمات الاحترافية الجاهزة
- 🎯 **تخصيص كامل**: تحكم كامل في الألوان والعناصر والتصميم
- 📱 **تصميم متجاوب**: يعمل على جميع الأجهزة والشاشات
- 📥 **تصدير عالي الجودة**: تحميل الشرائح بصور PNG عالية الدقة
- 🔄 **معاينة مباشرة**: معاينة فورية للتغييرات
- 🖼️ **رفع الشعار**: إمكانية رفع شعار المبادرة/الجهة

## 🚀 التشغيل المحلي

### المتطلبات

- Node.js (v18 أو أحدث)
- مفتاح API من Google Gemini

### الخطوات

1. **تثبيت المكتبات:**
   ```bash
   npm install
   ```

2. **إعداد متغيرات البيئة:**
   
   انسخ ملف `.env.example` إلى `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   
   ثم أضف مفتاح API الخاص بك:
   ```
   GEMINI_API_KEY=your_api_key_here
   ```

3. **تشغيل التطبيق:**
   ```bash
   npm run dev
   ```

4. **افتح المتصفح:**
   
   انتقل إلى `http://localhost:3000`

## 🌐 النشر على Vercel

### الطريقة 1: زر النشر المباشر

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/YOUR_REPO)

### الطريقة 2: الخطوات اليدوية

1. ارفع الكود على GitHub/GitLab/Bitbucket

2. سجل الدخول إلى [Vercel](https://vercel.com)

3. اضغط على **"Add New Project"**

4. استورد المستودع الخاص بك

5. **إعداد متغيرات البيئة:**
   
   في لوحة تحكم Vercel، اذهب إلى:
   - Settings → Environment Variables
   - أضف متغير `GEMINI_API_KEY` بقيمة مفتاح API الخاص بك

6. اضغط على **"Deploy"**

### إعدادات البناء (Build Settings)

- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

## 📁 هيكل المشروع

```
.
├── App.tsx              # المكون الرئيسي للتطبيق
├── components/
│   └── SlidePreview.tsx # مكون معاينة الشريحة
├── constants.tsx        # الثوابت والثيمات الجاهزة
├── geminiService.ts     # خدمة الذكاء الاصطناعي (Gemini)
├── index.html           # ملف HTML الرئيسي
├── index.tsx            # نقطة الدخول للتطبيق
├── index.css            # ملفات التنسيق الرئيسية
├── types.ts             # تعريفات TypeScript
├── vite.config.ts       # إعدادات Vite
├── vercel.json          # إعدادات Vercel
└── package.json         # تبعيات المشروع
```

## 🛠️ التقنيات المستخدمة

- **React 19** - مكتبة الواجهة الأمامية
- **TypeScript** - للكتابة الآمنة
- **Vite** - أداة البناء والتطوير
- **Google Gemini AI** - لتوليد المحتوى
- **html2canvas** - لتصدير الشرائح كصور
- **CSS (BEM)** - للتنسيقات بتصميم BEM

## 🎨 الثيمات المتاحة

يحتوي التطبيق على مجموعة من الثيمات الجاهزة التي يمكن تخصيصها:

- الثيم الأساسي (Emerald)
- ثيمات إضافية بألوان مختلفة

## 📝 ملاحظات

- يتم حفظ الصور بجودة عالية (scale: 3)
- يدعم اللغة العربية مع خط IBM Plex Sans Arabic
- متوافق مع معايير الوصول (Accessibility)

## 🔑 الحصول على مفتاح Gemini API

1. انتقل إلى [Google AI Studio](https://makersuite.google.com/app/apikey)
2. سجل الدخول بحساب Google
3. أنشئ مفتاح API جديد
4. انسخ المفتاح وأضفه إلى ملف `.env.local`

## 📄 الترخيص

هذا المشروع للاستخدام الداخلي لوزارة الرياضة.

## 👨‍💻 التطوير

### أوامر التطوير

```bash
# تشغيل وضع التطوير
npm run dev

# بناء النسخة الإنتاجية
npm run build

# معاينة النسخة الإنتاجية
npm run preview
```

</div>

---

**تم التطوير بواسطة وزارة الرياضة** 🇸🇦
