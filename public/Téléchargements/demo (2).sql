-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1:3306
-- Généré le : lun. 10 août 2026 à 13:05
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
-- Base de données : `demo`
--

-- --------------------------------------------------------

--
-- Structure de la table `cache`
--

DROP TABLE IF EXISTS `cache`;
CREATE TABLE IF NOT EXISTS `cache` (
  `key` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `value` mediumtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` bigint NOT NULL,
  PRIMARY KEY (`key`),
  KEY `cache_expiration_index` (`expiration`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `cache`
--

INSERT INTO `cache` (`key`, `value`, `expiration`) VALUES
('laravel-cache-admin@gmail.com|127.0.0.1:timer', 'i:1785689101;', 1785689101),
('laravel-cache-admin@gmail.com|127.0.0.1', 'i:1;', 1785689101);

-- --------------------------------------------------------

--
-- Structure de la table `cache_locks`
--

DROP TABLE IF EXISTS `cache_locks`;
CREATE TABLE IF NOT EXISTS `cache_locks` (
  `key` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `owner` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` bigint NOT NULL,
  PRIMARY KEY (`key`),
  KEY `cache_locks_expiration_index` (`expiration`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `failed_jobs`
--

DROP TABLE IF EXISTS `failed_jobs`;
CREATE TABLE IF NOT EXISTS `failed_jobs` (
  `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT,
  `uuid` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `connection` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `queue` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `exception` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `flight_requests`
--

DROP TABLE IF EXISTS `flight_requests`;
CREATE TABLE IF NOT EXISTS `flight_requests` (
  `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` bigint UNSIGNED NOT NULL,
  `reference_code` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `applicant_name` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `applicant_id_number` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `company_name` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `physical_address` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone_number` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pilots_info` json NOT NULL COMMENT 'Tableau des télépilotes (Nom, CNI, Naissance, Nationalité, Licence, Expire, etc.)',
  `pilots_trainings` json DEFAULT NULL COMMENT 'Cours suivis, licences, autorisations sur aéronefs',
  `medical_certificate_issued_at` date DEFAULT NULL,
  `medical_certificate_expires_at` date DEFAULT NULL,
  `payload_equipment_details` text COLLATE utf8mb4_unicode_ci COMMENT 'Caméra surveillance, vision nocturne, thermique, capteurs...',
  `aircrafts_details` json NOT NULL COMMENT 'Tableau des drones: constructeur, modèle, série, MTOW, masse vide, vitesse max, hauteur max, autonomie, source énergie, fréquence',
  `activity_description` text COLLATE utf8mb4_unicode_ci NOT NULL COMMENT 'Filmage, photo, surveillance, cartographie...',
  `flight_profile_description` text COLLATE utf8mb4_unicode_ci NOT NULL COMMENT 'Description profil de vol (Hauteur et Vitesse)',
  `has_payload_delivery` tinyint(1) NOT NULL DEFAULT '0' COMMENT 'Transport ou livraison d objets/substances',
  `geometry` json NOT NULL,
  `max_altitude_m` int NOT NULL,
  `flight_start_at` datetime DEFAULT NULL,
  `flight_end_at` datetime DEFAULT NULL,
  `emergency_power_loss_procedure` text COLLATE utf8mb4_unicode_ci NOT NULL COMMENT 'Procédure en cas de perte de puissance',
  `emergency_link_loss_procedure` text COLLATE utf8mb4_unicode_ci NOT NULL COMMENT 'Procédure en cas de perte de liaison/télécommande',
  `emergency_los_loss_procedure` text COLLATE utf8mb4_unicode_ci NOT NULL COMMENT 'Procédure en cas de perte dans la ligne de mire (BVLOS)',
  `safety_officers_contacts` json NOT NULL COMMENT 'Noms et téléphones des responsables sécurité sur le site',
  `attachments` json DEFAULT NULL COMMENT 'Fichiers annexes fournis',
  `signed_by_name` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `signed_by_role` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `signed_at` date NOT NULL,
  `status` enum('PENDING','IN_REVIEW','APPROVED','REJECTED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'PENDING',
  `ai_risk_score` int DEFAULT NULL,
  `ai_risk_category` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ai_risk_factors` json DEFAULT NULL,
  `ai_recommendation` text COLLATE utf8mb4_unicode_ci,
  `inspected_by` bigint UNSIGNED DEFAULT NULL,
  `inspector_name_title` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `inspector_notes` text COLLATE utf8mb4_unicode_ci,
  `inspected_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `flight_requests_reference_code_unique` (`reference_code`),
  KEY `flight_requests_user_id_foreign` (`user_id`),
  KEY `flight_requests_inspected_by_foreign` (`inspected_by`)
) ENGINE=MyISAM AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `identification_requests`
--

DROP TABLE IF EXISTS `identification_requests`;
CREATE TABLE IF NOT EXISTS `identification_requests` (
  `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` bigint UNSIGNED NOT NULL,
  `applicant_name` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `applicant_nationality` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `applicant_id_number` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `applicant_job_employer` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `applicant_address` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `applicant_phone` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `has_different_owner` tinyint(1) NOT NULL DEFAULT '0',
  `owner_name` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `owner_address` text COLLATE utf8mb4_unicode_ci,
  `executives` json DEFAULT NULL,
  `drone_type` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `drone_type_other` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `manufacturer` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `engine_count` int NOT NULL DEFAULT '1',
  `model_type` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `msn_serial_number` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `type_certificate` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `maintenance_program` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `manufacture_date` date DEFAULT NULL,
  `operating_domain` text COLLATE utf8mb4_unicode_ci,
  `max_takeoff_weight_kg` decimal(8,2) NOT NULL,
  `empty_weight_kg` decimal(8,2) NOT NULL,
  `max_speed_ms` decimal(8,2) NOT NULL,
  `max_altitude_ft` int NOT NULL,
  `max_flight_time_min` int NOT NULL,
  `propulsion_source` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `radio_frequency_band` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `home_port_address` text COLLATE utf8mb4_unicode_ci,
  `doc_ownership_path` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `doc_applicant_id_path` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `doc_owner_id_path` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `doc_company_statutes_path` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `doc_drone_photo_path` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `signature_name` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` enum('SOUMIS','EN_INSPECTION','ACCEPTE','REJETE') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'SOUMIS',
  `rejection_reason` text COLLATE utf8mb4_unicode_ci,
  `reviewed_by` bigint UNSIGNED DEFAULT NULL,
  `reviewed_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `identification_requests_msn_serial_number_unique` (`msn_serial_number`),
  KEY `identification_requests_user_id_foreign` (`user_id`),
  KEY `identification_requests_reviewed_by_foreign` (`reviewed_by`)
) ENGINE=MyISAM AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `identification_requests`
--

INSERT INTO `identification_requests` (`id`, `user_id`, `applicant_name`, `applicant_nationality`, `applicant_id_number`, `applicant_job_employer`, `applicant_address`, `applicant_phone`, `has_different_owner`, `owner_name`, `owner_address`, `executives`, `drone_type`, `drone_type_other`, `manufacturer`, `engine_count`, `model_type`, `msn_serial_number`, `type_certificate`, `maintenance_program`, `manufacture_date`, `operating_domain`, `max_takeoff_weight_kg`, `empty_weight_kg`, `max_speed_ms`, `max_altitude_ft`, `max_flight_time_min`, `propulsion_source`, `radio_frequency_band`, `home_port_address`, `doc_ownership_path`, `doc_applicant_id_path`, `doc_owner_id_path`, `doc_company_statutes_path`, `doc_drone_photo_path`, `signature_name`, `status`, `rejection_reason`, `reviewed_by`, `reviewed_at`, `created_at`, `updated_at`) VALUES
(1, 1, 'Jean EHOUMI (Télépilote)', 'Beninoise', '1234567', NULL, 'Keur Massar Dakar unite 16', '764757340', 0, NULL, NULL, NULL, 'Rotors multiples', NULL, 'Dji', 1, 'Mavic', '1234', NULL, NULL, NULL, NULL, 22.00, 12.00, 12.00, 400, 12, NULL, NULL, NULL, 'documents/identification/ownership/WS7QtvYe0ZpZXC6MnDVfGGfxC3Md3fx1youztWzq.pdf', 'documents/identification/ids/9wPQFceqnGz3dhpWHOMQ3XwYsmiRQKi3Wo9mHLOC.pdf', NULL, NULL, 'documents/identification/drones/p1vK22QhItUuEDErtDoz62Vao2EP7xOe0As9mXO0.jpg', 'YVES MANGA', 'ACCEPTE', NULL, 4, '2026-08-07 10:28:21', '2026-08-03 21:00:05', '2026-08-07 10:28:21');

-- --------------------------------------------------------

--
-- Structure de la table `jobs`
--

DROP TABLE IF EXISTS `jobs`;
CREATE TABLE IF NOT EXISTS `jobs` (
  `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT,
  `queue` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `attempts` tinyint UNSIGNED NOT NULL,
  `reserved_at` int UNSIGNED DEFAULT NULL,
  `available_at` int UNSIGNED NOT NULL,
  `created_at` int UNSIGNED NOT NULL,
  PRIMARY KEY (`id`),
  KEY `jobs_queue_index` (`queue`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `job_batches`
--

DROP TABLE IF EXISTS `job_batches`;
CREATE TABLE IF NOT EXISTS `job_batches` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `total_jobs` int NOT NULL,
  `pending_jobs` int NOT NULL,
  `failed_jobs` int NOT NULL,
  `failed_job_ids` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `options` mediumtext COLLATE utf8mb4_unicode_ci,
  `cancelled_at` int DEFAULT NULL,
  `created_at` int NOT NULL,
  `finished_at` int DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `migrations`
--

DROP TABLE IF EXISTS `migrations`;
CREATE TABLE IF NOT EXISTS `migrations` (
  `id` int UNSIGNED NOT NULL AUTO_INCREMENT,
  `migration` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `batch` int NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000000_create_users_table', 1),
(2, '0001_01_01_000001_create_cache_table', 1),
(3, '0001_01_01_000002_create_jobs_table', 1),
(5, '2026_08_02_124304_create_flight_requests_table', 2),
(8, '2026_08_03_153133_create_identification_requests_table', 3);

-- --------------------------------------------------------

--
-- Structure de la table `password_reset_tokens`
--

DROP TABLE IF EXISTS `password_reset_tokens`;
CREATE TABLE IF NOT EXISTS `password_reset_tokens` (
  `email` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`email`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `sessions`
--

DROP TABLE IF EXISTS `sessions`;
CREATE TABLE IF NOT EXISTS `sessions` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` bigint UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `user_agent` text COLLATE utf8mb4_unicode_ci,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `last_activity` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `sessions_user_id_index` (`user_id`),
  KEY `sessions_last_activity_index` (`last_activity`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `sessions`
--

INSERT INTO `sessions` (`id`, `user_id`, `ip_address`, `user_agent`, `payload`, `last_activity`) VALUES
('IQeC7CWEDMdFenL9JE5Fl15eFmVPHOqNqIWAHz0A', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36', 'eyJfdG9rZW4iOiJiN01ScFdzN2NDVUY2R2h6MXZiWUpOQzlUZ2FETGJvR0FGZEpUQWx2IiwiX3ByZXZpb3VzIjp7InVybCI6Imh0dHA6XC9cLzEyNy4wLjAuMTo4MDAwXC9pbnNwZWN0ZXVyXC9kYXNoYm9hcmQiLCJyb3V0ZSI6Imluc3BlY3RldXIuZGFzaGJvYXJkIn0sIl9mbGFzaCI6eyJvbGQiOltdLCJuZXciOltdfX0=', 1786022393),
('g6Z7PP971nEIoFZguIcdRV8LNFRlBhdvRtrofHyq', 4, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36', 'eyJfdG9rZW4iOiJDaGN6WXN0OE0wWmlUNmxxa3ZpUGZhNmhlNjRSUTZia2U4MTMzanNsIiwiX2ZsYXNoIjp7Im9sZCI6W10sIm5ldyI6W119LCJfcHJldmlvdXMiOnsidXJsIjoiaHR0cDpcL1wvMTI3LjAuMC4xOjgwMDBcL2luc3BlY3Rpb25cL2lkZW50aXR5XC8xIiwicm91dGUiOiJpbnNwZWN0aW9uLmlkZW50aXR5LnNob3cifSwibG9naW5fd2ViXzU5YmEzNmFkZGMyYjJmOTQwMTU4MGYwMTRjN2Y1OGVhNGUzMDk4OWQiOjR9', 1786014052),
('jZiWFjXlFmBaVxknO0uLSOYKA2n3JWknfoz6UzwU', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36', 'eyJfdG9rZW4iOiJ5VUhReTVncEV4bzA1c0hvdDdneGdOZ3gzUlV3b0s3RnJpN2kwNXZKIiwiX3ByZXZpb3VzIjp7InVybCI6Imh0dHA6XC9cLzEyNy4wLjAuMTo4MDAwXC9sb2dpbiIsInJvdXRlIjoibG9naW4ifSwiX2ZsYXNoIjp7Im9sZCI6W10sIm5ldyI6W119fQ==', 1786109094),
('B7XE1Bcv29FzvtpkP9BMHf1n0OIsqY6ujw6tWINn', 1, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36', 'eyJfdG9rZW4iOiIwUGtYQU5aMFhoUm1uZVd0Y1JjWEJlMExvRkREd3d6a2RnMU5ndHNCIiwiX2ZsYXNoIjp7Im9sZCI6W10sIm5ldyI6W119LCJfcHJldmlvdXMiOnsidXJsIjoiaHR0cDpcL1wvMTI3LjAuMC4xOjgwMDBcL2NhcnRlIiwicm91dGUiOiJ0ZWxlcGlsb3RlLmdpcy1tYXAifSwibG9naW5fd2ViXzU5YmEzNmFkZGMyYjJmOTQwMTU4MGYwMTRjN2Y1OGVhNGUzMDk4OWQiOjF9', 1786098518);

-- --------------------------------------------------------

--
-- Structure de la table `users`
--

DROP TABLE IF EXISTS `users`;
CREATE TABLE IF NOT EXISTS `users` (
  `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` enum('telepilote','exploitant','inspecteur','admin') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'telepilote',
  `two_factor_enabled` tinyint(1) NOT NULL DEFAULT '0',
  `two_factor_secret` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `remember_token` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_email_unique` (`email`)
) ENGINE=MyISAM AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `email_verified_at`, `password`, `role`, `two_factor_enabled`, `two_factor_secret`, `remember_token`, `created_at`, `updated_at`) VALUES
(1, 'Jean EHOUMI (Télépilote)', 'pilote@drone.bj', NULL, '$2y$12$XrKy2vP7j0jdCTjAQhRB7.t1FmjCOvcxJLip9vSIwJ7.brnmjEM3y', 'telepilote', 0, NULL, NULL, '2026-08-02 13:34:09', '2026-08-02 13:34:09'),
(2, 'Bénin Drone Services (Exploitant)', 'contact@bds.bj', NULL, '$2y$12$HT2LSyiDM9CXXRKhzhHy2.z/28X.A78CKE1NMQ2.3/H/jplkWTJZ2', 'exploitant', 0, NULL, NULL, '2026-08-02 13:34:10', '2026-08-02 13:34:10'),
(3, 'Capitaine K. SOGLO (Inspecteur)', 'inspecteur@anac.bj', NULL, '$2y$12$ESOvL5O/idvzlReoA.FNDeYz98whg4KAWZJXgd0RBe1Fur2MlBnU6', 'inspecteur', 0, NULL, NULL, '2026-08-02 13:34:10', '2026-08-02 13:34:10'),
(4, 'Admin Système ANAC', 'admin@anac.bj', NULL, '$2y$12$LnCjIWHC17d3rVaK6LlUiuiFRVxiQOdoEjc6C304bd3zMgYYSfX9y', 'admin', 0, NULL, NULL, '2026-08-02 13:34:11', '2026-08-02 13:34:11');
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
