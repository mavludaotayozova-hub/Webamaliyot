const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());          // boshqa manzildan (frontend) so'rov kelishiga ruxsat
app.use(express.json());  // so'rov ichidagi JSON'ni req.body ga aylantiradi

const F = path.join(__dirname, "data.json");
const oqi = () => JSON.parse(fs.readFileSync(F, "utf8"));
const yoz = d => fs.writeFileSync(F, JSON.stringify(d, null, 2));

// Shahar bo'yicha standart rasm (rasm yuborilmasa)
const RASM = { Samarqand: "images/samarkand1.jpg", Buxoro: "images/bukhara1.jpg", Xiva: "images/khiva1.jpg" };

// Kiritilgan ma'lumotni tekshirish: xato bo'lsa matn qaytaradi, bo'lmasa null
const tekshir = b => {
  if (!b.nomi || !String(b.nomi).trim()) return "nomi majburiy";
  if (!b.shahar || !String(b.shahar).trim()) return "shahar majburiy";
  const a = Number(b.asr);
  if (!Number.isInteger(a) || a < 1 || a > 21) return "asr 1 dan 21 gacha butun son bo'lishi kerak";
  return null;
};

// Kelgan ma'lumotni to'g'ri turdagi obyektga aylantiradi
const toza = b => ({
  nomi: String(b.nomi).trim(),
  shahar: String(b.shahar).trim(),
  asr: Number(b.asr),
  maqbara: b.maqbara === true || b.maqbara === "true" || b.maqbara === "on",
  rasm: b.rasm || RASM[String(b.shahar).trim()] || "images/samarkand1.jpg",
  teglar: Array.isArray(b.teglar) ? b.teglar : String(b.teglar || "").split(",").map(t => t.trim()).filter(Boolean),
  tavsif: String(b.tavsif || "").trim()
});

// 1) Ro'yxat. ?q=matn bo'lsa, nomi yoki shahar bo'yicha filtrlaydi
app.get("/api/yodgorliklar", (req, res) => {
  const q = (req.query.q || "").toLowerCase();
  res.json(oqi().filter(m => m.nomi.toLowerCase().includes(q) || m.shahar.toLowerCase().includes(q)));
});

// 2) Bitta yodgorlik
app.get("/api/yodgorliklar/:id", (req, res) => {
  const m = oqi().find(x => x.id === Number(req.params.id));
  if (!m) return res.status(404).json({ xato: "Topilmadi" });
  res.json(m);
});

// 3) Yangi yodgorlik qo'shish
app.post("/api/yodgorliklar", (req, res) => {
  const x = tekshir(req.body);
  if (x) return res.status(400).json({ xato: x });
  const d = oqi();
  const yangi = { id: Math.max(0, ...d.map(m => m.id)) + 1, ...toza(req.body) };
  d.push(yangi);
  yoz(d);
  res.status(201).json(yangi);
});

// 4) O'zgartirish
app.put("/api/yodgorliklar/:id", (req, res) => {
  const d = oqi();
  const i = d.findIndex(m => m.id === Number(req.params.id));
  if (i < 0) return res.status(404).json({ xato: "Topilmadi" });
  const x = tekshir(req.body);
  if (x) return res.status(400).json({ xato: x });
  d[i] = { id: d[i].id, ...toza(req.body) };
  yoz(d);
  res.json(d[i]);
});

// 5) O'chirish
app.delete("/api/yodgorliklar/:id", (req, res) => {
  const d = oqi();
  const i = d.findIndex(m => m.id === Number(req.params.id));
  if (i < 0) return res.status(404).json({ xato: "Topilmadi" });
  const [o] = d.splice(i, 1);
  yoz(d);
  res.json({ xabar: "O'chirildi", yodgorlik: o });
});

app.listen(3000, () => console.log("http://localhost:3000"));
