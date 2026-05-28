# Security Checklist — gilsitton.com
> עודכן לאחרונה: 2026-05-28 | גרסה: 1.0  
> קרא וסמן ✅ לפני כל commit של feature/page/טופס חדש.

## 1. Secrets & API Keys
- [ ] אין API keys או tokens בקוד הלקוח
- [ ] מפתח שירות המייל (EmailJS/Resend/SendGrid) נמצא רק בצד שרת
- [ ] .env מופיע ב-.gitignore

## 2. טפסים — חובה לכל טופס חדש
- [ ] קיים Honeypot field (שדה נסתר, מאומת בצד לקוח/שרת)
- [ ] Rate limiting מוגדר (מקסימום 3–5 שליחות לשעה לכל IP)
- [ ] כל קלט שמוחזר למסך עובר sanitization (אין innerHTML על קלט משתמש)
- [ ] אין שמירת פרטי פנייה ב-localStorage / sessionStorage

## 3. Analytics ו-Tracking
- [ ] כלי tracking לא שולחים תוכן שדות טופס (שם, טלפון, הודעה)
- [ ] אין event שמעביר PII (Personally Identifiable Information) לצד שלישי

## 4. ניקוי קוד AI
- [ ] אין קוד בהערות שמכיל credentials או דוגמאות עם נתונים אמיתיים
- [ ] אין placeholder secrets (YOUR_KEY_HERE, test@example.com)
- [ ] אין ספריות ב-package.json שאינן בשימוש ממשי

## 5. Headers
- [ ] X-Frame-Options מוגדר (SAMEORIGIN)
- [ ] Referrer-Policy מוגדר (strict-origin-when-cross-origin)
- [ ] X-Content-Type-Options מוגדר (nosniff)

## 6. קישורים ופרטיות
- [ ] כל external links כוללים rel="noopener noreferrer" (למעט כפתורי צאט רשמיים שהוחרגו במכוון)
- [ ] הודעות שגיאה לא חושפות פרטי מערכת

---
> 💡 רוב הבדיקות האלה אורכות פחות מ-5 דקות.  
> עשייה נכונה מהתחלה חוסכת audit שלם בעתיד.
