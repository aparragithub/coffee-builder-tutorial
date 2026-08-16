CREATE TABLE `drink_rules` (
	`drink_id` text PRIMARY KEY NOT NULL,
	`milk_rule` text NOT NULL,
	FOREIGN KEY (`drink_id`) REFERENCES `options`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `option_groups` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`input_type` text NOT NULL,
	`sort_order` integer NOT NULL,
	`active` integer DEFAULT true NOT NULL,
	CONSTRAINT "option_groups_sort_order_nonnegative" CHECK("option_groups"."sort_order" >= 0)
);
--> statement-breakpoint
CREATE TABLE `options` (
	`id` text PRIMARY KEY NOT NULL,
	`group_id` text NOT NULL,
	`name` text NOT NULL,
	`price_cents` integer NOT NULL,
	`sort_order` integer NOT NULL,
	`initial` integer DEFAULT false NOT NULL,
	`active` integer DEFAULT true NOT NULL,
	FOREIGN KEY (`group_id`) REFERENCES `option_groups`(`id`) ON UPDATE no action ON DELETE cascade,
	CONSTRAINT "options_price_nonnegative" CHECK("options"."price_cents" >= 0),
	CONSTRAINT "options_sort_order_nonnegative" CHECK("options"."sort_order" >= 0)
);
--> statement-breakpoint
CREATE UNIQUE INDEX `options_group_id_unique` ON `options` (`group_id`,`id`);