CREATE DATABASE `express-user`;

CREATE TABLE IF NOT EXISTS `express-user`.`User` (
    `id` INT(10) NOT NULL AUTO_INCREMENT,
    `name` varchar(255) NOT NULL,
    `email` varchar(255) NOT NULL,
    `gender` int(1) NOT NULL,
    `status` int(1) NOT NULL,
    `created` DATETIME NOT NULL COMMENT 'created at',
    `modified` DATETIME DEFAULT NULL COMMENT 'modified at',
    PRIMARY KEY (`id`)
);