const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

const XATO = { xato: "Server xatosi" }; // foydalanuvchiga faqat umumiy xabar

// Yodgorlik + shahar nomi (JOIN). Hamma so'rovda shu bir xil boshlanadi.
const SQL = `SELECT y.id, y.nomi, s.nomi AS shahar, y.asr, y.maqbara, y.rasm, y.teglar, y.tavsif
             FROM yodgorliklar y JOIN shaharlar s ON y.shahar_id = s.id`;

// Bazadagi qatorni frontend kutgan ko'rinishga o'tkazadi
const format = r => ({
  ...r,
  maqbara: !!r.maqbara,                                     // 0/1 -> true/false
  teglar: r.teglar ? r.teglar.split(",") : []               // "a,b" -> ["a","b"]
});

// Kiritilgan ma'lumotni tekshiradi. Xato bo'lsa matn, bo'lmasa shahar_id qaytaradi.
async function tekshir(b) {
  if (!b.nomi || !String(b.nomi).trim()) return { xato: "nomi majburiy" };
  const a = Number(b.asr);
  if (!Number.isInteger(a) || a < 1 || a > 21) return { xato: "asr 1 dan 21 gacha butun son bo'lishi kerak" };
  if (!b.shahar) return { xato: "shahar majburiy" };
  const [r] = await db.query("SELECT id FROM shaharlar WHERE nomi = ?", [b.shahar]);
  if (!r.length) return { xato: "bunday shahar bazada yo'q" };
  return { shahar_id: r[0].id };
}

const RASM = { Samarqand: "images/samarkand1.jpg", Buxoro: "images/bukhara1.jpg", Xiva: "images/khiva1.jpg" };
const teglarMatn = t => Array.isArray(t) ? t.join(",") : String(t || "").split(",").map(x => x.trim()).filter(Boolean).join(",");
const mq = v => (v === true || v === "true" || v === "on") ? 1 : 0;

// Shaharlar ro'yxati
app.get("/api/shaharlar", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT id, nomi, viloyat FROM shaharlar ORDER BY nomi");
    res.json(rows);
  } catch (e) { console.error(e); res.status(500).json(XATO); }
});

// 1) Ro'yxat: JOIN bilan shahar nomi, ?q= bo'yicha LIKE qidiruv
app.get("/api/yodgorliklar", async (req, res) => {
  try {
    const q = `%${req.query.q || ""}%`;
    const [rows] = await db.query(`${SQL} WHERE y.nomi LIKE ? OR s.nomi LIKE ? ORDER BY y.id`, [q, q]);
    res.json(rows.map(format));
  } catch (e) { console.error(e); res.status(500).json(XATO); }
});

// 2) Bitta yodgorlik
app.get("/api/yodgorliklar/:id", async (req, res) => {
  try {
    const [rows] = await db.query(`${SQL} WHERE y.id = ?`, [req.params.id]);
    if (!rows.length) return res.status(404).json({ xato: "Topilmadi" });
    res.json(format(rows[0]));
  } catch (e) { console.error(e); res.status(500).json(XATO); }
});

// 3) Qo'shish
app.post("/api/yodgorliklar", async (req, res) => {
  try {
    const t = await tekshir(req.body);
    if (t.xato) return res.status(400).json({ xato: t.xato });
    const b = req.body;
    const [r] = await db.query(
      "INSERT INTO yodgorliklar (nomi, asr, maqbara, rasm, teglar, tavsif, shahar_id) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [String(b.nomi).trim(), Number(b.asr), mq(b.maqbara), b.rasm || RASM[b.shahar] || "images/samarkand1.jpg",
       teglarMatn(b.teglar), String(b.tavsif || "").trim(), t.shahar_id]);
    const [rows] = await db.query(`${SQL} WHERE y.id = ?`, [r.insertId]);
    res.status(201).json(format(rows[0]));
  } catch (e) { console.error(e); res.status(500).json(XATO); }
});

// 4) O'zgartirish
app.put("/api/yodgorliklar/:id", async (req, res) => {
  try {
    const [bor] = await db.query("SELECT id FROM yodgorliklar WHERE id = ?", [req.params.id]);
    if (!bor.length) return res.status(404).json({ xato: "Topilmadi" });
    const t = await tekshir(req.body);
    if (t.xato) return res.status(400).json({ xato: t.xato });
    const b = req.body;
    await db.query(
      "UPDATE yodgorliklar SET nomi = ?, asr = ?, maqbara = ?, rasm = ?, teglar = ?, tavsif = ?, shahar_id = ? WHERE id = ?",
      [String(b.nomi).trim(), Number(b.asr), mq(b.maqbara), b.rasm || RASM[b.shahar] || "images/samarkand1.jpg",
       teglarMatn(b.teglar), String(b.tavsif || "").trim(), t.shahar_id, req.params.id]);
    const [rows] = await db.query(`${SQL} WHERE y.id = ?`, [req.params.id]);
    res.json(format(rows[0]));
  } catch (e) { console.error(e); res.status(500).json(XATO); }
});

// 5) O'chirish
app.delete("/api/yodgorliklar/:id", async (req, res) => {
  try {
    const [r] = await db.query("DELETE FROM yodgorliklar WHERE id = ?", [req.params.id]);
    if (!r.affectedRows) return res.status(404).json({ xato: "Topilmadi" });
    res.json({ xabar: "O'chirildi" });
  } catch (e) { console.error(e); res.status(500).json(XATO); }
});

app.listen(3000, () => console.log("http://localhost:3000"));
