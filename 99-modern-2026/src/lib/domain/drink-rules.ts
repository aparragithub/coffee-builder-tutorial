import type { MilkRule } from './types';

export function validateMilk(rule: MilkRule, milkId: string): void {
	if (rule === 'none-only' && milkId !== 'none') {
		throw new Error('El espresso solo admite la opción sin leche.');
	}
	if (rule === 'required' && milkId === 'none') {
		throw new Error('Esta bebida requiere una leche.');
	}
}

export function correctMilk(rule: MilkRule, milkId: string, defaultMilkId = 'whole'): string {
	if (rule === 'none-only') return 'none';
	if (rule === 'required' && milkId === 'none') return defaultMilkId;
	return milkId;
}

export function isMilkAllowed(rule: MilkRule, milkId: string): boolean {
	if (rule === 'none-only') return milkId === 'none';
	if (rule === 'required') return milkId !== 'none';
	return true;
}
