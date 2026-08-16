import { describe, expect, it } from 'vitest';
import { calculateQuote } from '$lib/application/calculate-quote';
import { money } from './money';
import type { Catalog, GroupId } from './types';

const group = (id: GroupId, entries: [string, number][]) => ({ id, name: id, inputType: id === 'extras' ? 'checkbox' as const : 'radio' as const, options: entries.map(([optionId, price], index) => ({ id: optionId, name: optionId, price: money(price), initial: index === 0 })) });
const catalog: Catalog = {
	groups: [group('drinks', [['espresso', 250], ['americano', 300], ['latte', 375], ['mocha', 425]]), group('sizes', [['small', 0], ['medium', 50], ['large', 100]]), group('milks', [['none', 0], ['whole', 0], ['oat', 75]]), group('extras', [['extraShot', 100], ['vanilla', 50], ['caramel', 50], ['whippedCream', 60]])],
	drinkRules: [{ drinkId: 'espresso', milkRule: 'none-only' }, { drinkId: 'americano', milkRule: 'optional' }, { drinkId: 'latte', milkRule: 'required' }, { drinkId: 'mocha', milkRule: 'required' }]
};
const quote = (drinkId: string, milkId: string, sizeId = 'medium', extraIds: string[] = []) => calculateQuote(catalog, { drinkId, sizeId, milkId, extraIds });

describe('calculateQuote', () => {
	it('calcula el estado inicial en 425 centavos', () => expect(quote('latte', 'whole').total).toBe(425));
	it('rechaza leche en espresso', () => expect(() => quote('espresso', 'oat')).toThrow(/solo admite/));
	it.each(['none', 'oat'])('acepta %s en americano', (milkId) => expect(quote('americano', milkId).total).toBe(milkId === 'oat' ? 425 : 350));
	it('rechaza sin leche cuando es obligatoria', () => expect(() => quote('latte', 'none')).toThrow(/requiere/));
	it('calcula el máximo indicado en 860 centavos', () => expect(quote('mocha', 'oat', 'large', ['extraShot', 'vanilla', 'caramel', 'whippedCream']).total).toBe(860));
});

describe('money', () => {
	it.each([-1, 1.5, Number.MAX_SAFE_INTEGER + 1])('rechaza un importe inválido: %s', (value) => expect(() => money(value)).toThrow(/centavos/));
});
