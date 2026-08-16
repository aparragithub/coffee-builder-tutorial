import type { Money } from './money';

export type GroupId = 'drinks' | 'sizes' | 'milks' | 'extras';
export type InputType = 'radio' | 'checkbox';
export type MilkRule = 'none-only' | 'optional' | 'required';

export interface CatalogOption {
	id: string;
	name: string;
	price: Money;
	initial: boolean;
}

export interface OptionGroup {
	id: GroupId;
	name: string;
	inputType: InputType;
	options: CatalogOption[];
}

export interface DrinkRule {
	drinkId: string;
	milkRule: MilkRule;
}

export interface Catalog {
	groups: OptionGroup[];
	drinkRules: DrinkRule[];
}

export interface QuoteSelection {
	drinkId: string;
	sizeId: string;
	milkId: string;
	extraIds: string[];
}

export interface Quote {
	selection: QuoteSelection;
	drink: CatalogOption;
	size: CatalogOption;
	milk: CatalogOption;
	extras: CatalogOption[];
	total: Money;
}
