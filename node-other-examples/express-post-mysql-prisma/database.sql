CREATE DATABASE `express-post`;

CREATE TABLE IF NOT EXISTS `express-post`.`Posts` (
    `postId` INT(10) NOT NULL AUTO_INCREMENT,
    `title` varchar(255) NOT NULL,
    `comment` mediumtext NOT NULL,
    `created` DATETIME NOT NULL COMMENT 'created at',
    `modified` DATETIME DEFAULT NULL COMMENT 'modified at',
    PRIMARY KEY (`postId`)
);
