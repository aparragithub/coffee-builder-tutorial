import { calculatePrice } from '$lib/domain/pricing';
import type { Catalog, QuoteSelection } from '$lib/domain/types';

export function calculateQuote(catalog: Catalog, selection: QuoteSelection) {
	return calculatePrice(catalog, selection);
}
