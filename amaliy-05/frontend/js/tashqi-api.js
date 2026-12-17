// js/tashqi-api.js — Open-Meteo (kalitsiz ochiq API) dan ob-havo olish
// Ikki so'rov ketma-ket: 1) shahar nomidan koordinata, 2) koordinatadan ob-havo

const forma = document.getElementById("ob-forma");
const input = document.getElementById("shahar-nomi");
const tugma = document.getElementById("tugma");
const holat = document.getElementById("holat");
const natija = document.getElementById("natija");

async function qidir(nom) {
  if (nom === "") {
    holat.textContent = "Shahar nomini kiriting";
    return;
  }
  holat.textContent = "Yuklanmoqda...";  // yuklanish holati
  tugma.disabled = true;                 // so'rov ketayotganda tugma o'chiq
  natija.innerHTML = "";

  try {
    // 1) shahar nomi -> koordinata
    const r1 = await fetch("https://geocoding-api.open-meteo.com/v1/search?count=1&language=en&name=" + encodeURIComponent(nom));
    if (!r1.ok) throw new Error("Server xatosi: " + r1.status);
    const g = await r1.json();
    if (!g.results) throw new Error("Bunday shahar topilmadi"); // topilmasa results bo'lmaydi
    const sh = g.results[0];

    // 2) koordinata -> hozirgi ob-havo
    const r2 = await fetch("https://api.open-meteo.com/v1/forecast?current=temperature_2m,relative_humidity_2m,wind_speed_10m&latitude=" + sh.latitude + "&longitude=" + sh.longitude);
    if (!r2.ok) throw new Error("Server xatosi: " + r2.status);
    const w = await r2.json();

    chiqar(sh, w.current);
    holat.textContent = "";
  } catch (e) {
    // TypeError — internet yo'q; boshqa xatolar o'zimiz yozgan xabarlar
    holat.textContent = e instanceof TypeError ? "Internet bilan aloqa yo'q" : "Xatolik: " + e.message;
  } finally {
    tugma.disabled = false; // muvaffaqiyatli bo'lsa ham, xato bo'lsa ham tugma qaytadan yoqiladi
  }
}

function chiqar(shahar, hozir) {
  const karta = document.createElement("div");
  karta.className = "natija-karta";
  const qatorlar = [
    ["Shahar", shahar.name],
    ["Davlat", shahar.country],
    ["Harorat", hozir.temperature_2m + " °C"],
    ["Namlik", hozir.relative_humidity_2m + " %"],
    ["Shamol", hozir.wind_speed_10m + " km/soat"]
  ];
  qatorlar.forEach(([nomi, qiymat]) => {
    const p = document.createElement("p");
    p.textContent = nomi + ": " + qiymat; // textContent — xavfsiz
    karta.append(p);
  });
  natija.append(karta);
}

forma.addEventListener("submit", e => {
  e.preventDefault();
  qidir(input.value.trim());
});
