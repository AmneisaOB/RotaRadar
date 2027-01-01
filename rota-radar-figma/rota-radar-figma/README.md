# RotaRadar — Figma Kit (v4 Ocean Blue)

هذا المجلد مصمم للاستيراد المباشر داخل **Figma** كصفحات منفصلة (Pages)، حيث أن ملفات SVG تُستورد تلقائياً إلى Figma كطبقات وأشكال ونصوص قابلة للتعديل بالكامل.

## هيكل الصفحات (Pages)
1. `pages/01-style-guide.svg` — صفحة الـ **Style Guide** (الألوان، الخطوط، المسافات، الزوايا، والشبكة).
2. `pages/02-home-desktop.svg` — الصفحة الرئيسية لسطح المكتب (**Desktop 1440px**).
3. `pages/03-tour-detail-modal.svg` — صفحة/نافذة **تفاصيل الرحلة والحجز**.
4. `pages/04-components.svg` — مكتبة المكونات (**UI Components**: الأزرار، الشارات، الحقول، toast).
5. `pages/05-mobile-view.svg` — تصميم الجوال (**Mobile 390px**).
6. `tokens/design-tokens.json` — متغيرات التصميم بصيغة JSON (للاستخدام مع إضافة **Tokens Studio for Figma**).

## طريقة الاستيراد إلى Figma
1. أنشئ ملف تصميم جديد في **Figma** باسم `RotaRadar v4`.
2. أنشئ 5 صفحات (Pages) في الشريط الجانبي:
   - `01 · Style Guide`
   - `02 · Home (Desktop)`
   - `03 · Tour Detail`
   - `04 · Components`
   - `05 · Mobile`
3. اسحب كل ملف SVG من مجلد `pages/` وأفلته داخل الصفحة المقابلة له.
4. *(اختياري)* ثبّت إضافة **Tokens Studio** واستورد ملف `tokens/design-tokens.json` لإنشاء المتغيرات تلقائياً.
