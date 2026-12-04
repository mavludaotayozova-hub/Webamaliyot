// 4-masala. vaqtFarqi(boshi, oxiri) — "SS:MM" ko'rinishidagi ikki vaqt orasidagi farqni minutlarda topish
// Yechim: har ikki vaqtni ":" bo'yicha soat va minutga ajratib, umumiy minutga o'tkazaman va ayirmasini qaytaraman.
function vaqtFarqi(boshi, oxiri) {
  const [boshiSoat, boshiMinut] = boshi.split(":").map(Number);
  const [oxiriSoat, oxiriMinut] = oxiri.split(":").map(Number);

  const boshlanishMinut = boshiSoat * 60 + boshiMinut;
  const tugashMinut = oxiriSoat * 60 + oxiriMinut;

  return tugashMinut - boshlanishMinut;
}

// Tekshiruvlar
console.log("4-masala:");
console.log(vaqtFarqi("09:15", "13:40")); // kutilgan: 265
console.log(vaqtFarqi("08:30", "08:30")); // kutilgan: 0
console.log(vaqtFarqi("14:05", "16:20")); // kutilgan: 135 (o'z misolim)
console.log(vaqtFarqi("00:00", "23:59")); // kutilgan: 1439 (chegaraviy holat)
