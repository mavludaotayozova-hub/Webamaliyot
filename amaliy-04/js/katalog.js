// js/katalog.js — katalog sahifasi: chiqarish, qidiruv, filtr, saralash, statistika

const konteyner = document.getElementById("kartalar");
const qidiruv = document.getElementById("qidiruv");
const shaharSelect = document.getElementById("shahar");
const saralash = document.getElementById("saralash");
const soni = document.getElementById("soni");
const bosh = document.getElementById("bosh");

/* ---------- Kartalarni massivdan yaratish ---------- */
function chiqar(royxat) {
  konteyner.innerHTML = ""; // eski kartalarni tozalaymiz (bu yerda foydalanuvchi matni yo'q)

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

    const tugma = document.createElement("button");
    tugma.className = "btn batafsil";
    tugma.dataset.id = m.id;      // qaysi yodgorlik ekanini tugmaga yozib qo'yamiz
    tugma.textContent = "Batafsil";

    ichi.append(h3, p, teglar, tugma);
    karta.append(rasm, ichi);
    konteyner.append(karta);
  });

  soni.textContent = royxat.length;       // ko'rsatilayotganlar soni
  bosh.hidden = royxat.length !== 0;      // hech narsa bo'lmasa xabar chiqadi
}

/* ---------- Qidiruv + filtr + saralash birgalikda ---------- */
function yangila() {
  const matn = qidiruv.value.trim().toLowerCase();
  const shahar = shaharSelect.value;

  // filter yangi massiv qaytaradi, asl yodgorliklar massivi o'zgarmaydi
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

/* ---------- Select ichidagi shaharlar massivdan olinadi ---------- */
// map: har bir obyektdan faqat shahar nomini oladi; Set takrorlarni olib tashlaydi
const shaharlar = [...new Set(yodgorliklar.map(m => m.shahar))];
shaharlar.forEach(sh => shaharSelect.add(new Option(sh, sh)));

/* ---------- Statistika (reduce bilan) ---------- */
const yigindi = yodgorliklar.reduce((s, m) => s + m.asr, 0); // 0 — boshlang'ich qiymat
const ortacha = yigindi / yodgorliklar.length;
const eng = yodgorliklar.reduce((a, m) => (m.asr < a.asr ? m : a)); // eng qadimiysi

document.getElementById("st-jami").textContent = yodgorliklar.length;
document.getElementById("st-ortacha").textContent = ortacha.toFixed(1) + "-asr";
document.getElementById("st-qadim").textContent = eng.nomi;

/* ---------- Hodisalar ---------- */
qidiruv.addEventListener("input", yangila);       // har harf yozilganda
shaharSelect.addEventListener("change", yangila); // tanlov o'zgarganda
saralash.addEventListener("change", yangila);

// Event delegation: bitta tinglovchi ota konteynerda, har bir kartada emas
konteyner.addEventListener("click", e => {
  const tugma = e.target.closest(".batafsil"); // bosilgan joydan yuqoriga tugmani qidiradi
  if (!tugma) return;                          // boshqa joy bosilgan bo'lsa, hech narsa qilmaymiz
  const m = yodgorliklar.find(x => x.id === Number(tugma.dataset.id)); // find: id bo'yicha bittasini topadi
  modalOchish(m);
});

yangila(); // sahifa ochilganda hammasini chiqaramiz
