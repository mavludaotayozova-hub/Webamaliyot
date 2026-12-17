# Himoyaga tayyorgarlik: o'z kodingiz bo'yicha javoblar

**1. map va forEach farqi?**
`forEach` har bir element uchun ish bajaradi, lekin hech narsa qaytarmaydi (`chiqar()` da kartalarni yaratadi). `map` yangi massiv qaytaradi (`yodgorliklar.map(m => m.shahar)` faqat shahar nomlaridan massiv qiladi).

**2. filter va find nima qaytaradi?**
`filter` shartga mos **hamma** elementlardan yangi massiv qaytaradi (bo'sh bo'lishi mumkin). `find` shartga mos **birinchi** elementning o'zini qaytaradi, topilmasa `undefined`.

**3. reduce dagi boshlang'ich qiymat nima uchun kerak?**
Hisoblash qaysi qiymatdan boshlanishini bildiradi. `reduce((s, m) => s + m.asr, 0)` da `s` 0 dan boshlanadi. Usiz birinchi element boshlang'ich qiymat bo'lib qoladi, bo'sh massivda esa xato chiqadi.

**4. sort() (a, b) => a - b siz nega noto'g'ri?**
`sort()` standart holatda elementlarni matn sifatida solishtiradi, shuning uchun 10 soni 9 dan oldin turib qoladi. `a - b` esa sonlarni son sifatida solishtiradi.

**5. querySelector va querySelectorAll farqi?**
`querySelector` birinchi mos elementni qaytaradi. `querySelectorAll` hamma mos elementlar ro'yxatini qaytaradi. (Kodimda `getElementById` ishlatilgan: id bo'yicha bitta elementni topadi.)

**6. textContent va innerHTML farqi, qaysi biri xavfli?**
`textContent` matnni oddiy matn sifatida qo'yadi. `innerHTML` matnni HTML sifatida o'qiydi, shuning uchun foydalanuvchi `<script>` kabi zararli kod kiritsa, u ishlab ketishi mumkin (XSS). Shuning uchun kartalardagi matnlar `textContent` bilan qo'yilgan. `innerHTML = ""` faqat konteynerni tozalash uchun.

**7. Event delegation va e.target.closest() nima?**
Har bir tugmaga alohida tinglovchi qo'ymasdan, bitta tinglovchi ota konteynerga (`#kartalar`) qo'yiladi. Click ichkaridan yuqoriga ko'tarilib keladi. `e.target` ba'zan tugma ichidagi element bo'lishi mumkin, `closest(".batafsil")` esa bosilgan joydan yuqoriga qarab tugmani topadi. Yangi kartalar qayta chizilganda ham tinglovchi ishlayveradi.

**8. preventDefault() formada nimani to'xtatadi?**
Forma yuborilganda sahifaning o'zi yangilanib ketishini. Shunda JavaScript maydonlarni tekshirib, xatolarni ko'rsata oladi.

**9. localStorage ga massivni qanday saqlaysiz va qayta o'qiysiz?**
`localStorage` faqat matn saqlaydi. Massivni `localStorage.setItem("kalit", JSON.stringify(massiv))` bilan saqlaysiz, qayta o'qishda `JSON.parse(localStorage.getItem("kalit"))`. Loyihamda tungi rejim tanlovi shu orqali saqlanadi.

**10. input va change hodisalari farqi?**
`input` har bir o'zgarishda ishlaydi (qidiruvda har harf yozilganda). `change` qiymat tanlanib, maydondan chiqilganda yoki select o'zgarganda ishlaydi (shahar filtri va saralash).

## Himoyada o'zgartirish so'rashsa
- Yangi yodgorlik: `data.js` ga yangi obyekt qo'shing, qolgani o'zi ishlaydi.
- Yangi saralash: `yangila()` ichiga yana bitta `if` va `index.html` dagi select'ga `option`.
- Modal ichiga yangi maydon: `modalOchish()` ga bir qator va `katalog.html` ga bitta `<p>`.
