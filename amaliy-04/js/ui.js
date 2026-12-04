// js/ui.js — Modal, event delegation, forma tekshiruvi, tungi rejim, sevimlilar va mobil menyu
(function () {
  const SEVIMLILAR_KALIT = "xorazm_sayohat_sevimlilar";
  const MAVZU_KALIT = "xorazm_sayohat_tungi_rejim";

  // 1. Sevimlilar (localStorage)
  function sevimlilarniOlish() {
    try {
      const saqlangan = localStorage.getItem(SEVIMLILAR_KALIT);
      return saqlangan ? JSON.parse(saqlangan) : [];
    } catch {
      return [];
    }
  }

  function sevimlilarniSaqlash(royxat) {
    localStorage.setItem(SEVIMLILAR_KALIT, JSON.stringify(royxat));
    sevimliHisoblagichniYangila();
  }

  function sevimliHisoblagichniYangila() {
    const hisoblagich = document.querySelector("#sevimli-soni");
    if (hisoblagich) {
      hisoblagich.textContent = String(sevimlilarniOlish().length);
    }
  }

  window.sevimlilarniOlish = sevimlilarniOlish;

  // 2. Tungi rejim (localStorage)
  const mavzuTugma = document.querySelector("#mavzu-tugma");
  if (localStorage.getItem(MAVZU_KALIT) === "ha") {
    document.body.classList.add("tungi-rejim");
  }

  function mavzuMatniniYangila() {
    if (!mavzuTugma) return;
    const tungi = document.body.classList.contains("tungi-rejim");
    mavzuTugma.textContent = tungi ? "☀ Kunduzgi" : "☾ Tungi";
  }

  if (mavzuTugma) {
    mavzuMatniniYangila();
    mavzuTugma.addEventListener("click", () => {
      document.body.classList.toggle("tungi-rejim");
      const tungi = document.body.classList.contains("tungi-rejim");
      localStorage.setItem(MAVZU_KALIT, tungi ? "ha" : "yoq");
      mavzuMatniniYangila();
    });
  }

  // 3. Mobil menyu (hamburger tugma)
  const mobilTugma = document.querySelector("#mobil-tugma");
  const menyuRoyxat = document.querySelector("#menyu-royxat");
  if (mobilTugma && menyuRoyxat) {
    mobilTugma.addEventListener("click", () => {
      const ochiq = menyuRoyxat.classList.toggle("ochiq");
      mobilTugma.setAttribute("aria-expanded", String(ochiq));
    });
  }

  // 4. Modal oyna va Event Delegation (katalog.html)
  const konteyner = document.querySelector("#turlar-konteyner");
  const modalFon = document.querySelector("#tur-modal");
  const modalYopish = document.querySelector("#modal-yopish");

  function modalniOch(tur) {
    if (!modalFon) return;
    document.querySelector("#modal-rasm").src = tur.rasm;
    document.querySelector("#modal-rasm").alt = tur.nomi + " rasmi";
    document.querySelector("#modal-nomi").textContent = tur.nomi;
    document.querySelector("#modal-davomiylik").textContent = "Davomiyligi: " + tur.davomiylik;
    document.querySelector("#modal-narx").textContent =
      "Narxi: " + tur.narx.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so‘m";
    document.querySelector("#modal-holat").textContent = tur.mavjud
      ? "Holati: Hozirda bo‘sh joylar mavjud"
      : "Holati: Joriy guruh to‘lgan";
    document.querySelector("#modal-tavsif").textContent = tur.tavsif;

    const teglarQuti = document.querySelector("#modal-teglar");
    teglarQuti.textContent = "";
    tur.teglar.forEach((teg) => {
      const span = document.createElement("span");
      span.className = "teg";
      span.textContent = "#" + teg;
      teglarQuti.append(span);
    });

    modalFon.classList.add("ochiq");
    modalFon.setAttribute("aria-hidden", "false");
  }

  function modalniYop() {
    if (!modalFon) return;
    modalFon.classList.remove("ochiq");
    modalFon.setAttribute("aria-hidden", "true");
  }

  if (konteyner && typeof turlar !== "undefined") {
    // Event delegation: bitta tinglovchi ota konteynerda
    konteyner.addEventListener("click", (e) => {
      const karta = e.target.closest(".karta");
      if (!karta) return;

      const id = Number(karta.dataset.id);
      const tanlanganTur = turlar.find((tur) => tur.id === id);
      if (!tanlanganTur) return;

      if (e.target.closest(".batafsil-tugma")) {
        modalniOch(tanlanganTur);
      } else if (e.target.closest(".sevimli-tugma")) {
        let sevimlilar = sevimlilarniOlish();
        if (sevimlilar.includes(id)) {
          sevimlilar = sevimlilar.filter((item) => item !== id);
        } else {
          sevimlilar.push(id);
        }
        sevimlilarniSaqlash(sevimlilar);
        if (window.katalogniYangila) {
          window.katalogniYangila();
        }
      }
    });
  }

  if (modalYopish) {
    modalYopish.addEventListener("click", modalniYop);
  }

  if (modalFon) {
    modalFon.addEventListener("click", (e) => {
      if (e.target === modalFon) {
        modalniYop();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalFon && modalFon.classList.contains("ochiq")) {
      modalniYop();
    }
  });

  // 5. Forma tekshiruvi (aloqa.html)
  const forma = document.querySelector("#band-qilish-forma");
  if (forma) {
    const muvaffaqiyatEl = document.querySelector("#forma-muvaffaqiyat");

    function xatoKorsat(maydonId, matn) {
      const maydon = document.querySelector("#" + maydonId);
      const xatoEl = document.querySelector("#xato-" + maydonId);
      if (xatoEl) xatoEl.textContent = matn;
      if (maydon) {
        if (matn) {
          maydon.classList.add("maydon-xato");
        } else {
          maydon.classList.remove("maydon-xato");
        }
      }
    }

    forma.addEventListener("submit", (e) => {
      e.preventDefault();
      let togri = true;

      const ism = document.querySelector("#ism").value.trim();
      const email = document.querySelector("#email").value.trim();
      const telefon = document.querySelector("#telefon").value.trim();
      const sana = document.querySelector("#sana").value.trim();
      const izoh = document.querySelector("#izoh").value.trim();

      if (ism.length < 3) {
        xatoKorsat("ism", "Ism va familiya kamida 3 ta belgidan iborat bo‘lishi kerak.");
        togri = false;
      } else {
        xatoKorsat("ism", "");
      }

      const emailAndoza = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailAndoza.test(email)) {
        xatoKorsat("email", "To‘g‘ri elektron pochta manzilini kiriting (masalan: ism@mail.uz).");
        togri = false;
      } else {
        xatoKorsat("email", "");
      }

      const telefonAndoza = /^\+998[0-9]{9}$/;
      if (!telefonAndoza.test(telefon)) {
        xatoKorsat("telefon", "Telefon raqami +998XXXXXXXXX ko‘rinishida bo‘lishi shart.");
        togri = false;
      } else {
        xatoKorsat("telefon", "");
      }

      if (!sana) {
        xatoKorsat("sana", "Safar boshlanish sanasini tanlang.");
        togri = false;
      } else {
        xatoKorsat("sana", "");
      }

      if (izoh.length < 10) {
        xatoKorsat("izoh", "Izoh kamida 10 ta belgidan iborat bo‘lishi kerak.");
        togri = false;
      } else {
        xatoKorsat("izoh", "");
      }

      if (togri) {
        muvaffaqiyatEl.textContent =
          "Rahmat, " + ism + "! Arizangiz qabul qilindi. Tez orada siz bilan bog‘lanamiz.";
        muvaffaqiyatEl.classList.add("korinadi");
        forma.reset();
      } else {
        muvaffaqiyatEl.classList.remove("korinadi");
      }
    });
  }

  sevimliHisoblagichniYangila();
})();
