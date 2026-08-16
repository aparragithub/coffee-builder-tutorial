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
*/
var catalog = {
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
var usdFormatter = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

var form = document.getElementById("coffee-form");
var groupsContainer = document.getElementById("option-groups");
var referenceContainer = document.getElementById("price-reference");
var resetButton = document.getElementById("reset-button");
var cup = document.getElementById("cup");
var creamLayer = document.getElementById("cream-layer");
var drinkName = document.getElementById("drink-name");
var milkSummary = document.getElementById("milk-summary");
var extrasSummary = document.getElementById("extras-summary");
var totalPrice = document.getElementById("total-price");

/*
  FUNCIÓN: findOption
  Propósito: buscar una opción del catálogo por su value.
  Parámetros: groupKey identifica el grupo y optionValue identifica la opción.
  Retorno: el objeto de opción encontrado, o undefined si no existe.
  Cuándo y efecto: cálculo, reglas y resumen la llaman; solo lee datos.
*/
function findOption(groupKey, optionValue) {
  var groups = catalog.groups;
  var group = groups[groupKey];
  var options = group.options;
  var foundOption;
  options.forEach(function (option) {
    // Este callback recibe una opción, no retorna valor útil y guarda la coincidencia.
    if (option.value === optionValue) foundOption = option;
  });
  return foundOption;
}

/* Devuelve el radio marcado del grupo indicado; solo consulta el formulario. */
function getSelectedInput(inputName) {
  return form.querySelector('input[name="' + inputName + '"]:checked');
}

/* Reúne en un array los checkboxes de extras marcados; no modifica el DOM. */
function getSelectedExtraInputs() {
  var selected = [];
  var checkedInputs = form.querySelectorAll('input[name="extra"]:checked');
  checkedInputs.forEach(function (input) {
    // forEach llama este callback una vez por input; push lo añade al array exterior.
    selected.push(input);
  });
  return selected;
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
  var label = document.createElement("label");
  label.className = "flex cursor-pointer items-center gap-3 rounded-lg border border-amber-200 bg-white px-3 py-2 transition hover:border-amber-500 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50";
  var input = document.createElement("input");
  input.className = "h-4 w-4 accent-amber-900 focus:ring-2 focus:ring-amber-400";
  input.type = group.inputType;
  input.name = group.inputName;
  input.value = option.value;
  input.checked = option.initial === true;
  input.dataset.groupKey = groupKey;

  var nameSpan = document.createElement("span");
  nameSpan.className = "flex-1";
  nameSpan.textContent = option.name;
  label.appendChild(input);
  label.appendChild(nameSpan);

  if (option.price > 0) {
    var surcharge = document.createElement("span");
    surcharge.className = "text-sm font-semibold text-amber-800";
    surcharge.textContent = "+" + usdFormatter.format(option.price);
    label.appendChild(surcharge);
  }
  return label;
}

/* Crea todos los fieldset. Object.keys entrega las claves en el orden escrito en el catálogo. */
function createOptionGroups() {
  var groups = catalog.groups;
  var groupKeys = Object.keys(groups);
  groupKeys.forEach(function (groupKey) {
    // Este callback crea e inserta un fieldset por grupo; no retorna valor útil.
    var group = groups[groupKey];
    var fieldset = document.createElement("fieldset");
    var legend = document.createElement("legend");
    var optionsBox = document.createElement("div");
    fieldset.className = "m-0 border-0 p-0";
    legend.className = "mb-2 text-lg font-bold";
    legend.textContent = group.legend;
    optionsBox.className = "grid gap-2";
    group.options.forEach(function (option) {
      // Este callback delega la creación de cada control y lo inserta en orden.
      optionsBox.appendChild(createOptionControl(groupKey, group, option));
    });
    fieldset.appendChild(legend);
    fieldset.appendChild(optionsBox);
    groupsContainer.appendChild(fieldset);
  });
}

/* Genera una tabla completa por grupo desde exactamente los mismos nombres y precios. */
function createPriceReference() {
  var groups = catalog.groups;
  Object.keys(groups).forEach(function (groupKey) {
    // Este callback crea una tarjeta de referencia; no retorna valor útil.
    var group = groups[groupKey];
    var card = document.createElement("div");
    var table = document.createElement("table");
    var caption = document.createElement("caption");
    var head = document.createElement("thead");
    var headRow = document.createElement("tr");
    var nameHead = document.createElement("th");
    var priceHead = document.createElement("th");
    var body = document.createElement("tbody");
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

    group.options.forEach(function (option) {
      // Este callback crea una fila por opción y siempre muestra el precio de referencia, incluido cero.
      var row = document.createElement("tr");
      var nameCell = document.createElement("td");
      var priceCell = document.createElement("td");
      nameCell.className = "border-b border-stone-100 px-4 py-2";
      priceCell.className = "border-b border-stone-100 px-4 py-2 text-right tabular-nums";
      nameCell.textContent = option.name;
      priceCell.textContent = usdFormatter.format(option.price) + " USD";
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
  var drinkOption = findOption("drinks", drinkValue);
  var milkRule = drinkOption.milkRule;
  var milkInputs = form.querySelectorAll('input[name="milk"]');
  var noMilkInput = form.querySelector('input[name="milk"][value="none"]');
  var wholeMilkInput = form.querySelector('input[name="milk"][value="whole"]');
  milkInputs.forEach(function (input) {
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

/* Suma objetos de opción ya encontrados. Retorna un number y no toca la interfaz. */
function calculateTotal(drinkOption, sizeOption, milkOption, extraOptions) {
  var total = drinkOption.price + sizeOption.price + milkOption.price;
  extraOptions.forEach(function (extraOption) {
    // Cada callback añade un precio al acumulador total; no retorna valor útil.
    total = total + extraOption.price;
  });
  return total;
}

/* Actualiza las clases del dibujo. Las excepciones de CSS protegen espresso y americano. */
function updateCup(drinkValue, sizeValue, milkValue, extraValues) {
  var classes = "cup " + sizeValue + " " + drinkValue;
  if (milkValue !== "none") classes = classes + " " + milkValue;
  if (extraValues.indexOf("extraShot") !== -1) classes = classes + " extra-shot";
  if (extraValues.indexOf("vanilla") !== -1) classes = classes + " vanilla";
  if (extraValues.indexOf("caramel") !== -1) classes = classes + " caramel";
  cup.className = classes;
  creamLayer.classList.toggle("hidden", extraValues.indexOf("whippedCream") === -1);
}

/* Muestra nombres obtenidos del catálogo; no intenta recuperarlos del texto generado en HTML. */
function updateSummary(drinkOption, sizeOption, milkOption, extraOptions) {
  drinkName.textContent = drinkOption.name + " " + sizeOption.name.toLowerCase();
  milkSummary.textContent = milkOption.value === "none" ? milkOption.name : "Preparado con " + milkOption.name.toLowerCase();
  var extraNames = [];
  extraOptions.forEach(function (extraOption) {
    // Este callback reúne nombres para join; no cambia aún el DOM.
    extraNames.push(extraOption.name.toLowerCase());
  });
  extrasSummary.textContent = extraNames.length === 0 ? "Sin extras" : "Extras: " + extraNames.join(", ");
}

/* Coordina una actualización completa cada vez que cambia un control. */
function updateDrink() {
  var drinkInput = getSelectedInput("drink");
  updateMilkOptions(drinkInput.value);
  var sizeInput = getSelectedInput("size");
  var milkInput = getSelectedInput("milk");
  var extraInputs = getSelectedExtraInputs();
  var drinkOption = findOption("drinks", drinkInput.value);
  var sizeOption = findOption("sizes", sizeInput.value);
  var milkOption = findOption("milks", milkInput.value);
  var extraOptions = [];
  var extraValues = [];
  extraInputs.forEach(function (input) {
    // Convierte cada input seleccionado en su objeto de catálogo y conserva también su value.
    extraOptions.push(findOption("extras", input.value));
    extraValues.push(input.value);
  });
  var total = calculateTotal(drinkOption, sizeOption, milkOption, extraOptions);
  updateCup(drinkInput.value, sizeInput.value, milkInput.value, extraValues);
  updateSummary(drinkOption, sizeOption, milkOption, extraOptions);
  totalPrice.textContent = usdFormatter.format(total) + " USD";
}

/* Primero se genera el DOM. Después se buscan los inputs creados y se registran sus eventos. */
createOptionGroups();
createPriceReference();
var optionInputs = form.querySelectorAll("input");
optionInputs.forEach(function (input) {
  // El callback se ejecuta ahora para registrar updateDrink; el navegador la llamará en cada change.
  input.addEventListener("change", updateDrink);
});

resetButton.addEventListener("click", function () {
  // Este callback se llama al hacer clic: reset usa los checked iniciales generados desde catalog.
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
