// js/data.js — Xorazm Sayohat turistik yo'nalishlar ma'lumotlari (10 ta obyekt)
const turlar = [
  {
    id: 1,
    nomi: "Xiva — Ichan Qal'a",
    kategoriya: "tarixiy",
    narx: 850000,
    mavjud: true,
    davomiylik: "2 kun / 1 tun",
    rasm: "rasmlar/xiva.svg",
    teglar: ["UNESCO", "Xorazm", "chegirma"],
    tavsif: "Ochiq osmon ostidagi muzey shahar: Kalta Minor, Juma masjidi, Toshhovli saroyi va milliy Xorazm taomlari."
  },
  {
    id: 2,
    nomi: "Samarqand klassik turi",
    kategoriya: "tarixiy",
    narx: 1450000,
    mavjud: true,
    davomiylik: "3 kun / 2 tun",
    rasm: "rasmlar/samarqand.svg",
    teglar: ["Registon", "Afrosiyob", "yangi"],
    tavsif: "Registon maydoni, Shohi Zinda, Go'ri Amir maqbarasi va Siyob bozori bo'ylab to'liq ekskursiya."
  },
  {
    id: 3,
    nomi: "Buxoro — Sharq durdonasi",
    kategoriya: "tarixiy",
    narx: 1150000,
    mavjud: true,
    davomiylik: "2 kun / 1 tun",
    rasm: "rasmlar/buxoro.svg",
    teglar: ["Poyi Kalon", "Ark", "madaniyat"],
    tavsif: "Poyi Kalon majmuasi, Labi Hovuz, Ark qo'rg'oni va qadimiy hunarmandchilik rastalari."
  },
  {
    id: 4,
    nomi: "Chimyon va Amirsoy tog'lari",
    kategoriya: "tabiat",
    narx: 980000,
    mavjud: true,
    davomiylik: "2 kun / 1 tun",
    rasm: "rasmlar/chimyon.svg",
    teglar: ["tog'", "dor yo'li", "oilaviy"],
    tavsif: "Musaffo tog' havosi, Amirsoy dor yo'li, Chorvoq suv ombori va shinam kottejlarda dam olish."
  },
  {
    id: 5,
    nomi: "Ayozqal'a va Tuproqqal'a",
    kategoriya: "ekspeditsiya",
    narx: 520000,
    mavjud: true,
    davomiylik: "1 kun",
    rasm: "rasmlar/ayozqala.svg",
    teglar: ["cho'l", "o'tov", "Xorazm"],
    tavsif: "Qadimiy Xorazm qal'alari bo'ylab safar, Qizilqum cho'lidagi o'tovlarda tushlik va quyosh botishi manzarasi."
  },
  {
    id: 6,
    nomi: "Shahrisabz — Oqsaroy",
    kategoriya: "tarixiy",
    narx: 920000,
    mavjud: false,
    davomiylik: "2 kun / 1 tun",
    rasm: "rasmlar/shahrisabz.svg",
    teglar: ["Amir Temur", "dovon", "tarix"],
    tavsif: "Taxtaqoracha dovoni orqali go'zal yo'l, Oqsaroy xarobalari va Dorut-Tilovat majmuasi."
  },
  {
    id: 7,
    nomi: "Zomin milliy bog'i",
    kategoriya: "tabiat",
    narx: 780000,
    mavjud: true,
    davomiylik: "2 kun / 1 tun",
    rasm: "rasmlar/zomin.svg",
    teglar: ["archa", "ekotur", "osma ko'prik"],
    tavsif: "Zomin archazorlari, shisha osma ko'prik, sharshara va tog'da piyoda sayr dasturi."
  },
  {
    id: 8,
    nomi: "Orol dengizi ekspeditsiyasi",
    kategoriya: "ekspeditsiya",
    narx: 1850000,
    mavjud: true,
    davomiylik: "3 kun / 2 tun",
    rasm: "rasmlar/orol.svg",
    teglar: ["Mo'ynoq", "Ustyurt", "4x4"],
    tavsif: "Nukus Savitskiy muzeyi, Mo'ynoq kemalar qabristoni, Ustyurt kanyoni va Orol bo'yidagi o'tov lageri."
  },
  {
    id: 9,
    nomi: "Toshkent zamonaviy shahar turi",
    kategoriya: "shahar",
    narx: 690000,
    mavjud: true,
    davomiylik: "1 kun",
    rasm: "rasmlar/toshkent.svg",
    teglar: ["metro", "Chorsu", "Tashkent City"],
    tavsif: "Hazrati Imom majmuasi, Chorsu bozori, Toshkent metrosi bekatlari va kechki Tashkent City sayri."
  },
  {
    id: 10,
    nomi: "Termiz — qadimiy Baqtriya",
    kategoriya: "tarixiy",
    narx: 1280000,
    mavjud: false,
    davomiylik: "2 kun / 1 tun",
    rasm: "rasmlar/termiz.svg",
    teglar: ["Fayoztepa", "arxeologiya", "janub"],
    tavsif: "Fayoztepa budda ibodatxonasi, Hakim at-Termiziy maqbarasi va Termiz arxeologiya muzeyi."
  }
];
