import { asc, eq } from 'drizzle-orm';
import type { CatalogRepository } from '$lib/domain/catalog-repository';
import { money } from '$lib/domain/money';
import type { Catalog, GroupId, InputType, MilkRule } from '$lib/domain/types';
import { db } from './connection';
import { drinkRules, optionGroups, options } from './schema';

export const drizzleCatalogRepository: CatalogRepository = {
	async getCatalog(): Promise<Catalog> {
		const groupRows = await db.select().from(optionGroups).where(eq(optionGroups.active, true)).orderBy(asc(optionGroups.sortOrder));
		const optionRows = await db.select().from(options).where(eq(options.active, true)).orderBy(asc(options.sortOrder));
		const ruleRows = await db.select().from(drinkRules);
		return {
			groups: groupRows.map((group) => ({
				id: group.id as GroupId,
				name: group.name,
				inputType: group.inputType as InputType,
				options: optionRows.filter((item) => item.groupId === group.id).map((item) => ({ id: item.id, name: item.name, price: money(item.priceCents), initial: item.initial }))
			})),
			drinkRules: ruleRows.map((rule) => ({ drinkId: rule.drinkId, milkRule: rule.milkRule as MilkRule }))
		};
	}
};
