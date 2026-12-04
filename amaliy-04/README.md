# 4-amaliy ish — Xorazm Sayohat (JavaScript, DOM va interaktiv komponentlar)

**Talaba:** Otayazova Mavluda Xurmat qizi
**Guruh:** 943-24
**Loyiha mavzusi:** Turistik veb-sayt («Xorazm Sayohat» — O‘zbekiston bo‘ylab turistik turlar)

## Qo‘shilgan imkoniyatlar
- **A qism (Ma’lumotlar):** `js/data.js` faylida 10 ta turistik yo‘nalish obyekti (`id`, `nomi`, `kategoriya`, `narx`, `mavjud`, `davomiylik`, `rasm`, `teglar`, `tavsif`). Statistika bloki (jami turlar, o‘rtacha narx, eng qimmat tur).
- **B qism (DOM):** `katalog.html` sahifasida kartalarni `createElement` va `textContent` orqali dinamik yaratish; nom bo‘yicha jonli qidiruv (`input`), kategoriya filtri (`change`), narx va nom bo‘yicha saralash (`change`), «Hech narsa topilmadi» holati va natijalar soni.
- **C qism (Interaktiv UI komponentlar):**
  - Modal oyna (`×`, fon ustiga bosish va `Escape` bilan yopish)
  - Event delegation (`#turlar-konteyner` ga bitta `click` tinglovchi, `e.target.closest()`)
  - Forma tekshiruvi (`aloqa.html`, `preventDefault()`, har bir maydon ostida xato matni, muvaffaqiyat xabari va `reset()`)
  - Tungi rejim (`localStorage` da saqlanadi)
  - «Sevimlilar» hisoblagichi (`localStorage` da saqlanadi)
  - Mobil menyu (hamburger tugma)

## Ishlatilgan massiv metodlari
| Metod | Fayl | Vazifasi |
|-------|------|----------|
| `reduce` | `js/katalog.js` | O‘rtacha narx va eng katta narxni hisoblash |
| `find` | `js/katalog.js`, `js/ui.js` | Eng qimmat turni hamda modal/sevimli uchun tanlangan turni `id` bo‘yicha topish |
| `map` | `js/katalog.js` | Turlar massividan kategoriyalar ro‘yxatini olish |
| `filter` | `js/katalog.js`, `js/ui.js` | Qidiruv, kategoriya filtri, noyob kategoriyalar va sevimlilardan o‘chirish |
| `sort` | `js/katalog.js` | Narx bo‘yicha o‘sish/kamayish va nom bo‘yicha alifbo tartibida saralash |
