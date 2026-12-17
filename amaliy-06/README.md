# 6-amaliy ish: MySQL, server integratsiyasi va internetga chiqarish

**Loyiha:** Silk Road Wonders. 5-ishdagi `data.json` o'rniga endi MySQL baza ishlatiladi: sayt → API → baza.

**Jonli sayt (frontend):** https://FOYDALANUVCHI.github.io/REPO/amaliy-06/frontend/

## Baza sxemasi (1:N)
```
shaharlar (id PK, nomi, viloyat)  1 ──< N  yodgorliklar (id PK, nomi, asr, maqbara, rasm, teglar, tavsif, shahar_id FK, yaratilgan)
```
Bitta shaharda ko'p yodgorlik bo'ladi, har bir yodgorlik bitta shaharga tegishli.

## Bazani yaratish
XAMPP'da MySQL'ni yoqing. phpMyAdmin yoki MySQL Workbench'da ketma-ket ishga tushiring:
1. `database/schema.sql`
2. `database/seed.sql`

`database/queries.sql` ichida 10 ta SQL so'rov bor (har birining ustida izoh).

## Serverni ishga tushirish
```
cd backend
copy .env.example .env      (Mac/Linux: cp .env.example .env)
```
`.env` ichida bazangiz parolini yozing (XAMPP'da odatda bo'sh qoladi). Keyin:
```
npm install
node server.js
```
Server: http://localhost:3000. Frontend: `frontend/index.html`.

## Endpointlar
| Metod | URL | Tavsif | Javob kodi |
| --- | --- | --- | --- |
| GET | /api/shaharlar | Shaharlar ro'yxati | 200 |
| GET | /api/yodgorliklar | Ro'yxat (JOIN bilan shahar nomi), `?q=` LIKE qidiruv | 200 |
| GET | /api/yodgorliklar/:id | Bitta yodgorlik | 200, 404 |
| POST | /api/yodgorliklar | Qo'shish (`nomi`, `shahar`, `asr`) | 201, 400 |
| PUT | /api/yodgorliklar/:id | O'zgartirish | 200, 400, 404 |
| DELETE | /api/yodgorliklar/:id | O'chirish | 200, 404 |

Xatoda foydalanuvchiga 500 kod va umumiy xabar qaytadi, texnik tafsilot faqat server konsolida chiqadi.

## Xavfsizlik
- Hamma SQL so'rovlar parametrli (`?`), SQL Injection'dan himoya.
- Baza paroli `.env` faylida, u GitHub'ga yuklanmaydi (`.gitignore`). O'rniga parolsiz `.env.example` bor.
