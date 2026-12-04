// js/katalog.js — Statistika, DOM orqali chiqarish, qidiruv, filtr va saralash
(function () {
  const konteyner = document.querySelector("#turlar-konteyner");
  if (!konteyner || typeof turlar === "undefined") {
    return;
  }

  const qidiruvInput = document.querySelector("#qidiruv");
  const kategoriyaSelect = document.querySelector("#kategoriya-filtr");
  const saralashSelect = document.querySelector("#saralash");
  const topilganSoni = document.querySelector("#topilgan-soni");

  const jamiSoniEl = document.querySelector("#stat-jami");
  const ortachaNarxEl = document.querySelector("#stat-ortacha");
  const engQimmatEl = document.querySelector("#stat-eng-qimmat");

  function narxniFormatla(son) {
    return son.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so‘m";
  }

  // A qism: reduce va find yordamida statistika hisoblash
  function statistikaniChiqar() {
    const jami = turlar.length;
    const umumiyNarx = turlar.reduce((yigindi, tur) => yigindi + tur.narx, 0);
    const ortachaNarx = Math.round(umumiyNarx / jami);

    const engKattaNarx = turlar.reduce((maks, tur) => (tur.narx > maks ? tur.narx : maks), 0);
    const engQimmatTur = turlar.find((tur) => tur.narx === engKattaNarx);

    if (jamiSoniEl) jamiSoniEl.textContent = jami + " ta tur";
    if (ortachaNarxEl) ortachaNarxEl.textContent = narxniFormatla(ortachaNarx);
    if (engQimmatEl && engQimmatTur) {
      engQimmatEl.textContent = engQimmatTur.nomi + " (" + narxniFormatla(engQimmatTur.narx) + ")";
    }
  }

  // Kategoriya selectini map yordamida to'ldirish
  function kategoriyalarniToldir() {
    const kategoriyaNomlari = {
      tarixiy: "Tarixiy shaharlar",
      tabiat: "Tabiat va tog‘lar",
      ekspeditsiya: "Ekspeditsiya",
      shahar: "Shahar turlari"
    };

    const barchaKategoriyalar = turlar.map((tur) => tur.kategoriya);
    const noyobKategoriyalar = barchaKategoriyalar.filter(
      (kat, indeks, massiv) => massiv.indexOf(kat) === indeks
    );

    noyobKategoriyalar.forEach((kat) => {
      const option = document.createElement("option");
      option.value = kat;
      option.textContent = kategoriyaNomlari[kat] || kat;
      kategoriyaSelect.append(option);
    });
  }

  // B qism: kartalarni createElement va textContent bilan yaratish
  function chiqar(royxat) {
    konteyner.textContent = "";
    topilganSoni.textContent = "Ko‘rsatilmoqda: " + royxat.length + " ta tur";

    if (royxat.length === 0) {
      const xabar = document.createElement("div");
      xabar.className = "bosh-xabar";
      xabar.textContent = "Hech narsa topilmadi";
      konteyner.append(xabar);
      return;
    }

    const sevimlilar = window.sevimlilarniOlish ? window.sevimlilarniOlish() : [];

    royxat.forEach((tur) => {
      const karta = document.createElement("article");
      karta.className = "karta";
      karta.dataset.id = String(tur.id);

      const belgi = document.createElement("span");
      belgi.className = tur.mavjud ? "belgi" : "belgi belgi-band";
      belgi.textContent = tur.mavjud ? "Joy bor" : "Joy tugagan";

      const rasm = document.createElement("img");
      rasm.src = tur.rasm;
      rasm.alt = tur.nomi + " rasmi";

      const sarlavha = document.createElement("h3");
      sarlavha.textContent = tur.nomi;

      const davomiylik = document.createElement("p");
      davomiylik.textContent = "Davomiyligi: " + tur.davomiylik;

      const narx = document.createElement("p");
      narx.className = "narx";
      narx.textContent = narxniFormatla(tur.narx);

      const teglarQuti = document.createElement("div");
      teglarQuti.className = "teglar-qatori";
      tur.teglar.forEach((tegMatn) => {
        const span = document.createElement("span");
        span.className = "teg";
        span.textContent = "#" + tegMatn;
        teglarQuti.append(span);
      });

      const amallar = document.createElement("div");
      amallar.className = "karta-amallar";

      const batafsilTugma = document.createElement("button");
      batafsilTugma.type = "button";
      batafsilTugma.className = "tugma batafsil-tugma";
      batafsilTugma.textContent = "Batafsil";

      const sevimliTugma = document.createElement("button");
      sevimliTugma.type = "button";
      const tanlangan = sevimlilar.includes(tur.id);
      sevimliTugma.className = tanlangan
        ? "tugma tugma-ikkinchi sevimli-tugma tugma-sevimli-faol"
        : "tugma tugma-ikkinchi sevimli-tugma";
      sevimliTugma.textContent = tanlangan ? "★ Sevimlida" : "☆ Sevimli";

      amallar.append(batafsilTugma, sevimliTugma);
      karta.append(belgi, rasm, sarlavha, davomiylik, narx, teglarQuti, amallar);
      konteyner.append(karta);
    });
  }

  // Qidiruv, filtr va saralashni birgalikda bajarish
  function yangila() {
    const qidiruvMatn = qidiruvInput.value.trim().toLowerCase();
    const tanlanganKategoriya = kategoriyaSelect.value;
    const saralashTuri = saralashSelect.value;

    let natija = turlar.filter((tur) => {
      const nomMos = tur.nomi.toLowerCase().includes(qidiruvMatn);
      const kategoriyaMos = tanlanganKategoriya === "barchasi" || tur.kategoriya === tanlanganKategoriya;
      return nomMos && kategoriyaMos;
    });

    // Asl massivni o'zgartirmaslik uchun nusxa ustida sort()
    natija = [...natija];
    if (saralashTuri === "narx-osish") {
      natija.sort((a, b) => a.narx - b.narx);
    } else if (saralashTuri === "narx-kamayish") {
      natija.sort((a, b) => b.narx - a.narx);
    } else if (saralashTuri === "nom-az") {
      natija.sort((a, b) => a.nomi.localeCompare(b.nomi, "uz"));
    }

    chiqar(natija);
  }

  window.katalogniYangila = yangila;

  qidiruvInput.addEventListener("input", yangila);
  kategoriyaSelect.addEventListener("change", yangila);
  saralashSelect.addEventListener("change", yangila);

  statistikaniChiqar();
  kategoriyalarniToldir();
  yangila();
})();
