CREATE TABLE `issues` (
	`id` int AUTO_INCREMENT NOT NULL,
	`location` varchar(255) NOT NULL,
	`category` enum('Housing','Greenspace','Safety','Youth','Roads') NOT NULL,
	`description` text NOT NULL,
	`impactLevel` enum('Low','Medium','High','Critical') NOT NULL DEFAULT 'Medium',
	`photoUrl` varchar(512),
	`voterArea` varchar(255),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `issues_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `signatures` (
	`id` int AUTO_INCREMENT NOT NULL,
	`fullName` varchar(255) NOT NULL,
	`email` varchar(320) NOT NULL,
	`village` varchar(255) NOT NULL,
	`topIssue` varchar(255),
	`signed` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `signatures_id` PRIMARY KEY(`id`)
);
