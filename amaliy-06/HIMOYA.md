# 6-ish himoyasi: o'z kodingiz bo'yicha javoblar

**1. Primary key va foreign key farqi?**
Primary key (`id`) jadvaldagi har bir qatorni noyob aniqlaydi. Foreign key (`yodgorliklar.shahar_id`) boshqa jadvalning primary key'iga ulanadi va bog'lanish hosil qiladi. Bazada mavjud bo'lmagan shahar id'sini yozib bo'lmaydi.

**2. 1:N bog'lanishga loyihangizdan misol?**
Bitta shaharda ko'p yodgorlik bor (Samarqandda 6 ta), lekin har bir yodgorlik faqat bitta shaharga tegishli: `shaharlar` (1) → `yodgorliklar` (N).

**3. Narx uchun nega FLOAT emas, DECIMAL?**
`FLOAT` taxminiy qiymat saqlaydi va kasrda yaxlitlash xatosi chiqishi mumkin (0.1 + 0.2 aniq 0.3 bo'lmaydi). `DECIMAL` aniq saqlaydi, shuning uchun pul uchun ishlatiladi. (Mening loyihamda narx ustuni yo'q, shuning uchun `asr` uchun `INT`, matn uchun `VARCHAR/TEXT`, vaqt uchun `DATETIME` ishlatilgan.)

**4. INNER JOIN va LEFT JOIN natijalari qachon farq qiladi?**
`INNER JOIN` faqat ikkala jadvalda mos kelgan qatorlarni beradi. `LEFT JOIN` chap jadvaldagi hamma qatorni beradi, mosi bo'lmasa o'ng tomon `NULL` bo'ladi. Misol: Toshkentda yodgorlik yo'q. `INNER JOIN` da Toshkent chiqmaydi, `LEFT JOIN` da 0 ta bilan chiqadi (`queries.sql`, 6 va 7-so'rovlar).

**5. WHERE siz DELETE nima qiladi?**
Jadvaldagi **hamma** qatorni o'chiradi. Shuning uchun `DELETE` va `UPDATE` doim `WHERE` bilan yoziladi.

**6. SQL Injection qanday ishlaydi va ? parametrlar undan qanday himoya qiladi?**
Foydalanuvchi kiritgan matn SQL'ga qo'shib yozilsa, u ichiga zararli SQL kodi kiritishi mumkin (masalan, `' OR 1=1 --`). `?` bilan yozilganda kiritilgan qiymat alohida yuboriladi va baza uni faqat oddiy qiymat deb hisoblaydi, kod sifatida bajarmaydi. Bizda `db.query("... WHERE id = ?", [id])`.

**7. Nega parol kodda emas, .env faylida saqlanadi?**
Kod GitHub'ga yuklanadi va hamma ko'radi. `.env` esa `.gitignore` da, GitHub'ga chiqmaydi. Parol boshqalarga ko'rinmaydi.

**8. Ulanishlar havzasi (pool) nima uchun kerak?**
Har bir so'rov uchun yangi ulanish ochish sekin. Pool tayyor ulanishlarni saqlaydi, so'rov kelganda bittasini beradi va tugagach qaytarib oladi (`createPool`, `connectionLimit: 10`).

**9. CI/CD nima? Netlify yoki Vercel'da qanday ishlaydi?**
Kod GitHub'ga `push` qilinganda sayt avtomatik tekshirilib, yangilanadi (CI/CD). GitHub Pages, Netlify va Vercel repozitoriyaga ulanadi: har `git push` dan keyin yangi versiya o'zi joylanadi.

**10. GitHub Pages'da Node.js server ishlaydimi? Nega?**
Yo'q. GitHub Pages faqat tayyor fayllarni (HTML, CSS, JS) ko'rsatadi, serverda kod ishga tushirmaydi. Shuning uchun jonli saytda faqat frontend ishlaydi, API va baza himoyada o'z kompyuterimda ko'rsatiladi.

## Himoyada o'zgartirish so'rashsa
- Yangi so'rov: `server.js` ga yangi `app.get(...)` va `db.query(...)`.
- Yangi ustun: `schema.sql` ga ustun, `SQL` o'zgaruvchisiga `y.yangi_ustun`.
- Yangi shahar: `INSERT INTO shaharlar (nomi, viloyat) VALUES (...)`.
