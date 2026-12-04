// 2-masala. raqamlarniAjrat(s) — satrdagi barcha raqamlarni tartibi bilan ajratib olish
// Yechim: satrning har bir belgisini tekshirib, '0' dan '9' gacha bo'lganlarini natija satriga qo'shaman.
function raqamlarniAjrat(s) {
  let natija = "";

  for (let i = 0; i < s.length; i++) {
    const belgi = s[i];
    if (belgi >= "0" && belgi <= "9") {
      natija += belgi;
    }
  }

  return natija;
}

// Tekshiruvlar
console.log("2-masala:");
console.log(raqamlarniAjrat("Xona 305, qavat 3")); // kutilgan: "3053"
console.log(raqamlarniAjrat("raqamsiz"));          // kutilgan: ""
console.log(raqamlarniAjrat("Guruh 943-24"));      // kutilgan: "94324" (o'z misolim)
console.log(raqamlarniAjrat(""));                  // kutilgan: "" (chegaraviy holat)
