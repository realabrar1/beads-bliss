-- BEADSBLISS Complete Database Dump
SET FOREIGN_KEY_CHECKS=0;
SET SQL_MODE = 'NO_AUTO_VALUE_ON_ZERO';

DROP TABLE IF EXISTS `abandoned_carts`;
CREATE TABLE `abandoned_carts` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `cart_id` bigint unsigned DEFAULT NULL,
  `guest_session_id` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `user_id` bigint unsigned DEFAULT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `cart_data` json DEFAULT NULL,
  `subtotal` decimal(12,2) NOT NULL DEFAULT '0.00',
  `reminder_status` enum('PENDING','SENT','CONVERTED','EXPIRED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'PENDING',
  `reminder_sent_at` timestamp NULL DEFAULT NULL,
  `recovery_token` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `abandoned_carts_recovery_token_unique` (`recovery_token`),
  KEY `abandoned_carts_cart_id_foreign` (`cart_id`),
  KEY `abandoned_carts_user_id_foreign` (`user_id`),
  KEY `abandoned_carts_guest_session_id_index` (`guest_session_id`),
  KEY `abandoned_carts_email_index` (`email`),
  KEY `abandoned_carts_reminder_status_index` (`reminder_status`),
  CONSTRAINT `abandoned_carts_cart_id_foreign` FOREIGN KEY (`cart_id`) REFERENCES `carts` (`id`) ON DELETE SET NULL,
  CONSTRAINT `abandoned_carts_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `analytics_daily_stats`;
CREATE TABLE `analytics_daily_stats` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `stat_date` date NOT NULL,
  `page_type` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `page_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `product_id` bigint unsigned DEFAULT NULL,
  `collection_id` bigint unsigned DEFAULT NULL,
  `page_views` int NOT NULL DEFAULT '0',
  `unique_visitors` int NOT NULL DEFAULT '0',
  `total_sessions` int NOT NULL DEFAULT '0',
  `avg_active_seconds` int NOT NULL DEFAULT '0',
  `avg_scroll_percentage` int NOT NULL DEFAULT '0',
  `add_to_cart_count` int NOT NULL DEFAULT '0',
  `purchases_count` int NOT NULL DEFAULT '0',
  `total_revenue` decimal(12,2) NOT NULL DEFAULT '0.00',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `analytics_daily_stats_stat_date_index` (`stat_date`),
  KEY `analytics_daily_stats_page_type_index` (`page_type`),
  KEY `analytics_daily_stats_page_url_index` (`page_url`),
  KEY `analytics_daily_stats_product_id_index` (`product_id`),
  KEY `analytics_daily_stats_collection_id_index` (`collection_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `analytics_events`;
CREATE TABLE `analytics_events` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `session_id` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `visitor_id` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` bigint unsigned DEFAULT NULL,
  `event_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `page_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `product_id` bigint unsigned DEFAULT NULL,
  `collection_id` bigint unsigned DEFAULT NULL,
  `metadata` json DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `analytics_events_session_id_index` (`session_id`),
  KEY `analytics_events_visitor_id_index` (`visitor_id`),
  KEY `analytics_events_user_id_index` (`user_id`),
  KEY `analytics_events_event_name_index` (`event_name`),
  KEY `analytics_events_product_id_index` (`product_id`),
  KEY `analytics_events_collection_id_index` (`collection_id`),
  KEY `analytics_events_created_at_index` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `analytics_page_views`;
CREATE TABLE `analytics_page_views` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `session_id` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `visitor_id` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` bigint unsigned DEFAULT NULL,
  `page_url` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `route_name` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `page_title` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `page_type` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'other',
  `product_id` bigint unsigned DEFAULT NULL,
  `collection_id` bigint unsigned DEFAULT NULL,
  `category_id` bigint unsigned DEFAULT NULL,
  `referrer_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `active_time_seconds` int NOT NULL DEFAULT '0',
  `max_scroll_percentage` int NOT NULL DEFAULT '0',
  `is_entry_page` tinyint(1) NOT NULL DEFAULT '0',
  `is_exit_page` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `analytics_page_views_session_id_index` (`session_id`),
  KEY `analytics_page_views_visitor_id_index` (`visitor_id`),
  KEY `analytics_page_views_user_id_index` (`user_id`),
  KEY `analytics_page_views_page_url_index` (`page_url`),
  KEY `analytics_page_views_page_type_index` (`page_type`),
  KEY `analytics_page_views_product_id_index` (`product_id`),
  KEY `analytics_page_views_collection_id_index` (`collection_id`),
  KEY `analytics_page_views_category_id_index` (`category_id`),
  KEY `analytics_page_views_created_at_index` (`created_at`)
) ENGINE=InnoDB AUTO_INCREMENT=131 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('1', 's_ve1xo5jsjrqmufi1oxm', 'v_rz4jm8zn5vmufi1oxm', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-24 17:50:04');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('2', 's_6dtn0kdq30amufidfy4', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-24 17:59:12');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('3', 's_6dtn0kdq30amufidfy4', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-24 18:10:46');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('4', 's_6dtn0kdq30amufidfy4', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-24 18:11:05');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('5', 's_6dtn0kdq30amufidfy4', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-24 18:11:21');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('6', 's_6dtn0kdq30amufidfy4', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-24 18:17:29');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('7', 's_v2qapttqvvmufjogqd', 'v_rz4jm8zn5vmufi1oxm', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-24 18:35:39');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('8', 's_6dtn0kdq30amufidfy4', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-24 18:39:54');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('9', 's_e8wxlu72n0umuflkw9m', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-24 19:28:45');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('10', 's_n6umtj7fiemufo3hxq', 'v_rz4jm8zn5vmufi1oxm', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-24 20:39:29');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('11', 's_akhfxs7gk0gmufo73p0', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-24 20:42:03');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('12', 's_akhfxs7gk0gmufo73p0', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, 'http://localhost:3000/', '0', '0', '0', '0', '2026-09-24 21:24:07');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('13', 's_ujowdsvipxnmufpr2om', 'v_rz4jm8zn5vmufi1oxm', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-24 21:25:38');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('14', 's_akhfxs7gk0gmufo73p0', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, 'http://localhost:3000/', '0', '0', '0', '0', '2026-09-24 21:34:08');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('15', 's_akhfxs7gk0gmufo73p0', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, 'http://localhost:3000/', '0', '0', '0', '0', '2026-09-24 21:41:03');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('16', 's_akhfxs7gk0gmufo73p0', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, 'http://localhost:3000/', '0', '0', '0', '0', '2026-09-24 21:41:50');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('17', 's_akhfxs7gk0gmufo73p0', 'v_tyhn5jcrm4imufidfy2', NULL, '/product/anti-tarnish-daily-gold-hoops', '/product/anti-tarnish-daily-gold-hoops', 'Anti-Tarnish Daily Gold Hoops | BEADSBLISS', 'product', NULL, NULL, NULL, 'http://localhost:3000/', '0', '0', '0', '0', '2026-09-24 21:44:28');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('18', 's_akhfxs7gk0gmufo73p0', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, 'http://localhost:3000/', '0', '0', '0', '0', '2026-09-24 21:54:48');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('19', 's_akhfxs7gk0gmufo73p0', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, 'http://localhost:3000/', '0', '0', '0', '0', '2026-09-24 21:56:55');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('20', 's_yfz6pvqhl9mufrtbru', 'v_rz4jm8zn5vmufi1oxm', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-24 22:24:08');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('21', 's_akhfxs7gk0gmufo73p0', 'v_tyhn5jcrm4imufidfy2', NULL, '/product/royal-kundan-choker-necklace-set', '/product/royal-kundan-choker-necklace-set', NULL, 'product', NULL, NULL, NULL, 'http://localhost:3000/', '0', '0', '0', '0', '2026-09-24 23:14:12');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('22', 's_akhfxs7gk0gmufo73p0', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, 'http://localhost:3000/', '0', '0', '0', '0', '2026-09-24 23:20:05');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('23', 's_akhfxs7gk0gmufo73p0', 'v_tyhn5jcrm4imufidfy2', NULL, '/product/rose-gold-stacking-ring-set', '/product/rose-gold-stacking-ring-set', NULL, 'product', NULL, NULL, NULL, 'http://localhost:3000/', '0', '0', '0', '0', '2026-09-24 23:20:43');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('24', 's_akhfxs7gk0gmufo73p0', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, 'http://localhost:3000/', '0', '0', '0', '0', '2026-09-24 23:23:44');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('25', 's_1372u8tc7bjmuge5hcu', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-25 08:48:53');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('26', 's_1372u8tc7bjmuge5hcu', 'v_tyhn5jcrm4imufidfy2', NULL, '/product/royal-kundan-choker-necklace-set', '/product/royal-kundan-choker-necklace-set', 'Royal Kundan Choker Necklace Set | BEADSBLISS', 'product', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-25 08:48:56');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('27', 's_1372u8tc7bjmuge5hcu', 'v_tyhn5jcrm4imufidfy2', NULL, '/product/royal-kundan-choker-necklace-set', '/product/royal-kundan-choker-necklace-set', 'Royal Kundan Choker Necklace Set | BEADSBLISS', 'product', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-25 08:54:11');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('28', 's_21bwxhim8xfmugemp5q', 'v_rz4jm8zn5vmufi1oxm', NULL, '/product/royal-kundan-choker-necklace-set', '/product/royal-kundan-choker-necklace-set', 'Royal Kundan Choker Necklace Set | BEADSBLISS', 'product', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-25 09:02:13');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('29', 's_21bwxhim8xfmugemp5q', 'v_rz4jm8zn5vmufi1oxm', NULL, '/checkout', '/checkout', 'Checkout | BEADSBLISS', 'checkout', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-25 09:21:08');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('30', 's_1372u8tc7bjmuge5hcu', 'v_tyhn5jcrm4imufidfy2', NULL, '/checkout', '/checkout', 'Checkout | BEADSBLISS', 'checkout', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-25 09:31:28');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('31', 's_1372u8tc7bjmuge5hcu', 'v_tyhn5jcrm4imufidfy2', NULL, '/about', '/about', 'About BEADSBLISS | BEADSBLISS by BeadsBliss', 'static', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-25 09:32:28');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('32', 's_21bwxhim8xfmugemp5q', 'v_rz4jm8zn5vmufi1oxm', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-25 09:42:39');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('33', 's_yz4f582gbu9mugga4pi', 'v_rz4jm8zn5vmufi1oxm', NULL, '/about', '/about', 'About BEADSBLISS | BEADSBLISS by BeadsBliss', 'static', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-25 09:48:15');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('34', 's_yz4f582gbu9mugga4pi', 'v_rz4jm8zn5vmufi1oxm', NULL, '/faq', '/faq', 'FAQ | BEADSBLISS', 'static', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-25 09:48:30');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('35', 's_yz4f582gbu9mugga4pi', 'v_rz4jm8zn5vmufi1oxm', NULL, '/contact', '/contact', 'Contact BEADSBLISS | BEADSBLISS', 'static', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-25 09:48:44');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('36', 's_yz4f582gbu9mugga4pi', 'v_rz4jm8zn5vmufi1oxm', NULL, '/about', '/about', 'About BEADSBLISS | BEADSBLISS by BeadsBliss', 'static', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-25 09:49:52');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('37', 's_1372u8tc7bjmuge5hcu', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-25 09:50:14');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('38', 's_1372u8tc7bjmuge5hcu', 'v_tyhn5jcrm4imufidfy2', NULL, '/product/anti-tarnish-daily-gold-hoops', '/product/anti-tarnish-daily-gold-hoops', 'Anti-Tarnish Daily Gold Hoops | BEADSBLISS', 'product', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-25 09:50:19');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('39', 's_1372u8tc7bjmuge5hcu', 'v_tyhn5jcrm4imufidfy2', NULL, '/checkout', '/checkout', 'Checkout | BEADSBLISS', 'checkout', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-25 09:50:24');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('40', 's_933d668wmymuggh5t3', 'v_rz4jm8zn5vmufi1oxm', NULL, '/about', '/about', 'About BEADSBLISS | BEADSBLISS by BeadsBliss', 'static', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-25 09:53:38');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('41', 's_933d668wmymuggh5t3', 'v_rz4jm8zn5vmufi1oxm', NULL, '/about', '/about', 'About BEADSBLISS | BEADSBLISS by BeadsBliss', 'static', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-25 10:00:41');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('42', 's_933d668wmymuggh5t3', 'v_rz4jm8zn5vmufi1oxm', NULL, '/about', '/about', 'About BEADSBLISS | BEADSBLISS by BeadsBliss', 'static', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-25 10:00:46');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('43', 's_933d668wmymuggh5t3', 'v_rz4jm8zn5vmufi1oxm', NULL, '/about', '/about', 'About BEADSBLISS | BEADSBLISS by BeadsBliss', 'static', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-25 10:00:55');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('44', 's_933d668wmymuggh5t3', 'v_rz4jm8zn5vmufi1oxm', NULL, '/about', '/about', 'About BEADSBLISS | BEADSBLISS by BeadsBliss', 'static', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-25 10:01:20');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('45', 's_2isw95xkp7emugh7m6j', 'v_rz4jm8zn5vmufi1oxm', NULL, '/about', '/about', 'About BEADSBLISS | BEADSBLISS by BeadsBliss', 'static', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-25 10:14:17');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('46', 's_g3qu3t57a5omughkhvg', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-25 10:24:19');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('47', 's_2isw95xkp7emugh7m6j', 'v_rz4jm8zn5vmufi1oxm', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-25 10:32:36');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('48', 's_2isw95xkp7emugh7m6j', 'v_rz4jm8zn5vmufi1oxm', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-25 11:05:41');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('49', 's_4vxh77xb8smugj3bec', 'v_rz4jm8zn5vmufi1oxm', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-25 11:07:07');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('50', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 12:01:59');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('51', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 12:09:00');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('52', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/collections/earrings', '/collections/earrings', 'Earrings | Anti-Tarnish & Gold Plated Jewellery | BeadsBliss', 'collection', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 12:09:18');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('53', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 12:09:25');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('54', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 12:16:04');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('55', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 12:16:28');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('56', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 12:33:20');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('57', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 12:34:04');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('58', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 12:34:25');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('59', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 12:34:57');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('60', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 12:37:03');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('61', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 12:39:01');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('62', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 12:42:06');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('63', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 12:44:15');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('64', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 12:50:23');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('65', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/collections/earrings', '/collections/earrings', 'You left this… 💖 Come Back', 'collection', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 12:58:21');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('66', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 12:59:40');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('67', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 13:15:30');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('68', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 13:17:21');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('69', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 13:24:19');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('70', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 13:25:47');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('71', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 13:48:06');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('72', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 14:09:11');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('73', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 14:10:15');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('74', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 14:10:37');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('75', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 14:11:59');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('76', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 14:13:24');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('77', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 14:29:58');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('78', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 15:06:52');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('79', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 15:08:37');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('80', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 15:09:06');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('81', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 15:11:21');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('82', 's_iom6su5fnemui7jxta', 'v_rz4jm8zn5vmufi1oxm', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 15:19:46');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('83', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 15:29:20');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('84', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 15:35:17');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('85', 's_6tykfrazo3nmuigar5h', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 19:24:25');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('86', 's_6tykfrazo3nmuigar5h', 'v_tyhn5jcrm4imufidfy2', NULL, '/product/anti-tarnish-daily-gold-hoops', '/product/anti-tarnish-daily-gold-hoops', 'Anti-Tarnish Daily Gold Hoops | BEADSBLISS', 'product', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 19:31:02');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('87', 's_6tykfrazo3nmuigar5h', 'v_tyhn5jcrm4imufidfy2', NULL, '/checkout', '/checkout', 'Checkout | BEADSBLISS', 'checkout', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 19:31:38');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('88', 's_6tykfrazo3nmuigar5h', 'v_tyhn5jcrm4imufidfy2', NULL, '/login', '/login', 'Sign In | BEADSBLISS', 'other', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 19:32:09');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('89', 's_6tykfrazo3nmuigar5h', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-09-26 19:32:29');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('90', 's_o9b36xqb0mpmup9btel', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-10-01 13:43:33');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('91', 's_o9b36xqb0mpmup9btel', 'v_tyhn5jcrm4imufidfy2', NULL, '/product/rose-gold-stacking-ring-set', '/product/rose-gold-stacking-ring-set', 'Rose Gold Stacking Ring Set | BEADSBLISS', 'product', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-10-01 13:45:33');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('92', 's_o9b36xqb0mpmup9btel', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-10-01 13:45:54');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('93', 's_o9b36xqb0mpmup9btel', 'v_tyhn5jcrm4imufidfy2', NULL, '/product/anti-tarnish-daily-gold-hoops', '/product/anti-tarnish-daily-gold-hoops', 'Anti-Tarnish Daily Gold Hoops | BEADSBLISS', 'product', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-10-01 14:20:15');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('94', 's_o9b36xqb0mpmup9btel', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-10-01 14:20:20');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('95', 's_o9b36xqb0mpmup9btel', 'v_tyhn5jcrm4imufidfy2', NULL, '/product/rose-gold-stacking-ring-set', '/product/rose-gold-stacking-ring-set', 'Rose Gold Stacking Ring Set | BEADSBLISS', 'product', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-10-01 14:20:27');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('96', 's_o9b36xqb0mpmup9btel', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-10-01 14:20:32');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('97', 's_o9b36xqb0mpmup9btel', 'v_tyhn5jcrm4imufidfy2', NULL, '/wishlist', '/wishlist', 'Wishlist | BEADSBLISS', 'other', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-10-01 14:20:36');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('98', 's_o9b36xqb0mpmup9btel', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-10-01 14:20:50');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('99', 's_o9b36xqb0mpmup9btel', 'v_tyhn5jcrm4imufidfy2', NULL, '/product/rose-gold-stacking-ring-set', '/product/rose-gold-stacking-ring-set', 'Rose Gold Stacking Ring Set | BEADSBLISS', 'product', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-10-01 15:05:28');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('100', 's_o9b36xqb0mpmup9btel', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-10-01 15:05:34');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('101', 's_o9b36xqb0mpmup9btel', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, 'http://localhost:3000/', '0', '0', '0', '0', '2026-10-01 15:16:33');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('102', 's_4wggf5b5c22mupeel0g', 'v_rz4jm8zn5vmufi1oxm', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-10-01 16:05:50');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('103', 's_4wggf5b5c22mupeel0g', 'v_rz4jm8zn5vmufi1oxm', NULL, '/kn', '/kn', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'other', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-10-01 16:08:30');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('104', 's_4wggf5b5c22mupeel0g', 'v_rz4jm8zn5vmufi1oxm', NULL, '/ml', '/ml', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'other', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-10-01 16:13:25');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('105', 's_4wggf5b5c22mupeel0g', 'v_rz4jm8zn5vmufi1oxm', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-10-01 16:13:49');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('106', 's_4wggf5b5c22mupeel0g', 'v_rz4jm8zn5vmufi1oxm', NULL, '/ml', '/ml', 'You left this… 💖 Come Back', 'other', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-10-01 19:37:06');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('107', 's_4wggf5b5c22mupeel0g', 'v_rz4jm8zn5vmufi1oxm', NULL, '/product/anti-tarnish-daily-gold-hoops', '/product/anti-tarnish-daily-gold-hoops', 'Anti-Tarnish Daily Gold Hoops | BEADSBLISS', 'product', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-10-01 20:57:04');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('108', 's_4wggf5b5c22mupeel0g', 'v_rz4jm8zn5vmufi1oxm', NULL, '/product/anti-tarnish-daily-gold-hoops', '/product/anti-tarnish-daily-gold-hoops', 'Anti-Tarnish Daily Gold Hoops | BEADSBLISS', 'product', NULL, NULL, NULL, 'http://localhost:3000/product/anti-tarnish-daily-gold-hoops', '0', '0', '0', '0', '2026-10-01 21:11:01');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('109', 's_4wggf5b5c22mupeel0g', 'v_rz4jm8zn5vmufi1oxm', NULL, '/product/anti-tarnish-daily-gold-hoops', '/product/anti-tarnish-daily-gold-hoops', 'Anti-Tarnish Daily Gold Hoops | BEADSBLISS', 'product', NULL, NULL, NULL, 'http://localhost:3000/product/anti-tarnish-daily-gold-hoops', '0', '0', '0', '0', '2026-10-01 21:18:20');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('110', 's_4wggf5b5c22mupeel0g', 'v_rz4jm8zn5vmufi1oxm', NULL, '/product/anti-tarnish-daily-gold-hoops', '/product/anti-tarnish-daily-gold-hoops', 'Anti-Tarnish Daily Gold Hoops | BEADSBLISS', 'product', NULL, NULL, NULL, 'http://localhost:3000/product/anti-tarnish-daily-gold-hoops', '0', '0', '0', '0', '2026-10-01 21:18:34');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('111', 's_4wggf5b5c22mupeel0g', 'v_rz4jm8zn5vmufi1oxm', NULL, '/kn/product/anti-tarnish-daily-gold-hoops', '/kn/product/anti-tarnish-daily-gold-hoops', 'Anti-Tarnish Daily Gold Hoops | BEADSBLISS', 'other', NULL, NULL, NULL, 'http://localhost:3000/product/anti-tarnish-daily-gold-hoops', '0', '0', '0', '0', '2026-10-01 21:18:38');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('112', 's_4wggf5b5c22mupeel0g', 'v_rz4jm8zn5vmufi1oxm', NULL, '/product/anti-tarnish-daily-gold-hoops', '/product/anti-tarnish-daily-gold-hoops', 'Anti-Tarnish Daily Gold Hoops | BEADSBLISS', 'product', NULL, NULL, NULL, 'http://localhost:3000/product/anti-tarnish-daily-gold-hoops', '0', '0', '0', '0', '2026-10-01 21:18:46');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('113', 's_4wggf5b5c22mupeel0g', 'v_rz4jm8zn5vmufi1oxm', NULL, '/ml/product/anti-tarnish-daily-gold-hoops', '/ml/product/anti-tarnish-daily-gold-hoops', 'Anti-Tarnish Daily Gold Hoops | BEADSBLISS', 'other', NULL, NULL, NULL, 'http://localhost:3000/product/anti-tarnish-daily-gold-hoops', '0', '0', '0', '0', '2026-10-01 21:18:58');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('114', 's_4wggf5b5c22mupeel0g', 'v_rz4jm8zn5vmufi1oxm', NULL, '/product/anti-tarnish-daily-gold-hoops', '/product/anti-tarnish-daily-gold-hoops', 'Anti-Tarnish Daily Gold Hoops | BEADSBLISS', 'product', NULL, NULL, NULL, 'http://localhost:3000/product/anti-tarnish-daily-gold-hoops', '0', '0', '0', '0', '2026-10-01 21:19:11');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('115', 's_4wggf5b5c22mupeel0g', 'v_rz4jm8zn5vmufi1oxm', NULL, '/product/anti-tarnish-daily-gold-hoops', '/product/anti-tarnish-daily-gold-hoops', 'Anti-Tarnish Daily Gold Hoops | BEADSBLISS', 'product', NULL, NULL, NULL, 'http://localhost:3000/product/anti-tarnish-daily-gold-hoops', '0', '0', '0', '0', '2026-10-01 21:20:01');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('116', 's_5l6kgvqtup8mupruje1', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-10-01 22:22:22');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('117', 's_eyaweswu3w6muqkbfct', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-10-02 11:51:01');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('118', 's_1iyyhjt8xv3muqpbsjh', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-10-02 13:59:21');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('119', 's_lrel2uzanlrmuqph5zg', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-10-02 14:03:25');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('120', 's_lrel2uzanlrmuqph5zg', 'v_tyhn5jcrm4imufidfy2', NULL, '/product/floral-gold-plated-cuff-bracelet', '/product/floral-gold-plated-cuff-bracelet', NULL, 'product', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-10-02 15:10:23');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('121', 's_lrel2uzanlrmuqph5zg', 'v_tyhn5jcrm4imufidfy2', NULL, '/product/floral-gold-plated-cuff-bracelet', '/product/floral-gold-plated-cuff-bracelet', 'Floral Gold-Plated Cuff Bracelet | BEADSBLISS', 'product', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-10-02 15:10:54');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('122', 's_lrel2uzanlrmuqph5zg', 'v_tyhn5jcrm4imufidfy2', NULL, '/terms', '/terms', 'Terms & Conditions | BEADSBLISS', 'static', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-10-02 15:13:06');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('123', 's_lrel2uzanlrmuqph5zg', 'v_tyhn5jcrm4imufidfy2', NULL, '/contact', '/contact', 'Contact BEADSBLISS | BEADSBLISS', 'static', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-10-02 15:15:50');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('124', 's_lrel2uzanlrmuqph5zg', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', NULL, 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-10-02 15:47:15');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('125', 's_zf7my8a7jimuquelci', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', 'homepage', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-10-02 16:21:16');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('126', 's_zf7my8a7jimuquelci', 'v_tyhn5jcrm4imufidfy2', NULL, '/login', '/login', 'Sign In | BEADSBLISS', 'other', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-10-02 16:21:17');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('127', 's_zf7my8a7jimuquelci', 'v_tyhn5jcrm4imufidfy2', NULL, '/login', '/login', 'Sign In | BEADSBLISS', 'other', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-10-02 16:53:19');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('128', 's_zf7my8a7jimuquelci', 'v_tyhn5jcrm4imufidfy2', NULL, '/kn/login', '/kn/login', 'Sign In | BEADSBLISS', 'other', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-10-02 16:53:46');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('129', 's_zf7my8a7jimuquelci', 'v_tyhn5jcrm4imufidfy2', NULL, '/login', '/login', 'Sign In | BEADSBLISS', 'other', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-10-02 16:53:50');
INSERT INTO `analytics_page_views` (`id`, `session_id`, `visitor_id`, `user_id`, `page_url`, `route_name`, `page_title`, `page_type`, `product_id`, `collection_id`, `category_id`, `referrer_url`, `active_time_seconds`, `max_scroll_percentage`, `is_entry_page`, `is_exit_page`, `created_at`) VALUES ('130', 's_lrel2uzanlrmuqph5zg', 'v_tyhn5jcrm4imufidfy2', NULL, '/cart', '/cart', 'Your Cart | BEADSBLISS', 'cart', NULL, NULL, NULL, NULL, '0', '0', '0', '0', '2026-10-02 16:57:42');

DROP TABLE IF EXISTS `analytics_searches`;
CREATE TABLE `analytics_searches` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `session_id` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `visitor_id` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `search_query` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `results_count` int NOT NULL DEFAULT '0',
  `clicked_product_id` bigint unsigned DEFAULT NULL,
  `added_to_cart` tinyint(1) NOT NULL DEFAULT '0',
  `purchased` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `analytics_searches_session_id_index` (`session_id`),
  KEY `analytics_searches_visitor_id_index` (`visitor_id`),
  KEY `analytics_searches_search_query_index` (`search_query`),
  KEY `analytics_searches_created_at_index` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `analytics_sessions`;
CREATE TABLE `analytics_sessions` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `session_id` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `visitor_id` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` bigint unsigned DEFAULT NULL,
  `landing_page` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `exit_page` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `referrer_url` text COLLATE utf8mb4_unicode_ci,
  `traffic_source` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Direct',
  `traffic_medium` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `campaign` varchar(150) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `utm_source` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `utm_medium` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `utm_campaign` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `utm_term` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `utm_content` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `device_type` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Desktop',
  `browser` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `os` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `screen_size` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `country` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `city` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ip_address` varchar(45) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `total_page_views` int NOT NULL DEFAULT '1',
  `total_active_seconds` int NOT NULL DEFAULT '0',
  `has_add_to_cart` tinyint(1) NOT NULL DEFAULT '0',
  `has_checkout` tinyint(1) NOT NULL DEFAULT '0',
  `has_purchased` tinyint(1) NOT NULL DEFAULT '0',
  `last_active_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `analytics_sessions_user_id_foreign` (`user_id`),
  KEY `analytics_sessions_session_id_index` (`session_id`),
  KEY `analytics_sessions_visitor_id_index` (`visitor_id`),
  KEY `analytics_sessions_traffic_source_index` (`traffic_source`),
  CONSTRAINT `analytics_sessions_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=26 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `analytics_sessions` (`id`, `session_id`, `visitor_id`, `user_id`, `landing_page`, `exit_page`, `referrer_url`, `traffic_source`, `traffic_medium`, `campaign`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `device_type`, `browser`, `os`, `screen_size`, `country`, `city`, `ip_address`, `total_page_views`, `total_active_seconds`, `has_add_to_cart`, `has_checkout`, `has_purchased`, `last_active_at`, `created_at`, `updated_at`) VALUES ('1', 's_ve1xo5jsjrqmufi1oxm', 'v_rz4jm8zn5vmufi1oxm', NULL, '/', NULL, NULL, 'Direct', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Desktop', 'Chrome', 'Windows', '1536x730', NULL, NULL, '127.0.0.1', '1', '0', '0', '0', '0', '2026-09-24 17:50:03', '2026-09-24 17:50:03', '2026-09-24 17:50:03');
INSERT INTO `analytics_sessions` (`id`, `session_id`, `visitor_id`, `user_id`, `landing_page`, `exit_page`, `referrer_url`, `traffic_source`, `traffic_medium`, `campaign`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `device_type`, `browser`, `os`, `screen_size`, `country`, `city`, `ip_address`, `total_page_views`, `total_active_seconds`, `has_add_to_cart`, `has_checkout`, `has_purchased`, `last_active_at`, `created_at`, `updated_at`) VALUES ('2', 's_6dtn0kdq30amufidfy4', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', NULL, 'Direct', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Desktop', 'Chrome', 'Windows', '1536x730', NULL, NULL, '127.0.0.1', '6', '0', '0', '0', '0', '2026-09-24 18:39:54', '2026-09-24 17:59:11', '2026-09-24 18:39:54');
INSERT INTO `analytics_sessions` (`id`, `session_id`, `visitor_id`, `user_id`, `landing_page`, `exit_page`, `referrer_url`, `traffic_source`, `traffic_medium`, `campaign`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `device_type`, `browser`, `os`, `screen_size`, `country`, `city`, `ip_address`, `total_page_views`, `total_active_seconds`, `has_add_to_cart`, `has_checkout`, `has_purchased`, `last_active_at`, `created_at`, `updated_at`) VALUES ('3', 's_v2qapttqvvmufjogqd', 'v_rz4jm8zn5vmufi1oxm', NULL, '/', NULL, NULL, 'Direct', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Desktop', 'Chrome', 'Windows', '502x750', NULL, NULL, '127.0.0.1', '1', '0', '0', '0', '0', '2026-09-24 18:35:39', '2026-09-24 18:35:39', '2026-09-24 18:35:39');
INSERT INTO `analytics_sessions` (`id`, `session_id`, `visitor_id`, `user_id`, `landing_page`, `exit_page`, `referrer_url`, `traffic_source`, `traffic_medium`, `campaign`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `device_type`, `browser`, `os`, `screen_size`, `country`, `city`, `ip_address`, `total_page_views`, `total_active_seconds`, `has_add_to_cart`, `has_checkout`, `has_purchased`, `last_active_at`, `created_at`, `updated_at`) VALUES ('4', 's_e8wxlu72n0umuflkw9m', 'v_tyhn5jcrm4imufidfy2', NULL, '/', NULL, NULL, 'Direct', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Desktop', 'Chrome', 'Windows', '1536x730', NULL, NULL, '127.0.0.1', '1', '0', '0', '0', '0', '2026-09-24 19:28:44', '2026-09-24 19:28:45', '2026-09-24 19:28:45');
INSERT INTO `analytics_sessions` (`id`, `session_id`, `visitor_id`, `user_id`, `landing_page`, `exit_page`, `referrer_url`, `traffic_source`, `traffic_medium`, `campaign`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `device_type`, `browser`, `os`, `screen_size`, `country`, `city`, `ip_address`, `total_page_views`, `total_active_seconds`, `has_add_to_cart`, `has_checkout`, `has_purchased`, `last_active_at`, `created_at`, `updated_at`) VALUES ('5', 's_n6umtj7fiemufo3hxq', 'v_rz4jm8zn5vmufi1oxm', NULL, '/', NULL, NULL, 'Direct', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Desktop', 'Chrome', 'Windows', '504x750', NULL, NULL, '127.0.0.1', '1', '0', '0', '0', '0', '2026-09-24 20:39:28', '2026-09-24 20:39:29', '2026-09-24 20:39:29');
INSERT INTO `analytics_sessions` (`id`, `session_id`, `visitor_id`, `user_id`, `landing_page`, `exit_page`, `referrer_url`, `traffic_source`, `traffic_medium`, `campaign`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `device_type`, `browser`, `os`, `screen_size`, `country`, `city`, `ip_address`, `total_page_views`, `total_active_seconds`, `has_add_to_cart`, `has_checkout`, `has_purchased`, `last_active_at`, `created_at`, `updated_at`) VALUES ('6', 's_akhfxs7gk0gmufo73p0', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', NULL, 'Direct', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Desktop', 'Chrome', 'Windows', '1536x730', NULL, NULL, '127.0.0.1', '12', '0', '0', '0', '0', '2026-09-24 23:23:44', '2026-09-24 20:42:02', '2026-09-24 23:23:44');
INSERT INTO `analytics_sessions` (`id`, `session_id`, `visitor_id`, `user_id`, `landing_page`, `exit_page`, `referrer_url`, `traffic_source`, `traffic_medium`, `campaign`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `device_type`, `browser`, `os`, `screen_size`, `country`, `city`, `ip_address`, `total_page_views`, `total_active_seconds`, `has_add_to_cart`, `has_checkout`, `has_purchased`, `last_active_at`, `created_at`, `updated_at`) VALUES ('7', 's_ujowdsvipxnmufpr2om', 'v_rz4jm8zn5vmufi1oxm', NULL, '/', NULL, NULL, 'Direct', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Desktop', 'Chrome', 'Windows', '1536x730', NULL, NULL, '127.0.0.1', '1', '0', '0', '0', '0', '2026-09-24 21:25:38', '2026-09-24 21:25:38', '2026-09-24 21:25:38');
INSERT INTO `analytics_sessions` (`id`, `session_id`, `visitor_id`, `user_id`, `landing_page`, `exit_page`, `referrer_url`, `traffic_source`, `traffic_medium`, `campaign`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `device_type`, `browser`, `os`, `screen_size`, `country`, `city`, `ip_address`, `total_page_views`, `total_active_seconds`, `has_add_to_cart`, `has_checkout`, `has_purchased`, `last_active_at`, `created_at`, `updated_at`) VALUES ('8', 's_yfz6pvqhl9mufrtbru', 'v_rz4jm8zn5vmufi1oxm', NULL, '/', NULL, NULL, 'Direct', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Desktop', 'Chrome', 'Windows', '1267x706', NULL, NULL, '127.0.0.1', '1', '0', '0', '0', '0', '2026-09-24 22:24:06', '2026-09-24 22:24:07', '2026-09-24 22:24:07');
INSERT INTO `analytics_sessions` (`id`, `session_id`, `visitor_id`, `user_id`, `landing_page`, `exit_page`, `referrer_url`, `traffic_source`, `traffic_medium`, `campaign`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `device_type`, `browser`, `os`, `screen_size`, `country`, `city`, `ip_address`, `total_page_views`, `total_active_seconds`, `has_add_to_cart`, `has_checkout`, `has_purchased`, `last_active_at`, `created_at`, `updated_at`) VALUES ('9', 's_1372u8tc7bjmuge5hcu', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/checkout', NULL, 'Direct', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Desktop', 'Chrome', 'Windows', '1536x730', NULL, NULL, '127.0.0.1', '8', '0', '0', '0', '0', '2026-09-25 09:50:24', '2026-09-25 08:48:52', '2026-09-25 09:50:24');
INSERT INTO `analytics_sessions` (`id`, `session_id`, `visitor_id`, `user_id`, `landing_page`, `exit_page`, `referrer_url`, `traffic_source`, `traffic_medium`, `campaign`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `device_type`, `browser`, `os`, `screen_size`, `country`, `city`, `ip_address`, `total_page_views`, `total_active_seconds`, `has_add_to_cart`, `has_checkout`, `has_purchased`, `last_active_at`, `created_at`, `updated_at`) VALUES ('10', 's_21bwxhim8xfmugemp5q', 'v_rz4jm8zn5vmufi1oxm', NULL, '/product/royal-kundan-choker-necklace-set', '/', NULL, 'Direct', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Desktop', 'Chrome', 'Windows', '1268x706', NULL, NULL, '127.0.0.1', '3', '0', '0', '0', '0', '2026-09-25 09:42:39', '2026-09-25 09:02:13', '2026-09-25 09:42:39');
INSERT INTO `analytics_sessions` (`id`, `session_id`, `visitor_id`, `user_id`, `landing_page`, `exit_page`, `referrer_url`, `traffic_source`, `traffic_medium`, `campaign`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `device_type`, `browser`, `os`, `screen_size`, `country`, `city`, `ip_address`, `total_page_views`, `total_active_seconds`, `has_add_to_cart`, `has_checkout`, `has_purchased`, `last_active_at`, `created_at`, `updated_at`) VALUES ('11', 's_yz4f582gbu9mugga4pi', 'v_rz4jm8zn5vmufi1oxm', NULL, '/about', '/about', NULL, 'Direct', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Desktop', 'Chrome', 'Windows', '1315x708', NULL, NULL, '127.0.0.1', '4', '0', '0', '0', '0', '2026-09-25 09:49:52', '2026-09-25 09:48:13', '2026-09-25 09:49:52');
INSERT INTO `analytics_sessions` (`id`, `session_id`, `visitor_id`, `user_id`, `landing_page`, `exit_page`, `referrer_url`, `traffic_source`, `traffic_medium`, `campaign`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `device_type`, `browser`, `os`, `screen_size`, `country`, `city`, `ip_address`, `total_page_views`, `total_active_seconds`, `has_add_to_cart`, `has_checkout`, `has_purchased`, `last_active_at`, `created_at`, `updated_at`) VALUES ('12', 's_933d668wmymuggh5t3', 'v_rz4jm8zn5vmufi1oxm', NULL, '/about', '/about', NULL, 'Direct', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Desktop', 'Chrome', 'Windows', '1268x708', NULL, NULL, '127.0.0.1', '5', '0', '0', '0', '0', '2026-09-25 10:01:20', '2026-09-25 09:53:38', '2026-09-25 10:01:20');
INSERT INTO `analytics_sessions` (`id`, `session_id`, `visitor_id`, `user_id`, `landing_page`, `exit_page`, `referrer_url`, `traffic_source`, `traffic_medium`, `campaign`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `device_type`, `browser`, `os`, `screen_size`, `country`, `city`, `ip_address`, `total_page_views`, `total_active_seconds`, `has_add_to_cart`, `has_checkout`, `has_purchased`, `last_active_at`, `created_at`, `updated_at`) VALUES ('13', 's_2isw95xkp7emugh7m6j', 'v_rz4jm8zn5vmufi1oxm', NULL, '/about', '/', NULL, 'Direct', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Desktop', 'Chrome', 'Windows', '1268x708', NULL, NULL, '127.0.0.1', '3', '0', '0', '0', '0', '2026-09-25 11:05:40', '2026-09-25 10:14:16', '2026-09-25 11:05:40');
INSERT INTO `analytics_sessions` (`id`, `session_id`, `visitor_id`, `user_id`, `landing_page`, `exit_page`, `referrer_url`, `traffic_source`, `traffic_medium`, `campaign`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `device_type`, `browser`, `os`, `screen_size`, `country`, `city`, `ip_address`, `total_page_views`, `total_active_seconds`, `has_add_to_cart`, `has_checkout`, `has_purchased`, `last_active_at`, `created_at`, `updated_at`) VALUES ('14', 's_g3qu3t57a5omughkhvg', 'v_tyhn5jcrm4imufidfy2', NULL, '/', NULL, NULL, 'Direct', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Desktop', 'Chrome', 'Windows', '1536x730', NULL, NULL, '127.0.0.1', '1', '0', '0', '0', '0', '2026-09-25 10:24:18', '2026-09-25 10:24:19', '2026-09-25 10:24:19');
INSERT INTO `analytics_sessions` (`id`, `session_id`, `visitor_id`, `user_id`, `landing_page`, `exit_page`, `referrer_url`, `traffic_source`, `traffic_medium`, `campaign`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `device_type`, `browser`, `os`, `screen_size`, `country`, `city`, `ip_address`, `total_page_views`, `total_active_seconds`, `has_add_to_cart`, `has_checkout`, `has_purchased`, `last_active_at`, `created_at`, `updated_at`) VALUES ('15', 's_4vxh77xb8smugj3bec', 'v_rz4jm8zn5vmufi1oxm', NULL, '/', NULL, NULL, 'Direct', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Desktop', 'Chrome', 'Windows', '1268x708', NULL, NULL, '127.0.0.1', '1', '0', '0', '0', '0', '2026-09-25 11:07:07', '2026-09-25 11:07:07', '2026-09-25 11:07:07');
INSERT INTO `analytics_sessions` (`id`, `session_id`, `visitor_id`, `user_id`, `landing_page`, `exit_page`, `referrer_url`, `traffic_source`, `traffic_medium`, `campaign`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `device_type`, `browser`, `os`, `screen_size`, `country`, `city`, `ip_address`, `total_page_views`, `total_active_seconds`, `has_add_to_cart`, `has_checkout`, `has_purchased`, `last_active_at`, `created_at`, `updated_at`) VALUES ('16', 's_1apyvxjwwoojmui0h0y9', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', NULL, 'Direct', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Desktop', 'Chrome', 'Windows', '1536x730', NULL, NULL, '127.0.0.1', '34', '0', '0', '0', '0', '2026-09-26 15:35:17', '2026-09-26 12:01:59', '2026-09-26 15:35:17');
INSERT INTO `analytics_sessions` (`id`, `session_id`, `visitor_id`, `user_id`, `landing_page`, `exit_page`, `referrer_url`, `traffic_source`, `traffic_medium`, `campaign`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `device_type`, `browser`, `os`, `screen_size`, `country`, `city`, `ip_address`, `total_page_views`, `total_active_seconds`, `has_add_to_cart`, `has_checkout`, `has_purchased`, `last_active_at`, `created_at`, `updated_at`) VALUES ('17', 's_iom6su5fnemui7jxta', 'v_rz4jm8zn5vmufi1oxm', NULL, '/', NULL, NULL, 'Direct', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Desktop', 'Chrome', 'Windows', '1536x730', NULL, NULL, '127.0.0.1', '1', '0', '0', '0', '0', '2026-09-26 15:19:45', '2026-09-26 15:19:45', '2026-09-26 15:19:45');
INSERT INTO `analytics_sessions` (`id`, `session_id`, `visitor_id`, `user_id`, `landing_page`, `exit_page`, `referrer_url`, `traffic_source`, `traffic_medium`, `campaign`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `device_type`, `browser`, `os`, `screen_size`, `country`, `city`, `ip_address`, `total_page_views`, `total_active_seconds`, `has_add_to_cart`, `has_checkout`, `has_purchased`, `last_active_at`, `created_at`, `updated_at`) VALUES ('18', 's_6tykfrazo3nmuigar5h', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', NULL, 'Direct', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Desktop', 'Chrome', 'Windows', '1536x730', NULL, NULL, '127.0.0.1', '5', '0', '0', '0', '0', '2026-09-26 19:32:29', '2026-09-26 19:24:25', '2026-09-26 19:32:29');
INSERT INTO `analytics_sessions` (`id`, `session_id`, `visitor_id`, `user_id`, `landing_page`, `exit_page`, `referrer_url`, `traffic_source`, `traffic_medium`, `campaign`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `device_type`, `browser`, `os`, `screen_size`, `country`, `city`, `ip_address`, `total_page_views`, `total_active_seconds`, `has_add_to_cart`, `has_checkout`, `has_purchased`, `last_active_at`, `created_at`, `updated_at`) VALUES ('19', 's_o9b36xqb0mpmup9btel', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/', NULL, 'Direct', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Desktop', 'Chrome', 'Windows', '1536x730', NULL, NULL, '127.0.0.1', '12', '0', '0', '0', '0', '2026-10-01 15:16:33', '2026-10-01 13:43:33', '2026-10-01 15:16:33');
INSERT INTO `analytics_sessions` (`id`, `session_id`, `visitor_id`, `user_id`, `landing_page`, `exit_page`, `referrer_url`, `traffic_source`, `traffic_medium`, `campaign`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `device_type`, `browser`, `os`, `screen_size`, `country`, `city`, `ip_address`, `total_page_views`, `total_active_seconds`, `has_add_to_cart`, `has_checkout`, `has_purchased`, `last_active_at`, `created_at`, `updated_at`) VALUES ('20', 's_4wggf5b5c22mupeel0g', 'v_rz4jm8zn5vmufi1oxm', NULL, '/', '/product/anti-tarnish-daily-gold-hoops', NULL, 'Direct', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Desktop', 'Chrome', 'Windows', '552x398', NULL, NULL, '127.0.0.1', '14', '0', '0', '0', '0', '2026-10-01 21:20:01', '2026-10-01 16:05:49', '2026-10-01 21:20:01');
INSERT INTO `analytics_sessions` (`id`, `session_id`, `visitor_id`, `user_id`, `landing_page`, `exit_page`, `referrer_url`, `traffic_source`, `traffic_medium`, `campaign`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `device_type`, `browser`, `os`, `screen_size`, `country`, `city`, `ip_address`, `total_page_views`, `total_active_seconds`, `has_add_to_cart`, `has_checkout`, `has_purchased`, `last_active_at`, `created_at`, `updated_at`) VALUES ('21', 's_5l6kgvqtup8mupruje1', 'v_tyhn5jcrm4imufidfy2', NULL, '/', NULL, NULL, 'Direct', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Desktop', 'Chrome', 'Windows', '1536x730', NULL, NULL, '127.0.0.1', '1', '0', '0', '0', '0', '2026-10-01 22:22:22', '2026-10-01 22:22:22', '2026-10-01 22:22:22');
INSERT INTO `analytics_sessions` (`id`, `session_id`, `visitor_id`, `user_id`, `landing_page`, `exit_page`, `referrer_url`, `traffic_source`, `traffic_medium`, `campaign`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `device_type`, `browser`, `os`, `screen_size`, `country`, `city`, `ip_address`, `total_page_views`, `total_active_seconds`, `has_add_to_cart`, `has_checkout`, `has_purchased`, `last_active_at`, `created_at`, `updated_at`) VALUES ('22', 's_eyaweswu3w6muqkbfct', 'v_tyhn5jcrm4imufidfy2', NULL, '/', NULL, NULL, 'Direct', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Desktop', 'Chrome', 'Windows', '1536x730', NULL, NULL, '127.0.0.1', '1', '0', '0', '0', '0', '2026-10-02 11:51:01', '2026-10-02 11:51:01', '2026-10-02 11:51:01');
INSERT INTO `analytics_sessions` (`id`, `session_id`, `visitor_id`, `user_id`, `landing_page`, `exit_page`, `referrer_url`, `traffic_source`, `traffic_medium`, `campaign`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `device_type`, `browser`, `os`, `screen_size`, `country`, `city`, `ip_address`, `total_page_views`, `total_active_seconds`, `has_add_to_cart`, `has_checkout`, `has_purchased`, `last_active_at`, `created_at`, `updated_at`) VALUES ('23', 's_1iyyhjt8xv3muqpbsjh', 'v_tyhn5jcrm4imufidfy2', NULL, '/', NULL, NULL, 'Direct', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Desktop', 'Chrome', 'Windows', '1536x730', NULL, NULL, '127.0.0.1', '1', '0', '0', '0', '0', '2026-10-02 13:59:20', '2026-10-02 13:59:21', '2026-10-02 13:59:21');
INSERT INTO `analytics_sessions` (`id`, `session_id`, `visitor_id`, `user_id`, `landing_page`, `exit_page`, `referrer_url`, `traffic_source`, `traffic_medium`, `campaign`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `device_type`, `browser`, `os`, `screen_size`, `country`, `city`, `ip_address`, `total_page_views`, `total_active_seconds`, `has_add_to_cart`, `has_checkout`, `has_purchased`, `last_active_at`, `created_at`, `updated_at`) VALUES ('24', 's_lrel2uzanlrmuqph5zg', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/cart', NULL, 'Direct', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Desktop', 'Chrome', 'Windows', '1536x730', NULL, NULL, '127.0.0.1', '7', '0', '0', '0', '0', '2026-10-02 16:57:42', '2026-10-02 14:03:25', '2026-10-02 16:57:42');
INSERT INTO `analytics_sessions` (`id`, `session_id`, `visitor_id`, `user_id`, `landing_page`, `exit_page`, `referrer_url`, `traffic_source`, `traffic_medium`, `campaign`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `device_type`, `browser`, `os`, `screen_size`, `country`, `city`, `ip_address`, `total_page_views`, `total_active_seconds`, `has_add_to_cart`, `has_checkout`, `has_purchased`, `last_active_at`, `created_at`, `updated_at`) VALUES ('25', 's_zf7my8a7jimuquelci', 'v_tyhn5jcrm4imufidfy2', NULL, '/', '/login', NULL, 'Direct', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Desktop', 'Chrome', 'Windows', '1536x730', NULL, NULL, '127.0.0.1', '5', '0', '0', '0', '0', '2026-10-02 16:53:50', '2026-10-02 16:21:16', '2026-10-02 16:53:50');

DROP TABLE IF EXISTS `announcements`;
CREATE TABLE `announcements` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `message` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `link_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `background_color` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '#000000',
  `text_color` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '#FFFFFF',
  `status` enum('ACTIVE','DISABLED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ACTIVE',
  `starts_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `attribute_values`;
CREATE TABLE `attribute_values` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `attribute_id` bigint unsigned NOT NULL,
  `value` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `sort_order` int NOT NULL DEFAULT '0',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `attribute_values_attribute_id_slug_unique` (`attribute_id`,`slug`),
  CONSTRAINT `attribute_values_attribute_id_foreign` FOREIGN KEY (`attribute_id`) REFERENCES `attributes` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `attributes`;
CREATE TABLE `attributes` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `code` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `type` enum('SELECT','MULTISELECT','TEXT') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'SELECT',
  `is_filterable` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `attributes_name_unique` (`name`),
  UNIQUE KEY `attributes_code_unique` (`code`),
  KEY `attributes_code_index` (`code`),
  KEY `attributes_is_filterable_index` (`is_filterable`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `audit_logs`;
CREATE TABLE `audit_logs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint unsigned DEFAULT NULL,
  `action` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `entity_type` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `entity_id` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `old_values` json DEFAULT NULL,
  `new_values` json DEFAULT NULL,
  `ip_address` varchar(45) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `user_agent` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `audit_logs_user_id_action_created_at_index` (`user_id`,`action`,`created_at`),
  CONSTRAINT `audit_logs_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `audit_logs` (`id`, `user_id`, `action`, `entity_type`, `entity_id`, `old_values`, `new_values`, `ip_address`, `user_agent`, `created_at`) VALUES ('1', '1', 'ADMIN_LOGIN', 'User', '1', NULL, NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-23 11:08:47');
INSERT INTO `audit_logs` (`id`, `user_id`, `action`, `entity_type`, `entity_id`, `old_values`, `new_values`, `ip_address`, `user_agent`, `created_at`) VALUES ('2', '1', 'ADMIN_LOGIN', 'User', '1', NULL, NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-23 23:52:02');

DROP TABLE IF EXISTS `back_in_stock_subscriptions`;
CREATE TABLE `back_in_stock_subscriptions` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `product_id` bigint unsigned NOT NULL,
  `variant_id` bigint unsigned DEFAULT NULL,
  `status` enum('PENDING','NOTIFIED','UNSUBSCRIBED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'PENDING',
  `notified_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `bis_email_product_status_unique` (`email`,`product_id`,`status`),
  KEY `back_in_stock_subscriptions_product_id_foreign` (`product_id`),
  KEY `back_in_stock_subscriptions_variant_id_foreign` (`variant_id`),
  KEY `back_in_stock_subscriptions_email_index` (`email`),
  KEY `back_in_stock_subscriptions_status_index` (`status`),
  CONSTRAINT `back_in_stock_subscriptions_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE,
  CONSTRAINT `back_in_stock_subscriptions_variant_id_foreign` FOREIGN KEY (`variant_id`) REFERENCES `product_variants` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `blog_categories`;
CREATE TABLE `blog_categories` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `sort_order` int NOT NULL DEFAULT '0',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `blog_categories_slug_unique` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `blog_faqs`;
CREATE TABLE `blog_faqs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `blog_post_id` bigint unsigned NOT NULL,
  `question` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `answer` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `sort_order` int NOT NULL DEFAULT '0',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `blog_faqs_blog_post_id_foreign` (`blog_post_id`),
  CONSTRAINT `blog_faqs_blog_post_id_foreign` FOREIGN KEY (`blog_post_id`) REFERENCES `blog_posts` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `blog_post_related_posts`;
CREATE TABLE `blog_post_related_posts` (
  `blog_post_id` bigint unsigned NOT NULL,
  `related_post_id` bigint unsigned NOT NULL,
  `sort_order` int NOT NULL DEFAULT '0',
  PRIMARY KEY (`blog_post_id`,`related_post_id`),
  KEY `blog_post_related_posts_related_post_id_foreign` (`related_post_id`),
  CONSTRAINT `blog_post_related_posts_blog_post_id_foreign` FOREIGN KEY (`blog_post_id`) REFERENCES `blog_posts` (`id`) ON DELETE CASCADE,
  CONSTRAINT `blog_post_related_posts_related_post_id_foreign` FOREIGN KEY (`related_post_id`) REFERENCES `blog_posts` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `blog_post_related_products`;
CREATE TABLE `blog_post_related_products` (
  `blog_post_id` bigint unsigned NOT NULL,
  `product_id` bigint unsigned NOT NULL,
  `sort_order` int NOT NULL DEFAULT '0',
  PRIMARY KEY (`blog_post_id`,`product_id`),
  KEY `blog_post_related_products_product_id_foreign` (`product_id`),
  CONSTRAINT `blog_post_related_products_blog_post_id_foreign` FOREIGN KEY (`blog_post_id`) REFERENCES `blog_posts` (`id`) ON DELETE CASCADE,
  CONSTRAINT `blog_post_related_products_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `blog_post_tags`;
CREATE TABLE `blog_post_tags` (
  `blog_post_id` bigint unsigned NOT NULL,
  `tag_id` bigint unsigned NOT NULL,
  PRIMARY KEY (`blog_post_id`,`tag_id`),
  KEY `blog_post_tags_tag_id_foreign` (`tag_id`),
  CONSTRAINT `blog_post_tags_blog_post_id_foreign` FOREIGN KEY (`blog_post_id`) REFERENCES `blog_posts` (`id`) ON DELETE CASCADE,
  CONSTRAINT `blog_post_tags_tag_id_foreign` FOREIGN KEY (`tag_id`) REFERENCES `blog_tags` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `blog_posts`;
CREATE TABLE `blog_posts` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `excerpt` text COLLATE utf8mb4_unicode_ci,
  `content` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `featured_image` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `featured_image_alt` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `featured_image_caption` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `author_id` bigint unsigned DEFAULT NULL,
  `category_id` bigint unsigned DEFAULT NULL,
  `status` enum('DRAFT','PUBLISHED','SCHEDULED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'DRAFT',
  `is_featured` tinyint(1) NOT NULL DEFAULT '0',
  `published_at` timestamp NULL DEFAULT NULL,
  `reading_time` int NOT NULL DEFAULT '5',
  `seo_title` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `meta_description` text COLLATE utf8mb4_unicode_ci,
  `focus_keyword` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `secondary_keywords` text COLLATE utf8mb4_unicode_ci,
  `canonical_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `robots_index` tinyint(1) NOT NULL DEFAULT '1',
  `robots_follow` tinyint(1) NOT NULL DEFAULT '1',
  `og_title` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `og_description` text COLLATE utf8mb4_unicode_ci,
  `og_image` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `twitter_title` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `twitter_description` text COLLATE utf8mb4_unicode_ci,
  `twitter_image` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `blog_posts_slug_unique` (`slug`),
  KEY `blog_posts_author_id_foreign` (`author_id`),
  KEY `blog_posts_status_index` (`status`),
  KEY `blog_posts_published_at_index` (`published_at`),
  KEY `blog_posts_category_id_index` (`category_id`),
  CONSTRAINT `blog_posts_author_id_foreign` FOREIGN KEY (`author_id`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  CONSTRAINT `blog_posts_category_id_foreign` FOREIGN KEY (`category_id`) REFERENCES `blog_categories` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `blog_redirects`;
CREATE TABLE `blog_redirects` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `old_slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `new_slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `blog_redirects_old_slug_unique` (`old_slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `blog_tags`;
CREATE TABLE `blog_tags` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `blog_tags_slug_unique` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `cache`;
CREATE TABLE `cache` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `value` mediumtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` int NOT NULL,
  PRIMARY KEY (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `cache_locks`;
CREATE TABLE `cache_locks` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `owner` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` int NOT NULL,
  PRIMARY KEY (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `cart_items`;
CREATE TABLE `cart_items` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `cart_id` bigint unsigned NOT NULL,
  `variant_id` bigint unsigned NOT NULL,
  `quantity` int NOT NULL DEFAULT '1',
  `is_free_gift` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `cart_items_cart_id_variant_id_unique` (`cart_id`,`variant_id`),
  KEY `cart_items_variant_id_foreign` (`variant_id`),
  CONSTRAINT `cart_items_cart_id_foreign` FOREIGN KEY (`cart_id`) REFERENCES `carts` (`id`) ON DELETE CASCADE,
  CONSTRAINT `cart_items_variant_id_foreign` FOREIGN KEY (`variant_id`) REFERENCES `product_variants` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `cart_items` (`id`, `cart_id`, `variant_id`, `quantity`, `is_free_gift`, `created_at`, `updated_at`) VALUES ('5', '2', '2', '1', '0', '2026-09-25 09:20:58', '2026-09-25 09:20:58');
INSERT INTO `cart_items` (`id`, `cart_id`, `variant_id`, `quantity`, `is_free_gift`, `created_at`, `updated_at`) VALUES ('8', '1', '5', '1', '0', '2026-09-26 19:31:31', '2026-09-26 19:31:31');

DROP TABLE IF EXISTS `carts`;
CREATE TABLE `carts` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `customer_id` bigint unsigned DEFAULT NULL,
  `guest_session_id` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `status` enum('ACTIVE','CONVERTED','ABANDONED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ACTIVE',
  `last_activity_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `carts_customer_id_status_index` (`customer_id`,`status`),
  KEY `carts_guest_session_id_status_index` (`guest_session_id`,`status`),
  KEY `carts_guest_session_id_index` (`guest_session_id`),
  CONSTRAINT `carts_customer_id_foreign` FOREIGN KEY (`customer_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=32 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `carts` (`id`, `customer_id`, `guest_session_id`, `status`, `last_activity_at`, `created_at`, `updated_at`) VALUES ('1', NULL, 'guest_ay6rtostkms_1787459006116', 'ACTIVE', '2026-10-02 16:53:17', '2026-09-23 11:09:32', '2026-10-02 16:53:17');
INSERT INTO `carts` (`id`, `customer_id`, `guest_session_id`, `status`, `last_activity_at`, `created_at`, `updated_at`) VALUES ('2', NULL, 'guest_w2djgk7d96_1790149850754', 'ACTIVE', '2026-10-01 21:20:00', '2026-09-23 13:21:05', '2026-10-01 21:20:00');
INSERT INTO `carts` (`id`, `customer_id`, `guest_session_id`, `status`, `last_activity_at`, `created_at`, `updated_at`) VALUES ('3', NULL, 'dc43558b-b87a-4fc7-b525-ae5d0a507122', 'ACTIVE', '2026-09-23 23:08:11', '2026-09-23 23:08:10', '2026-09-23 23:08:11');
INSERT INTO `carts` (`id`, `customer_id`, `guest_session_id`, `status`, `last_activity_at`, `created_at`, `updated_at`) VALUES ('4', NULL, '8ce7f5b4-8652-49ca-9928-edb651725f4a', 'ACTIVE', '2026-09-23 23:08:11', '2026-09-23 23:08:11', '2026-09-23 23:08:11');
INSERT INTO `carts` (`id`, `customer_id`, `guest_session_id`, `status`, `last_activity_at`, `created_at`, `updated_at`) VALUES ('5', NULL, '77e5e1e2-f3e3-42d8-a3ae-bad21b775604', 'ACTIVE', '2026-09-23 23:09:00', '2026-09-23 23:09:00', '2026-09-23 23:09:00');
INSERT INTO `carts` (`id`, `customer_id`, `guest_session_id`, `status`, `last_activity_at`, `created_at`, `updated_at`) VALUES ('6', NULL, '16d6b82b-ef00-4b14-b041-8fbb0c373044', 'ACTIVE', '2026-09-23 23:09:03', '2026-09-23 23:09:03', '2026-09-23 23:09:03');
INSERT INTO `carts` (`id`, `customer_id`, `guest_session_id`, `status`, `last_activity_at`, `created_at`, `updated_at`) VALUES ('7', NULL, '8e431ecc-bcbb-4e29-8727-fd53c3140000', 'ACTIVE', '2026-09-23 23:09:36', '2026-09-23 23:09:36', '2026-09-23 23:09:36');
INSERT INTO `carts` (`id`, `customer_id`, `guest_session_id`, `status`, `last_activity_at`, `created_at`, `updated_at`) VALUES ('8', NULL, '91db87fe-a091-4a09-9b95-b131bf2a8e8c', 'ACTIVE', '2026-09-23 23:09:37', '2026-09-23 23:09:37', '2026-09-23 23:09:37');
INSERT INTO `carts` (`id`, `customer_id`, `guest_session_id`, `status`, `last_activity_at`, `created_at`, `updated_at`) VALUES ('9', NULL, '2d0a64e1-7c72-412e-bdd6-2bd95c24745b', 'ACTIVE', '2026-09-23 23:27:52', '2026-09-23 23:27:52', '2026-09-23 23:27:52');
INSERT INTO `carts` (`id`, `customer_id`, `guest_session_id`, `status`, `last_activity_at`, `created_at`, `updated_at`) VALUES ('10', NULL, '992a46e2-eb6b-48ff-8f8c-5bb2051ffab4', 'ACTIVE', '2026-09-23 23:27:54', '2026-09-23 23:27:54', '2026-09-23 23:27:54');
INSERT INTO `carts` (`id`, `customer_id`, `guest_session_id`, `status`, `last_activity_at`, `created_at`, `updated_at`) VALUES ('11', NULL, 'ab3c4fc0-ddcf-4c19-8ff8-bf58da8cd3c9', 'ACTIVE', '2026-09-23 23:28:34', '2026-09-23 23:28:34', '2026-09-23 23:28:34');
INSERT INTO `carts` (`id`, `customer_id`, `guest_session_id`, `status`, `last_activity_at`, `created_at`, `updated_at`) VALUES ('12', NULL, '41f805cf-5e47-4323-b3ed-6c4b552117cc', 'ACTIVE', '2026-09-23 23:29:07', '2026-09-23 23:29:07', '2026-09-23 23:29:07');
INSERT INTO `carts` (`id`, `customer_id`, `guest_session_id`, `status`, `last_activity_at`, `created_at`, `updated_at`) VALUES ('13', NULL, 'c8b26533-b16b-406d-a2f4-f5b1f83640bb', 'ACTIVE', '2026-09-23 23:29:20', '2026-09-23 23:29:20', '2026-09-23 23:29:20');
INSERT INTO `carts` (`id`, `customer_id`, `guest_session_id`, `status`, `last_activity_at`, `created_at`, `updated_at`) VALUES ('14', NULL, '61a1b11d-f193-40a7-8976-f01784f84375', 'ACTIVE', '2026-09-23 23:29:22', '2026-09-23 23:29:22', '2026-09-23 23:29:22');
INSERT INTO `carts` (`id`, `customer_id`, `guest_session_id`, `status`, `last_activity_at`, `created_at`, `updated_at`) VALUES ('15', NULL, '75572601-d104-4f91-98c2-ad8bf6f75b1c', 'ACTIVE', '2026-09-23 23:29:25', '2026-09-23 23:29:25', '2026-09-23 23:29:25');
INSERT INTO `carts` (`id`, `customer_id`, `guest_session_id`, `status`, `last_activity_at`, `created_at`, `updated_at`) VALUES ('16', NULL, '34082b86-f608-42fd-801d-83c6f5eeadcb', 'ACTIVE', '2026-09-23 23:33:18', '2026-09-23 23:33:18', '2026-09-23 23:33:18');
INSERT INTO `carts` (`id`, `customer_id`, `guest_session_id`, `status`, `last_activity_at`, `created_at`, `updated_at`) VALUES ('17', NULL, '64966e00-bdc3-44f7-947f-be61fbba635c', 'ACTIVE', '2026-09-23 23:48:04', '2026-09-23 23:48:04', '2026-09-23 23:48:04');
INSERT INTO `carts` (`id`, `customer_id`, `guest_session_id`, `status`, `last_activity_at`, `created_at`, `updated_at`) VALUES ('18', NULL, 'af0f87c1-d311-45dd-b390-2ba7fa8acefa', 'ACTIVE', '2026-09-23 23:48:06', '2026-09-23 23:48:06', '2026-09-23 23:48:06');
INSERT INTO `carts` (`id`, `customer_id`, `guest_session_id`, `status`, `last_activity_at`, `created_at`, `updated_at`) VALUES ('19', NULL, '0cb9e622-61ab-42aa-86bd-45c1cbfef6f1', 'ACTIVE', '2026-09-23 23:48:09', '2026-09-23 23:48:09', '2026-09-23 23:48:09');
INSERT INTO `carts` (`id`, `customer_id`, `guest_session_id`, `status`, `last_activity_at`, `created_at`, `updated_at`) VALUES ('20', NULL, '94b883c2-bef4-4f2d-a3b1-ac255742df1a', 'ACTIVE', '2026-09-23 23:48:11', '2026-09-23 23:48:11', '2026-09-23 23:48:11');
INSERT INTO `carts` (`id`, `customer_id`, `guest_session_id`, `status`, `last_activity_at`, `created_at`, `updated_at`) VALUES ('21', NULL, '070de98e-dfaa-466b-9eb0-5b9ac631da17', 'ACTIVE', '2026-09-23 23:58:19', '2026-09-23 23:58:19', '2026-09-23 23:58:19');
INSERT INTO `carts` (`id`, `customer_id`, `guest_session_id`, `status`, `last_activity_at`, `created_at`, `updated_at`) VALUES ('22', NULL, 'b2a1a826-d055-4d02-bca1-e48b6870e033', 'ACTIVE', '2026-09-23 23:58:20', '2026-09-23 23:58:20', '2026-09-23 23:58:20');
INSERT INTO `carts` (`id`, `customer_id`, `guest_session_id`, `status`, `last_activity_at`, `created_at`, `updated_at`) VALUES ('23', NULL, 'bd90b0cb-dc97-4e0b-b03e-4fc3e215f396', 'ACTIVE', '2026-09-25 09:21:04', '2026-09-25 09:21:04', '2026-09-25 09:21:04');
INSERT INTO `carts` (`id`, `customer_id`, `guest_session_id`, `status`, `last_activity_at`, `created_at`, `updated_at`) VALUES ('24', NULL, '780cfb84-3ab4-45a3-822d-61a18369b2c1', 'ACTIVE', '2026-09-25 09:21:07', '2026-09-25 09:21:07', '2026-09-25 09:21:07');
INSERT INTO `carts` (`id`, `customer_id`, `guest_session_id`, `status`, `last_activity_at`, `created_at`, `updated_at`) VALUES ('25', NULL, '1e1271e6-841d-403a-8b65-ef6a547b33ac', 'ACTIVE', '2026-09-25 09:31:26', '2026-09-25 09:31:26', '2026-09-25 09:31:26');
INSERT INTO `carts` (`id`, `customer_id`, `guest_session_id`, `status`, `last_activity_at`, `created_at`, `updated_at`) VALUES ('26', NULL, '61e51244-d973-4eaf-a961-5ce72f24680d', 'ACTIVE', '2026-09-25 09:31:27', '2026-09-25 09:31:27', '2026-09-25 09:31:27');
INSERT INTO `carts` (`id`, `customer_id`, `guest_session_id`, `status`, `last_activity_at`, `created_at`, `updated_at`) VALUES ('27', NULL, '3fa0a3c5-6b6e-4f26-a042-d089a1a0f2b2', 'ACTIVE', '2026-09-25 09:50:22', '2026-09-25 09:50:22', '2026-09-25 09:50:22');
INSERT INTO `carts` (`id`, `customer_id`, `guest_session_id`, `status`, `last_activity_at`, `created_at`, `updated_at`) VALUES ('28', NULL, '666caaaa-685a-423c-9de8-08801103da57', 'ACTIVE', '2026-09-25 09:50:23', '2026-09-25 09:50:23', '2026-09-25 09:50:23');
INSERT INTO `carts` (`id`, `customer_id`, `guest_session_id`, `status`, `last_activity_at`, `created_at`, `updated_at`) VALUES ('29', NULL, 'ee11e07d-28a9-460a-866f-c5c0ba579cdc', 'ACTIVE', '2026-09-25 09:50:27', '2026-09-25 09:50:27', '2026-09-25 09:50:27');
INSERT INTO `carts` (`id`, `customer_id`, `guest_session_id`, `status`, `last_activity_at`, `created_at`, `updated_at`) VALUES ('30', NULL, '29fecf68-8c90-402d-b53e-80a43bda4e2f', 'ACTIVE', '2026-09-26 19:31:36', '2026-09-26 19:31:36', '2026-09-26 19:31:36');
INSERT INTO `carts` (`id`, `customer_id`, `guest_session_id`, `status`, `last_activity_at`, `created_at`, `updated_at`) VALUES ('31', NULL, 'ba1d5c79-c06c-49c3-8a7f-d9b0ed846979', 'ACTIVE', '2026-09-26 19:31:37', '2026-09-26 19:31:37', '2026-09-26 19:31:37');

DROP TABLE IF EXISTS `categories`;
CREATE TABLE `categories` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `parent_id` bigint unsigned DEFAULT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `image_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `banner_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `sort_order` int NOT NULL DEFAULT '0',
  `status` enum('ACTIVE','DISABLED','ARCHIVED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ACTIVE',
  `seo_title` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `seo_description` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `categories_slug_unique` (`slug`),
  KEY `categories_parent_id_index` (`parent_id`),
  KEY `categories_slug_index` (`slug`),
  KEY `categories_status_index` (`status`),
  CONSTRAINT `categories_parent_id_foreign` FOREIGN KEY (`parent_id`) REFERENCES `categories` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `categories` (`id`, `parent_id`, `name`, `slug`, `description`, `image_url`, `banner_url`, `sort_order`, `status`, `seo_title`, `seo_description`, `created_at`, `updated_at`) VALUES ('1', NULL, 'Women', 'women', 'BEADSBLISS Jewellery Catalogue', NULL, NULL, '1', 'ACTIVE', 'Jewellery Collection | BEADSBLISS', 'Discover modern Indian jewellery by BeadsBliss at BEADSBLISS.', '2026-09-23 10:49:49', '2026-09-23 10:49:49');
INSERT INTO `categories` (`id`, `parent_id`, `name`, `slug`, `description`, `image_url`, `banner_url`, `sort_order`, `status`, `seo_title`, `seo_description`, `created_at`, `updated_at`) VALUES ('2', '1', 'Kundan & Festive Jewellery', 'kundan-festive', 'Exquisite handcrafted Kundan chokers, bridal necklaces, and royal festive jewellery.', NULL, NULL, '1', 'ACTIVE', 'Kundan & Bridal Jewellery | BEADSBLISS', 'Explore handcrafted Kundan chokers and royal bridal jewellery at BEADSBLISS.', '2026-09-23 10:49:49', '2026-09-23 10:49:49');
INSERT INTO `categories` (`id`, `parent_id`, `name`, `slug`, `description`, `image_url`, `banner_url`, `sort_order`, `status`, `seo_title`, `seo_description`, `created_at`, `updated_at`) VALUES ('3', '1', 'Everyday & Anti-Tarnish Jewellery', 'everyday-jewellery', 'Modern anti-tarnish hoops, gold-plated stacking rings, layered chains, and daily bangles.', NULL, NULL, '2', 'ACTIVE', 'Anti-Tarnish & Gold-Plated Jewellery | BEADSBLISS', 'Explore modern anti-tarnish and gold-plated everyday jewellery by BeadsBliss.', '2026-09-23 10:49:49', '2026-09-23 10:49:49');
INSERT INTO `categories` (`id`, `parent_id`, `name`, `slug`, `description`, `image_url`, `banner_url`, `sort_order`, `status`, `seo_title`, `seo_description`, `created_at`, `updated_at`) VALUES ('4', NULL, 'Ring', 'ring', NULL, 'http://localhost:8000/storage/categories/2026/09/e117e902-6f97-4d29-97bc-3752d5a97b94.webp', NULL, '1', 'ACTIVE', NULL, NULL, '2026-09-23 11:14:57', '2026-09-23 11:14:57');

DROP TABLE IF EXISTS `collection_product`;
CREATE TABLE `collection_product` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `collection_id` bigint unsigned NOT NULL,
  `product_id` bigint unsigned NOT NULL,
  `sort_order` int NOT NULL DEFAULT '0',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `collection_product_collection_id_product_id_unique` (`collection_id`,`product_id`),
  KEY `collection_product_product_id_foreign` (`product_id`),
  CONSTRAINT `collection_product_collection_id_foreign` FOREIGN KEY (`collection_id`) REFERENCES `collections` (`id`) ON DELETE CASCADE,
  CONSTRAINT `collection_product_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=30 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `collection_product` (`id`, `collection_id`, `product_id`, `sort_order`, `created_at`, `updated_at`) VALUES ('1', '5', '1', '1', '2026-09-23 21:08:07', '2026-09-23 21:08:07');
INSERT INTO `collection_product` (`id`, `collection_id`, `product_id`, `sort_order`, `created_at`, `updated_at`) VALUES ('3', '8', '1', '3', '2026-09-23 21:08:07', '2026-09-23 21:08:07');
INSERT INTO `collection_product` (`id`, `collection_id`, `product_id`, `sort_order`, `created_at`, `updated_at`) VALUES ('4', '7', '1', '4', '2026-09-23 21:08:07', '2026-09-23 21:08:07');
INSERT INTO `collection_product` (`id`, `collection_id`, `product_id`, `sort_order`, `created_at`, `updated_at`) VALUES ('5', '1', '2', '1', '2026-09-23 21:08:07', '2026-09-23 21:08:07');
INSERT INTO `collection_product` (`id`, `collection_id`, `product_id`, `sort_order`, `created_at`, `updated_at`) VALUES ('6', '9', '2', '2', '2026-09-23 21:08:07', '2026-09-23 21:08:07');
INSERT INTO `collection_product` (`id`, `collection_id`, `product_id`, `sort_order`, `created_at`, `updated_at`) VALUES ('8', '7', '2', '4', '2026-09-23 21:08:07', '2026-09-23 21:08:07');
INSERT INTO `collection_product` (`id`, `collection_id`, `product_id`, `sort_order`, `created_at`, `updated_at`) VALUES ('12', '1', '4', '1', '2026-09-23 21:08:07', '2026-09-23 21:08:07');
INSERT INTO `collection_product` (`id`, `collection_id`, `product_id`, `sort_order`, `created_at`, `updated_at`) VALUES ('13', '10', '4', '2', '2026-09-23 21:08:07', '2026-09-23 21:08:07');
INSERT INTO `collection_product` (`id`, `collection_id`, `product_id`, `sort_order`, `created_at`, `updated_at`) VALUES ('14', '8', '4', '3', '2026-09-23 21:08:07', '2026-09-23 21:08:07');
INSERT INTO `collection_product` (`id`, `collection_id`, `product_id`, `sort_order`, `created_at`, `updated_at`) VALUES ('15', '3', '5', '1', '2026-09-23 21:08:07', '2026-09-23 21:08:07');
INSERT INTO `collection_product` (`id`, `collection_id`, `product_id`, `sort_order`, `created_at`, `updated_at`) VALUES ('16', '10', '5', '2', '2026-09-23 21:08:07', '2026-09-23 21:08:07');
INSERT INTO `collection_product` (`id`, `collection_id`, `product_id`, `sort_order`, `created_at`, `updated_at`) VALUES ('17', '7', '5', '3', '2026-09-23 21:08:07', '2026-09-23 21:08:07');
INSERT INTO `collection_product` (`id`, `collection_id`, `product_id`, `sort_order`, `created_at`, `updated_at`) VALUES ('19', '1', '3', '0', '2026-09-23 14:14:09', '2026-09-23 14:14:09');
INSERT INTO `collection_product` (`id`, `collection_id`, `product_id`, `sort_order`, `created_at`, `updated_at`) VALUES ('20', '9', '1', '2', '2026-09-23 21:08:07', '2026-09-23 21:08:07');
INSERT INTO `collection_product` (`id`, `collection_id`, `product_id`, `sort_order`, `created_at`, `updated_at`) VALUES ('21', '8', '2', '3', '2026-09-23 21:08:07', '2026-09-23 21:08:07');
INSERT INTO `collection_product` (`id`, `collection_id`, `product_id`, `sort_order`, `created_at`, `updated_at`) VALUES ('22', '4', '3', '1', '2026-09-23 21:08:07', '2026-09-23 21:08:07');
INSERT INTO `collection_product` (`id`, `collection_id`, `product_id`, `sort_order`, `created_at`, `updated_at`) VALUES ('23', '7', '3', '2', '2026-09-23 21:08:07', '2026-09-23 21:08:07');
INSERT INTO `collection_product` (`id`, `collection_id`, `product_id`, `sort_order`, `created_at`, `updated_at`) VALUES ('24', '8', '3', '3', '2026-09-23 21:08:07', '2026-09-23 21:08:07');
INSERT INTO `collection_product` (`id`, `collection_id`, `product_id`, `sort_order`, `created_at`, `updated_at`) VALUES ('25', '11', '1', '0', '2026-09-24 21:19:40', '2026-09-24 21:19:40');
INSERT INTO `collection_product` (`id`, `collection_id`, `product_id`, `sort_order`, `created_at`, `updated_at`) VALUES ('26', '11', '2', '0', '2026-09-24 21:19:40', '2026-09-24 21:19:40');
INSERT INTO `collection_product` (`id`, `collection_id`, `product_id`, `sort_order`, `created_at`, `updated_at`) VALUES ('27', '11', '3', '0', '2026-09-24 21:19:40', '2026-09-24 21:19:40');
INSERT INTO `collection_product` (`id`, `collection_id`, `product_id`, `sort_order`, `created_at`, `updated_at`) VALUES ('28', '11', '4', '0', '2026-09-24 21:19:40', '2026-09-24 21:19:40');
INSERT INTO `collection_product` (`id`, `collection_id`, `product_id`, `sort_order`, `created_at`, `updated_at`) VALUES ('29', '11', '5', '0', '2026-09-24 21:19:40', '2026-09-24 21:19:40');

DROP TABLE IF EXISTS `collections`;
CREATE TABLE `collections` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `banner_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `show_in_hero` tinyint(1) NOT NULL DEFAULT '0',
  `hero_subtitle` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `hero_button_text` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `seo_title` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `seo_description` text COLLATE utf8mb4_unicode_ci,
  `description` text COLLATE utf8mb4_unicode_ci,
  `image_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `is_featured` tinyint(1) NOT NULL DEFAULT '0',
  `status` enum('ACTIVE','DISABLED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ACTIVE',
  `sort_order` int NOT NULL DEFAULT '0',
  `starts_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `collections_slug_unique` (`slug`),
  KEY `idx_coll_status_feat` (`status`,`is_featured`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `collections` (`id`, `name`, `slug`, `banner_url`, `seo_title`, `seo_description`, `description`, `image_url`, `is_featured`, `status`, `sort_order`, `starts_at`, `expires_at`, `created_at`, `updated_at`) VALUES ('1', 'Earrings', 'earrings', 'http://localhost:8000/storage/categories/2026/09/ddea2caa-d55b-4c8e-ae41-7360970574b7.jpeg', 'Earrings | Anti-Tarnish & Gold Plated Jewellery | BeadsBliss', 'Explore BeadsBliss\'s collection of elegant earrings designed for everyday wear and special occasions.', 'Explore BeadsBliss\'s collection of elegant earrings designed for everyday wear and special occasions.', 'http://localhost:8000/storage/categories/2026/09/e8c59a0f-ee78-4417-a67f-884ed8b0fafd.jpeg', '0', 'ACTIVE', '1', NULL, NULL, '2026-09-23 21:08:06', '2026-09-26 12:36:46');
INSERT INTO `collections` (`id`, `name`, `slug`, `banner_url`, `seo_title`, `seo_description`, `description`, `image_url`, `is_featured`, `status`, `sort_order`, `starts_at`, `expires_at`, `created_at`, `updated_at`) VALUES ('2', 'Chains', 'chains', 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1600&auto=format&fit=crop', 'Gold & Layered Chains | BeadsBliss Jewellery', 'Discover delicate, waterproof daily chains and statement gold neckpieces.', 'Sleek layered chains, gold pendants, and daily worn neckpieces.', 'http://localhost:8000/storage/categories/2026/09/949fc9d3-6f0b-4545-9f03-b9d2b1bcf8e2.jpg', '0', 'ACTIVE', '2', NULL, NULL, '2026-09-23 21:08:06', '2026-09-26 12:38:41');
INSERT INTO `collections` (`id`, `name`, `slug`, `banner_url`, `seo_title`, `seo_description`, `description`, `image_url`, `is_featured`, `status`, `sort_order`, `starts_at`, `expires_at`, `created_at`, `updated_at`) VALUES ('3', 'Rings', 'rings', 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1600&auto=format&fit=crop', 'Stackable & Statement Rings | BeadsBliss', 'Shop handcrafted gold and rose gold stacking rings for women.', 'Minimal stacking rings, solitaire crystal bands, and bold statement rings.', 'http://localhost:8000/storage/categories/2026/09/2d337e5e-5c9a-4b65-aecb-eb8290663853.jpg', '0', 'ACTIVE', '3', NULL, NULL, '2026-09-23 21:08:06', '2026-09-26 12:44:01');
INSERT INTO `collections` (`id`, `name`, `slug`, `banner_url`, `seo_title`, `seo_description`, `description`, `image_url`, `is_featured`, `status`, `sort_order`, `starts_at`, `expires_at`, `created_at`, `updated_at`) VALUES ('4', 'Bracelets', 'bracelets', 'https://images.unsplash.com/photo-1611591475140-4388636a26f6?q=80&w=1600&auto=format&fit=crop', 'Gold-Plated Bracelets & Cuffs | BeadsBliss', 'Discover elegant wrist cuffs, adjustable charm bracelets and bangles.', 'Modern anti-tarnish cuffs, floral bangles, and delicate wrist charms.', 'http://localhost:8000/storage/categories/2026/09/8173969b-6c56-41b9-a110-755d6eefdf47.jpg', '0', 'ACTIVE', '4', NULL, NULL, '2026-09-23 21:08:06', '2026-09-26 12:44:47');
INSERT INTO `collections` (`id`, `name`, `slug`, `banner_url`, `seo_title`, `seo_description`, `description`, `image_url`, `is_featured`, `status`, `sort_order`, `starts_at`, `expires_at`, `created_at`, `updated_at`) VALUES ('5', 'Necklaces', 'necklaces', 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1600&auto=format&fit=crop', 'Bridal & Kundan Necklaces | BeadsBliss', 'Exquisite Kundan choker sets and traditional bridal necklaces.', 'Royal Kundan chokers, bridal sets, and handcrafted statement necklaces.', 'http://localhost:8000/storage/categories/2026/09/29b1371c-09d2-4c4e-b0d4-ee2afc7b0978.webp', '0', 'ACTIVE', '5', NULL, NULL, '2026-09-23 21:08:06', '2026-09-26 12:49:06');
INSERT INTO `collections` (`id`, `name`, `slug`, `banner_url`, `seo_title`, `seo_description`, `description`, `image_url`, `is_featured`, `status`, `sort_order`, `starts_at`, `expires_at`, `created_at`, `updated_at`) VALUES ('6', 'Watches', 'watches', 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1600&auto=format&fit=crop', 'Women\'s Watches & Luxury Timepieces | BeadsBliss', 'Explore luxury watches and statement wristpieces from BeadsBliss.', 'Timeless luxury watches and jewellery-inspired wristwear.', 'http://localhost:8000/storage/categories/2026/09/fd2881c6-f373-4b3b-9fc0-f0d28b4d8b86.jpg', '0', 'ACTIVE', '6', NULL, NULL, '2026-09-23 21:08:06', '2026-09-26 12:50:23');
INSERT INTO `collections` (`id`, `name`, `slug`, `banner_url`, `seo_title`, `seo_description`, `description`, `image_url`, `is_featured`, `status`, `sort_order`, `starts_at`, `expires_at`, `created_at`, `updated_at`) VALUES ('7', 'New Arrivals', 'new-arrivals', 'https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=1600&auto=format&fit=crop', 'New Arrivals Jewellery | BeadsBliss', 'Shop the latest drop of anti-tarnish gold jewellery and Kundan pieces.', 'Freshly dropped anti-tarnish and festive jewellery designs.', 'https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=800&auto=format&fit=crop', '0', 'ACTIVE', '7', NULL, NULL, '2026-09-23 21:08:06', '2026-09-23 21:08:06');
INSERT INTO `collections` (`id`, `name`, `slug`, `banner_url`, `seo_title`, `seo_description`, `description`, `image_url`, `is_featured`, `status`, `sort_order`, `starts_at`, `expires_at`, `created_at`, `updated_at`) VALUES ('8', 'Best Sellers', 'best-sellers', 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1600&auto=format&fit=crop', 'Best Seller Jewellery | BeadsBliss', 'Explore BeadsBliss\'s top trending and most popular jewellery items.', 'Our most loved and iconic jewellery pieces as rated by customers.', 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop', '0', 'ACTIVE', '8', NULL, NULL, '2026-09-23 21:08:06', '2026-09-23 21:08:06');
INSERT INTO `collections` (`id`, `name`, `slug`, `banner_url`, `seo_title`, `seo_description`, `description`, `image_url`, `is_featured`, `status`, `sort_order`, `starts_at`, `expires_at`, `created_at`, `updated_at`) VALUES ('9', 'Diwali Collection', 'diwali', 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1600&auto=format&fit=crop', 'Diwali Jewellery Collection | BeadsBliss', 'Discover festive jewellery from BeadsBliss, featuring elegant pieces for Diwali celebrations.', 'Festive jewellery for your Diwali celebrations. Celebrate every moment in gold.', 'http://localhost:8000/storage/categories/2026/09/b7d70eb9-0327-4f71-8ee3-9d44ce79de33.webp', '0', 'ACTIVE', '9', NULL, NULL, '2026-09-23 21:08:07', '2026-09-26 12:52:56');
INSERT INTO `collections` (`id`, `name`, `slug`, `banner_url`, `seo_title`, `seo_description`, `description`, `image_url`, `is_featured`, `status`, `sort_order`, `starts_at`, `expires_at`, `created_at`, `updated_at`) VALUES ('10', 'Exclusive 999 Collection', 'exclusive-999', 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1600&auto=format&fit=crop', 'Exclusive 999 Jewellery Collection | BeadsBliss', 'Explore high-grade gold plated daily wear jewellery all under ₹999.', 'Premium budget-friendly luxury jewellery under ₹999.', 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop', '0', 'ACTIVE', '10', NULL, NULL, '2026-09-23 21:08:07', '2026-09-23 21:08:07');
INSERT INTO `collections` (`id`, `name`, `slug`, `banner_url`, `seo_title`, `seo_description`, `description`, `image_url`, `is_featured`, `status`, `sort_order`, `starts_at`, `expires_at`, `created_at`, `updated_at`) VALUES ('11', 'BeadsBliss\'s Favourite', 'beadsbliss-favourite', 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1600&auto=format&fit=crop', NULL, NULL, 'BeadsBliss\'s personal handpicked signature jewellery pieces.', NULL, '1', 'ACTIVE', '1', NULL, NULL, '2026-09-24 21:19:39', '2026-09-24 21:19:39');

DROP TABLE IF EXISTS `coupon_usages`;
CREATE TABLE `coupon_usages` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `coupon_id` bigint unsigned NOT NULL,
  `user_id` bigint unsigned DEFAULT NULL,
  `order_id` bigint unsigned DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `coupon_usages_coupon_id_foreign` (`coupon_id`),
  KEY `coupon_usages_user_id_foreign` (`user_id`),
  KEY `coupon_usages_order_id_foreign` (`order_id`),
  CONSTRAINT `coupon_usages_coupon_id_foreign` FOREIGN KEY (`coupon_id`) REFERENCES `coupons` (`id`) ON DELETE CASCADE,
  CONSTRAINT `coupon_usages_order_id_foreign` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE SET NULL,
  CONSTRAINT `coupon_usages_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `coupons`;
CREATE TABLE `coupons` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `code` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `influencer_name` varchar(150) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `influencer_handle` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `influencer_commission_percent` decimal(5,2) DEFAULT '0.00',
  `description` text COLLATE utf8mb4_unicode_ci,
  `discount_type` enum('PERCENTAGE','FIXED_AMOUNT','FREE_SHIPPING') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'PERCENTAGE',
  `discount_value` decimal(10,2) NOT NULL,
  `minimum_order_amount` decimal(10,2) NOT NULL DEFAULT '0.00',
  `maximum_discount_amount` decimal(10,2) DEFAULT NULL,
  `usage_limit` int DEFAULT NULL,
  `usage_limit_per_customer` int DEFAULT NULL,
  `start_at` timestamp NULL DEFAULT NULL,
  `end_at` timestamp NULL DEFAULT NULL,
  `status` enum('ACTIVE','INACTIVE') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ACTIVE',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `coupons_code_unique` (`code`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `coupons` (`id`, `code`, `name`, `influencer_name`, `influencer_handle`, `influencer_commission_percent`, `description`, `discount_type`, `discount_value`, `minimum_order_amount`, `maximum_discount_amount`, `usage_limit`, `usage_limit_per_customer`, `start_at`, `end_at`, `status`, `created_at`, `updated_at`) VALUES ('1', 'WELCOME10', 'Welcome 10% Discount', NULL, NULL, '0.00', 'Get 10% off on your first order.', 'PERCENTAGE', '10.00', '499.00', '500.00', '1000', '1', '2026-09-22 21:08:06', '2027-03-23 21:08:06', 'ACTIVE', '2026-09-23 21:08:06', '2026-09-23 21:08:06');
INSERT INTO `coupons` (`id`, `code`, `name`, `influencer_name`, `influencer_handle`, `influencer_commission_percent`, `description`, `discount_type`, `discount_value`, `minimum_order_amount`, `maximum_discount_amount`, `usage_limit`, `usage_limit_per_customer`, `start_at`, `end_at`, `status`, `created_at`, `updated_at`) VALUES ('2', 'BEADSBLISS10', 'BEADSBLISS Launch Offer 10% Off', NULL, NULL, '0.00', 'Enjoy 10% flat discount on orders above ₹999.', 'PERCENTAGE', '10.00', '999.00', '500.00', '500', '2', '2026-09-22 21:08:06', '2026-12-23 21:08:06', 'ACTIVE', '2026-09-23 21:08:06', '2026-09-23 21:08:06');

DROP TABLE IF EXISTS `customer_addresses`;
CREATE TABLE `customer_addresses` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `customer_id` bigint unsigned NOT NULL,
  `type` enum('SHIPPING','BILLING') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'SHIPPING',
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `address_line_1` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `address_line_2` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `landmark` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `city` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `state` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `postal_code` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `country` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'India',
  `is_default` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `customer_addresses_customer_id_foreign` (`customer_id`),
  CONSTRAINT `customer_addresses_customer_id_foreign` FOREIGN KEY (`customer_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `email_notification_settings`;
CREATE TABLE `email_notification_settings` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `event_key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `recipient_type` enum('customer','admin') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'customer',
  `is_enabled` tinyint(1) NOT NULL DEFAULT '1',
  `subject_template` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email_notification_settings_event_key_unique` (`event_key`)
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `email_notification_settings` (`id`, `event_key`, `name`, `description`, `recipient_type`, `is_enabled`, `subject_template`, `created_at`, `updated_at`) VALUES ('1', 'welcome_email', 'Welcome Email', 'Sent to new customers upon account registration.', 'customer', '1', 'Welcome to BEADSBLISS - Modern Indian Jewellery', '2026-09-23 10:49:43', '2026-09-23 10:49:43');
INSERT INTO `email_notification_settings` (`id`, `event_key`, `name`, `description`, `recipient_type`, `is_enabled`, `subject_template`, `created_at`, `updated_at`) VALUES ('2', 'order_confirmation', 'Order Confirmation', 'Sent after payment verification or COD checkout.', 'customer', '1', 'Order Confirmation - BEADSBLISS #{order_number}', '2026-09-23 10:49:43', '2026-09-23 10:49:43');
INSERT INTO `email_notification_settings` (`id`, `event_key`, `name`, `description`, `recipient_type`, `is_enabled`, `subject_template`, `created_at`, `updated_at`) VALUES ('3', 'payment_confirmation', 'Payment Receipt', 'Sent after successful Razorpay payment verification.', 'customer', '1', 'Payment Received for Order #{order_number}', '2026-09-23 10:49:43', '2026-09-23 10:49:43');
INSERT INTO `email_notification_settings` (`id`, `event_key`, `name`, `description`, `recipient_type`, `is_enabled`, `subject_template`, `created_at`, `updated_at`) VALUES ('4', 'order_processing', 'Order Processing', 'Sent when order status changes to Processing.', 'customer', '1', 'Your Order #{order_number} is being Processed', '2026-09-23 10:49:43', '2026-09-23 10:49:43');
INSERT INTO `email_notification_settings` (`id`, `event_key`, `name`, `description`, `recipient_type`, `is_enabled`, `subject_template`, `created_at`, `updated_at`) VALUES ('5', 'order_shipped', 'Order Shipped', 'Sent when order status changes to Shipped.', 'customer', '1', 'Your Order #{order_number} has been Shipped!', '2026-09-23 10:49:43', '2026-09-23 10:49:43');
INSERT INTO `email_notification_settings` (`id`, `event_key`, `name`, `description`, `recipient_type`, `is_enabled`, `subject_template`, `created_at`, `updated_at`) VALUES ('6', 'order_delivered', 'Order Delivered', 'Sent when order status changes to Delivered.', 'customer', '1', 'Your Order #{order_number} has been Delivered', '2026-09-23 10:49:43', '2026-09-23 10:49:43');
INSERT INTO `email_notification_settings` (`id`, `event_key`, `name`, `description`, `recipient_type`, `is_enabled`, `subject_template`, `created_at`, `updated_at`) VALUES ('7', 'return_requested', 'Return Requested', 'Sent to customer when return request is submitted.', 'customer', '1', 'Return Request Received for Order #{order_number}', '2026-09-23 10:49:43', '2026-09-23 10:49:43');
INSERT INTO `email_notification_settings` (`id`, `event_key`, `name`, `description`, `recipient_type`, `is_enabled`, `subject_template`, `created_at`, `updated_at`) VALUES ('8', 'return_approved', 'Return Approved', 'Sent when admin approves a return request.', 'customer', '1', 'Return Request Approved for Order #{order_number}', '2026-09-23 10:49:43', '2026-09-23 10:49:43');
INSERT INTO `email_notification_settings` (`id`, `event_key`, `name`, `description`, `recipient_type`, `is_enabled`, `subject_template`, `created_at`, `updated_at`) VALUES ('9', 'return_rejected', 'Return Rejected', 'Sent when admin rejects a return request.', 'customer', '1', 'Update on Return Request for Order #{order_number}', '2026-09-23 10:49:43', '2026-09-23 10:49:43');
INSERT INTO `email_notification_settings` (`id`, `event_key`, `name`, `description`, `recipient_type`, `is_enabled`, `subject_template`, `created_at`, `updated_at`) VALUES ('10', 'refund_initiated', 'Refund Initiated', 'Sent when refund processing is initiated.', 'customer', '1', 'Refund Initiated for Order #{order_number}', '2026-09-23 10:49:43', '2026-09-23 10:49:43');
INSERT INTO `email_notification_settings` (`id`, `event_key`, `name`, `description`, `recipient_type`, `is_enabled`, `subject_template`, `created_at`, `updated_at`) VALUES ('11', 'refund_completed', 'Refund Completed', 'Sent when refund is completed.', 'customer', '1', 'Refund Processed Successfully for Order #{order_number}', '2026-09-23 10:49:43', '2026-09-23 10:49:43');
INSERT INTO `email_notification_settings` (`id`, `event_key`, `name`, `description`, `recipient_type`, `is_enabled`, `subject_template`, `created_at`, `updated_at`) VALUES ('12', 'password_reset', 'Password Reset', 'Sent when customer requests password reset link.', 'customer', '1', 'Reset Your BEADSBLISS Account Password', '2026-09-23 10:49:43', '2026-09-23 10:49:43');
INSERT INTO `email_notification_settings` (`id`, `event_key`, `name`, `description`, `recipient_type`, `is_enabled`, `subject_template`, `created_at`, `updated_at`) VALUES ('13', 'admin_new_order', 'Admin: New Order Placed', 'Notification to admin when a new order is verified.', 'admin', '1', '[ALERT] New Order Placed #{order_number}', '2026-09-23 10:49:43', '2026-09-23 10:49:43');
INSERT INTO `email_notification_settings` (`id`, `event_key`, `name`, `description`, `recipient_type`, `is_enabled`, `subject_template`, `created_at`, `updated_at`) VALUES ('14', 'admin_new_return', 'Admin: New Return Request', 'Notification to admin when customer files return.', 'admin', '1', '[ALERT] New Return Request for Order #{order_number}', '2026-09-23 10:49:43', '2026-09-23 10:49:43');
INSERT INTO `email_notification_settings` (`id`, `event_key`, `name`, `description`, `recipient_type`, `is_enabled`, `subject_template`, `created_at`, `updated_at`) VALUES ('15', 'admin_payment_failure', 'Admin: Payment Failure', 'Notification to admin when payment verification fails.', 'admin', '1', '[ALERT] Payment Verification Failed for Order #{order_number}', '2026-09-23 10:49:43', '2026-09-23 10:49:43');

DROP TABLE IF EXISTS `failed_jobs`;
CREATE TABLE `failed_jobs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `uuid` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `connection` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `queue` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `exception` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `free_gift_campaigns`;
CREATE TABLE `free_gift_campaigns` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Free Gift Offer',
  `description` text COLLATE utf8mb4_unicode_ci,
  `min_order_amount` decimal(12,2) NOT NULL DEFAULT '500.00',
  `online_payment_eligible` tinyint(1) NOT NULL DEFAULT '1',
  `cod_eligible_above_threshold` tinyint(1) NOT NULL DEFAULT '1',
  `max_gifts_per_order` int NOT NULL DEFAULT '1',
  `start_at` timestamp NULL DEFAULT NULL,
  `end_at` timestamp NULL DEFAULT NULL,
  `status` enum('ACTIVE','INACTIVE') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ACTIVE',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `free_gift_campaigns` (`id`, `name`, `description`, `min_order_amount`, `online_payment_eligible`, `cod_eligible_above_threshold`, `max_gifts_per_order`, `start_at`, `end_at`, `status`, `created_at`, `updated_at`) VALUES ('1', 'Free Gift Offer', 'Get a free gift on orders ₹899 or above', '899.00', '1', '1', '1', NULL, NULL, 'ACTIVE', '2026-09-23 11:09:33', '2026-09-23 11:09:33');

DROP TABLE IF EXISTS `free_gift_items`;
CREATE TABLE `free_gift_items` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `campaign_id` bigint unsigned DEFAULT NULL,
  `product_id` bigint unsigned NOT NULL,
  `variant_id` bigint unsigned DEFAULT NULL,
  `gift_title` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `display_image_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `gift_stock` int NOT NULL DEFAULT '100',
  `claimed_count` int NOT NULL DEFAULT '0',
  `status` enum('ACTIVE','INACTIVE') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ACTIVE',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `free_gift_items_campaign_id_foreign` (`campaign_id`),
  KEY `free_gift_items_variant_id_foreign` (`variant_id`),
  KEY `free_gift_items_product_id_status_index` (`product_id`,`status`),
  CONSTRAINT `free_gift_items_campaign_id_foreign` FOREIGN KEY (`campaign_id`) REFERENCES `free_gift_campaigns` (`id`) ON DELETE SET NULL,
  CONSTRAINT `free_gift_items_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE,
  CONSTRAINT `free_gift_items_variant_id_foreign` FOREIGN KEY (`variant_id`) REFERENCES `product_variants` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `hero_banners`;
CREATE TABLE `hero_banners` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `subtitle` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `image_url` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `mobile_image_url` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `button_text` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `button_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `sort_order` int NOT NULL DEFAULT '0',
  `starts_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `status` enum('ACTIVE','DISABLED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ACTIVE',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `homepage_sections`;
CREATE TABLE `homepage_sections` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `type` enum('HERO','PRODUCT_GRID','BANNER','CATEGORY_GRID','TESTIMONIAL','TEXT','NEWSLETTER') COLLATE utf8mb4_unicode_ci NOT NULL,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `subtitle` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `content` longtext COLLATE utf8mb4_unicode_ci,
  `image_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `button_text` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `button_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `sort_order` int NOT NULL DEFAULT '0',
  `status` enum('ACTIVE','DISABLED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ACTIVE',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `homepage_sections` (`id`, `type`, `title`, `subtitle`, `content`, `image_url`, `button_text`, `button_url`, `sort_order`, `status`, `created_at`, `updated_at`) VALUES ('1', 'HERO', 'BEADSBLISS Jewellery Collection 2026', 'Modern Indian Jewellery by BeadsBliss', NULL, NULL, NULL, NULL, '1', 'ACTIVE', '2026-09-23 21:08:06', '2026-09-23 21:08:06');
INSERT INTO `homepage_sections` (`id`, `type`, `title`, `subtitle`, `content`, `image_url`, `button_text`, `button_url`, `sort_order`, `status`, `created_at`, `updated_at`) VALUES ('2', 'CATEGORY_GRID', 'Shop By Category', 'Explore Kundan, Anti-Tarnish & Everyday Edits', NULL, NULL, NULL, NULL, '2', 'ACTIVE', '2026-09-23 21:08:06', '2026-09-23 21:08:06');
INSERT INTO `homepage_sections` (`id`, `type`, `title`, `subtitle`, `content`, `image_url`, `button_text`, `button_url`, `sort_order`, `status`, `created_at`, `updated_at`) VALUES ('3', 'PRODUCT_GRID', 'Fresh New Arrivals', 'Handpicked for You', NULL, NULL, NULL, NULL, '3', 'ACTIVE', '2026-09-23 21:08:06', '2026-09-23 21:08:06');
INSERT INTO `homepage_sections` (`id`, `type`, `title`, `subtitle`, `content`, `image_url`, `button_text`, `button_url`, `sort_order`, `status`, `created_at`, `updated_at`) VALUES ('4', 'BANNER', 'Flat 10% Off Your First Order', 'Use code WELCOME10 at checkout', NULL, NULL, NULL, NULL, '4', 'ACTIVE', '2026-09-23 21:08:06', '2026-09-23 21:08:06');

DROP TABLE IF EXISTS `inventory`;
CREATE TABLE `inventory` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `variant_id` bigint unsigned NOT NULL,
  `available_quantity` int NOT NULL DEFAULT '0',
  `reserved_quantity` int NOT NULL DEFAULT '0',
  `low_stock_threshold` int NOT NULL DEFAULT '5',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `inventory_variant_id_unique` (`variant_id`),
  KEY `inventory_variant_id_index` (`variant_id`),
  CONSTRAINT `inventory_variant_id_foreign` FOREIGN KEY (`variant_id`) REFERENCES `product_variants` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `inventory` (`id`, `variant_id`, `available_quantity`, `reserved_quantity`, `low_stock_threshold`, `created_at`, `updated_at`) VALUES ('1', '1', '20', '0', '5', '2026-09-23 21:08:05', '2026-09-23 21:08:05');
INSERT INTO `inventory` (`id`, `variant_id`, `available_quantity`, `reserved_quantity`, `low_stock_threshold`, `created_at`, `updated_at`) VALUES ('2', '2', '15', '0', '5', '2026-09-23 21:08:05', '2026-09-23 21:08:05');
INSERT INTO `inventory` (`id`, `variant_id`, `available_quantity`, `reserved_quantity`, `low_stock_threshold`, `created_at`, `updated_at`) VALUES ('3', '3', '30', '0', '5', '2026-09-23 21:08:05', '2026-09-23 21:08:05');
INSERT INTO `inventory` (`id`, `variant_id`, `available_quantity`, `reserved_quantity`, `low_stock_threshold`, `created_at`, `updated_at`) VALUES ('4', '4', '25', '0', '5', '2026-09-23 21:08:06', '2026-09-23 21:08:06');
INSERT INTO `inventory` (`id`, `variant_id`, `available_quantity`, `reserved_quantity`, `low_stock_threshold`, `created_at`, `updated_at`) VALUES ('5', '5', '40', '0', '5', '2026-09-23 21:08:06', '2026-09-23 21:08:06');
INSERT INTO `inventory` (`id`, `variant_id`, `available_quantity`, `reserved_quantity`, `low_stock_threshold`, `created_at`, `updated_at`) VALUES ('6', '6', '35', '0', '5', '2026-09-23 21:08:06', '2026-09-23 21:08:06');

DROP TABLE IF EXISTS `inventory_transactions`;
CREATE TABLE `inventory_transactions` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `variant_id` bigint unsigned NOT NULL,
  `type` enum('PURCHASE','SALE','RETURN','CANCELLATION','DAMAGE','ADJUSTMENT','RESERVATION','RELEASE') COLLATE utf8mb4_unicode_ci NOT NULL,
  `quantity` int NOT NULL,
  `reference_type` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `reference_id` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `notes` text COLLATE utf8mb4_unicode_ci,
  `created_by` bigint unsigned DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `inventory_transactions_created_by_foreign` (`created_by`),
  KEY `inventory_transactions_variant_id_created_at_index` (`variant_id`,`created_at`),
  KEY `inventory_transactions_type_index` (`type`),
  CONSTRAINT `inventory_transactions_created_by_foreign` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  CONSTRAINT `inventory_transactions_variant_id_foreign` FOREIGN KEY (`variant_id`) REFERENCES `product_variants` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `job_batches`;
CREATE TABLE `job_batches` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `total_jobs` int NOT NULL,
  `pending_jobs` int NOT NULL,
  `failed_jobs` int NOT NULL,
  `failed_job_ids` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `options` mediumtext COLLATE utf8mb4_unicode_ci,
  `cancelled_at` int DEFAULT NULL,
  `created_at` int NOT NULL,
  `finished_at` int DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `jobs`;
CREATE TABLE `jobs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `queue` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `attempts` tinyint unsigned NOT NULL,
  `reserved_at` int unsigned DEFAULT NULL,
  `available_at` int unsigned NOT NULL,
  `created_at` int unsigned NOT NULL,
  PRIMARY KEY (`id`),
  KEY `jobs_queue_index` (`queue`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `lifestyle_slides`;
CREATE TABLE `lifestyle_slides` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `subtitle` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `image_url` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `link_url` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '/collections/chains',
  `sort_order` int NOT NULL DEFAULT '0',
  `status` enum('ACTIVE','INACTIVE') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ACTIVE',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `lifestyle_slides` (`id`, `title`, `subtitle`, `image_url`, `link_url`, `sort_order`, `status`, `created_at`, `updated_at`) VALUES ('1', 'WEDDING WEAR', 'Heritage Kundan & Chokers', 'http://localhost:8000/storage/cms/2026/09/c6ceca48-71d7-47e0-ba20-00e8a1562470.jpeg', '/collections/necklaces', '1', 'ACTIVE', '2026-09-23 21:08:07', '2026-09-26 15:08:17');
INSERT INTO `lifestyle_slides` (`id`, `title`, `subtitle`, `image_url`, `link_url`, `sort_order`, `status`, `created_at`, `updated_at`) VALUES ('2', 'OFFICE WEAR', 'Sleek & Professional Edits', 'http://localhost:8000/storage/cms/2026/09/092654ef-c726-4e2f-80ae-9b34e81b8a57.jpeg', '/collections/chains', '2', 'ACTIVE', '2026-09-23 21:08:08', '2026-09-26 15:09:55');
INSERT INTO `lifestyle_slides` (`id`, `title`, `subtitle`, `image_url`, `link_url`, `sort_order`, `status`, `created_at`, `updated_at`) VALUES ('3', 'DAILY WEAR', 'Anti-Tarnish Everyday Hoops & Rings', 'http://localhost:8000/storage/cms/2026/09/af5d9204-03fd-4afd-8334-323b9ec9ead1.jpeg', '/collections/rings', '3', 'ACTIVE', '2026-09-23 21:08:08', '2026-09-26 15:34:54');
INSERT INTO `lifestyle_slides` (`id`, `title`, `subtitle`, `image_url`, `link_url`, `sort_order`, `status`, `created_at`, `updated_at`) VALUES ('4', 'PARTY WEAR', 'Statement Drops & Crystal Elegance', 'http://localhost:8000/storage/cms/2026/09/6dc03e37-3a14-4ca3-91c8-128094cf3354.jpeg', '/collections/earrings', '4', 'ACTIVE', '2026-09-23 21:08:08', '2026-09-26 15:13:16');
INSERT INTO `lifestyle_slides` (`id`, `title`, `subtitle`, `image_url`, `link_url`, `sort_order`, `status`, `created_at`, `updated_at`) VALUES ('5', 'FESTIVE EDIT', 'Royal Festive Gold Jewellery', 'http://localhost:8000/storage/cms/2026/09/471e3724-f83b-4ca2-baef-b252ae120ef1.png', '/collections/diwali', '5', 'ACTIVE', '2026-09-23 21:08:08', '2026-09-26 15:34:42');

DROP TABLE IF EXISTS `migrations`;
CREATE TABLE `migrations` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `migration` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `batch` int NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=36 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('1', '0001_01_01_000001_create_cache_table', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('2', '0001_01_01_000002_create_jobs_table', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('3', '2026_01_01_000000_create_personal_access_tokens_table', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('4', '2026_01_01_000001_create_users_table', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('5', '2026_01_01_000002_create_rbac_tables', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('6', '2026_01_01_000003_create_catalog_tables', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('7', '2026_01_01_000004_create_inventory_tables', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('8', '2026_01_01_000005_create_cart_and_wishlist_tables', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('9', '2026_01_01_000006_create_addresses_table', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('10', '2026_01_01_000007_create_order_tables', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('11', '2026_01_01_000008_create_payment_tables', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('12', '2026_01_01_000009_create_marketing_tables', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('13', '2026_01_01_000010_create_review_tables', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('14', '2026_01_01_000011_create_cms_tables', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('15', '2026_01_01_000012_create_shipping_and_system_tables', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('16', '2026_01_01_000014_create_watch_and_shop_videos_table', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('17', '2026_08_23_090001_create_phase7_cart_checkout_tables', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('18', '2026_08_23_120000_create_phase8_payment_tables', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('19', '2026_08_24_180000_add_google_id_to_users_table', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('20', '2026_08_24_200000_create_shipping_and_returns_tables', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('21', '2026_08_25_140000_create_email_notification_settings_table', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('22', '2026_08_25_150000_ensure_razorpay_indexes_and_fields', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('23', '2026_08_25_160000_add_influencer_fields_to_coupons_table', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('24', '2026_09_01_000001_add_color_fields_to_catalog_tables', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('25', '2026_09_01_000002_add_soft_deletes_to_products_table', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('26', '2026_09_04_180000_add_shiprocket_fields_to_orders_table', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('27', '2026_09_22_000000_create_blog_system_tables', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('28', '2026_09_22_000001_enhance_review_system_tables', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('29', '2026_09_23_000000_create_free_gifts_and_otp_tables', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('30', '2026_09_23_000001_create_bundles_abandoned_cart_and_back_in_stock_tables', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('31', '2026_09_23_120000_create_collections_tables', '2');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('32', '2026_09_23_210000_create_lifestyle_slides_table', '3');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('33', '2026_09_23_140000_create_lifestyle_slides_table', '4');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('34', '2026_09_24_170000_create_customer_analytics_system_tables', '5');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('35', '2026_09_25_110000_create_testimonials_table', '6');

DROP TABLE IF EXISTS `newsletter_subscribers`;
CREATE TABLE `newsletter_subscribers` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `coupon_code` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'WELCOME10',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `newsletter_subscribers_email_unique` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `newsletter_subscribers` (`id`, `email`, `is_active`, `coupon_code`, `created_at`, `updated_at`) VALUES ('1', 'test.subscriber@example.com', '1', 'WELCOME10', '2026-09-25 09:40:02', '2026-09-25 09:40:02');
INSERT INTO `newsletter_subscribers` (`id`, `email`, `is_active`, `coupon_code`, `created_at`, `updated_at`) VALUES ('2', 'subscriber@example.com', '1', 'WELCOME10', '2026-09-25 09:43:56', '2026-09-25 09:43:56');
INSERT INTO `newsletter_subscribers` (`id`, `email`, `is_active`, `coupon_code`, `created_at`, `updated_at`) VALUES ('3', 'test.member@beadsbliss.com', '1', 'BEADSBLISS10', '2026-10-02 15:54:59', '2026-10-02 15:54:59');

DROP TABLE IF EXISTS `notifications`;
CREATE TABLE `notifications` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint unsigned DEFAULT NULL,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `message` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `type` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `is_read` tinyint(1) NOT NULL DEFAULT '0',
  `link` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `notifications_user_id_foreign` (`user_id`),
  CONSTRAINT `notifications_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `offer_category`;
CREATE TABLE `offer_category` (
  `offer_id` bigint unsigned NOT NULL,
  `category_id` bigint unsigned NOT NULL,
  PRIMARY KEY (`offer_id`,`category_id`),
  KEY `offer_category_category_id_foreign` (`category_id`),
  CONSTRAINT `offer_category_category_id_foreign` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE CASCADE,
  CONSTRAINT `offer_category_offer_id_foreign` FOREIGN KEY (`offer_id`) REFERENCES `offers` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `offer_product`;
CREATE TABLE `offer_product` (
  `offer_id` bigint unsigned NOT NULL,
  `product_id` bigint unsigned NOT NULL,
  PRIMARY KEY (`offer_id`,`product_id`),
  KEY `offer_product_product_id_foreign` (`product_id`),
  CONSTRAINT `offer_product_offer_id_foreign` FOREIGN KEY (`offer_id`) REFERENCES `offers` (`id`) ON DELETE CASCADE,
  CONSTRAINT `offer_product_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `offers`;
CREATE TABLE `offers` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `type` enum('PRODUCT_DISCOUNT','CATEGORY_DISCOUNT','BUY_X_GET_Y','FREE_SHIPPING','ORDER_DISCOUNT') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ORDER_DISCOUNT',
  `discount_type` enum('PERCENTAGE','FIXED_AMOUNT') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'PERCENTAGE',
  `discount_value` decimal(10,2) NOT NULL,
  `minimum_quantity` int NOT NULL DEFAULT '1',
  `minimum_order_amount` decimal(10,2) NOT NULL DEFAULT '0.00',
  `maximum_discount` decimal(10,2) DEFAULT NULL,
  `start_at` timestamp NULL DEFAULT NULL,
  `end_at` timestamp NULL DEFAULT NULL,
  `status` enum('ACTIVE','INACTIVE') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ACTIVE',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `order_items`;
CREATE TABLE `order_items` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `order_id` bigint unsigned NOT NULL,
  `product_id` bigint unsigned NOT NULL,
  `variant_id` bigint unsigned NOT NULL,
  `product_name_snapshot` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `sku_snapshot` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `size_snapshot` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `color_snapshot` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `quantity` int NOT NULL,
  `unit_price` decimal(12,2) NOT NULL,
  `discount_amount` decimal(12,2) NOT NULL DEFAULT '0.00',
  `is_free_gift` tinyint(1) NOT NULL DEFAULT '0',
  `total_amount` decimal(12,2) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `order_items_product_id_foreign` (`product_id`),
  KEY `order_items_variant_id_foreign` (`variant_id`),
  KEY `order_items_order_id_index` (`order_id`),
  CONSTRAINT `order_items_order_id_foreign` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  CONSTRAINT `order_items_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `order_items_variant_id_foreign` FOREIGN KEY (`variant_id`) REFERENCES `product_variants` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `order_returns`;
CREATE TABLE `order_returns` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `order_id` bigint unsigned NOT NULL,
  `user_id` bigint unsigned NOT NULL,
  `order_item_id` bigint unsigned DEFAULT NULL,
  `product_id` bigint unsigned DEFAULT NULL,
  `reason` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `comment` text COLLATE utf8mb4_unicode_ci,
  `images` json DEFAULT NULL,
  `status` enum('REQUESTED','UNDER_REVIEW','APPROVED','REJECTED','PICKUP_SCHEDULED','PICKED_UP','RECEIVED','REFUND_INITIATED','REFUNDED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'REQUESTED',
  `admin_comment` text COLLATE utf8mb4_unicode_ci,
  `refund_amount` decimal(12,2) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `order_returns_user_id_foreign` (`user_id`),
  KEY `order_returns_order_item_id_foreign` (`order_item_id`),
  KEY `order_returns_product_id_foreign` (`product_id`),
  KEY `order_returns_order_id_user_id_status_index` (`order_id`,`user_id`,`status`),
  CONSTRAINT `order_returns_order_id_foreign` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  CONSTRAINT `order_returns_order_item_id_foreign` FOREIGN KEY (`order_item_id`) REFERENCES `order_items` (`id`) ON DELETE CASCADE,
  CONSTRAINT `order_returns_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE,
  CONSTRAINT `order_returns_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `order_status_history`;
CREATE TABLE `order_status_history` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `order_id` bigint unsigned NOT NULL,
  `previous_status` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `new_status` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `comment` text COLLATE utf8mb4_unicode_ci,
  `changed_by` bigint unsigned DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `order_status_history_order_id_foreign` (`order_id`),
  KEY `order_status_history_changed_by_foreign` (`changed_by`),
  CONSTRAINT `order_status_history_changed_by_foreign` FOREIGN KEY (`changed_by`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  CONSTRAINT `order_status_history_order_id_foreign` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `orders`;
CREATE TABLE `orders` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint unsigned NOT NULL,
  `order_number` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `subtotal` decimal(12,2) NOT NULL,
  `discount_amount` decimal(12,2) NOT NULL DEFAULT '0.00',
  `shipping_amount` decimal(12,2) NOT NULL DEFAULT '0.00',
  `tax_amount` decimal(12,2) NOT NULL DEFAULT '0.00',
  `total_amount` decimal(12,2) NOT NULL,
  `currency` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'INR',
  `payment_status` enum('PENDING','AUTHORIZED','PAID','FAILED','REFUNDED','PARTIALLY_REFUNDED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'PENDING',
  `order_status` enum('PENDING','PENDING_PAYMENT','CONFIRMED','PROCESSING','PACKED','SHIPPED','OUT_FOR_DELIVERY','DELIVERED','CANCELLED','RETURN_REQUESTED','RETURNED','REFUNDED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'PENDING',
  `shipping_address_snapshot` json NOT NULL,
  `billing_address_snapshot` json NOT NULL,
  `carrier` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `shiprocket_order_id` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `shiprocket_shipment_id` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `shiprocket_courier_id` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `courier_name` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `shipment_status` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `chargeable_weight` decimal(10,2) DEFAULT NULL,
  `awb_code` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `tracking_number` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `tracking_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `shipped_at` timestamp NULL DEFAULT NULL,
  `delivered_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `orders_order_number_unique` (`order_number`),
  KEY `orders_user_id_index` (`user_id`),
  KEY `orders_order_number_index` (`order_number`),
  KEY `orders_order_status_index` (`order_status`),
  KEY `orders_created_at_index` (`created_at`),
  CONSTRAINT `orders_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `otps`;
CREATE TABLE `otps` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `identifier` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `otp_hash` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `expires_at` timestamp NOT NULL,
  `attempts_count` int NOT NULL DEFAULT '0',
  `last_sent_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `otps_identifier_index` (`identifier`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `password_reset_tokens`;
CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `payment_transactions`;
CREATE TABLE `payment_transactions` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `payment_id` bigint unsigned NOT NULL,
  `type` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'PAYMENT_CREATED',
  `provider_reference` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `transaction_type` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `provider_transaction_id` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `amount` decimal(12,2) NOT NULL,
  `status` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `metadata` json DEFAULT NULL,
  `response_data` json DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `payment_transactions_payment_id_foreign` (`payment_id`),
  CONSTRAINT `payment_transactions_payment_id_foreign` FOREIGN KEY (`payment_id`) REFERENCES `payments` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `payments`;
CREATE TABLE `payments` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `order_id` bigint unsigned NOT NULL,
  `provider` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'RAZORPAY',
  `provider_payment_order_id` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `provider_payment_id` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `provider_signature` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `amount` decimal(12,2) NOT NULL,
  `currency` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'INR',
  `status` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'CREATED',
  `method` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `failure_reason` text COLLATE utf8mb4_unicode_ci,
  `payment_method` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `paid_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `payments_provider_payment_id_unique` (`provider_payment_id`),
  UNIQUE KEY `payments_provider_payment_order_id_unique` (`provider_payment_order_id`),
  KEY `payments_order_id_foreign` (`order_id`),
  KEY `payments_provider_payment_id_index` (`provider_payment_id`),
  CONSTRAINT `payments_order_id_foreign` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `permission_role`;
CREATE TABLE `permission_role` (
  `permission_id` bigint unsigned NOT NULL,
  `role_id` bigint unsigned NOT NULL,
  PRIMARY KEY (`permission_id`,`role_id`),
  KEY `permission_role_role_id_foreign` (`role_id`),
  CONSTRAINT `permission_role_permission_id_foreign` FOREIGN KEY (`permission_id`) REFERENCES `permissions` (`id`) ON DELETE CASCADE,
  CONSTRAINT `permission_role_role_id_foreign` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('1', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('2', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('3', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('4', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('5', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('6', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('7', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('8', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('9', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('10', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('11', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('12', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('13', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('14', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('15', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('16', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('17', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('18', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('19', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('20', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('21', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('22', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('23', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('24', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('25', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('26', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('27', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('28', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('29', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('30', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('31', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('32', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('33', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('34', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('35', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('36', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('37', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('38', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('39', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('40', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('41', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('42', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('43', '1');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('1', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('2', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('3', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('4', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('5', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('6', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('7', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('8', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('9', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('10', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('11', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('12', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('13', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('14', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('15', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('16', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('17', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('18', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('19', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('20', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('21', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('22', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('23', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('24', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('25', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('26', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('27', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('28', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('29', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('30', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('31', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('32', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('33', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('34', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('35', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('36', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('37', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('38', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('39', '2');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('1', '3');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('2', '3');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('3', '3');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('4', '3');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('5', '3');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('6', '3');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('7', '3');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('8', '3');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('9', '4');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('10', '4');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('11', '5');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('12', '5');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('13', '5');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('14', '5');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('19', '6');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('20', '6');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('21', '6');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('22', '6');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('23', '6');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('24', '6');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('25', '6');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('26', '6');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('27', '6');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('28', '6');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('29', '6');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('30', '6');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('31', '6');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('32', '6');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('33', '6');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('34', '6');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('35', '6');
INSERT INTO `permission_role` (`permission_id`, `role_id`) VALUES ('36', '6');

DROP TABLE IF EXISTS `permissions`;
CREATE TABLE `permissions` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `module` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `permissions_name_unique` (`name`)
) ENGINE=InnoDB AUTO_INCREMENT=44 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('1', 'products.view', 'catalog', 'View products', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('2', 'products.create', 'catalog', 'Create products and variants', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('3', 'products.update', 'catalog', 'Update products and variants', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('4', 'products.delete', 'catalog', 'Delete products', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('5', 'categories.view', 'catalog', 'View categories', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('6', 'categories.create', 'catalog', 'Create categories', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('7', 'categories.update', 'catalog', 'Update categories', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('8', 'categories.delete', 'catalog', 'Delete categories', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('9', 'inventory.view', 'inventory', 'View inventory stock balances', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('10', 'inventory.update', 'inventory', 'Adjust stock and record inventory transactions', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('11', 'orders.view', 'orders', 'View order history', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('12', 'orders.update', 'orders', 'Update order processing status', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('13', 'orders.cancel', 'orders', 'Cancel orders', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('14', 'orders.refund', 'orders', 'Issue order refunds', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('15', 'customers.view', 'customers', 'View customer profiles', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('16', 'customers.update', 'customers', 'Update customer status', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('17', 'reviews.view', 'reviews', 'View product reviews', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('18', 'reviews.moderate', 'reviews', 'Approve or reject customer reviews', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('19', 'coupons.view', 'marketing', 'View promo coupons', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('20', 'coupons.create', 'marketing', 'Create coupons', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('21', 'coupons.update', 'marketing', 'Update coupons', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('22', 'coupons.delete', 'marketing', 'Disable or delete coupons', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('23', 'offers.view', 'marketing', 'View promotional offers', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('24', 'offers.create', 'marketing', 'Create offers', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('25', 'offers.update', 'marketing', 'Update offers', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('26', 'offers.delete', 'marketing', 'Delete offers', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('27', 'homepage.view', 'cms', 'View homepage section layouts', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('28', 'homepage.update', 'cms', 'Update homepage sections', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('29', 'banners.view', 'cms', 'View hero banners', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('30', 'banners.create', 'cms', 'Create hero banners', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('31', 'banners.update', 'cms', 'Update hero banners', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('32', 'banners.delete', 'cms', 'Delete hero banners', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('33', 'popups.view', 'cms', 'View promotional popups', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('34', 'popups.create', 'cms', 'Create popups', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('35', 'popups.update', 'cms', 'Update popups', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('36', 'popups.delete', 'cms', 'Delete popups', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('37', 'reports.view', 'reports', 'View sales & analytics dashboard reports', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('38', 'settings.view', 'settings', 'View system settings', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('39', 'settings.update', 'settings', 'Update store settings', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('40', 'users.view', 'users', 'View admin users', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('41', 'users.create', 'users', 'Create admin users', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('42', 'users.update', 'users', 'Update admin users and roles', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `permissions` (`id`, `name`, `module`, `description`, `created_at`, `updated_at`) VALUES ('43', 'users.delete', 'users', 'Disable or remove admin users', '2026-09-23 21:08:04', '2026-09-23 21:08:04');

DROP TABLE IF EXISTS `personal_access_tokens`;
CREATE TABLE `personal_access_tokens` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `tokenable_type` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tokenable_id` bigint unsigned NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `abilities` text COLLATE utf8mb4_unicode_ci,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `personal_access_tokens` (`id`, `tokenable_type`, `tokenable_id`, `name`, `token`, `abilities`, `last_used_at`, `expires_at`, `created_at`, `updated_at`) VALUES ('1', 'App\\Models\\User', '1', 'admin_auth_token', '5f005cc15e85607959b750323db3889d8e763a3b5f401330ca1949514b3f49fa', '[\"*\"]', '2026-10-02 17:37:16', NULL, '2026-09-23 11:08:47', '2026-10-02 17:37:16');
INSERT INTO `personal_access_tokens` (`id`, `tokenable_type`, `tokenable_id`, `name`, `token`, `abilities`, `last_used_at`, `expires_at`, `created_at`, `updated_at`) VALUES ('2', 'App\\Models\\User', '1', 'admin_auth_token', '08b564f620a1e837e550911e7c60fbc20c00fca824de7a7b179dff87273c9704', '[\"*\"]', '2026-09-26 15:04:43', NULL, '2026-09-23 23:52:01', '2026-09-26 15:04:43');

DROP TABLE IF EXISTS `popups`;
CREATE TABLE `popups` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `image_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `button_text` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `button_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `coupon_code` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `delay_seconds` int NOT NULL DEFAULT '3',
  `frequency` int NOT NULL DEFAULT '1',
  `starts_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `status` enum('ACTIVE','DISABLED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ACTIVE',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `product_attribute_values`;
CREATE TABLE `product_attribute_values` (
  `product_id` bigint unsigned NOT NULL,
  `attribute_value_id` bigint unsigned NOT NULL,
  PRIMARY KEY (`product_id`,`attribute_value_id`),
  KEY `product_attribute_values_attribute_value_id_index` (`attribute_value_id`),
  CONSTRAINT `product_attribute_values_attribute_value_id_foreign` FOREIGN KEY (`attribute_value_id`) REFERENCES `attribute_values` (`id`) ON DELETE CASCADE,
  CONSTRAINT `product_attribute_values_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `product_bundle_items`;
CREATE TABLE `product_bundle_items` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `bundle_id` bigint unsigned NOT NULL,
  `product_id` bigint unsigned NOT NULL,
  `variant_id` bigint unsigned DEFAULT NULL,
  `quantity` int NOT NULL DEFAULT '1',
  `unit_price` decimal(12,2) NOT NULL DEFAULT '0.00',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `product_bundle_items_bundle_id_foreign` (`bundle_id`),
  KEY `product_bundle_items_product_id_foreign` (`product_id`),
  KEY `product_bundle_items_variant_id_foreign` (`variant_id`),
  CONSTRAINT `product_bundle_items_bundle_id_foreign` FOREIGN KEY (`bundle_id`) REFERENCES `product_bundles` (`id`) ON DELETE CASCADE,
  CONSTRAINT `product_bundle_items_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE,
  CONSTRAINT `product_bundle_items_variant_id_foreign` FOREIGN KEY (`variant_id`) REFERENCES `product_variants` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `product_bundles`;
CREATE TABLE `product_bundles` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `image_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `original_total_price` decimal(12,2) NOT NULL DEFAULT '0.00',
  `bundle_price` decimal(12,2) NOT NULL DEFAULT '0.00',
  `savings_amount` decimal(12,2) NOT NULL DEFAULT '0.00',
  `start_at` timestamp NULL DEFAULT NULL,
  `end_at` timestamp NULL DEFAULT NULL,
  `priority` int NOT NULL DEFAULT '0',
  `status` enum('ACTIVE','INACTIVE') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ACTIVE',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `product_bundles_slug_unique` (`slug`),
  KEY `product_bundles_status_index` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `product_images`;
CREATE TABLE `product_images` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `product_id` bigint unsigned NOT NULL,
  `product_variant_id` bigint unsigned DEFAULT NULL,
  `color_name` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `image_url` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `alt_text` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `sort_order` int NOT NULL DEFAULT '0',
  `is_primary` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `product_images_product_variant_id_foreign` (`product_variant_id`),
  KEY `idx_img_prod_sort` (`product_id`,`sort_order`),
  CONSTRAINT `product_images_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE,
  CONSTRAINT `product_images_product_variant_id_foreign` FOREIGN KEY (`product_variant_id`) REFERENCES `product_variants` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `product_images` (`id`, `product_id`, `product_variant_id`, `color_name`, `image_url`, `alt_text`, `sort_order`, `is_primary`, `created_at`, `updated_at`) VALUES ('1', '1', NULL, NULL, 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1200&auto=format&fit=crop', NULL, '1', '1', '2026-09-23 21:08:05', '2026-09-23 21:08:05');
INSERT INTO `product_images` (`id`, `product_id`, `product_variant_id`, `color_name`, `image_url`, `alt_text`, `sort_order`, `is_primary`, `created_at`, `updated_at`) VALUES ('2', '1', NULL, NULL, 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1200&auto=format&fit=crop', NULL, '2', '0', '2026-09-23 21:08:05', '2026-09-23 21:08:05');
INSERT INTO `product_images` (`id`, `product_id`, `product_variant_id`, `color_name`, `image_url`, `alt_text`, `sort_order`, `is_primary`, `created_at`, `updated_at`) VALUES ('3', '2', NULL, NULL, 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1200&auto=format&fit=crop', NULL, '1', '1', '2026-09-23 21:08:05', '2026-09-23 21:08:05');
INSERT INTO `product_images` (`id`, `product_id`, `product_variant_id`, `color_name`, `image_url`, `alt_text`, `sort_order`, `is_primary`, `created_at`, `updated_at`) VALUES ('4', '3', NULL, NULL, 'https://images.unsplash.com/photo-1611591475140-4388636a26f6?q=80&w=1200&auto=format&fit=crop', NULL, '1', '1', '2026-09-23 21:08:05', '2026-09-23 21:08:05');
INSERT INTO `product_images` (`id`, `product_id`, `product_variant_id`, `color_name`, `image_url`, `alt_text`, `sort_order`, `is_primary`, `created_at`, `updated_at`) VALUES ('5', '4', NULL, NULL, 'https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=1200&auto=format&fit=crop', NULL, '1', '1', '2026-09-23 21:08:06', '2026-09-23 21:08:06');
INSERT INTO `product_images` (`id`, `product_id`, `product_variant_id`, `color_name`, `image_url`, `alt_text`, `sort_order`, `is_primary`, `created_at`, `updated_at`) VALUES ('6', '5', NULL, NULL, 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1200&auto=format&fit=crop', NULL, '1', '1', '2026-09-23 21:08:06', '2026-09-23 21:08:06');

DROP TABLE IF EXISTS `product_variants`;
CREATE TABLE `product_variants` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `product_id` bigint unsigned NOT NULL,
  `sku` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `size` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `color` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `color_code` varchar(30) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `price` decimal(12,2) NOT NULL,
  `mrp` decimal(12,2) NOT NULL,
  `stock` int NOT NULL DEFAULT '0',
  `low_stock_threshold` int NOT NULL DEFAULT '5',
  `status` enum('ACTIVE','INACTIVE') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ACTIVE',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `product_variants_product_id_size_color_unique` (`product_id`,`size`,`color`),
  UNIQUE KEY `product_variants_sku_unique` (`sku`),
  KEY `product_variants_product_id_index` (`product_id`),
  KEY `product_variants_sku_index` (`sku`),
  KEY `product_variants_status_index` (`status`),
  CONSTRAINT `product_variants_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `product_variants` (`id`, `product_id`, `sku`, `size`, `color`, `color_code`, `price`, `mrp`, `stock`, `low_stock_threshold`, `status`, `created_at`, `updated_at`) VALUES ('1', '1', 'ARL-CHK-001-GLD-FS', 'Free Size', 'Royal Gold', NULL, '3499.00', '4999.00', '20', '5', 'ACTIVE', '2026-09-23 10:49:49', '2026-09-23 10:49:49');
INSERT INTO `product_variants` (`id`, `product_id`, `sku`, `size`, `color`, `color_code`, `price`, `mrp`, `stock`, `low_stock_threshold`, `status`, `created_at`, `updated_at`) VALUES ('2', '1', 'ARL-CHK-001-GRN-FS', 'Free Size', 'Emerald Green', NULL, '3499.00', '4999.00', '15', '5', 'ACTIVE', '2026-09-23 10:49:49', '2026-09-23 10:49:49');
INSERT INTO `product_variants` (`id`, `product_id`, `sku`, `size`, `color`, `color_code`, `price`, `mrp`, `stock`, `low_stock_threshold`, `status`, `created_at`, `updated_at`) VALUES ('3', '2', 'ARL-JHM-001-GLD-FS', 'Free Size', 'Gold', NULL, '1599.00', '2299.00', '30', '5', 'ACTIVE', '2026-09-23 10:49:49', '2026-09-23 10:49:49');
INSERT INTO `product_variants` (`id`, `product_id`, `sku`, `size`, `color`, `color_code`, `price`, `mrp`, `stock`, `low_stock_threshold`, `status`, `created_at`, `updated_at`) VALUES ('4', '3', 'ARL-BRC-001-GLD-FS', 'Free Size', 'Warm Gold', NULL, '1899.00', '2499.00', '25', '5', 'ACTIVE', '2026-09-23 10:49:49', '2026-09-23 10:49:49');
INSERT INTO `product_variants` (`id`, `product_id`, `sku`, `size`, `color`, `color_code`, `price`, `mrp`, `stock`, `low_stock_threshold`, `status`, `created_at`, `updated_at`) VALUES ('5', '4', 'ARL-HOP-001-GLD-FS', 'Free Size', 'Classic Gold', NULL, '1299.00', '1799.00', '40', '5', 'ACTIVE', '2026-09-23 10:49:49', '2026-09-23 10:49:49');
INSERT INTO `product_variants` (`id`, `product_id`, `sku`, `size`, `color`, `color_code`, `price`, `mrp`, `stock`, `low_stock_threshold`, `status`, `created_at`, `updated_at`) VALUES ('6', '5', 'ARL-RNG-001-RSG-FS', 'Free Size', 'Rose Gold', NULL, '999.00', '1499.00', '35', '5', 'ACTIVE', '2026-09-23 10:49:49', '2026-09-23 10:49:49');

DROP TABLE IF EXISTS `products`;
CREATE TABLE `products` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `category_id` bigint unsigned NOT NULL,
  `product_type` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `size_type` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `collection_id` bigint unsigned DEFAULT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `sku` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `short_description` text COLLATE utf8mb4_unicode_ci,
  `brand` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'BEADSBLISS',
  `shipping_type` enum('READY_TO_SHIP','MADE_TO_ORDER','EXPRESS') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'READY_TO_SHIP',
  `delivery_estimate` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '3-7 working days',
  `return_policy_type` enum('RETURNABLE','NON_RETURNABLE','EXCHANGE_ONLY') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'RETURNABLE',
  `gender` enum('WOMEN','MEN','UNISEX') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'WOMEN',
  `status` enum('ACTIVE','INACTIVE','ARCHIVED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ACTIVE',
  `rating` decimal(3,2) NOT NULL DEFAULT '0.00',
  `review_count` int unsigned NOT NULL DEFAULT '0',
  `is_featured` tinyint(1) NOT NULL DEFAULT '0',
  `is_new` tinyint(1) NOT NULL DEFAULT '0',
  `is_best_seller` tinyint(1) NOT NULL DEFAULT '0',
  `seo_title` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `seo_description` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `products_slug_unique` (`slug`),
  UNIQUE KEY `products_sku_unique` (`sku`),
  KEY `products_collection_id_foreign` (`collection_id`),
  KEY `products_slug_index` (`slug`),
  KEY `products_category_id_index` (`category_id`),
  KEY `products_status_index` (`status`),
  KEY `products_created_at_index` (`created_at`),
  CONSTRAINT `products_category_id_foreign` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `products_collection_id_foreign` FOREIGN KEY (`collection_id`) REFERENCES `collections` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `products` (`id`, `category_id`, `collection_id`, `name`, `slug`, `sku`, `description`, `short_description`, `brand`, `shipping_type`, `delivery_estimate`, `return_policy_type`, `gender`, `status`, `rating`, `review_count`, `is_featured`, `is_new`, `is_best_seller`, `seo_title`, `seo_description`, `created_at`, `updated_at`, `deleted_at`) VALUES ('1', '2', NULL, 'Royal Kundan Choker Necklace Set', 'royal-kundan-choker-necklace-set', 'ARL-KUN-CHK-001', 'Immerse yourself in royal elegance with our Royal Kundan Choker Necklace Set. Featuring intricate Kundan stone setting, pearl drops, and an adjustable drawstring closure for weddings and festive occasions.', 'Handcrafted Kundan choker set with matching drop earrings.', 'BEADSBLISS', 'READY_TO_SHIP', '3-7 working days', 'RETURNABLE', 'WOMEN', 'ACTIVE', '0.00', '0', '1', '1', '1', NULL, NULL, '2026-09-23 10:49:49', '2026-09-23 21:08:05', NULL);
INSERT INTO `products` (`id`, `category_id`, `collection_id`, `name`, `slug`, `sku`, `description`, `short_description`, `brand`, `shipping_type`, `delivery_estimate`, `return_policy_type`, `gender`, `status`, `rating`, `review_count`, `is_featured`, `is_new`, `is_best_seller`, `seo_title`, `seo_description`, `created_at`, `updated_at`, `deleted_at`) VALUES ('2', '2', NULL, 'Handcrafted Pearl Drop Jhumkas', 'handcrafted-pearl-drop-jhumkas', 'ARL-JHM-PRL-001', 'Add timeless grace to your outfit with our Handcrafted Pearl Drop Jhumkas. Designed with intricate gold-plating and lightweight pearl droplets for day-long comfort.', 'Traditional gold-plated jhumkas with pearl drop fringe.', 'BEADSBLISS', 'READY_TO_SHIP', '3-7 working days', 'RETURNABLE', 'WOMEN', 'ACTIVE', '0.00', '0', '1', '1', '1', NULL, NULL, '2026-09-23 10:49:49', '2026-09-23 21:08:05', NULL);
INSERT INTO `products` (`id`, `category_id`, `collection_id`, `name`, `slug`, `sku`, `description`, `short_description`, `brand`, `shipping_type`, `delivery_estimate`, `return_policy_type`, `gender`, `status`, `rating`, `review_count`, `is_featured`, `is_new`, `is_best_seller`, `seo_title`, `seo_description`, `created_at`, `updated_at`, `deleted_at`) VALUES ('3', '3', NULL, 'Floral Gold-Plated Cuff Bracelet', 'floral-gold-plated-cuff-bracelet', 'ARL-BRC-FLR-001', 'Elevate your daily wristwear with our Floral Gold-Plated Cuff Bracelet. Features delicate embossed floral motifs and a comfortable slip-on fit.', 'Textured floral gold-plated cuff bracelet for everyday elegance.', 'BEADSBLISS', 'READY_TO_SHIP', '3-7 working days', 'RETURNABLE', 'WOMEN', 'ACTIVE', '0.00', '0', '1', '1', '1', NULL, NULL, '2026-09-23 10:49:49', '2026-09-23 21:08:05', NULL);
INSERT INTO `products` (`id`, `category_id`, `collection_id`, `name`, `slug`, `sku`, `description`, `short_description`, `brand`, `shipping_type`, `delivery_estimate`, `return_policy_type`, `gender`, `status`, `rating`, `review_count`, `is_featured`, `is_new`, `is_best_seller`, `seo_title`, `seo_description`, `created_at`, `updated_at`, `deleted_at`) VALUES ('4', '3', NULL, 'Anti-Tarnish Daily Gold Hoops', 'anti-tarnish-daily-gold-hoops', 'ARL-EAR-HOP-001', 'Designed for everyday wear, these lightweight anti-tarnish gold hoops resist water splashes and skin oil discoloration. Perfect for work, brunch, and workouts.', 'Sleek anti-tarnish gold-plated daily hoop earrings.', 'BEADSBLISS', 'READY_TO_SHIP', '3-7 working days', 'RETURNABLE', 'WOMEN', 'ACTIVE', '0.00', '0', '1', '1', '1', NULL, NULL, '2026-09-23 10:49:49', '2026-09-23 21:08:06', NULL);
INSERT INTO `products` (`id`, `category_id`, `collection_id`, `name`, `slug`, `sku`, `description`, `short_description`, `brand`, `shipping_type`, `delivery_estimate`, `return_policy_type`, `gender`, `status`, `rating`, `review_count`, `is_featured`, `is_new`, `is_best_seller`, `seo_title`, `seo_description`, `created_at`, `updated_at`, `deleted_at`) VALUES ('5', '3', NULL, 'Rose Gold Stacking Ring Set', 'rose-gold-stacking-ring-set', 'ARL-RNG-STK-001', 'Style them together or separately. This 3-piece Rose Gold Stacking Ring Set features textured bands and solitaire crystal studs.', '3-piece stackable rose gold rings with crystal accents.', 'BEADSBLISS', 'READY_TO_SHIP', '3-7 working days', 'RETURNABLE', 'WOMEN', 'ACTIVE', '0.00', '0', '1', '1', '0', NULL, NULL, '2026-09-23 10:49:49', '2026-09-23 21:08:06', NULL);

DROP TABLE IF EXISTS `refunds`;
CREATE TABLE `refunds` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `payment_id` bigint unsigned NOT NULL,
  `order_id` bigint unsigned NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `reason` text COLLATE utf8mb4_unicode_ci,
  `status` enum('REQUESTED','PROCESSING','COMPLETED','FAILED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'REQUESTED',
  `provider_refund_id` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_by` bigint unsigned DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `refunds_provider_refund_id_unique` (`provider_refund_id`),
  KEY `refunds_payment_id_foreign` (`payment_id`),
  KEY `refunds_order_id_foreign` (`order_id`),
  KEY `refunds_created_by_foreign` (`created_by`),
  CONSTRAINT `refunds_created_by_foreign` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  CONSTRAINT `refunds_order_id_foreign` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  CONSTRAINT `refunds_payment_id_foreign` FOREIGN KEY (`payment_id`) REFERENCES `payments` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `review_images`;
CREATE TABLE `review_images` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `review_id` bigint unsigned NOT NULL,
  `image_url` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `review_images_review_id_foreign` (`review_id`),
  CONSTRAINT `review_images_review_id_foreign` FOREIGN KEY (`review_id`) REFERENCES `reviews` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `reviews`;
CREATE TABLE `reviews` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `product_id` bigint unsigned NOT NULL,
  `user_id` bigint unsigned DEFAULT NULL,
  `order_id` bigint unsigned DEFAULT NULL,
  `order_item_id` bigint unsigned DEFAULT NULL,
  `reviewer_name` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `rating` tinyint unsigned NOT NULL,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `comment` text COLLATE utf8mb4_unicode_ci,
  `is_verified_purchase` tinyint(1) NOT NULL DEFAULT '0',
  `status` enum('PENDING','APPROVED','REJECTED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'PENDING',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `reviews_order_item_id_foreign` (`order_item_id`),
  KEY `reviews_product_id_index` (`product_id`),
  KEY `reviews_user_id_index` (`user_id`),
  KEY `reviews_order_id_foreign` (`order_id`),
  CONSTRAINT `reviews_order_id_foreign` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE SET NULL,
  CONSTRAINT `reviews_order_item_id_foreign` FOREIGN KEY (`order_item_id`) REFERENCES `order_items` (`id`) ON DELETE SET NULL,
  CONSTRAINT `reviews_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE,
  CONSTRAINT `reviews_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `role_user`;
CREATE TABLE `role_user` (
  `role_id` bigint unsigned NOT NULL,
  `user_id` bigint unsigned NOT NULL,
  PRIMARY KEY (`role_id`,`user_id`),
  KEY `role_user_user_id_foreign` (`user_id`),
  CONSTRAINT `role_user_role_id_foreign` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`) ON DELETE CASCADE,
  CONSTRAINT `role_user_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `role_user` (`role_id`, `user_id`) VALUES ('1', '1');

DROP TABLE IF EXISTS `roles`;
CREATE TABLE `roles` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `display_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `roles_name_unique` (`name`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `roles` (`id`, `name`, `display_name`, `description`, `created_at`, `updated_at`) VALUES ('1', 'SUPER_ADMIN', 'Super Administrator', 'Full unrestricted system access', '2026-09-23 21:08:03', '2026-09-23 21:08:03');
INSERT INTO `roles` (`id`, `name`, `display_name`, `description`, `created_at`, `updated_at`) VALUES ('2', 'ADMIN', 'Administrator', 'General store administration', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `roles` (`id`, `name`, `display_name`, `description`, `created_at`, `updated_at`) VALUES ('3', 'PRODUCT_MANAGER', 'Product Manager', 'Catalog, category, and collection management', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `roles` (`id`, `name`, `display_name`, `description`, `created_at`, `updated_at`) VALUES ('4', 'INVENTORY_MANAGER', 'Inventory Manager', 'Stock balance adjustments and warehouse tracking', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `roles` (`id`, `name`, `display_name`, `description`, `created_at`, `updated_at`) VALUES ('5', 'ORDER_MANAGER', 'Order Manager', 'Order fulfillment and shipping updates', '2026-09-23 21:08:04', '2026-09-23 21:08:04');
INSERT INTO `roles` (`id`, `name`, `display_name`, `description`, `created_at`, `updated_at`) VALUES ('6', 'MARKETING_MANAGER', 'Marketing Manager', 'Coupons, offers, hero banners, and popups', '2026-09-23 21:08:04', '2026-09-23 21:08:04');

DROP TABLE IF EXISTS `sessions`;
CREATE TABLE `sessions` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` bigint unsigned DEFAULT NULL,
  `ip_address` varchar(45) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `user_agent` text COLLATE utf8mb4_unicode_ci,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `last_activity` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `sessions_user_id_index` (`user_id`),
  KEY `sessions_last_activity_index` (`last_activity`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `settings`;
CREATE TABLE `settings` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `group_name` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'general',
  `key_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `value_content` longtext COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `settings_key_name_unique` (`key_name`)
) ENGINE=InnoDB AUTO_INCREMENT=29 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `settings` (`id`, `group_name`, `key_name`, `value_content`, `created_at`, `updated_at`) VALUES ('1', 'general', 'store_name', 'BEADSBLISS', '2026-09-24 18:40:12', '2026-09-24 18:40:12');
INSERT INTO `settings` (`id`, `group_name`, `key_name`, `value_content`, `created_at`, `updated_at`) VALUES ('2', 'general', 'store_currency', 'INR', '2026-09-24 18:40:12', '2026-09-24 18:40:12');
INSERT INTO `settings` (`id`, `group_name`, `key_name`, `value_content`, `created_at`, `updated_at`) VALUES ('3', 'general', 'currency_symbol', '₹', '2026-09-24 18:40:12', '2026-09-24 18:40:12');
INSERT INTO `settings` (`id`, `group_name`, `key_name`, `value_content`, `created_at`, `updated_at`) VALUES ('4', 'shipping', 'free_shipping_threshold', '1499', '2026-09-24 18:40:12', '2026-09-24 18:40:12');
INSERT INTO `settings` (`id`, `group_name`, `key_name`, `value_content`, `created_at`, `updated_at`) VALUES ('5', 'seo', 'default_meta_title', 'BEADSBLISS — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery', '2026-09-24 18:40:12', '2026-09-24 18:40:12');
INSERT INTO `settings` (`id`, `group_name`, `key_name`, `value_content`, `created_at`, `updated_at`) VALUES ('6', 'seo', 'default_meta_description', 'Discover BEADSBLISS by BeadsBliss — modern Indian jewellery designed for everyday wear, celebrations and every version of you.', '2026-09-24 18:40:12', '2026-09-24 18:40:12');
INSERT INTO `settings` (`id`, `group_name`, `key_name`, `value_content`, `created_at`, `updated_at`) VALUES ('7', 'general', 'watch_banner_title', NULL, '2026-09-24 18:40:13', '2026-09-24 18:40:13');
INSERT INTO `settings` (`id`, `group_name`, `key_name`, `value_content`, `created_at`, `updated_at`) VALUES ('8', 'general', 'watch_banner_subtitle', 'Waterproof, Anti-Tarnish Precision Engineering for Modern Style.', '2026-09-24 18:40:13', '2026-09-24 18:40:13');
INSERT INTO `settings` (`id`, `group_name`, `key_name`, `value_content`, `created_at`, `updated_at`) VALUES ('9', 'general', 'watch_banner_image', 'http://localhost:8000/storage/banners/2026/09/b0bcdddb-6d82-46bd-b7f5-6d759f4324a3.png', '2026-09-24 18:40:13', '2026-09-24 18:40:13');
INSERT INTO `settings` (`id`, `group_name`, `key_name`, `value_content`, `created_at`, `updated_at`) VALUES ('10', 'general', 'watch_banner_url', '/category/watches', '2026-09-24 18:40:13', '2026-09-24 18:40:13');
INSERT INTO `settings` (`id`, `group_name`, `key_name`, `value_content`, `created_at`, `updated_at`) VALUES ('11', 'general', 'watch_banner_status', 'ACTIVE', '2026-09-24 18:40:13', '2026-09-24 18:40:13');
INSERT INTO `settings` (`id`, `group_name`, `key_name`, `value_content`, `created_at`, `updated_at`) VALUES ('12', 'general', 'store_logo', 'http://localhost:8000/storage/branding/2026/09/aeeab61b-7c90-4b32-90c7-67aa42b3f9c9.png', '2026-09-24 18:40:12', '2026-09-24 18:40:12');
INSERT INTO `settings` (`id`, `group_name`, `key_name`, `value_content`, `created_at`, `updated_at`) VALUES ('13', 'general', 'store_email', 'support@beadsbliss.com', '2026-09-24 18:40:12', '2026-09-24 18:40:12');
INSERT INTO `settings` (`id`, `group_name`, `key_name`, `value_content`, `created_at`, `updated_at`) VALUES ('14', 'general', 'store_phone', '+91 98765 43210', '2026-09-24 18:40:12', '2026-09-24 18:40:12');
INSERT INTO `settings` (`id`, `group_name`, `key_name`, `value_content`, `created_at`, `updated_at`) VALUES ('15', 'general', 'store_address', 'India', '2026-09-24 18:40:12', '2026-09-24 18:40:12');
INSERT INTO `settings` (`id`, `group_name`, `key_name`, `value_content`, `created_at`, `updated_at`) VALUES ('16', 'general', 'announcement_bar', 'Free Shipping on Orders above ₹1499 | COD Available', '2026-09-24 18:40:12', '2026-09-24 18:40:12');
INSERT INTO `settings` (`id`, `group_name`, `key_name`, `value_content`, `created_at`, `updated_at`) VALUES ('17', 'general', 'social_instagram', 'https://instagram.com', '2026-09-24 18:40:12', '2026-09-24 18:40:12');
INSERT INTO `settings` (`id`, `group_name`, `key_name`, `value_content`, `created_at`, `updated_at`) VALUES ('18', 'general', 'social_facebook', 'https://facebook.com', '2026-09-24 18:40:12', '2026-09-24 18:40:12');
INSERT INTO `settings` (`id`, `group_name`, `key_name`, `value_content`, `created_at`, `updated_at`) VALUES ('19', 'general', 'social_whatsapp', 'https://wa.me/919876543210', '2026-09-24 18:40:12', '2026-09-24 18:40:12');
INSERT INTO `settings` (`id`, `group_name`, `key_name`, `value_content`, `created_at`, `updated_at`) VALUES ('20', 'general', 'social_youtube', 'https://youtube.com', '2026-09-24 18:40:13', '2026-09-24 18:40:13');
INSERT INTO `settings` (`id`, `group_name`, `key_name`, `value_content`, `created_at`, `updated_at`) VALUES ('21', 'general', 'social_pinterest', 'https://pinterest.com', '2026-09-24 18:40:13', '2026-09-24 18:40:13');
INSERT INTO `settings` (`id`, `group_name`, `key_name`, `value_content`, `created_at`, `updated_at`) VALUES ('22', 'general', 'social_twitter', 'https://x.com', '2026-09-24 18:40:13', '2026-09-24 18:40:13');
INSERT INTO `settings` (`id`, `group_name`, `key_name`, `value_content`, `created_at`, `updated_at`) VALUES ('23', 'general', 'homepage_shop_categories', '[{\"name\":\"CHAINS\",\"subtitle\":\"Minimalist & Layered Chains\",\"image\":\"https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=600&auto=format&fit=crop\",\"slug\":\"chains\"},{\"name\":\"RINGS\",\"subtitle\":\"Statement & Stacking Rings\",\"image\":\"https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600&auto=format&fit=crop\",\"slug\":\"rings\"},{\"name\":\"KADAS\",\"subtitle\":\"Traditional & Modern Kadas\",\"image\":\"https://images.unsplash.com/photo-1611591475140-4388636a26f6?q=80&w=600&auto=format&fit=crop\",\"slug\":\"kadas\"},{\"name\":\"BRACELETS\",\"subtitle\":\"Sleek & Charm Bracelets\",\"image\":\"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600&auto=format&fit=crop\",\"slug\":\"bracelets\"},{\"name\":\"EARRINGS\",\"subtitle\":\"Statement & Drop Earrings\",\"image\":\"http://localhost:8000/storage/categories/2026/09/820b5263-5181-4667-a868-7305e180c9cb.jpeg\",\"slug\":\"earrings\"},{\"name\":\"BANGLES\",\"subtitle\":\"Heritage & Designer Bangles\",\"image\":\"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600&auto=format&fit=crop\",\"slug\":\"bangles\"},{\"name\":\"STUDS\",\"subtitle\":\"Minimalist & Daily Wear Studs\",\"image\":\"https://images.unsplash.com/photo-1588444839799-eb00f516826a?q=80&w=600&auto=format&fit=crop\",\"slug\":\"studs\"}]', '2026-09-26 12:33:03', '2026-09-26 12:33:03');
INSERT INTO `settings` (`id`, `group_name`, `key_name`, `value_content`, `created_at`, `updated_at`) VALUES ('24', 'general', 'promo_banner_image', 'http://localhost:8000/storage/banners/2026/09/6d23679b-117d-45a8-853b-dda3d60d85d5.png', '2026-09-26 13:15:15', '2026-09-26 13:15:15');
INSERT INTO `settings` (`id`, `group_name`, `key_name`, `value_content`, `created_at`, `updated_at`) VALUES ('25', 'general', 'promo_banner_url', '/category/everyday-jewellery', '2026-09-26 13:15:15', '2026-09-26 13:15:15');
INSERT INTO `settings` (`id`, `group_name`, `key_name`, `value_content`, `created_at`, `updated_at`) VALUES ('26', 'general', 'promo_banner_status', 'ACTIVE', '2026-09-26 13:15:15', '2026-09-26 13:15:15');
INSERT INTO `settings` (`id`, `group_name`, `key_name`, `value_content`, `created_at`, `updated_at`) VALUES ('27', 'general', 'promo_banner_fit', 'cover', '2026-09-26 13:15:15', '2026-09-26 13:15:15');
INSERT INTO `settings` (`id`, `group_name`, `key_name`, `value_content`, `created_at`, `updated_at`) VALUES ('28', 'general', 'homepage_featured_collections', '[{\"title\":\"GOLD-PLATED JEWELLERY\",\"subtitle\":\"Royal Statement Chokers & Heritage Adornments\",\"image\":\"http://localhost:8000/storage/banners/2026/09/8ff4f074-3796-4d23-b631-bb0edcade970.jpeg\",\"link\":\"/category/kundan-festive\"},{\"title\":\"EVERYDAY JEWELLERY\",\"subtitle\":\"Anti-Tarnish 18K Gold Plated Essentials\",\"image\":\"http://localhost:8000/storage/banners/2026/09/56fa6e90-ec43-4793-b1d8-8c557b09af4e.jpeg\",\"link\":\"/category/everyday-jewellery\"},{\"title\":\"LUXURY TIMEPIECES\",\"subtitle\":\"Waterproof & Anti-Tarnish Watches\",\"image\":\"http://localhost:8000/storage/banners/2026/09/d2c8adbf-ad37-40e9-b886-859baf65545c.png\",\"link\":\"/category/watches\"},{\"title\":\"ALL JEWELLERY\",\"subtitle\":\"Complete Handcrafted Luxury Collection\",\"image\":\"http://localhost:8000/storage/banners/2026/09/f1dfe038-9f14-4e02-95c5-5a291b46e96a.png\",\"link\":\"/shop\"}]', '2026-09-26 13:57:47', '2026-09-26 13:57:47');

DROP TABLE IF EXISTS `shipping_methods`;
CREATE TABLE `shipping_methods` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `price` decimal(10,2) NOT NULL DEFAULT '0.00',
  `estimated_min_days` int NOT NULL DEFAULT '3',
  `estimated_max_days` int NOT NULL DEFAULT '5',
  `status` enum('ACTIVE','INACTIVE') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ACTIVE',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `shipping_methods` (`id`, `name`, `description`, `price`, `estimated_min_days`, `estimated_max_days`, `status`, `created_at`, `updated_at`) VALUES ('1', 'Standard Delivery', 'Reliable doorstep delivery across India in 3–5 business days.', '49.00', '3', '5', 'ACTIVE', '2026-09-23 21:08:06', '2026-09-23 21:08:06');
INSERT INTO `shipping_methods` (`id`, `name`, `description`, `price`, `estimated_min_days`, `estimated_max_days`, `status`, `created_at`, `updated_at`) VALUES ('2', 'Express Delivery', 'Priority express delivery in 1–2 business days.', '99.00', '1', '2', 'ACTIVE', '2026-09-23 21:08:06', '2026-09-23 21:08:06');

DROP TABLE IF EXISTS `shipping_rules`;
CREATE TABLE `shipping_rules` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `min_order_amount` decimal(10,2) NOT NULL DEFAULT '0.00',
  `max_order_amount` decimal(10,2) DEFAULT NULL,
  `shipping_fee` decimal(10,2) NOT NULL DEFAULT '0.00',
  `estimated_days` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '3-5 working days',
  `status` enum('ACTIVE','INACTIVE') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ACTIVE',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `tax_rules`;
CREATE TABLE `tax_rules` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `rate_percentage` decimal(5,2) NOT NULL DEFAULT '0.00',
  `is_inclusive` tinyint(1) NOT NULL DEFAULT '0',
  `status` enum('ACTIVE','INACTIVE') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ACTIVE',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `tax_rules` (`id`, `name`, `rate_percentage`, `is_inclusive`, `status`, `created_at`, `updated_at`) VALUES ('1', 'GST Jewellery 3%', '3.00', '0', 'ACTIVE', '2026-09-23 21:08:06', '2026-09-23 21:08:06');

DROP TABLE IF EXISTS `testimonials`;
CREATE TABLE `testimonials` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `quote` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `verified` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Verified Buyer',
  `rating` int NOT NULL DEFAULT '5',
  `sort_order` int NOT NULL DEFAULT '0',
  `status` enum('ACTIVE','DISABLED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ACTIVE',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `testimonials` (`id`, `name`, `quote`, `verified`, `rating`, `sort_order`, `status`, `created_at`, `updated_at`) VALUES ('1', 'Ananya R.', 'The design, quality, and anti-tarnish finish are incredible. BEADSBLISS is my go-to jewellery brand now!', 'Verified Buyer', '5', '1', 'ACTIVE', '2026-09-25 10:44:52', '2026-09-25 10:44:52');
INSERT INTO `testimonials` (`id`, `name`, `quote`, `verified`, `rating`, `sort_order`, `status`, `created_at`, `updated_at`) VALUES ('2', 'Priya S.', 'Beautiful Kundan choker set and fast delivery. Loved the piece I ordered for my sister\'s wedding!', 'Verified Buyer', '5', '2', 'ACTIVE', '2026-09-25 10:44:52', '2026-09-25 10:44:52');
INSERT INTO `testimonials` (`id`, `name`, `quote`, `verified`, `rating`, `sort_order`, `status`, `created_at`, `updated_at`) VALUES ('3', 'Neha K.', 'Chic everyday jewellery by BeadsBliss at such accessible prices. Highly recommended!', 'Verified Buyer', '5', '3', 'ACTIVE', '2026-09-25 10:44:52', '2026-09-25 10:44:52');

DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `google_id` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `provider` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT 'local',
  `avatar` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `phone` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `user_type` enum('CUSTOMER','ADMIN') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'CUSTOMER',
  `status` enum('ACTIVE','SUSPENDED','PENDING') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ACTIVE',
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `remember_token` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_email_unique` (`email`),
  UNIQUE KEY `users_phone_unique` (`phone`),
  UNIQUE KEY `users_google_id_unique` (`google_id`),
  KEY `users_user_type_status_index` (`user_type`,`status`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `users` (`id`, `name`, `email`, `google_id`, `provider`, `avatar`, `phone`, `password`, `user_type`, `status`, `email_verified_at`, `remember_token`, `created_at`, `updated_at`) VALUES ('1', 'BEADSBLISS Administrator', 'info.beadsbliss@gmail.com', NULL, 'local', NULL, '9999999999', '$2y$12$5VCap.8F.SVwCnTjFDls.utZwWavaW5fJ28LicmMKd9EL/QIqmVRO', 'ADMIN', 'ACTIVE', '2026-09-23 10:49:49', NULL, '2026-09-23 10:49:49', '2026-09-23 21:08:05');

DROP TABLE IF EXISTS `visitor_sessions`;
CREATE TABLE `visitor_sessions` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `session_id` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `ip_address` varchar(45) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `user_agent` text COLLATE utf8mb4_unicode_ci,
  `first_seen_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `last_seen_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `status` enum('ACTIVE','LEFT') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ACTIVE',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `visitor_sessions_session_id_unique` (`session_id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `visitor_sessions` (`id`, `session_id`, `ip_address`, `user_agent`, `first_seen_at`, `last_seen_at`, `status`, `created_at`, `updated_at`) VALUES ('1', 'vs_5uict7bzh_1790084112956', '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-23 10:48:26', '2026-10-02 22:47:15', 'ACTIVE', '2026-09-23 10:48:26', '2026-10-02 22:47:15');
INSERT INTO `visitor_sessions` (`id`, `session_id`, `ip_address`, `user_agent`, `first_seen_at`, `last_seen_at`, `status`, `created_at`, `updated_at`) VALUES ('2', 'vs_mvagxpbwn_1790149850747', '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-23 13:21:03', '2026-10-01 22:13:27', 'ACTIVE', '2026-09-23 13:21:03', '2026-10-01 22:13:27');

DROP TABLE IF EXISTS `watch_and_shop_videos`;
CREATE TABLE `watch_and_shop_videos` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `video_url` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `poster_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `product_url` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `button_text` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'View Product',
  `sort_order` int NOT NULL DEFAULT '0',
  `status` enum('ACTIVE','DISABLED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ACTIVE',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `watch_and_shop_videos` (`id`, `title`, `video_url`, `poster_url`, `product_url`, `button_text`, `sort_order`, `status`, `created_at`, `updated_at`) VALUES ('1', 'Royal Kundan Choker Styling', 'https://assets.mixkit.co/videos/preview/mixkit-woman-posing-for-the-camera-in-a-studio-41337-large.mp4', 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600&auto=format&fit=crop', '/product/royal-kundan-choker-necklace-set', 'View Product', '1', 'ACTIVE', '2026-09-23 21:08:06', '2026-09-23 21:08:06');
INSERT INTO `watch_and_shop_videos` (`id`, `title`, `video_url`, `poster_url`, `product_url`, `button_text`, `sort_order`, `status`, `created_at`, `updated_at`) VALUES ('2', 'Handcrafted Pearl Drop Jhumkas', 'https://assets.mixkit.co/videos/preview/mixkit-fashion-model-in-a-red-dress-41334-large.mp4', 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600&auto=format&fit=crop', '/product/handcrafted-pearl-drop-jhumkas', 'View Product', '2', 'ACTIVE', '2026-09-23 21:08:06', '2026-09-23 21:08:06');
INSERT INTO `watch_and_shop_videos` (`id`, `title`, `video_url`, `poster_url`, `product_url`, `button_text`, `sort_order`, `status`, `created_at`, `updated_at`) VALUES ('3', 'Anti-Tarnish Everyday Hoops', 'https://assets.mixkit.co/videos/preview/mixkit-young-woman-posing-in-a-flower-field-41335-large.mp4', 'https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=600&auto=format&fit=crop', '/product/anti-tarnish-daily-gold-hoops', 'View Product', '3', 'ACTIVE', '2026-09-23 21:08:06', '2026-09-23 21:08:06');

DROP TABLE IF EXISTS `wishlist_items`;
CREATE TABLE `wishlist_items` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `wishlist_id` bigint unsigned NOT NULL,
  `product_id` bigint unsigned NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `wishlist_items_wishlist_id_product_id_unique` (`wishlist_id`,`product_id`),
  KEY `wishlist_items_product_id_foreign` (`product_id`),
  CONSTRAINT `wishlist_items_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE,
  CONSTRAINT `wishlist_items_wishlist_id_foreign` FOREIGN KEY (`wishlist_id`) REFERENCES `wishlists` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `wishlists`;
CREATE TABLE `wishlists` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint unsigned NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `wishlists_user_id_foreign` (`user_id`),
  CONSTRAINT `wishlists_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS=1;
