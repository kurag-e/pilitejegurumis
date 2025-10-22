SHOW DATABASES;

CREATE DATABASE pilitejedb CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE pilitejedb;
-- CATEGORÍAS
INSERT INTO categoria (nombre, descripcion)
VALUES 
('Amigurumis pequeños', 'Peluches de tamaño mini'),
('Amigurumis grandes', 'Peluches medianos o grandes'),
('Llaveros', 'Mini amigurumis para colgar'),
('Decoración', 'Artículos decorativos tejidos'),
('Accesorios', 'Gorros/bufandas');

-- USUARIOS
INSERT INTO usuario (nombre, email, pass, rol, estado, fecha_creacion)
VALUES 
('Admin', 'adminpili@gmail.com', 'olaola', 'ADMIN', 'ACTIVO', '2025-10-19'),
('Clientepop', 'clientepop@piliteje.com', 'ola123', 'CLIENTE', 'ACTIVO', '2025-10-21');

-- PRODUCTOS
INSERT INTO producto (nombre, descripcion, precio, stock, categoria_id, imagen, estado, fecha_creacion)
VALUES
('Amigurumi JK', 'BT21', 12000, 5, 1, 'https://ejemplo.com/conejojk.jpg', 'activo', '2025-10-20'),
('Amigurumi RM', 'BT21', 15000, 3, 2, 'https://ejemplo.com/RMkoganose.jpg', 'activo', '2025-10-20');

