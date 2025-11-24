CREATE TABLE `surveys` (
	`id` int AUTO_INCREMENT NOT NULL,
	`email` varchar(320) NOT NULL,
	`village` varchar(255) NOT NULL,
	`housingConcern` varchar(255),
	`housingPriority` enum('Very High','High','Medium','Low'),
	`greenspaceConcern` varchar(255),
	`greenspacePriority` enum('Very High','High','Medium','Low'),
	`youthConcern` varchar(255),
	`youthPriority` enum('Very High','High','Medium','Low'),
	`additionalComments` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `surveys_id` PRIMARY KEY(`id`)
);
