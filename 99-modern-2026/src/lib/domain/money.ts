export type Money = number & { readonly __brand: 'MoneyInCents' };

export function money(cents: number): Money {
	if (!Number.isSafeInteger(cents) || cents < 0) {
		throw new Error('El dinero debe expresarse como centavos enteros no negativos.');
	}
	return cents as Money;
}

export function addMoney(values: readonly Money[]): Money {
	return money(values.reduce((total, value) => total + value, 0));
}

export function formatMoney(value: Money): string {
	return new Intl.NumberFormat('es-US', { style: 'currency', currency: 'USD' }).format(value / 100);
}
