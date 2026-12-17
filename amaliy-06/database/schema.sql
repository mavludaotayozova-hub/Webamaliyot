CREATE DATABASE IF NOT EXISTS silkroad_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE silkroad_db;

DROP TABLE IF EXISTS yodgorliklar;
DROP TABLE IF EXISTS shaharlar;

-- Shaharlar: "bir" tomon
CREATE TABLE shaharlar (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nomi VARCHAR(100) NOT NULL,
  viloyat VARCHAR(100) NOT NULL
);

-- Yodgorliklar: "ko'p" tomon (har bir yodgorlik bitta shaharga tegishli)
CREATE TABLE yodgorliklar (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nomi VARCHAR(150) NOT NULL,
  asr INT NOT NULL,
  maqbara BOOLEAN DEFAULT FALSE,
  rasm VARCHAR(200),
  teglar VARCHAR(200),
  tavsif TEXT,
  shahar_id INT NOT NULL,
  yaratilgan DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (shahar_id) REFERENCES shaharlar(id)
);
