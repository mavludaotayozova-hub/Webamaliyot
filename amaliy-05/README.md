# 5-amaliy ish: Tashqi API va o'z REST API'im

**Loyiha:** Silk Road Wonders (Samarqand, Buxoro, Xiva yodgorliklari). 4-amaliy ishdagi `data.js` massivi endi serverdan keladi.

## Ishga tushirish
```
cd backend
npm install
node server.js
```
Server: http://localhost:3000. Keyin `frontend/index.html` ni brauzerda oching (katalog: `katalog.html`, ob-havo: `api-sahifa.html`).

## Endpointlar
| Metod | URL | Tavsif | Javob kodi |
| --- | --- | --- | --- |
| GET | /api/yodgorliklar | Ro'yxat, `?q=matn` bilan qidiruv | 200 |
| GET | /api/yodgorliklar/:id | Bitta yodgorlik | 200, 404 |
| POST | /api/yodgorliklar | Yangi yodgorlik qo'shish | 201, 400 |
| PUT | /api/yodgorliklar/:id | Yodgorlikni o'zgartirish | 200, 400, 404 |
| DELETE | /api/yodgorliklar/:id | Yodgorlikni o'chirish | 200, 404 |

Majburiy maydonlar: `nomi`, `shahar`, `asr` (1 dan 21 gacha butun son). Qolganlari: `maqbara`, `rasm`, `teglar`, `tavsif`.

## Tashqi API
`frontend/api-sahifa.html`: Open-Meteo (kalit talab qilmaydi). Shahar nomi yoziladi, harorat, namlik va shamol tezligi chiqadi. Yuklanish holati, xato holati va tugmani vaqtincha o'chirish bor.
