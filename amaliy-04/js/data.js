// js/data.js — barcha yodgorliklar ma'lumoti (massiv ichida obyektlar)
// Har bir obyektda 8 ta xususiyat bor:
//   id, nomi, shahar (kategoriya), asr (son qiymat), maqbara (true/false),
//   rasm (manzil), teglar (massiv), tavsif
const yodgorliklar = [
  { id: 1, nomi: "Registon maydoni", shahar: "Samarqand", asr: 15, maqbara: false,
    rasm: "images/samarkand1.jpg", teglar: ["madrasa", "maydon"],
    tavsif: "Samarqandning markaziy maydoni. Uch madrasa ro'baro' turadi: Ulug'bek, Sherdor va Tillakori." },
  { id: 2, nomi: "Bibi-Xonim masjidi", shahar: "Samarqand", asr: 15, maqbara: false,
    rasm: "images/samarkand2.jpg", teglar: ["masjid", "Amir Temur"],
    tavsif: "Amir Temur davrida qurilgan ulkan jome masjidi." },
  { id: 3, nomi: "Go'ri Amir maqbarasi", shahar: "Samarqand", asr: 15, maqbara: true,
    rasm: "images/samarkand3.jpg", teglar: ["maqbara", "Amir Temur"],
    tavsif: "Amir Temur va uning avlodlari dafn etilgan maqbara." },
  { id: 4, nomi: "Ulug'bek rasadxonasi", shahar: "Samarqand", asr: 15, maqbara: false,
    rasm: "images/samarkand4.jpg", teglar: ["ilm", "astronomiya"],
    tavsif: "Mirzo Ulug'bek yulduzlarni kuzatish uchun qurdirgan rasadxona." },

  { id: 5, nomi: "Kalon minorasi", shahar: "Buxoro", asr: 12, maqbara: false,
    rasm: "images/bukhara1.jpg", teglar: ["minora", "Poi Kalon"],
    tavsif: "Poi Kalon majmuasidagi baland minora, Buxoroning ramzi." },
  { id: 6, nomi: "Ismoil Somoniy maqbarasi", shahar: "Buxoro", asr: 10, maqbara: true,
    rasm: "images/bukhara2.jpg", teglar: ["maqbara", "Somoniylar"],
    tavsif: "Buxorodagi eng qadimiy mashhur maqbaralardan biri, pishgan g'ishtdan qurilgan." },
  { id: 7, nomi: "Chor Minor", shahar: "Buxoro", asr: 19, maqbara: false,
    rasm: "images/bukhara3.jpg", teglar: ["minora", "madrasa"],
    tavsif: "To'rtta minorali kichik madrasa binosi." },
  { id: 8, nomi: "Labi Hovuz", shahar: "Buxoro", asr: 17, maqbara: false,
    rasm: "images/bukhara4.jpg", teglar: ["hovuz", "madrasa"],
    tavsif: "Hovuz atrofidagi majmua: madrasalar va xonaqoh." },

  { id: 9, nomi: "Kalta Minor", shahar: "Xiva", asr: 19, maqbara: false,
    rasm: "images/khiva1.jpg", teglar: ["minora", "koshin"],
    tavsif: "Firuza rangli koshinlar bilan qoplangan, tugallanmagan past minora." },
  { id: 10, nomi: "Toshhovli saroyi", shahar: "Xiva", asr: 19, maqbara: false,
    rasm: "images/khiva2.jpg", teglar: ["saroy", "xon"],
    tavsif: "Xiva xonlarining saroyi, Ichan Qal'a ichida." },
  { id: 11, nomi: "Islom Xo'ja minorasi", shahar: "Xiva", asr: 20, maqbara: false,
    rasm: "images/khiva3.jpg", teglar: ["minora", "madrasa"],
    tavsif: "Xivadagi eng baland minora." },
  { id: 12, nomi: "Pahlavon Mahmud maqbarasi", shahar: "Xiva", asr: 19, maqbara: true,
    rasm: "images/khiva4.jpg", teglar: ["maqbara", "she'riyat"],
    tavsif: "Xivalik pahlavon va shoir Pahlavon Mahmud maqbarasi." }
];
