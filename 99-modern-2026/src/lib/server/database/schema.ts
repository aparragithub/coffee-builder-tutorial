import { check, integer, sqliteTable, text, uniqueIndex } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

export const optionGroups = sqliteTable('option_groups', {
	id: text('id').primaryKey(),
	name: text('name').notNull(),
	inputType: text('input_type', { enum: ['radio', 'checkbox'] }).notNull(),
	sortOrder: integer('sort_order').notNull(),
	active: integer('active', { mode: 'boolean' }).notNull().default(true)
}, (table) => [check('option_groups_sort_order_nonnegative', sql`${table.sortOrder} >= 0`)]);

export const options = sqliteTable('options', {
	id: text('id').primaryKey(),
	groupId: text('group_id').notNull().references(() => optionGroups.id, { onDelete: 'cascade' }),
	name: text('name').notNull(),
	priceCents: integer('price_cents').notNull(),
	sortOrder: integer('sort_order').notNull(),
	initial: integer('initial', { mode: 'boolean' }).notNull().default(false),
	active: integer('active', { mode: 'boolean' }).notNull().default(true)
}, (table) => [
	check('options_price_nonnegative', sql`${table.priceCents} >= 0`),
	check('options_sort_order_nonnegative', sql`${table.sortOrder} >= 0`),
	uniqueIndex('options_group_id_unique').on(table.groupId, table.id)
]);

export const drinkRules = sqliteTable('drink_rules', {
	drinkId: text('drink_id').primaryKey().references(() => options.id, { onDelete: 'cascade' }),
	milkRule: text('milk_rule', { enum: ['none-only', 'optional', 'required'] }).notNull()
});
