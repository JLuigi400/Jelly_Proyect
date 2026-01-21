-- database.sql - Gelatinas Gourmet MX/USA

CREATE DATABASE IF NOT EXISTS gelatinas_gourmet;
USE gelatinas_gourmet;

-- Tabla de usuarios
CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  rol ENUM('admin','cliente') DEFAULT 'cliente',
  fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de productos
CREATE TABLE IF NOT EXISTS productos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  imagen VARCHAR(255) NOT NULL,
  precio DECIMAL(8,2) NOT NULL,
  descripcion TEXT,
  calorias_kg DECIMAL(6,2),
  calorias_lbs DECIMAL(6,2),
  alergenos VARCHAR(255),
  ingredientes TEXT,
  tipo ENUM('leche','agua') NOT NULL,
  origen ENUM('mexico','usa') NOT NULL
);

-- Ejemplo de inserción de productos (rellenar en el paso de catálogo)
-- INSERT INTO productos (nombre, imagen, precio, descripcion, calorias_kg, calorias_lbs, alergenos, ingredientes, tipo, origen) VALUES (...);
