-- MySQL dump 10.13  Distrib 8.0.40, for Win64 (x86_64)
--
-- Host: localhost    Database: roxiller
-- ------------------------------------------------------
-- Server version	8.0.40

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(60) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `address` varchar(400) DEFAULT NULL,
  `role` enum('ADMIN','USER','OWNER') NOT NULL,
  `created_AT` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_AT` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`),
  CONSTRAINT `users_chk_2` CHECK ((char_length(`password`) between 8 and 255))
) ENGINE=InnoDB AUTO_INCREMENT=26 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (9,'Jaya','jaya@gmail.com','$2b$10$6C6Dx4WlcZ0tdQ0HTh7LmumENzsoHRSi/Vfh12ulmNs.mqLlfsoK2','Pune','ADMIN','2025-08-23 01:12:42','2025-08-23 01:12:42'),(10,'rama','rama@gmail.com','$2b$10$8BzTqHrjz2misGK4FIIoX.C.hh5qmaHMLApK0gWQylnrxXdq1ZjbK','Pune','OWNER','2025-08-23 01:15:10','2025-08-23 01:15:10'),(11,'shyam','shayam@gmail.com','$2b$10$CzX0.wT/oQMxZvWvy9ww0.cfuHWl7SkbmH17N/cYmgRaV5sBMzI6q','Pune','OWNER','2025-08-23 01:20:18','2025-08-23 01:20:18'),(12,'jaya','priya@gmail.com','$2b$10$ovD5TX1BQuWXrPEYNLbfBeprBiUGVKezlxzuzum1UpZpg.p0IrC.y','malkapur','USER','2025-08-23 02:31:58','2025-08-23 03:52:32'),(13,'Jaya Wayal','jayawayal2@gmail.com','$2b$10$R9xyPMRKGq0FAwbAUYAL9eow.uCA7shPo8VuW/taS1i/F.HJUFaIa','Pune','USER','2025-08-23 03:54:22','2025-08-23 07:54:35'),(14,'Ak','ak@gmail.com','$2b$10$9rOrQhArN4F6XlZJkINCzOB8kOBdC1Uq8zRXnxq.ETBDt4yv.U9NO','Pune','ADMIN','2025-08-23 05:02:43','2025-08-23 05:02:43'),(15,'PK','pk@gmail.com','$2b$10$n5a3NqydZrAmCwMmU6YIfuINVWutx8b6PRE/zWeFUh.6EcVA8aPXS','Pune','OWNER','2025-08-23 08:08:05','2025-08-23 08:08:05'),(16,'purva patil','pp@gmail.com','$2b$10$B4oz23cnXjgQbnEBGFQ.0eKr3NNXCH2nDf119qBBrrnpWuxa.f56a','Pune','OWNER','2025-08-23 08:56:35','2025-08-23 08:56:35'),(17,'Mansi Khedekar','mk@gmail.com','$2b$10$pGrAoGIXuYIl80wUnWIVQutagDhvNysjsD5Csai1jk3OZ84EDY3HW','Pune','OWNER','2025-08-23 08:56:51','2025-08-23 08:56:51'),(18,'gotu','gw@gmail.com','$2b$10$yMCKshsWFG5k9WR6HyQSIuI.5DETeKAuKhcA2.9v.YbBLs9V9OONe','Pune','ADMIN','2025-08-23 09:00:01','2025-08-23 09:00:01'),(19,'ppp','ppp@gmail.com','$2b$10$5i70nkbB//86oS1lheRGQO4aAxO.YBGzuxpB3fcWjJlNPPhoZn9Y6','Pune','USER','2025-08-23 09:13:57','2025-08-23 09:13:57'),(20,'Salman','s@gmail.com','$2b$10$TmoOCsm.VpHfaA26b.GL3euNcMDQJdGkuppRs79XBdtLjdIVozo.m','Pune','OWNER','2025-08-23 09:43:38','2025-08-23 09:43:38'),(21,'Jaya','jaya81@gmail.com','$2b$10$h6o33DtftEgBWxSqF/0wr.hQnodtaYqfJHuDg3Ta4XMBQn.Mlmnge','Pune','ADMIN','2025-08-23 10:04:58','2025-08-23 10:04:58'),(22,'Purva','purva@gmail.com','$2b$10$tkNqTW1UHUBYWvSR7GuQru/CEYQIQh3qelDjD32zlYxOB3GDfnm9.','Pune','OWNER','2025-08-23 10:05:23','2025-08-23 10:05:23'),(23,'Priya','pm@gmail.com','$2b$10$Go2DQmDW8P/meiWzldu5Q.wcHyG8gHQYt55hA3YLID.PgFdnhcRa6','Pune','USER','2025-08-23 10:05:55','2025-08-23 10:05:55'),(24,'mr.x','mrx@gmail.com','$2b$10$FzqX8uKRDDhfMaUp6SIbxetv2/u8rpHrdPdrXaFftSMCLlUMimFDW','nashik','USER','2025-08-23 10:06:46','2025-08-23 10:06:46'),(25,'prurshottam','pw@gmail.com','$2b$10$YKVZBCE.nWnPWUkfuRLI1uAYTgZvKyx6m7j0WGcSfZrb7.iKz1qSS','Pune','USER','2025-08-23 10:24:03','2025-08-23 10:24:03');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-08-23 16:24:06
