# 🎮 NodyPc Profile Page

صفحة بروفايل NodyPc — مبنية بـ Node.js + Express

---

## 📁 هيكل المشروع

```
nodypc/
├── server.js              ← السيرفر (Node.js / Express)
├── package.json           ← الباكدجز
├── README.md              ← ملف التعليمات
└── public/
    ├── index.html         ← الصفحة الرئيسية
    ├── images/
    │   └── logo.jpg       ← صورة البروفايل
    ├── css/
    │   └── style.css      ← كل الستايلات
    └── js/
        └── player.js      ← مشغّل الموسيقى
```

---

## 🚀 كيفية التشغيل محلياً

### المتطلبات
- [Node.js](https://nodejs.org) (نسخة 16 أو أحدث)

### الخطوات

```bash
# 1. افتح الفولدر
cd nodypc

# 2. ثبّت الباكدجز
npm install

# 3. شغّل السيرفر
npm start
```

ثم افتح المتصفح على: **http://localhost:3000**

> لو عايز تشغّل في وضع التطوير (مع auto-reload):
> ```bash
> npm run dev
> ```

---

## ✏️ كيفية التعديل

### تغيير روابط السوشيال ميديا
افتح `public/index.html` وغيّر الـ `href` في كل زر:

```html
<a href="https://twitch.tv/اسمك" ...>Twitch</a>
<a href="https://tiktok.com/@اسمك" ...>TikTok</a>
<a href="https://youtube.com/@اسمك" ...>YouTube</a>
<a href="https://discord.gg/اسمك" ...>Discord</a>
<a href="https://twitter.com/اسمك" ...>Twitter</a>
<a href="https://instagram.com/اسمك" ...>Instagram</a>
```

### تغيير الأغنية
افتح `public/js/player.js` وغيّر الـ `videoId`:

```js
videoId: "50VNCymT-Cs",  // ← ضع هنا ID الفيديو من YouTube
```

> ID الفيديو هو اللي بعد `?v=` في رابط اليوتيوب
> مثال: `https://youtube.com/watch?v=XXXXXXXX` → الـ ID هو `XXXXXXXX`

### تغيير الصورة
استبدل الملف `public/images/logo.jpg` بصورتك (نفس الاسم).

### تغيير الاسم والتاج لاين
في `public/index.html`:
```html
<div class="username">Nody<span>Pc</span></div>
<div class="tagline">Gamer · Streamer · Content Creator</div>
```

---

## ☁️ رفع على الإنترنت

### على Render (مجاناً)
1. ارفع المشروع على [GitHub](https://github.com)
2. روح على [render.com](https://render.com)
3. اضغط **New → Web Service**
4. اختار الـ Repository
5. Start Command: `npm start`
6. اضغط **Deploy** ✅

### على Railway (مجاناً)
1. روح على [railway.app](https://railway.app)
2. اضغط **New Project → Deploy from GitHub**
3. اختار الـ repo وهيتشغّل تلقائياً ✅

---

## 📞 ملاحظات
- الأغنية بتحتاج إنترنت لأنها من YouTube
- الصورة محفوظة في المشروع مباشرة
