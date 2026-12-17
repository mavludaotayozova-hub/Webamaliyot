USE silkroad_db;

-- 1. Eng qadimiy 5 ta yodgorlik (WHERE + ORDER BY + LIMIT)
SELECT nomi, asr FROM yodgorliklar WHERE asr <= 15 ORDER BY asr ASC LIMIT 5;

-- 2. Nomida "minor" so'zi bor yodgorliklar (LIKE)
SELECT id, nomi FROM yodgorliklar WHERE nomi LIKE '%minor%';

-- 3. Har bir shaharda nechta yodgorlik bor (COUNT + GROUP BY)
SELECT shahar_id, COUNT(*) AS soni FROM yodgorliklar GROUP BY shahar_id;

-- 4. O'rtacha qurilgan asri 16 dan katta shaharlar (AVG + GROUP BY + HAVING)
SELECT shahar_id, AVG(asr) AS ortacha_asr FROM yodgorliklar GROUP BY shahar_id HAVING AVG(asr) > 16;

-- 5. Umumiy son, eng qadimiy, eng yangi asr va maqbaralar soni (COUNT, MIN, MAX, SUM)
SELECT COUNT(*) AS jami, MIN(asr) AS eng_qadim, MAX(asr) AS eng_yangi, SUM(maqbara) AS maqbaralar FROM yodgorliklar;

-- 6. Yodgorlik va shahar nomi birga (INNER JOIN)
SELECT y.nomi, s.nomi AS shahar FROM yodgorliklar y INNER JOIN shaharlar s ON y.shahar_id = s.id;

-- 7. Barcha shaharlar va yodgorliklar soni, yodgorligi yo'q shahar ham chiqadi (LEFT JOIN)
SELECT s.nomi, COUNT(y.id) AS yodgorliklar_soni FROM shaharlar s LEFT JOIN yodgorliklar y ON y.shahar_id = s.id GROUP BY s.id, s.nomi;

-- 8. Birorta yodgorligi yo'q shaharlar (LEFT JOIN + IS NULL)
SELECT s.nomi FROM shaharlar s LEFT JOIN yodgorliklar y ON y.shahar_id = s.id WHERE y.id IS NULL;

-- 9. Id=1 yodgorlikning tavsifini o'zgartirish (UPDATE, WHERE bilan)
UPDATE yodgorliklar SET tavsif = 'Samarqandning markaziy maydoni, uchta madrasadan iborat.' WHERE id = 1;

-- 10. Sinov yozuvini qo'shib, uni o'chirish (DELETE, WHERE bilan)
INSERT INTO yodgorliklar (nomi, asr, shahar_id) VALUES ('Sinov yodgorlik', 1, 1);
DELETE FROM yodgorliklar WHERE nomi = 'Sinov yodgorlik';
