CREATE TABLE `supporters` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`email` varchar(320) NOT NULL,
	`village` varchar(100) NOT NULL,
	`priorityIssue` varchar(255) NOT NULL,
	`supportType` varchar(255) NOT NULL,
	`source` varchar(100) NOT NULL DEFAULT 'campaign_website',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `supporters_id` PRIMARY KEY(`id`)
);
