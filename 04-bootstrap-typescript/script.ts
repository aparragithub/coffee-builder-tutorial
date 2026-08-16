// TypeScript añade tipos al JavaScript. Vite elimina esos tipos al preparar la aplicación.
type PriceMap = Record<string, number>;

const drinkPrices: PriceMap = { espresso: 2.5, americano: 3, latte: 3.75, cappuccino: 3.75, mocha: 4.25 };
const sizePrices: PriceMap = { small: 0, medium: 0.5, large: 1 };
const milkPrices: PriceMap = { none: 0, whole: 0, skim: 0, oat: 0.75, almond: 0.75 };
const extraPrices: PriceMap = { extraShot: 1, vanilla: 0.5, caramel: 0.5, whippedCream: 0.6 };

const usdFormatter = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

// Esta función evita repetir comprobaciones y explica a TypeScript qué elemento esperamos.
function getElement<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) throw new Error(`No se encontró el elemento #${id}`);
  return element as T;
}

const form = getElement<HTMLFormElement>("coffee-form");
const resetButton = getElement<HTMLButtonElement>("reset-button");
const cup = getElement<HTMLDivElement>("cup");
const creamLayer = getElement<HTMLDivElement>("cream-layer");
const drinkName = getElement<HTMLElement>("drink-name");
const milkSummary = getElement<HTMLParagraphElement>("milk-summary");
const extrasSummary = getElement<HTMLParagraphElement>("extras-summary");
const totalPrice = getElement<HTMLElement>("total-price");

function getSelectedInput(groupName: string): HTMLInputElement {
  const input = form.querySelector<HTMLInputElement>(`input[name="${groupName}"]:checked`);
  if (!input) throw new Error(`No hay una opción seleccionada en ${groupName}`);
  return input;
}

function updateMilkOptions(drinkKey: string): void {
  const milkInputs = form.querySelectorAll<HTMLInputElement>('input[name="milk"]');
  const noMilkInput = form.querySelector<HTMLInputElement>('input[name="milk"][value="none"]')!;
  const wholeMilkInput = form.querySelector<HTMLInputElement>('input[name="milk"][value="whole"]')!;
  milkInputs.forEach((input) => { input.disabled = drinkKey === "espresso" && input.value !== "none"; });
  if (drinkKey === "espresso") {
    noMilkInput.disabled = false;
    noMilkInput.checked = true;
  } else if (drinkKey === "americano") {
    noMilkInput.disabled = false;
  } else {
    noMilkInput.disabled = true;
    if (noMilkInput.checked) wholeMilkInput.checked = true;
  }
}

function getInputVisibleText(input: HTMLInputElement): string {
  return input.parentElement?.textContent?.trim() ?? "";
}

function getSelectedExtras(): HTMLInputElement[] {
  return Array.from(form.querySelectorAll<HTMLInputElement>('input[name="extra"]:checked'));
}

function calculateTotal(drinkKey: string, sizeKey: string, milkKey: string, extraKeys: string[]): number {
  return drinkPrices[drinkKey] + sizePrices[sizeKey] + milkPrices[milkKey]
    + extraKeys.reduce((total, key) => total + extraPrices[key], 0);
}

function updateCup(drinkKey: string, sizeKey: string, milkKey: string, extraKeys: string[]): void {
  const classes = ["cup", sizeKey, drinkKey];
  if (milkKey !== "none") classes.push(milkKey);
  if (extraKeys.includes("extraShot")) classes.push("extra-shot");
  if (extraKeys.includes("vanilla")) classes.push("vanilla");
  if (extraKeys.includes("caramel")) classes.push("caramel");
  cup.className = classes.join(" ");
  creamLayer.classList.toggle("d-none", !extraKeys.includes("whippedCream"));
}

function updateSummary(drinkInput: HTMLInputElement, sizeInput: HTMLInputElement, milkInput: HTMLInputElement, extraInputs: HTMLInputElement[]): void {
  drinkName.textContent = `${getInputVisibleText(drinkInput)} ${getInputVisibleText(sizeInput).toLowerCase()}`;
  const milkText = getInputVisibleText(milkInput);
  milkSummary.textContent = milkInput.value === "none" ? milkText : `Preparado con ${milkText.toLowerCase()}`;
  const extraTexts = extraInputs.map((input) => getInputVisibleText(input).toLowerCase());
  extrasSummary.textContent = extraTexts.length === 0 ? "Sin extras" : `Extras: ${extraTexts.join(", ")}`;
}

function updateDrink(): void {
  const drinkInput = getSelectedInput("drink");
  updateMilkOptions(drinkInput.value);
  const sizeInput = getSelectedInput("size");
  const milkInput = getSelectedInput("milk");
  const extraInputs = getSelectedExtras();
  const extraKeys = extraInputs.map((input) => input.value);
  updateCup(drinkInput.value, sizeInput.value, milkInput.value, extraKeys);
  updateSummary(drinkInput, sizeInput, milkInput, extraInputs);
  totalPrice.textContent = `${usdFormatter.format(calculateTotal(drinkInput.value, sizeInput.value, milkInput.value, extraKeys))} USD`;
}

function fillPriceTable(bodyId: string, inputSelector: string, prices: PriceMap): void {
  const tableBody = getElement<HTMLTableSectionElement>(bodyId);
  tableBody.textContent = "";
  form.querySelectorAll<HTMLInputElement>(inputSelector).forEach((input) => {
    const row = tableBody.insertRow();
    row.insertCell().textContent = getInputVisibleText(input);
    row.insertCell().textContent = `${usdFormatter.format(prices[input.value])} USD`;
  });
}

fillPriceTable("drink-prices", 'input[name="drink"]', drinkPrices);
fillPriceTable("size-prices", 'input[name="size"]', sizePrices);
fillPriceTable("milk-prices", 'input[name="milk"]', milkPrices);
fillPriceTable("extra-prices", 'input[name="extra"]', extraPrices);
form.querySelectorAll<HTMLInputElement>("input").forEach((input) => input.addEventListener("change", updateDrink));
resetButton.addEventListener("click", () => { form.reset(); updateDrink(); });
updateDrink();
