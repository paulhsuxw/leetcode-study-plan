DROP TABLE IF EXISTS `entries`;
--> statement-breakpoint
CREATE TABLE `problem_progress` (
	`slug` text PRIMARY KEY NOT NULL,
	`done` integer DEFAULT 0 NOT NULL,
	`review` integer DEFAULT 0 NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `ai_progress` (
	`item_id` integer PRIMARY KEY NOT NULL,
	`done` integer DEFAULT 0 NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `settings` (
	`key` text PRIMARY KEY NOT NULL,
	`value` text NOT NULL
);
