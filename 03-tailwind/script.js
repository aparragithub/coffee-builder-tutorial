/*
  ============================================================================
  1. LA IDEA NUEVA: UN CATÁLOGO ANIDADO COMO ÚNICA FUENTE DE VERDAD
  ============================================================================

  HTML conserva la estructura estable de la página, pero ya no enumera bebidas, tamaños,
  leches, extras ni precios. JavaScript posee esos datos y genera los controles y tablas.
  Esto evita actualizar el mismo nombre o precio en varios archivos. A cambio, sin JavaScript
  no aparecen las opciones y el código debe crear más elementos del DOM.

  Un objeto agrupa propiedades entre llaves. `catalog.groups` usa notación punto porque
  conocemos la propiedad `groups`. `catalog.groups[groupKey]` usa corchetes porque groupKey
  cambia durante el recorrido. Cada grupo contiene un array `options`: una lista ordenada.
  Cada opción es otro objeto con value, name y price. `initial` marca el estado de inicio.

  Las reglas mínimas también viven aquí: cada bebida declara `milkRule`. No se añaden reglas
  de tamaños ni jarabes porque el negocio no las necesita. El tipo del grupo determina si JS
  crea radios (una elección) o checkboxes (varias elecciones).

  ----------------------------------------------------------------------------
  DECLARACIONES: const POR DEFECTO, let SOLO CUANDO SE REASIGNA
  ----------------------------------------------------------------------------

  Este archivo declara con `const` salvo dos excepciones puntuales. `const` impide
  reasignar el nombre, no modificar el contenido: un array `const` sigue admitiendo
  `.push(...)` y un objeto `const` sigue admitiendo cambios en sus propiedades. Por eso
  `catalog` es `const` aunque sea una estructura grande y anidada.

  Las únicas dos variables `let` son acumuladores: `total` en calculateTotal y `classes`
  en updateCup. Ambas cambian de valor mientras el programa se ejecuta, y ese es
  exactamente el caso que justifica `let`.
*/
const catalog = {
  groups: {
    drinks: {
      legend: "Bebida", inputName: "drink", inputType: "radio", priceLabel: "Precio base (USD)",
      options: [
        { value: "espresso", name: "Espresso", price: 2.50, milkRule: "noneOnly" },
        { value: "americano", name: "Americano", price: 3.00, milkRule: "any" },
        { value: "latte", name: "Latte", price: 3.75, milkRule: "required", initial: true },
        { value: "cappuccino", name: "Capuchino", price: 3.75, milkRule: "required" },
        { value: "mocha", name: "Moca", price: 4.25, milkRule: "required" }
      ]
    },
    sizes: {
      legend: "Tamaño", inputName: "size", inputType: "radio", priceLabel: "Recargo (USD)",
      options: [
        { value: "small", name: "Pequeño", price: 0 },
        { value: "medium", name: "Mediano", price: 0.50, initial: true },
        { value: "large", name: "Grande", price: 1.00 }
      ]
    },
    milks: {
      legend: "Leche", inputName: "milk", inputType: "radio", priceLabel: "Recargo (USD)",
      options: [
        { value: "none", name: "Sin leche", price: 0 },
        { value: "whole", name: "Leche entera", price: 0, initial: true },
        { value: "skim", name: "Leche descremada", price: 0 },
        { value: "oat", name: "Leche de avena", price: 0.75 },
        { value: "almond", name: "Leche de almendras", price: 0.75 }
      ]
    },
    extras: {
      legend: "Extras", inputName: "extra", inputType: "checkbox", priceLabel: "Recargo (USD)",
      options: [
        { value: "extraShot", name: "Dosis adicional de espresso", price: 1.00 },
        { value: "vanilla", name: "Jarabe de vainilla", price: 0.50 },
        { value: "caramel", name: "Jarabe de caramelo", price: 0.50 },
        { value: "whippedCream", name: "Crema batida", price: 0.60 }
      ]
    }
  }
};

/* Intl.NumberFormat conserva los precios como numbers para sumar y los convierte a USD al mostrar. */
const usdFormatter = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

