-- phpMyAdmin SQL Dump
-- version 4.7.0
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 23-10-2025 a las 01:24:00
-- Versión del servidor: 10.1.25-MariaDB
-- Versión de PHP: 5.6.31

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET AUTOCOMMIT = 0;
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `pilitejedb`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `categoria`
--

CREATE TABLE `categoria` (
  `id` bigint(20) NOT NULL,
  `nombre` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `descripcion` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `categoria`
--

INSERT INTO `categoria` (`id`, `nombre`, `descripcion`) VALUES
(1, 'BT21', 'Colección BT21'),
(2, 'Idols', 'Amigurumis de idols'),
(3, 'Otros', 'Otros amigurumis');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `producto`
--

CREATE TABLE `producto` (
  `id` bigint(20) NOT NULL,
  `nombre` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `descripcion` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `precio` int(11) NOT NULL,
  `stock` int(11) NOT NULL,
  `stock_critico` int(11) DEFAULT NULL,
  `imagen` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `estado` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fecha_creacion` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `categoria_id` bigint(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `producto`
--

INSERT INTO `producto` (`id`, `nombre`, `descripcion`, `precio`, `stock`, `stock_critico`, `imagen`, `estado`, `fecha_creacion`, `categoria_id`) VALUES
(1, 'Amigurumi Hobi', 'Amigurumi de Hobi tejido a mano.', 10000, 8, 9, '', 'ACTIVO', '2025-10-22', 1),
(2, 'Amigurumi Kookie', 'Hecho a mano con algodón suave.', 12000, 15, NULL, '../img/kookie.jpeg', 'ACTIVO', '2025-10-22', 1),
(3, 'Amigurumi Koya', 'Koya tejido a crochet, suave y decorativo.', 12000, 5, NULL, '../img/rapmonster.jpeg', 'ACTIVO', '2025-10-22', 1),
(4, 'Amigurumi Van', 'Amigurumi de Van tejido a mano.', 14000, 4, NULL, '../img/coso.jpeg', 'ACTIVO', '2025-10-22', 1),
(5, 'Amigurumi Jhope', 'Hecho a mano con algodón suave.', 10000, 6, NULL, '../img/jhope.png', 'ACTIVO', '2025-10-22', 2),
(6, 'Amigurumi RJ', 'Amigurumi de RJ tejido a mano.', 12000, 7, NULL, '../img/ovejita.jpeg', 'ACTIVO', '2025-10-22', 1),
(7, 'Amigurumi Chimmy', 'Muñeco tejido a crochet inspirado en Chimmy de BT21.', 12000, 8, NULL, '../img/perrito.jpeg', 'ACTIVO', '2025-10-22', 1),
(8, 'Amigurumi Suga', 'Muñeco tejido a crochet inspirado en Suga.', 12000, 8, NULL, '../img/suga.png', 'ACTIVO', '2025-10-22', 2),
(9, 'Amigurumi Tata', 'Muñeco tejido a crochet inspirado en Tata de BT21.', 12000, 8, NULL, '../img/tata.jpeg', 'ACTIVO', '2025-10-22', 1),
(10, 'Amigurumi Jimin', 'Muñeco tejido a crochet inspirado en Jimin.', 10000, 8, NULL, '../img/jiminchimy.png', 'ACTIVO', '2025-10-22', 1),
(11, 'Amigurumi Jin', 'Muñeco tejido a crochet inspirado en Jin.', 10000, 8, NULL, '../img/jin.png', 'ACTIVO', '2025-10-22', 2),
(12, 'Amigurumi Tae', 'Muñeco tejido a crochet inspirado en V (Taehyung).', 10000, 8, NULL, '../img/taetata.png', 'ACTIVO', '2025-10-22', 2);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuario`
--

CREATE TABLE `usuario` (
  `id` bigint(20) NOT NULL,
  `nombre` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pass` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `rol` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `estado` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fecha_creacion` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `region` varchar(80) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `comuna` varchar(80) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `direccion` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `usuario`
--

INSERT INTO `usuario` (`id`, `nombre`, `email`, `pass`, `rol`, `estado`, `fecha_creacion`, `region`, `comuna`, `direccion`) VALUES
(1, 'Juan Pérez González', 'juan@duoc.cl', 'temporal123', 'ADMIN', 'ACTIVO', '2025-10-22', 'Metropolitana de Santiago', 'Santiago', 'Av. Libertador 123'),
(2, 'Ana Gómez Rivas', 'ana@gmail.com', 'temporal123', 'VENDEDOR', 'ACTIVO', '2025-10-22', 'Valparaíso', 'Viña del Mar', 'Calle 5 Norte 456'),
(3, 'Luis Torres Silvo', 'luis@profesor.duoc.cl', 'temporal123', 'CLIENTE', 'ACTIVO', '2025-10-22', 'Biobío', 'Concepción', 'Av. Los Carrera 789');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `categoria`
--
ALTER TABLE `categoria`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `producto`
--
ALTER TABLE `producto`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_producto_categoria` (`categoria_id`);

--
-- Indices de la tabla `usuario`
--
ALTER TABLE `usuario`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_usuario_email` (`email`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `categoria`
--
ALTER TABLE `categoria`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;
--
-- AUTO_INCREMENT de la tabla `producto`
--
ALTER TABLE `producto`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;
--
-- AUTO_INCREMENT de la tabla `usuario`
--
ALTER TABLE `usuario`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;
--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `producto`
--
ALTER TABLE `producto`
  ADD CONSTRAINT `fk_producto_categoria` FOREIGN KEY (`categoria_id`) REFERENCES `categoria` (`id`) ON DELETE SET NULL;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
