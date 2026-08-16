import Database from 'better-sqlite3';

const databaseUrl = process.env.DATABASE_URL ?? 'data/coffee.db';
const sqlite = new Database(databaseUrl);
sqlite.pragma('foreign_keys = ON');

const groups = [
	['drinks', 'Bebida', 'radio', 1], ['sizes', 'Tamaño', 'radio', 2],
	['milks', 'Leche', 'radio', 3], ['extras', 'Extras', 'checkbox', 4]
] as const;
const options = [
	['espresso', 'drinks', 'Espresso', 250, 1, 0], ['americano', 'drinks', 'Americano', 300, 2, 0], ['latte', 'drinks', 'Latte', 375, 3, 1], ['cappuccino', 'drinks', 'Capuchino', 375, 4, 0], ['mocha', 'drinks', 'Moca', 425, 5, 0],
	['small', 'sizes', 'Pequeño', 0, 1, 0], ['medium', 'sizes', 'Mediano', 50, 2, 1], ['large', 'sizes', 'Grande', 100, 3, 0],
	['none', 'milks', 'Sin leche', 0, 1, 0], ['whole', 'milks', 'Leche entera', 0, 2, 1], ['skim', 'milks', 'Leche descremada', 0, 3, 0], ['oat', 'milks', 'Leche de avena', 75, 4, 0], ['almond', 'milks', 'Leche de almendras', 75, 5, 0],
	['extraShot', 'extras', 'Dosis adicional de espresso', 100, 1, 0], ['vanilla', 'extras', 'Jarabe de vainilla', 50, 2, 0], ['caramel', 'extras', 'Jarabe de caramelo', 50, 3, 0], ['whippedCream', 'extras', 'Crema batida', 60, 4, 0]
] as const;
const rules = [['espresso', 'none-only'], ['americano', 'optional'], ['latte', 'required'], ['cappuccino', 'required'], ['mocha', 'required']] as const;

const seed = sqlite.transaction(() => {
	const insertGroup = sqlite.prepare('INSERT OR REPLACE INTO option_groups (id, name, input_type, sort_order, active) VALUES (?, ?, ?, ?, 1)');
	const insertOption = sqlite.prepare('INSERT OR REPLACE INTO options (id, group_id, name, price_cents, sort_order, initial, active) VALUES (?, ?, ?, ?, ?, ?, 1)');
	const insertRule = sqlite.prepare('INSERT OR REPLACE INTO drink_rules (drink_id, milk_rule) VALUES (?, ?)');
	groups.forEach((row) => insertGroup.run(...row));
	options.forEach((row) => insertOption.run(...row));
	rules.forEach((row) => insertRule.run(...row));
});

seed();
sqlite.close();
console.log(`Catálogo cargado en ${databaseUrl}`);
