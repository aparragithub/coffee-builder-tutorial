export type DrinkKey = "espresso" | "americano" | "latte" | "cappuccino" | "mocha";
export type SizeKey = "small" | "medium" | "large";
export type MilkKey = "none" | "whole" | "skim" | "oat" | "almond";
export type ExtraKey = "extraShot" | "vanilla" | "caramel" | "whippedCream";

export interface Option<Key extends string> {
  key: Key;
  label: string;
  price: number;
}

export const drinks: Option<DrinkKey>[] = [
  { key: "espresso", label: "Espresso", price: 2.5 },
  { key: "americano", label: "Americano", price: 3 },
  { key: "latte", label: "Latte", price: 3.75 },
  { key: "cappuccino", label: "Capuchino", price: 3.75 },
  { key: "mocha", label: "Moca", price: 4.25 },
];

export const sizes: Option<SizeKey>[] = [
  { key: "small", label: "Pequeño", price: 0 },
  { key: "medium", label: "Mediano", price: 0.5 },
  { key: "large", label: "Grande", price: 1 },
];

export const milks: Option<MilkKey>[] = [
  { key: "none", label: "Sin leche", price: 0 },
  { key: "whole", label: "Leche entera", price: 0 },
  { key: "skim", label: "Leche descremada", price: 0 },
  { key: "oat", label: "Leche de avena", price: 0.75 },
  { key: "almond", label: "Leche de almendras", price: 0.75 },
];

export const extras: Option<ExtraKey>[] = [
  { key: "extraShot", label: "Dosis adicional de espresso", price: 1 },
  { key: "vanilla", label: "Jarabe de vainilla", price: 0.5 },
  { key: "caramel", label: "Jarabe de caramelo", price: 0.5 },
  { key: "whippedCream", label: "Crema batida", price: 0.6 },
];

export const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function findOption<Key extends string>(options: Option<Key>[], key: Key): Option<Key> {
  const option = options.find((candidate) => candidate.key === key);
  if (!option) throw new Error(`Unknown option: ${key}`);
  return option;
}
