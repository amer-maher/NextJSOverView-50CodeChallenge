# Next.js Overview + 50 Code Challenges

واجهة بسيطة وجميلة لعرض:
- **50 تحدّي Next.js** (B/I/A) مع صفحة تفاصيل لكل تحدّي
- **مشروعين نهائيين** (Mini LMS + eCommerce)

## تشغيل المشروع

داخل مجلد المشروع:

```bash
npm install
npm run dev
```

ثم افتح `http://localhost:3000`.

## ملاحظة مهمة (الشبكة)

إذا واجهت خطأ مثل `ECONNRESET` أو `EAI_AGAIN` أثناء `npm install` فهذا يعني أن الوصول لـ npm registry عندك فيه مشكلة (DNS/شبكة/Proxy).
حلول سريعة:
- جرّب اتصال مختلف أو VPN
- تأكد من DNS (مثل 1.1.1.1 أو 8.8.8.8)
- إذا كنت خلف proxy اضبط إعدادات npm.

