import { addMoney } from './money';
import { validateMilk } from './drink-rules';
import type { Catalog, CatalogOption, GroupId, Quote, QuoteSelection } from './types';

function option(catalog: Catalog, groupId: GroupId, optionId: string): CatalogOption {
	const found = catalog.groups.find((group) => group.id === groupId)?.options.find((item) => item.id === optionId);
	if (!found) throw new Error(`Opción inválida para ${groupId}: ${optionId}`);
	return found;
}

export function calculatePrice(catalog: Catalog, selection: QuoteSelection): Quote {
	const drink = option(catalog, 'drinks', selection.drinkId);
	const size = option(catalog, 'sizes', selection.sizeId);
	const milk = option(catalog, 'milks', selection.milkId);
	const rule = catalog.drinkRules.find((item) => item.drinkId === drink.id);
	if (!rule) throw new Error(`La bebida ${drink.id} no tiene regla de leche.`);
	validateMilk(rule.milkRule, milk.id);
	if (new Set(selection.extraIds).size !== selection.extraIds.length) throw new Error('No se puede repetir un extra.');
	const extras = selection.extraIds.map((id) => option(catalog, 'extras', id));
	return { selection, drink, size, milk, extras, total: addMoney([drink.price, size.price, milk.price, ...extras.map((item) => item.price)]) };
}