const form = document.getElementById("coffee-form");
const groupsContainer = document.getElementById("option-groups");
const referenceContainer = document.getElementById("price-reference");
const resetButton = document.getElementById("reset-button");
const cup = document.getElementById("cup");
const creamLayer = document.getElementById("cream-layer");
const drinkName = document.getElementById("drink-name");
const milkSummary = document.getElementById("milk-summary");
const extrasSummary = document.getElementById("extras-summary");
const totalPrice = document.getElementById("total-price");

/*
  FUNCIÓN: findOption
  Propósito: buscar una opción del catálogo por su value.
  Parámetros: groupKey identifica el grupo y optionValue identifica la opción.
  Retorno: el objeto de opción encontrado, o undefined si no existe.
  Cuándo y efecto: cálculo, reglas y resumen la llaman; solo lee datos.

  `.find(callback)` recorre el array y devuelve el PRIMER elemento cuyo callback
  retorne true; si ninguno coincide devuelve undefined. Se detiene apenas encuentra la
  coincidencia, a diferencia de `.forEach`, que siempre recorre la lista completa.
  La función flecha `(option) => option.value === optionValue` no lleva llaves ni
  `return`: cuando el cuerpo es una única expresión, su resultado se devuelve solo.
*/
function findOption(groupKey, optionValue) {
  const options = catalog.groups[groupKey].options;
  return options.find((option) => option.value === optionValue);
}

/* Devuelve el radio marcado del grupo indicado; solo consulta el formulario. */
function getSelectedInput(inputName) {
  return form.querySelector(`input[name="${inputName}"]:checked`);
}

/*
  Reúne en un array los checkboxes de extras marcados; no modifica el DOM.
  `querySelectorAll` devuelve un NodeList, que no es un array: admite `.forEach` pero no
  métodos como `.map` o `.filter`. `Array.from(...)` produce un array de verdad con los
  mismos nodos, y a partir de ahí queda disponible toda la caja de herramientas de array.
*/
function getSelectedExtraInputs() {
  return Array.from(form.querySelectorAll('input[name="extra"]:checked'));
}

/*
  FUNCIÓN: createOptionControl
  Propósito: crear label, input y textos para una opción.
  Parámetros: group aporta name/type; option aporta value/name/price.
  Retorno: el label completo, todavía en memoria.
  Cuándo y efecto: createOptionGroups la llama por opción; crea nodos con createElement.

  createElement no escribe texto HTML: fabrica un nodo DOM seguro. appendChild establece la
  relación padre-hijo. No usamos fragmentos porque solo añadirían otro concepto innecesario aquí.
  dataset guarda groupKey en data-group-key; muestra cómo asociar información propia a un nodo.
*/
function createOptionControl(groupKey, group, option) {
  const label = document.createElement("label");
  label.className = "flex cursor-pointer items-center gap-3 rounded-lg border border-amber-200 bg-white px-3 py-2 transition hover:border-amber-500 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50";
  const input = document.createElement("input");
  input.className = "h-4 w-4 accent-amber-900 focus:ring-2 focus:ring-amber-400";
  input.type = group.inputType;
  input.name = group.inputName;
  input.value = option.value;
  input.checked = option.initial === true;
  input.dataset.groupKey = groupKey;

  const nameSpan = document.createElement("span");
  nameSpan.className = "flex-1";
  nameSpan.textContent = option.name;
  label.appendChild(input);
  label.appendChild(nameSpan);

  if (option.price > 0) {
    // Declarado con const dentro del if: solo existe dentro de este bloque.
    const surcharge = document.createElement("span");
    surcharge.className = "text-sm font-semibold text-amber-800";
    surcharge.textContent = `+${usdFormatter.format(option.price)}`;
    label.appendChild(surcharge);
  }
  return label;
}

