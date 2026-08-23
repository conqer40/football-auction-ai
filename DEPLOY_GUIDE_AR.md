# 🚀 أفضل 4 طرق لرفع واستضافة اللعبة أونلاين مجاناً 100% (بدون Render وبدون Vercel وبدون Netlify)

إذا كنت لا تريد استخدام Render أو Vercel أو Netlify، فإليك أفضل البدائل المجانية 100% التي تدعم سيرفرات Node.js و WebSockets مع روابط عامة مجانية:

---

## 🥇 1. أسهل طريقة بدون أي تسجيل: تشغيل رابط أونلاين فوري من جهازك (خلال ثوانٍ)
- اضغط دبل كليك على: **`مشاركة_أونلاين_مع_الأصدقاء.bat`**
- سيقوم السكربت بفتح سيرفر اللعبة وإعطائك رابط إنترنت عام مشفر مجاني فوراً (مثل: `https://your-game.loca.lt`).
- أرسل الرابط لأصدقائك ليلعبوا معك من أي موبايل أو كمبيوتر في العالم.

---

## 🥈 2. منصة Glitch (موقع Glitch.com) — مجاني 100% وبدون أي بطاقة بنكية
موقع **Glitch** هو أشهر منصة مجانية للمطورين لتشغيل تطبيقات Node.js و WebSockets مدى الحياة.

### خطوات الرفع على Glitch:
1. ادخل على موقع **[Glitch.com](https://glitch.com/)** وسجل دخول مجاناً بحسابك (Google أو GitHub).
2. اضغط على زر **New Project** من الأعلى.
3. اختر **Import from GitHub** وضع رابط مستودع مشروعك على GitHub (أو اختر **glitch-hello-node** واسحب ملفات المشروع داخل المتصفح).
4. في القائمة الجانبية اضغط على ملف **`.env`** وضع:
   ```env
   GEMINI_API_KEY=YOUR_GEMINI_API_KEY
   GEMINI_MODEL=gemini-flash-lite-latest
   PORT=3000
   ```
5. اضغط على زر **Preview** ثم **Open in new window**.
6. مبروك! أصبح لديك رابط دائم 24 ساعة مثل: `https://football-auction-ai.glitch.me`.

---

## 🥉 3. منصة Koyeb (موقع Koyeb.com) — سيرفر سحابي مجاني قوي وسريع
موقع **Koyeb** يقدم خطة مجانية حقيقية (Free Hobby Tier) تدعم WebSockets وتطبيقات Node.js مع شهادة SSL مجانية.

### خطوات الرفع على Koyeb:
1. ادخل على **[Koyeb.com](https://www.koyeb.com/)** وسجل حساب مجاني.
2. اضغط على **Create App** ثم اختر **GitHub**.
3. اختر مستودع اللعبة.
4. في خانة **Environment variables** أضف:
   - `GEMINI_API_KEY`: مفتاح Gemini الخاص بك (أضفه كقيمة سرية ولا تكتبه داخل المستودع)
   - `GEMINI_MODEL`: `gemini-flash-lite-latest`
5. اضغط **Deploy**. سيعطيك رابطاً سريعاً مثل: `https://football-auction-ai-user.koyeb.app`.

---

## 🏅 4. منصة Hugging Face Spaces — استضافة مجانية دائمة مدى الحياة
موقع **Hugging Face** يوفر خدمة Spaces المجانية 100% بدون أي رسوم.

### خطوات الرفع على Hugging Face Spaces:
1. ادخل على **[Hugging Face Spaces](https://huggingface.co/spaces)** وسجل حسابك مجاناً.
2. اضغط **Create new Space**.
3. اختر نوع الـ SDK: **Docker** (Blank).
4. اختر الخطة: **Free CPU (16GB RAM مجاناً)**.
5. ارفع ملفات المشروع (تتضمن ملف `Dockerfile` الجاهز داخل المجلد).
6. أضف الـ API Key في **Settings -> Variables and secrets**.
7. ستحصل على رابط دائم ومفتوح للجميع 24 ساعة.

---

## 🎮 تجربة اللعبة محلياً:
- الرابط المحلي: **[http://localhost:3000](http://localhost:3000)**
