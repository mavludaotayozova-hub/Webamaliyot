USE silkroad_db;

INSERT INTO shaharlar (nomi, viloyat) VALUES
  ('Samarqand', 'Samarqand viloyati'),
  ('Buxoro', 'Buxoro viloyati'),
  ('Xiva', 'Xorazm viloyati'),
  ('Toshkent', 'Toshkent shahri');
-- Toshkentda yodgorlik qo'shilmagan: LEFT JOIN farqini ko'rsatish uchun

INSERT INTO yodgorliklar (nomi, asr, maqbara, rasm, teglar, tavsif, shahar_id) VALUES
  ('Registon maydoni', 15, FALSE, 'images/samarkand1.jpg', 'madrasa,maydon', 'Samarqandning markaziy maydoni. Uch madrasa ro''baro'' turadi: Ulug''bek, Sherdor va Tillakori.', 1),
  ('Bibi-Xonim masjidi', 15, FALSE, 'images/samarkand2.jpg', 'masjid,Amir Temur', 'Amir Temur davrida qurilgan ulkan jome masjidi.', 1),
  ('Go''ri Amir maqbarasi', 15, TRUE, 'images/samarkand3.jpg', 'maqbara,Amir Temur', 'Amir Temur va uning avlodlari dafn etilgan maqbara.', 1),
  ('Ulug''bek rasadxonasi', 15, FALSE, 'images/samarkand4.jpg', 'ilm,astronomiya', 'Mirzo Ulug''bek yulduzlarni kuzatish uchun qurdirgan rasadxona.', 1),
  ('Sherdor madrasasi', 17, FALSE, 'images/samarkand5.jpg', 'madrasa,Registon', 'Registon maydonidagi madrasalardan biri.', 1),
  ('Tillakori madrasasi', 17, FALSE, 'images/samarkand6.jpg', 'madrasa,Registon', 'Registon maydonidagi madrasa, ichki bezaklari tilla bilan bezatilgan.', 1),

  ('Kalon minorasi', 12, FALSE, 'images/bukhara1.jpg', 'minora,Poi Kalon', 'Poi Kalon majmuasidagi baland minora, Buxoroning ramzi.', 2),
  ('Ismoil Somoniy maqbarasi', 10, TRUE, 'images/bukhara2.jpg', 'maqbara,Somoniylar', 'Buxorodagi eng qadimiy mashhur maqbaralardan biri, pishgan g''ishtdan qurilgan.', 2),
  ('Chor Minor', 19, FALSE, 'images/bukhara3.jpg', 'minora,madrasa', 'To''rtta minorali kichik madrasa binosi.', 2),
  ('Labi Hovuz', 17, FALSE, 'images/bukhara4.jpg', 'hovuz,madrasa', 'Hovuz atrofidagi majmua: madrasalar va xonaqoh.', 2),
  ('Bolo Hovuz masjidi', 18, FALSE, 'images/bukhara5.jpg', 'masjid,hovuz', 'Buxorodagi hovuz bo''yidagi masjid.', 2),
  ('Mir-i Arab madrasasi', 16, FALSE, 'images/bukhara6.jpg', 'madrasa', 'Kalon minorasi yaqinidagi faol madrasa.', 2),

  ('Kalta Minor', 19, FALSE, 'images/khiva1.jpg', 'minora,koshin', 'Firuza rangli koshinlar bilan qoplangan, tugallanmagan past minora.', 3),
  ('Toshhovli saroyi', 19, FALSE, 'images/khiva2.jpg', 'saroy,xon', 'Xiva xonlarining saroyi, Ichan Qal''a ichida.', 3),
  ('Islom Xo''ja minorasi', 20, FALSE, 'images/khiva3.jpg', 'minora,madrasa', 'Xivadagi eng baland minora.', 3),
  ('Pahlavon Mahmud maqbarasi', 19, TRUE, 'images/khiva4.jpg', 'maqbara,she''riyat', 'Xivalik pahlavon va shoir Pahlavon Mahmud maqbarasi.', 3);