/* Crea todos los fieldset. Object.keys entrega las claves en el orden escrito en el catálogo. */
function createOptionGroups() {
  const groups = catalog.groups;
  const groupKeys = Object.keys(groups);
  groupKeys.forEach((groupKey) => {
    // Esta función flecha crea e inserta un fieldset por grupo; no retorna valor útil.
    const group = groups[groupKey];
    const fieldset = document.createElement("fieldset");
    const legend = document.createElement("legend");
    const optionsBox = document.createElement("div");
    fieldset.className = "m-0 border-0 p-0";
    legend.className = "mb-2 text-lg font-bold";
    legend.textContent = group.legend;
    optionsBox.className = "grid gap-2";
    group.options.forEach((option) => {
      // Delega la creación de cada control y lo inserta en orden.
      optionsBox.appendChild(createOptionControl(groupKey, group, option));
    });
    fieldset.appendChild(legend);
    fieldset.appendChild(optionsBox);
    groupsContainer.appendChild(fieldset);
  });
}

/* Genera una tabla completa por grupo desde exactamente los mismos nombres y precios. */
function createPriceReference() {
  const groups = catalog.groups;
  Object.keys(groups).forEach((groupKey) => {
    // Esta función flecha crea una tarjeta de referencia; no retorna valor útil.
    const group = groups[groupKey];
    const card = document.createElement("div");
    const table = document.createElement("table");
    const caption = document.createElement("caption");
    const head = document.createElement("thead");
    const headRow = document.createElement("tr");
    const nameHead = document.createElement("th");
    const priceHead = document.createElement("th");
    const body = document.createElement("tbody");
    card.className = "overflow-x-auto rounded-xl border border-stone-200";
    table.className = "w-full border-collapse text-left text-sm";
    caption.className = "bg-amber-100 px-4 py-3 text-left text-base font-bold";
    caption.textContent = group.legend;
    nameHead.className = "border-b border-stone-200 bg-stone-50 px-4 py-2";
    priceHead.className = "border-b border-stone-200 bg-stone-50 px-4 py-2 text-right";
    nameHead.textContent = "Opción";
    priceHead.textContent = group.priceLabel;
    headRow.appendChild(nameHead);
    headRow.appendChild(priceHead);
    head.appendChild(headRow);

    group.options.forEach((option) => {
      // Crea una fila por opción y siempre muestra el precio de referencia, incluido cero.
      const row = document.createElement("tr");
      const nameCell = document.createElement("td");
      const priceCell = document.createElement("td");
      nameCell.className = "border-b border-stone-100 px-4 py-2";
      priceCell.className = "border-b border-stone-100 px-4 py-2 text-right tabular-nums";
      nameCell.textContent = option.name;
      priceCell.textContent = `${usdFormatter.format(option.price)} USD`;
      row.appendChild(nameCell);
      row.appendChild(priceCell);
      body.appendChild(row);
    });
    table.appendChild(caption);
    table.appendChild(head);
    table.appendChild(body);
    card.appendChild(table);
    referenceContainer.appendChild(card);
  });
}

/*
  Aplica la regla milkRule declarada en la bebida. Espresso fuerza none; americano habilita
  todo; las bebidas required deshabilitan none y recuperan whole cuando venían de none.
*/
function updateMilkOptions(drinkValue) {
  const drinkOption = findOption("drinks", drinkValue);
  const milkRule = drinkOption.milkRule;
  const milkInputs = form.querySelectorAll('input[name="milk"]');
  const noMilkInput = form.querySelector('input[name="milk"][value="none"]');
  const wholeMilkInput = form.querySelector('input[name="milk"][value="whole"]');
  milkInputs.forEach((input) => {
    // Primero establece el estado común; las condiciones siguientes afinan la excepción none.
    input.disabled = milkRule === "noneOnly" && input.value !== "none";
  });
  if (milkRule === "noneOnly") {
    noMilkInput.disabled = false;
    noMilkInput.checked = true;
  } else if (milkRule === "any") {
    noMilkInput.disabled = false;
  } else {
    noMilkInput.disabled = true;
    if (noMilkInput.checked) wholeMilkInput.checked = true;
  }
}

/*
  Suma objetos de opción ya encontrados. Retorna un number y no toca la interfaz.
  `total` es `let` porque acumula: su valor cambia en cada vuelta del recorrido.
  `total += ...` abrevia `total = total + ...`.
*/
function calculateTotal(drinkOption, sizeOption, milkOption, extraOptions) {
  let total = drinkOption.price + sizeOption.price + milkOption.price;
  extraOptions.forEach((extraOption) => {
    // Cada llamada añade un precio al acumulador total; no retorna valor útil.
    total += extraOption.price;
  });
  return total;
}

