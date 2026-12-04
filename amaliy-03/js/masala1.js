// 1-masala. raqamlarYigindisi(n) — butun sonning raqamlari yig'indisini topish
// Yechim: sonni musbat ko'rinishga o'tkazib, while siklida 10 ga bo'lish qoldig'ini yig'indiga qo'shib boraman.
function raqamlarYigindisi(n) {
  let son = Math.abs(Math.trunc(n));
  let yigindi = 0;

  while (son > 0) {
    yigindi += son % 10;
    son = Math.floor(son / 10);
  }

  return yigindi;
}

// Tekshiruvlar
console.log("1-masala:");
console.log(raqamlarYigindisi(4729));   // kutilgan: 22
console.log(raqamlarYigindisi(-305));   // kutilgan: 8
console.log(raqamlarYigindisi(999));    // kutilgan: 27 (o'z misolim)
console.log(raqamlarYigindisi(0));      // kutilgan: 0 (chegaraviy holat)
