# 4-amaliy ish: Silk Road Wonders (JavaScript bilan jonlantirish)

**Loyiha mavzusi:** Samarqand, Buxoro va Xivaning tarixiy yodgorliklari katalogi.

## Fayllar
| Fayl | Nima qiladi |
| --- | --- |
| `index.html` | Bosh sahifa |
| `katalog.html` | Yodgorliklar katalogi (kartalar JavaScript bilan yaratiladi) |
| `aloqa.html` | Tekshiriladigan aloqa formasi |
| `css/style.css` | Dizayn (kun va tungi rejim) |
| `js/data.js` | 12 ta yodgorlik obyektidan iborat massiv |
| `js/katalog.js` | Chiqarish, qidiruv, filtr, saralash, statistika |
| `js/ui.js` | Tungi rejim, modal oyna, forma tekshiruvi |
| `images/` | Rasmlar |

## Qo'shilgan imkoniyatlar
- A qism: 12 ta obyekt (har birida 8 ta xususiyat, `teglar` massiv), statistika bloki
- B qism: kartalar `createElement` bilan, qidiruv, shahar filtri, saralash (birgalikda ishlaydi), "Hech narsa topilmadi", sanagich
- C qism: "Batafsil" modal oynasi (×, fon va Escape bilan yopiladi), event delegation, forma tekshiruvi, tungi rejim (`localStorage`)

## Massiv metodlari qayerda
| Metod | Fayl va maqsad |
| --- | --- |
| `map` | `katalog.js`: shahar nomlarini ajratib select to'ldirish |
| `filter` | `katalog.js`, `yangila()`: qidiruv va shahar bo'yicha tanlash |
| `reduce` | `katalog.js`: o'rtacha asr va eng qadimiy yodgorlik |
| `sort` | `katalog.js`, `yangila()`: asr va nom bo'yicha saralash |
| `find` | `katalog.js`: tugmadagi `id` bo'yicha yodgorlikni topish |
| `forEach` | `katalog.js`, `chiqar()`: kartalarni yaratish |
