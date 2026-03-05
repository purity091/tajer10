# دليل النشر على Vercel

## 📋 خطوات النشر السريعة

### 1️⃣ الربط مع GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### 2️⃣ النشر على Vercel

#### الطريقة أ: من خلال الموقع
1. اذهب إلى [vercel.com](https://vercel.com)
2. سجل الدخول بحساب GitHub
3. اضغط **"+ Add New Project"**
4. اختر المستودع الخاص بك
5. اضغط **"Import"**

#### الطريقة ب: من خلال CLI
```bash
npm i -g vercel
vercel login
vercel
```

### 3️⃣ إعداد متغيرات البيئة

في لوحة تحكم Vercel:
1. اذهب إلى **Settings** → **Environment Variables**
2. أضف المتغير التالي:
   - **Name**: `GEMINI_API_KEY`
   - **Value**: (مفتاح API الخاص بك من Google)
   - **Environment**: ✅ Production ✅ Preview ✅ Development

3. اضغط **"Save"**

### 4️⃣ إعادة النشر

بعد إضافة متغيرات البيئة، أعد النشر:
```bash
vercel --prod
```

أو من خلال الموقع:
- اذهب إلى **Deployments**
- اضغط على **"Redeploy"** على آخر إصدار

---

## 🔧 إعدادات المشروع

| الإعداد | القيمة |
|---------|--------|
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |
| Node Version | 18.x |

---

## 🚨 حل المشاكل الشائعة

### ❌ خطأ في البناء (Build Error)
```bash
# تأكد من تثبيت جميع المكتبات
npm install

# جرب البناء محلياً
npm run build
```

### ❌ خطأ في متغيرات البيئة
تأكد من إضافة `GEMINI_API_KEY` في:
- Vercel Dashboard → Settings → Environment Variables

### ❌ خطأ 404 في الصفحات
ملف `vercel.json` يحتوي على إعدادات `rewrites` لحل هذه المشكلة.

---

## 📊 روابط مفيدة

- [توثيق Vercel](https://vercel.com/docs)
- [Vercel CLI](https://vercel.com/docs/cli)
- [متغيرات البيئة](https://vercel.com/docs/environment-variables)
- [Vite Deployment](https://vitejs.dev/guide/static-deploy.html)

---

**تم النشر بنجاح! 🎉**
