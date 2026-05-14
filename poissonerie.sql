-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1:3306
-- Généré le : mer. 13 mai 2026 à 15:33
-- Version du serveur : 9.1.0
-- Version de PHP : 8.3.14

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `poissonerie`
--

-- --------------------------------------------------------

--
-- Structure de la table `clients`
--

DROP TABLE IF EXISTS `clients`;
CREATE TABLE IF NOT EXISTS `clients` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nom` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `telephone` varchar(13) NOT NULL,
  `adresse` text NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=MyISAM AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Déchargement des données de la table `clients`
--

INSERT INTO `clients` (`id`, `nom`, `email`, `telephone`, `adresse`) VALUES
(1, 'Rakotonirainy', 'rakoto@gmail.com', '0326545010', 'Ambalavao'),
(2, 'Rangitasoa', 'rangita@gmail.com', '0322314236', 'Fianarantsoa'),
(3, 'Niriantsoa Razakandrainy', 'razakandrainy@gmail.com', '0326745672', 'Toliara'),
(4, 'RAZAFY', 'razafiniaina@gmail.com', '0384545612', 'ANTANANARIVO'),
(5, 'MIRASOA Seheno', 'seheno@gmail.com', '0347845623', 'Toamasina'),
(6, 'Mariah Nambinintsoa', 'nambinintsoa@gmail.com', '0346051624', 'Diego'),
(10, 'MANITRA HAdjimanuël', 'manitrahj@mail.com', '03819230811', 'Morondava');

-- --------------------------------------------------------

--
-- Structure de la table `commandes`
--

DROP TABLE IF EXISTS `commandes`;
CREATE TABLE IF NOT EXISTS `commandes` (
  `id` int NOT NULL AUTO_INCREMENT,
  `client_id` int NOT NULL,
  `produit_id` int NOT NULL,
  `quantite` decimal(10,2) NOT NULL,
  `date_commande` date NOT NULL,
  `statut` enum('en_attente','validée','annulée','livrée') DEFAULT 'en_attente',
  PRIMARY KEY (`id`),
  KEY `client_id` (`client_id`)
) ENGINE=MyISAM AUTO_INCREMENT=37 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Déchargement des données de la table `commandes`
--

INSERT INTO `commandes` (`id`, `client_id`, `produit_id`, `quantite`, `date_commande`, `statut`) VALUES
(1, 1, 0, 2.00, '0000-00-00', 'en_attente'),
(2, 1, 10, 2.00, '2000-04-25', 'livrée'),
(3, 1, 4, 1.00, '2025-04-29', 'livrée'),
(4, 1, 1, 1.00, '2025-04-29', 'livrée'),
(5, 1, 4, 1.00, '2025-04-29', 'livrée'),
(6, 2, 4, 3.00, '2025-04-28', 'validée'),
(7, 2, 1, 1.00, '2025-04-29', 'livrée'),
(8, 1, 1, 2.00, '2025-04-29', 'livrée'),
(9, 4, 7, 2.00, '2025-04-29', 'en_attente'),
(10, 2, 6, 3.00, '2025-04-29', 'en_attente'),
(11, 5, 1, 2.00, '2025-04-29', 'en_attente'),
(12, 3, 7, 1.00, '2025-04-28', 'en_attente'),
(13, 6, 10, 1.00, '2025-04-30', 'en_attente'),
(14, 6, 6, 2.00, '2025-04-30', 'en_attente'),
(15, 6, 6, 1.00, '2025-04-30', 'en_attente'),
(16, 4, 6, 1.00, '2025-04-30', 'en_attente'),
(17, 1, 7, 1.00, '2025-04-30', 'validée'),
(18, 1, 6, 1.00, '2025-04-30', 'en_attente'),
(19, 4, 12, 1.00, '2025-05-01', 'en_attente'),
(20, 1, 13, 1.00, '2025-05-01', 'validée'),
(21, 5, 12, 1.00, '2025-05-01', 'en_attente'),
(22, 1, 12, 1.00, '2025-05-01', 'validée'),
(23, 1, 6, 1.00, '2025-05-01', 'validée'),
(24, 1, 6, 1.00, '2025-05-01', 'livrée'),
(25, 6, 6, 1.00, '2025-05-01', 'validée'),
(26, 6, 6, 1.00, '2025-05-01', 'annulée'),
(27, 6, 6, 1.00, '2025-05-01', 'livrée'),
(28, 6, 4, 1.00, '2025-05-01', 'en_attente'),
(29, 6, 6, 1.00, '2025-05-01', 'validée'),
(30, 7, 7, 6.00, '2025-05-01', 'en_attente'),
(31, 8, 11, 2.00, '2023-12-12', 'annulée'),
(32, 8, 1, 0.20, '2025-06-06', 'livrée'),
(33, 4, 12, 3.00, '2025-06-06', 'en_attente'),
(34, 1, 20, 1.00, '2025-09-22', 'validée'),
(35, 6, 17, 1.00, '2025-09-23', 'validée'),
(36, 1, 17, 1.00, '2025-09-24', 'validée');

-- --------------------------------------------------------

--
-- Structure de la table `corbeille`
--

DROP TABLE IF EXISTS `corbeille`;
CREATE TABLE IF NOT EXISTS `corbeille` (
  `id` int NOT NULL AUTO_INCREMENT,
  `table_origine` varchar(50) NOT NULL,
  `id_origine` varchar(50) NOT NULL,
  `donnees` json NOT NULL,
  `date_suppression` datetime DEFAULT CURRENT_TIMESTAMP,
  `supprime_par` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_table_origine` (`table_origine`),
  KEY `idx_date_suppression` (`date_suppression`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Structure de la table `produits`
--

DROP TABLE IF EXISTS `produits`;
CREATE TABLE IF NOT EXISTS `produits` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nom` varchar(100) NOT NULL,
  `type_poisson` varchar(50) NOT NULL,
  `quantite` decimal(10,2) NOT NULL,
  `unite_mesure` enum('kg','pièce') DEFAULT 'kg',
  `prix_unitaire` decimal(10,2) NOT NULL,
  `date_arrivee` date NOT NULL,
  `date_peremption` date NOT NULL,
  `fournisseur` varchar(100) DEFAULT NULL,
  `statut` enum('frais','congelé','surgelé') DEFAULT 'frais',
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Déchargement des données de la table `produits`
--

INSERT INTO `produits` (`id`, `nom`, `type_poisson`, `quantite`, `unite_mesure`, `prix_unitaire`, `date_arrivee`, `date_peremption`, `fournisseur`, `statut`) VALUES
(1, 'Tylapia', 'Poissons osseux', 5.00, 'pièce', 20000.00, '1899-11-28', '2024-03-09', 'RASOANIRINA', 'congelé'),
(4, 'Thon', 'Requin', 5.00, 'kg', 10000.00, '1899-11-29', '2025-12-11', 'RASOA', 'surgelé'),
(6, 'Carpe', 'Poissons de mer', 8.00, 'kg', 250000.00, '1899-11-29', '2025-02-11', 'RAJAOMARIE', 'frais'),
(7, 'Calmar', 'poissons de mer', 0.00, 'kg', 200000.00, '1899-11-29', '2024-12-11', 'MAHEFA', 'frais'),
(8, 'Capitaine', 'poissons de mer', 5.00, 'kg', 250000.00, '1899-11-29', '2024-12-19', 'NIRAINA', 'frais'),
(10, 'Merlan', 'Poissons osseux', 1.00, 'kg', 10000.00, '1899-11-29', '2025-03-26', 'Rabemananjara', 'congelé'),
(20, 'Pieuvre', 'cretassé', 3.00, 'kg', 12000.00, '2025-09-23', '2025-09-25', 'Rija', 'congelé'),
(14, 'Poisson chat', 'Poissons osseux', 3.00, 'kg', 200000.00, '1899-11-29', '2025-10-21', 'RAFAHENDRENA', 'frais'),
(16, 'Pieuvre', 'Poisson de mer', 6.00, 'kg', 25000.00, '2025-06-06', '2025-06-22', 'Nomena Fitia', 'frais'),
(17, 'Poulpe', 'poisson de mer', 10.00, 'kg', 15000.00, '2025-09-22', '2025-09-25', 'RAZAFERA Niaina', 'frais'),
(18, 'crevette', 'Poisson ', 10000.00, 'kg', 100000.00, '2025-09-24', '2025-10-11', 'RANDRIA', 'frais'),
(19, 'Lanora', 'poisson de mer', 5.00, 'pièce', 3000.00, '2025-09-25', '2025-09-27', 'RAZANASOA', 'congelé');

-- --------------------------------------------------------

--
-- Structure de la table `utilisateurs`
--

DROP TABLE IF EXISTS `utilisateurs`;
CREATE TABLE IF NOT EXISTS `utilisateurs` (
  `id` int NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `nom_complet` varchar(100) NOT NULL,
  `role` enum('admin','employe') DEFAULT 'employe',
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Déchargement des données de la table `utilisateurs`
--

INSERT INTO `utilisateurs` (`id`, `username`, `password`, `nom_complet`, `role`) VALUES
(1, 'Manuel', '$2y$10$K3ublE9R5fRQjeuhN70roeLvypI2RNki9niR5V5qKouuOAbs0RV1G', 'Manuel', 'admin');
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