/*
  Actualiza las clases del dibujo. Las excepciones de CSS protegen espresso y americano.
  `classes` es la segunda variable `let`: el texto crece con `+=`. `.includes(valor)`
  devuelve true o false directamente, y `!` invierte ese boolean.
*/
function updateCup(drinkValue, sizeValue, milkValue, extraValues) {
  let classes = `cup ${sizeValue} ${drinkValue}`;
  if (milkValue !== "none") classes += ` ${milkValue}`;
  if (extraValues.includes("extraShot")) classes += " extra-shot";
  if (extraValues.includes("vanilla")) classes += " vanilla";
  if (extraValues.includes("caramel")) classes += " caramel";
  cup.className = classes;
  creamLayer.classList.toggle("hidden", !extraValues.includes("whippedCream"));
}

/* Muestra nombres obtenidos del catálogo; no intenta recuperarlos del texto generado en HTML. */
function updateSummary(drinkOption, sizeOption, milkOption, extraOptions) {
  drinkName.textContent = `${drinkOption.name} ${sizeOption.name.toLowerCase()}`;
  milkSummary.textContent = milkOption.value === "none"
    ? milkOption.name
    : `Preparado con ${milkOption.name.toLowerCase()}`;
  // `.map` transforma cada opción en su nombre en minúsculas y devuelve un array nuevo.
  const extraNames = extraOptions.map((extraOption) => extraOption.name.toLowerCase());
  extrasSummary.textContent = extraNames.length === 0
    ? "Sin extras"
    : `Extras: ${extraNames.join(", ")}`;
}

/* Coordina una actualización completa cada vez que cambia un control. */
function updateDrink() {
  const drinkInput = getSelectedInput("drink");
  updateMilkOptions(drinkInput.value);
  const sizeInput = getSelectedInput("size");
  const milkInput = getSelectedInput("milk");
  const extraInputs = getSelectedExtraInputs();
  const drinkOption = findOption("drinks", drinkInput.value);
  const sizeOption = findOption("sizes", sizeInput.value);
  const milkOption = findOption("milks", milkInput.value);
  /*
    Dos transformaciones encadenadas, cada una con un nombre que dice qué produce:
    primero los values de los inputs y después, a partir de esos values, sus objetos
    del catálogo. La versión anterior llenaba ambos arrays dentro de un mismo forEach;
    separarlas cuesta un recorrido más sobre una lista de cuatro elementos como mucho,
    y a cambio cada línea declara un único resultado en lugar de mezclar dos.
  */
  const extraValues = extraInputs.map((input) => input.value);
  const extraOptions = extraValues.map((value) => findOption("extras", value));
  const total = calculateTotal(drinkOption, sizeOption, milkOption, extraOptions);
  updateCup(drinkInput.value, sizeInput.value, milkInput.value, extraValues);
  updateSummary(drinkOption, sizeOption, milkOption, extraOptions);
  totalPrice.textContent = `${usdFormatter.format(total)} USD`;
}

/* Primero se genera el DOM. Después se buscan los inputs creados y se registran sus eventos. */
createOptionGroups();
createPriceReference();
const optionInputs = form.querySelectorAll("input");
optionInputs.forEach((input) => {
  // Se ejecuta ahora para registrar updateDrink; el navegador la llamará en cada change.
  input.addEventListener("change", updateDrink);
});

resetButton.addEventListener("click", () => {
  // Se llama al hacer clic: reset usa los checked iniciales generados desde catalog.
  form.reset();
  updateDrink();
});

// Primera representación: latte + medium + whole + sin extras = US$4.25 USD.
updateDrink();

/*
  FLUJO COMPLETO
  1. El navegador lee catalog y encuentra los contenedores vacíos de HTML.
  2. createOptionGroups usa loops forEach y createElement para fabricar los controles.
  3. createPriceReference genera las cuatro tablas desde los mismos arrays.
  4. Se registran callbacks change y click sobre los elementos ya creados.
  5. updateDrink aplica reglas, busca opciones, calcula y actualiza el DOM.
*/
