// 5-masala. jamgarmaYigindi(arr) — har bir indeksgacha bo'lgan elementlar yig'indisini hisoblash
// Yechim: joriy yig'indini saqlab borib, har bir elementni unga qo'shaman va yangi massivga joylayman.
function jamgarmaYigindi(arr) {
  const natija = [];
  let joriyYigindi = 0;

  for (const son of arr) {
    joriyYigindi += son;
    natija.push(joriyYigindi);
  }

  return natija;
}

// Tekshiruvlar
console.log("5-masala:");
console.log(jamgarmaYigindi([3, 1, 4, 1, 5])); // kutilgan: [3, 4, 8, 9, 14]
console.log(jamgarmaYigindi([10, -10]));       // kutilgan: [10, 0]
console.log(jamgarmaYigindi([5]));             // kutilgan: [5] (o'z misolim - bitta elementli)
console.log(jamgarmaYigindi([]));              // kutilgan: [] (chegaraviy holat)
