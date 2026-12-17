// js/katalog.js — katalog sahifasi. Ma'lumot endi data.js dan emas, serverdan keladi.

const API = "http://localhost:3000/api/yodgorliklar";

const konteyner = document.getElementById("kartalar");
const qidiruv = document.getElementById("qidiruv");
const shaharSelect = document.getElementById("shahar");
const saralash = document.getElementById("saralash");
const soni = document.getElementById("soni");
const bosh = document.getElementById("bosh");
const holat = document.getElementById("holat");

let yodgorliklar = []; // server javobi shu yerga tushadi

/* ---------- Serverdan ma'lumot olish ---------- */
async function yukla() {
  holat.textContent = "Yuklanmoqda...";
  try {
    const res = await fetch(API);
    if (!res.ok) throw new Error("Server xatosi: " + res.status);
    yodgorliklar = await res.json();
    holat.textContent = "";
    shaharlarniToldir();
    statistika();
    yangila();
  } catch (e) {
    // server o'chiq bo'lsa ham sahifa qotib qolmaydi, tushunarli xabar chiqadi
    konteyner.innerHTML = "";
    soni.textContent = 0;
    bosh.hidden = true;
    holat.textContent = "Serverga ulanib bo'lmadi. Terminalda 'node server.js' ishlayotganini tekshiring.";
  }
}

/* ---------- Kartalarni massivdan yaratish ---------- */
function chiqar(royxat) {
  konteyner.innerHTML = ""; // faqat konteynerni tozalaymiz

  royxat.forEach(m => {
    const karta = document.createElement("article");
    karta.className = "karta";

    const rasm = document.createElement("img");
    rasm.src = m.rasm;
    rasm.alt = m.nomi;

    const ichi = document.createElement("div");
    ichi.className = "karta-ichi";

    const h3 = document.createElement("h3");
    h3.textContent = m.nomi;

    const p = document.createElement("p");
    p.className = "kul";
    p.textContent = m.shahar + " · " + m.asr + "-asr";

    const teglar = document.createElement("div");
    m.teglar.forEach(t => {
      const s = document.createElement("span");
      s.className = "teg";
      s.textContent = t;
      teglar.append(s);
    });

    const tugmalar = document.createElement("div");
    tugmalar.className = "tugmalar";

    const batafsil = document.createElement("button");
    batafsil.className = "btn batafsil";
    batafsil.dataset.id = m.id;
    batafsil.textContent = "Batafsil";

    const ochirish = document.createElement("button");
    ochirish.className = "btn ochirish";
    ochirish.dataset.id = m.id;
    ochirish.textContent = "O'chirish";

    tugmalar.append(batafsil, ochirish);
    ichi.append(h3, p, teglar, tugmalar);
    karta.append(rasm, ichi);
    konteyner.append(karta);
  });

  soni.textContent = royxat.length;
  bosh.hidden = royxat.length !== 0;
}

/* ---------- Qidiruv + filtr + saralash birgalikda ---------- */
function yangila() {
  const matn = qidiruv.value.trim().toLowerCase();
  const shahar = shaharSelect.value;

  const royxat = yodgorliklar.filter(m => {
    const nomiMos = m.nomi.toLowerCase().includes(matn);
    const shaharMos = shahar === "hammasi" || m.shahar === shahar;
    return nomiMos && shaharMos;
  });

  const tur = saralash.value;
  if (tur === "asr-osish") royxat.sort((a, b) => a.asr - b.asr);
  if (tur === "asr-kamayish") royxat.sort((a, b) => b.asr - a.asr);
  if (tur === "nom") royxat.sort((a, b) => a.nomi.localeCompare(b.nomi));

  chiqar(royxat);
}

/* ---------- Filtr uchun shaharlar ro'yxati ---------- */
function shaharlarniToldir() {
  const tanlangan = shaharSelect.value;
  shaharSelect.length = 1; // faqat "Barcha shaharlar" qoladi
  const shaharlar = [...new Set(yodgorliklar.map(m => m.shahar))];
  shaharlar.forEach(sh => shaharSelect.add(new Option(sh, sh)));
  shaharSelect.value = tanlangan;
  if (!shaharSelect.value) shaharSelect.value = "hammasi";
}

/* ---------- Statistika (reduce bilan) ---------- */
function statistika() {
  document.getElementById("st-jami").textContent = yodgorliklar.length;
  if (yodgorliklar.length === 0) {
    document.getElementById("st-ortacha").textContent = "—";
    document.getElementById("st-qadim").textContent = "—";
    return;
  }
  const yigindi = yodgorliklar.reduce((s, m) => s + m.asr, 0);
  const eng = yodgorliklar.reduce((a, m) => (m.asr < a.asr ? m : a));
  document.getElementById("st-ortacha").textContent = (yigindi / yodgorliklar.length).toFixed(1) + "-asr";
  document.getElementById("st-qadim").textContent = eng.nomi;
}

/* ---------- Yangi yodgorlik qo'shish (POST) ---------- */
document.getElementById("qosh-forma").addEventListener("submit", async e => {
  e.preventDefault();
  const forma = e.target;
  try {
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(forma)))
    });
    if (!res.ok) {
      const d = await res.json();
      holat.textContent = d.xato; // 400 bo'lsa, server aytgan xatoni ko'rsatamiz
      return;
    }
    forma.reset();
    yukla(); // ro'yxatni serverdan qayta olamiz
  } catch (err) {
    holat.textContent = "Serverga ulanib bo'lmadi.";
  }
});

/* ---------- O'chirish (DELETE) ---------- */
async function ochir(id) {
  if (!confirm("Rostdan o'chirasizmi?")) return;
  try {
    const res = await fetch(API + "/" + id, { method: "DELETE" });
    if (!res.ok) throw new Error();
    yukla();
  } catch (err) {
    holat.textContent = "O'chirib bo'lmadi.";
  }
}

/* ---------- Hodisalar ---------- */
qidiruv.addEventListener("input", yangila);
shaharSelect.addEventListener("change", yangila);
saralash.addEventListener("change", yangila);

// Event delegation: bitta tinglovchi, ikkita tugma turi uchun
konteyner.addEventListener("click", e => {
  const batafsil = e.target.closest(".batafsil");
  const ochirish = e.target.closest(".ochirish");
  if (batafsil) {
    const m = yodgorliklar.find(x => x.id === Number(batafsil.dataset.id));
    modalOchish(m);
  }
  if (ochirish) {
    ochir(Number(ochirish.dataset.id));
  }
});

yukla(); // sahifa ochilganda serverdan olamiz
