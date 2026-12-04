// 3-masala. juftlarniAjrat(arr) — massivdan faqat juft sonlarni yangi massivga ajratish
// Yechim: massiv elementlari bo'ylab aylanib, 2 ga qoldiqsiz bo'linadiganlarini yangi massivga qo'shaman.
function juftlarniAjrat(arr) {
  const juftlar = [];

  for (const son of arr) {
    if (son % 2 === 0) {
      juftlar.push(son);
    }
  }

  return juftlar;
}

// Tekshiruvlar
console.log("3-masala:");
console.log(juftlarniAjrat([1, 2, 3, 4, 5, 6])); // kutilgan: [2, 4, 6]
console.log(juftlarniAjrat([7, 9]));             // kutilgan: []
console.log(juftlarniAjrat([-4, -3, 0, 12]));    // kutilgan: [-4, 0, 12] (o'z misolim)
console.log(juftlarniAjrat([]));                 // kutilgan: [] (chegaraviy holat)
