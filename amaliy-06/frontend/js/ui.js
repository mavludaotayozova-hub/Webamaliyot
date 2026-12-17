// js/ui.js — barcha sahifalarda ishlaydigan komponentlar:
// 1) tungi rejim, 2) modal oyna, 3) forma tekshiruvi

/* ---------- 1. Tungi rejim (tanlov komponent, localStorage) ---------- */
const tungiTugma = document.getElementById("tungi");

function rejimniYangila() {
  const tungi = document.body.classList.contains("tungi");
  tungiTugma.textContent = tungi ? "☀️" : "🌙";
  try {
    localStorage.setItem("rejim", tungi ? "tungi" : "kun"); // tanlovni eslab qolamiz
  } catch (e) {} // brauzer saqlashga ruxsat bermasa, sayt baribir ishlayveradi
}

// Sahifa ochilganda oldingi tanlovni o'qiymiz
try {
  if (localStorage.getItem("rejim") === "tungi") {
    document.body.classList.add("tungi");
  }
} catch (e) {}
tungiTugma.addEventListener("click", () => {
  document.body.classList.toggle("tungi"); // class bor bo'lsa olib tashlaydi, yo'q bo'lsa qo'shadi
  rejimniYangila();
});
rejimniYangila();

/* ---------- 2. Modal oyna (faqat katalog sahifasida bor) ---------- */
const modal = document.getElementById("modal");

function modalOchish(m) {
  // Matnlar textContent bilan qo'yiladi (innerHTML emas, XSS dan himoya)
  document.getElementById("m-rasm").src = m.rasm;
  document.getElementById("m-rasm").alt = m.nomi;
  document.getElementById("m-nomi").textContent = m.nomi;
  document.getElementById("m-shahar").textContent = m.shahar + ", " + m.asr + "-asr";
  document.getElementById("m-tavsif").textContent = m.tavsif;
  document.getElementById("m-teglar").textContent = "Teglar: " + m.teglar.join(", ");
  modal.hidden = false;
}

function modalYopish() {
  modal.hidden = true;
}

if (modal) {
  // Yopish: × tugmasi
  document.getElementById("yopish").addEventListener("click", modalYopish);
  // Yopish: fon ustiga bosish (oq quti ichiga emas, aynan qora fonga)
  modal.addEventListener("click", e => {
    if (e.target === modal) modalYopish();
  });
  // Yopish: Escape tugmasi
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") modalYopish();
  });
}

/* ---------- 3. Forma tekshiruvi (aloqa.html) ---------- */
const forma = document.getElementById("aloqa-forma");

// Maydon ostiga xato matnini yozadi. Xato yo'q bo'lsa true qaytaradi.
function xatoYoz(maydon, matn) {
  document.getElementById(maydon + "-xato").textContent = matn;
  return matn === "";
}

if (forma) {
  forma.addEventListener("submit", e => {
    e.preventDefault(); // sahifa yangilanib ketishini to'xtatamiz

    const ism = document.getElementById("ism").value.trim();
    const email = document.getElementById("email").value.trim();
    const telefon = document.getElementById("telefon").value.trim();
    const xabar = document.getElementById("xabar").value.trim();

    let ismXato = "";
    if (ism === "") ismXato = "Ismni kiriting";
    else if (ism.length < 2) ismXato = "Ism kamida 2 ta harfdan iborat bo'lsin";

    let emailXato = "";
    if (email === "") emailXato = "Emailni kiriting";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) emailXato = "Email noto'g'ri (masalan: ali@mail.com)";

    let telXato = "";
    if (telefon === "") telXato = "Telefonni kiriting";
    else if (!/^\+998\d{9}$/.test(telefon)) telXato = "Format: +998901234567";

    let xabarXato = "";
    if (xabar === "") xabarXato = "Xabarni yozing";
    else if (xabar.length < 10) xabarXato = "Xabar kamida 10 ta belgidan iborat bo'lsin";
    else if (xabar.length > 300) xabarXato = "Xabar 300 ta belgidan oshmasin";

    // Har to'rtta maydon uchun xatoni ko'rsatamiz
    const a = xatoYoz("ism", ismXato);
    const b = xatoYoz("email", emailXato);
    const c = xatoYoz("telefon", telXato);
    const d = xatoYoz("xabar", xabarXato);

    const ok = document.getElementById("muvaffaqiyat");
    if (a && b && c && d) {
      ok.hidden = false;   // muvaffaqiyat xabari
      forma.reset();       // forma tozalanadi
    } else {
      ok.hidden = true;
    }
  });
}
