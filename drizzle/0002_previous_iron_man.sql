CREATE TABLE `agent_tasks` (
	`id` int AUTO_INCREMENT NOT NULL,
	`task_type` varchar(100) NOT NULL,
	`symbol` varchar(50),
	`status` varchar(50) NOT NULL,
	`result` text,
	`error` text,
	`next_run` timestamp,
	`last_run` timestamp,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `agent_tasks_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `crypto_prices` (
	`id` int AUTO_INCREMENT NOT NULL,
	`symbol` varchar(50) NOT NULL,
	`name` varchar(255) NOT NULL,
	`price` text NOT NULL,
	`price_usd` text NOT NULL,
	`price_change_24h` text,
	`market_cap` text,
	`volume_24h` text,
	`timestamp` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `crypto_prices_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `market_insights` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(255) NOT NULL,
	`content` text NOT NULL,
	`symbols` varchar(500),
	`insight_type` varchar(100) NOT NULL,
	`confidence` text,
	`published` int NOT NULL DEFAULT 0,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `market_insights_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `price_alerts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`user_id` int NOT NULL,
	`symbol` varchar(50) NOT NULL,
	`target_price` text NOT NULL,
	`condition` varchar(50) NOT NULL,
	`active` int NOT NULL DEFAULT 1,
	`triggered` int NOT NULL DEFAULT 0,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `price_alerts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `sentiment_analysis` (
	`id` int AUTO_INCREMENT NOT NULL,
	`symbol` varchar(50) NOT NULL,
	`sentiment` varchar(50) NOT NULL,
	`score` text NOT NULL,
	`source` varchar(100) NOT NULL,
	`analysis` text,
	`timestamp` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `sentiment_analysis_id` PRIMARY KEY(`id`)
);
