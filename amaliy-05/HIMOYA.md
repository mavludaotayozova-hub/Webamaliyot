# 5-ish himoyasi: o'z kodingiz bo'yicha javoblar

**1. Sinxron va asinxron kod farqi?**
Sinxron kod qatorma-qator, har biri tugagach keyingisi bajariladi. Asinxron kod uzoq davom etadigan ishni (internetdan javob kutish) fonda qoldiradi, shu vaqt sahifa qotib qolmaydi. Bizda `fetch` asinxron.

**2. Promise qanday holatlarda bo'ladi?**
Uch holat: `pending` (kutilmoqda), `fulfilled` (muvaffaqiyatli bajarildi), `rejected` (xato bilan tugadi).

**3. await ni oddiy (async bo'lmagan) funksiyada ishlatsa nima bo'ladi?**
Sintaksis xatosi chiqadi. `await` faqat `async` funksiya ichida yoziladi (`yukla()`, `qidir()` ning oldida `async` turibdi).

**4. fetch 404 qaytarsa, catch ishlaydimi? Nega res.ok tekshiriladi?**
Yo'q. `fetch` faqat tarmoq xatosida (internet yo'q) xato beradi. 404 yoki 500 kelsa ham so'rov "bajarilgan" hisoblanadi. Shuning uchun `if (!res.ok) throw new Error(...)` yozamiz, shunda xato `catch` ga tushadi.

**5. REST'da resurs va HTTP metod nimani bildiradi?**
Resurs bu "nima" (`/api/yodgorliklar`), metod bu "nima qilish": GET o'qish, POST yaratish, PUT o'zgartirish, DELETE o'chirish.

**6. PUT va PATCH farqi?**
`PUT` obyektni butunlay almashtiradi (hamma maydon yuboriladi). `PATCH` faqat o'zgargan maydonlarni yangilaydi. Bizda `PUT` bor.

**7. 201, 400 va 404 qachon qaytariladi?**
`201` yangi yodgorlik yaratilganda (POST). `400` mijoz noto'g'ri ma'lumot yuborganda (masalan, `nomi` yo'q yoki `asr` son emas). `404` bunday `id` topilmaganda.

**8. express.json() nima qiladi?**
So'rov tanasidagi JSON matnni o'qib, `req.body` obyektiga aylantiradi. Usiz POST'da `req.body` bo'sh bo'ladi.

**9. CORS xatosi qachon chiqadi va cors() nima qiladi?**
Frontend va server har xil manzilda (port) bo'lsa, brauzer xavfsizlik uchun so'rovni to'sadi. `cors()` server javobiga "boshqa manzildan so'rov kelishi mumkin" degan sarlavha qo'shadi.

**10. Nega node_modules GitHub'ga yuklanmaydi?**
U juda katta va `package.json` dan `npm install` bilan qayta tiklanadi. Shuning uchun `.gitignore` ga yoziladi.

## Himoyada o'zgartirish so'rashsa
- Yangi endpoint: `server.js` ga `app.get(...)` qo'shing.
- Yangi tekshiruv: `tekshir()` ichiga bitta `if`.
- Ob-havoga yangi maydon: `tashqi-api.js` dagi `qatorlar` massiviga bitta qator (masalan, `hozir.wind_speed_10m`).
