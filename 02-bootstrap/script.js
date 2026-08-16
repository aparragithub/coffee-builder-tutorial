/*
  ==========================================================================
  1. PRIMER MAPA: ¿QUÉ HACE JAVASCRIPT EN ESTA PÁGINA?
  ==========================================================================

  Una página web suele combinar tres lenguajes con responsabilidades distintas:

  - HTML define el contenido y su estructura: formulario, botones, textos y tablas.
   - Bootstrap aporta la presentación general mediante clases CSS ya preparadas.
   - El CSS propio conserva el dibujo específico y las variantes de la taza.
  - JavaScript añade comportamiento: lee elecciones, calcula el precio y actualiza
    la página cuando la persona interactúa con ella.

  El navegador ejecuta este archivo, en general, de arriba hacia abajo. Primero crea
  los datos y las variables; después encuentra las definiciones de funciones; por
  último registra eventos y realiza las llamadas iniciales que aparecen al final.

  Definir una función con `function nombre(...) { ... }` es preparar y nombrar una
  serie de instrucciones reutilizables. La definición no ejecuta todavía su cuerpo.
  Ese cuerpo se ejecuta cuando la función es llamada, por ejemplo `updateDrink()`,
   o cuando el navegador la llama más tarde como respuesta a un evento.

   IMPORTANTE: Bootstrap no reemplaza JavaScript de negocio ni el DOM. Sus clases
   resuelven la presentación general, pero este JavaScript todavía debe leer las
   elecciones, calcular precios y actualizar la página. La lógica permanece igual
   que en la evolución anterior; solo cambia una clase de utilidad usada al ocultar.

  --------------------------------------------------------------------------
  EL DOM: EL PUENTE ENTRE JAVASCRIPT Y HTML
  --------------------------------------------------------------------------

  DOM significa Document Object Model (Modelo de Objetos del Documento). Cuando el
  navegador carga el HTML, construye en memoria una representación con forma de
  árbol: `document` es la raíz y elementos como form, input, button o table son sus
  nodos. JavaScript consulta y modifica ese árbol. NO reescribe el archivo .html del
  disco: modifica la página que está cargada en esta pestaña del navegador.

  Un elemento DOM es un objeto de JavaScript que representa un elemento de la página.
  Guardarlo en una variable no copia el elemento: conserva una referencia, parecida
  a una dirección, con la que podemos leerlo o modificarlo más adelante.

  --------------------------------------------------------------------------
  VARIABLES Y TIPOS QUE APARECEN AQUÍ
  --------------------------------------------------------------------------

  Una variable es un nombre asociado a un valor para poder reutilizarlo. En
  `var total = 2.5`, `var` crea la variable, `total` es su nombre, `=` asigna el
  valor y `2.5` es el valor guardado. `=` NO significa «es igual a» como en
  matemáticas: significa «guarda lo de la derecha bajo el nombre de la izquierda».
  Una variable declarada con `var` puede recibir otro valor después; eso se llama
  reasignación. Más adelante conviene aprender `let` y `const`, pero esta versión
  básica usa `var` deliberadamente para presentar una sola forma de declarar.

  Tipos de valores usados en este archivo:

  - string: texto entre comillas, como "latte".
  - number: un número, como 2.5 o 0.
  - boolean: un valor lógico, `true` o `false`; propiedades como `.checked` lo usan.
  - array: una lista ordenada, como `[]`, cuyo tamaño está en `.length`.
  - object: una agrupación de propiedades identificadas por claves.
  - function: instrucciones reutilizables que también pueden pasarse como valor.
  - elemento DOM: un objeto que representa un nodo concreto de la página.

  --------------------------------------------------------------------------
  OBJETOS SIMPLES: LOS «DICTS» DE JAVASCRIPT
  --------------------------------------------------------------------------

  Lo que otros lenguajes llaman «dict» o diccionario normalmente se llama `object`
  (objeto) en JavaScript. Cumple un papel parecido: permite buscar valores mediante
  claves. Un objeto simple guarda directamente una relación clave -> valor. En
  `espresso: 2.5`, `espresso` es la clave y `2.5` es su precio numérico.

  Hay dos formas de acceder a una propiedad:

  - Notación punto: `drinkPrices.espresso`, cuando conocemos literalmente la clave.
  - Notación de corchetes: `drinkPrices[drinkKey]`, cuando la clave está guardada
    en una variable y debe resolverse durante la ejecución. Esta forma es dinámica:
    si `drinkKey` contiene `"latte"`, se obtiene el valor de la clave `latte`.

  Una clave interna no es necesariamente texto visible. La clave estable `cappuccino`
  conecta inputs, cálculos y estilos; el label de HTML contiene el texto «Capuchino».

  La separación de responsabilidades es intencional: HTML contiene los nombres que
  ve la persona y JavaScript contiene únicamente precios y comportamiento. No usamos
  objetos terminados en `Names`, porque repetir los textos en ambos archivos crearía
  dos fuentes de verdad que podrían quedar desincronizadas.
*/

// Las llaves delimitan objetos; las comas separan sus propiedades.
var drinkPrices = {
  espresso: 2.5, americano: 3.0, latte: 3.75, cappuccino: 3.75, mocha: 4.25
};
var sizePrices = { small: 0, medium: 0.5, large: 1.0 };
var milkPrices = { none: 0, whole: 0, skim: 0, oat: 0.75, almond: 0.75 };
var extraPrices = { extraShot: 1.0, vanilla: 0.5, caramel: 0.5, whippedCream: 0.6 };

/*
  EVOLUCIÓN FUTURA (EJEMPLO NO EJECUTABLE)

  Cuando ya se comprendan los objetos simples, los datos relacionados podrían
  agruparse en una estructura anidada como esta:

  var catalog = {
    drinks: {
      espresso: { name: "Espresso", price: 2.5 },
      latte: { name: "Latte", price: 3.75 }
    }
  };

  Acceso actual: drinkPrices[drinkKey]
  Acceso futuro: catalog.drinks[drinkKey].price

  Una evolución orientada a datos podría usar ese catálogo para generar también los
  inputs y labels de HTML. Así el catálogo sería la única fuente de nombres y precios.
  En esta versión no se ejecuta: HTML conserva los nombres y `drinkPrices` conserva
  únicamente los precios de bebidas.
*/

/*
  `new Intl.NumberFormat(...)` crea un objeto formateador de números. `new` pide
  construir una nueva instancia; `Intl.NumberFormat` es una herramienta incorporada
  en JavaScript. Recibe como argumentos la configuración regional "en-US" y un objeto
  de opciones. Después, su método `.format(numero)` producirá moneda USD. Un método
  es una función perteneciente a un objeto. Los precios siguen siendo numbers para
  poder sumarlos; solo se convierten en texto al mostrarlos.
*/
var usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD"
});

/*
  ==========================================================================
  2. OBTENER Y GUARDAR ELEMENTOS DEL DOM
  ==========================================================================

  `document` representa el documento cargado. Sus métodos permiten buscar nodos:

  - `getElementById("...")` busca el ÚNICO elemento cuyo atributo id coincide.
  - `querySelector("...")` recibe un selector CSS y devuelve el PRIMER elemento.
  - `querySelectorAll("...")` recibe un selector CSS y devuelve todos los que
    coinciden en una colección llamada NodeList.

  Un selector CSS es el mismo lenguaje de búsqueda empleado en CSS. Por ejemplo,
  `input` selecciona elementos <input>; `[name="extra"]` filtra por atributo;
  `:checked` filtra los controles marcados. Un NodeList no es un único elemento:
  es una colección que se puede recorrer con `.forEach(...)`.

  Buscar una vez y guardar cada referencia evita repetir búsquedas y da nombres
  claros a las partes de la interfaz que el programa utilizará.
*/
var form = document.getElementById("coffee-form");

// Busca todos los <input> que están dentro de `form`, no en todo `document`.
// El resultado es un NodeList llamado optionInputs.
var optionInputs = form.querySelectorAll("input");

// Cada llamada siguiente busca por un id único y devuelve un elemento DOM.
var resetButton = document.getElementById("reset-button");
var cup = document.getElementById("cup");
var creamLayer = document.getElementById("cream-layer");
var drinkName = document.getElementById("drink-name");
var milkSummary = document.getElementById("milk-summary");
var extrasSummary = document.getElementById("extras-summary");
var totalPrice = document.getElementById("total-price");

/*
  FUNCIÓN: getSelectedInput
  Propósito: obtener el botón de opción (radio) marcado en un grupo.
  Parámetros: `groupName`, string con el atributo name del grupo que se buscará.
  Retorno: el elemento input seleccionado.
  Cuándo y efecto: updateDrink la llama al actualizar; solo lee el DOM, no lo cambia.
  Conceptos nuevos: parámetro, argumento, selector CSS construido y `return`.

  Un parámetro es el nombre local escrito en la definición (`groupName`). Un argumento
  es el valor concreto enviado al llamar (`"drink"`). `+` concatena strings: une las
  tres partes para formar, por ejemplo, `input[name="drink"]:checked`. `querySelector`
  obtiene el primer input coincidente. Devolver el input permite consultar después
  tanto su `.value` para calcular como su label para mostrar el nombre.
*/
function getSelectedInput(groupName) {
  return form.querySelector('input[name="' + groupName + '"]:checked');
}

/*
  FUNCIÓN: updateMilkOptions
  Propósito: hacer válida la elección de leche antes del cálculo y la representación.
  Parámetros: `drinkKey`, clave de la bebida seleccionada.
  Retorno: no retorna ningún valor.
  Cuándo y efecto: updateDrink la llama primero; habilita, deshabilita y, si hace falta,
  cambia el radio marcado.

  "Sin leche" es un radio real porque la ausencia también debe elegirse, resumirse y tener
  precio explícito. Un grupo sin ningún radio marcado sería un estado incompleto, no una forma
  clara de pedir una bebida sin leche. `disabled` impide usar opciones incompatibles y comunica
  ese estado al navegador y a las tecnologías de asistencia; Bootstrap atenúa automáticamente
  sus controles deshabilitados.

  Espresso fuerza "none" y bloquea las demás leches. Americano permite todas. Latte,
  capuchino y moca bloquean "none" y seleccionan leche entera si esa era la opción marcada.
  Las condiciones directas mantienen visible la regla de negocio en este tutorial básico.
*/
function updateMilkOptions(drinkKey) {
  var milkInputs = form.querySelectorAll('input[name="milk"]');
  var noMilkInput = form.querySelector('input[name="milk"][value="none"]');
  var wholeMilkInput = form.querySelector('input[name="milk"][value="whole"]');

  milkInputs.forEach(function (input) {
    input.disabled = drinkKey === "espresso" && input.value !== "none";
  });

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

/*
  FUNCIÓN: getInputVisibleText
  Propósito: leer desde HTML el nombre visible asociado a un input.
  Parámetros: `input`, el elemento radio o checkbox cuyo texto necesitamos.
  Retorno: un string limpio, por ejemplo "Latte" o "Leche de avena".
  Cuándo y efecto: resúmenes y tablas la llaman; solo lee el DOM.

  `parentElement` obtiene el elemento padre. En este HTML, cada input está dentro de
  su label. `textContent` lee todo el texto de ese label, incluido el espacio que hay
  alrededor del input. `trim()` elimina espacios y saltos de línea de los extremos.
  Así HTML es la única fuente de verdad para los nombres visibles.
*/
function getInputVisibleText(input) {
  return input.parentElement.textContent.trim();
}

/*
  FUNCIÓN: getSelectedExtras
  Propósito: reunir los inputs de todos los extras marcados.
  Parámetros: ninguno.
  Retorno: un array de elementos input; puede estar vacío.
  Cuándo y efecto: updateDrink la llama al actualizar; lee el DOM y crea un array,
  pero no modifica la página.
  Conceptos nuevos: array, NodeList, `.checked` mediante `:checked`, forEach y push.

  `[]` crea un array vacío. El selector encuentra inputs cuyo name es "extra" y cuyo
  estado booleano `.checked` es true. Aunque aquí se filtra con `:checked`, ese estado
  también podría leerse directamente como `input.checked`.
*/
function getSelectedExtras() {
  var selectedExtras = [];
  var checkedExtras = form.querySelectorAll('input[name="extra"]:checked');

  /*
    CALLBACK ANÓNIMA DE checkedExtras.forEach
    Propósito: añadir al array cada input marcado.
    Parámetros: `input`, elemento DOM actual entregado por forEach.
    Retorno: no retorna ningún valor útil.
    Cuándo y efecto: forEach la llama una vez por nodo del NodeList; modifica el array.
    Conceptos nuevos: callback anónima, `.forEach` y `.push`.

    Un callback es una función entregada a otra función para que esta la llame. Es
    anónima porque no tiene nombre propio. `.push(valor)` añade al final del array.
  */
  checkedExtras.forEach(function (input) {
    selectedExtras.push(input);
  });

  return selectedExtras;
}

/*
  FUNCIÓN: calculateTotal
  Propósito: sumar el precio base y todos los recargos elegidos.
  Parámetros: `drinkKey`, `sizeKey` y `milkKey` son strings usados como claves;
  `extraKeys` es un array de claves de extras.
  Retorno: un number con el total sin formatear.
  Cuándo y efecto: updateDrink la llama tras leer el formulario; no modifica el DOM.
  Conceptos nuevos: acumulador, corchetes dinámicos, suma y recorrido de un array.

  Cuando ambos valores son numbers, `+` suma. `total = total + ...` reasigna total con
  su valor anterior más un recargo. La misma sintaxis `+` concatena si hay strings;
  el tipo de los valores determina cuál de los dos comportamientos se produce.
*/
function calculateTotal(drinkKey, sizeKey, milkKey, extraKeys) {
  var drinkPrice = drinkPrices[drinkKey];
  var sizePrice = sizePrices[sizeKey];
  var milkPrice = milkPrices[milkKey];
  var total = drinkPrice + sizePrice + milkPrice;

  /*
    CALLBACK ANÓNIMA DE extraKeys.forEach
    Propósito: incorporar al acumulador el precio de un extra.
    Parámetros: `extraKey`, string actual entregado por forEach.
    Retorno: no retorna; la función exterior devolverá el total al terminar.
    Cuándo y efecto: se llama una vez por extra y reasigna `total`.
    Conceptos nuevos: cierre sobre la variable total y acceso dinámico a propiedades.
  */
  extraKeys.forEach(function (extraKey) {
    var extraPrice = extraPrices[extraKey];
    total = total + extraPrice;
  });

  return total;
}

/*
  FUNCIÓN: updateCup
  Propósito: cambiar las clases CSS que dibujan la taza elegida.
  Parámetros: claves de bebida, tamaño y leche, más el array de extras.
  Retorno: no retorna ningún valor.
  Cuándo y efecto: updateDrink la llama; modifica clases de `cup` y `creamLayer`.
  Conceptos nuevos: className, indexOf, comparaciones y classList.toggle.

  `+` concatena aquí strings separados por espacios para formar clases CSS.
  `.indexOf(valor)` devuelve su posición o -1 si no existe. `!==` significa «no es
  estrictamente igual»: compara valor y tipo. `===` significa igualdad estricta.
  `.className = classes` reemplaza todas las clases. `.classList.toggle(clase,
  boolean)` añade la clase si el boolean es true y la quita si es false. `d-none` es
  una utilidad de Bootstrap que aplica display: none. No aparece
  el operador `!` en este archivo; normalmente invierte un boolean (`!true` es false).
*/
function updateCup(drinkKey, sizeKey, milkKey, extraKeys) {
  var classes = "cup " + sizeKey + " " + drinkKey;

  // Sin leche no es un ingrediente visual; por eso value="none" no se convierte en clase CSS.
  if (milkKey !== "none") classes = classes + " " + milkKey;

  if (extraKeys.indexOf("extraShot") !== -1) classes = classes + " extra-shot";
  if (extraKeys.indexOf("vanilla") !== -1) classes = classes + " vanilla";
  if (extraKeys.indexOf("caramel") !== -1) classes = classes + " caramel";

  cup.className = classes;
  creamLayer.classList.toggle("d-none", extraKeys.indexOf("whippedCream") === -1);
}

/*
  FUNCIÓN: updateSummary
  Propósito: construir y mostrar el resumen textual de la selección.
  Parámetros: los inputs elegidos de bebida, tamaño y leche, más el array de inputs
  de extras marcados. Sus values sirven para decisiones y sus labels para los textos.
  Retorno: no retorna ningún valor.
  Cuándo y efecto: updateDrink la llama; modifica tres textos del DOM.
  Conceptos nuevos: textContent, `||`, length, ternario, join y toLowerCase.

  `.textContent` lee o reemplaza texto sin interpretarlo como HTML. `.toLowerCase()`
  devuelve el string en minúsculas. `===` compara estrictamente. `||` significa «o»:
  la condición se cumple si cualquiera de sus lados es true. `.length` indica cuántos
  elementos contiene un array. `condición ? A : B` es el operador ternario: elige A
  si la condición es true y B si es false. `.join(", ")` une strings con separadores.
*/
function updateSummary(drinkInput, sizeInput, milkInput, extraInputs) {
  var selectedDrinkName = getInputVisibleText(drinkInput);
  var selectedSizeName = getInputVisibleText(sizeInput);
  var selectedMilkName = getInputVisibleText(milkInput);
  drinkName.textContent = selectedDrinkName + " " + selectedSizeName.toLowerCase();

  if (milkInput.value === "none") {
    milkSummary.textContent = selectedMilkName;
  } else {
    milkSummary.textContent = "Preparado con " + selectedMilkName.toLowerCase();
  }

  var selectedExtraTexts = [];

  /*
    CALLBACK ANÓNIMA DE extraInputs.forEach
    Propósito: leer de cada label su texto visible y guardarlo en minúsculas.
    Parámetros: `input`, elemento actual entregado por forEach.
    Retorno: no retorna; añade el texto a `selectedExtraTexts`.
    Cuándo y efecto: se llama una vez por extra; no modifica todavía el DOM.
    Conceptos nuevos: reutilización de getInputVisibleText y push.
  */
  extraInputs.forEach(function (input) {
    var selectedExtraText = getInputVisibleText(input);
    selectedExtraTexts.push(selectedExtraText.toLowerCase());
  });
  extrasSummary.textContent = selectedExtraTexts.length === 0 ? "Sin extras" : "Extras: " + selectedExtraTexts.join(", ");
}

/*
  FUNCIÓN: updateDrink
  Propósito: coordinar una actualización completa de bebida, resumen y precio.
  Parámetros: ninguno; obtiene el estado directamente del formulario.
  Retorno: no retorna ningún valor.
  Cuándo y efecto: se llama al cargar, al cambiar opciones y tras reiniciar; lee el
  formulario, calcula y luego modifica el DOM mediante otras funciones.
  Conceptos nuevos: composición: guardar retornos y pasarlos como argumentos.
*/
function updateDrink() {
  var drinkInput = getSelectedInput("drink");
  // Esta llamada puede corregir la selección, así que milkInput debe obtenerse después.
  updateMilkOptions(drinkInput.value);
  var sizeInput = getSelectedInput("size");
  var milkInput = getSelectedInput("milk");
  var extraInputs = getSelectedExtras();
  var drinkKey = drinkInput.value;
  var sizeKey = sizeInput.value;
  var milkKey = milkInput.value;
  var extraKeys = [];

  /*
    CALLBACK ANÓNIMA DE extraInputs.forEach
    Propósito: guardar el value de cada extra para cálculos y clases CSS.
    Parámetros: `input`, elemento actual entregado por forEach.
    Retorno: no retorna; añade un string a `extraKeys`.
    Cuándo y efecto: se llama una vez por extra marcado y modifica el array local.

    Conservamos los inputs en `extraInputs` para leer sus textos visibles y extraemos
    sus values en este array sencillo para reutilizar el cálculo y la taza.
  */
  extraInputs.forEach(function (input) {
    extraKeys.push(input.value);
  });
  var total = calculateTotal(drinkKey, sizeKey, milkKey, extraKeys);

  updateCup(drinkKey, sizeKey, milkKey, extraKeys);
  updateSummary(drinkInput, sizeInput, milkInput, extraInputs);
  // `.format(total)` devuelve un string; `+` concatena después " USD".
  totalPrice.textContent = usdFormatter.format(total) + " USD";
}

/*
  FUNCIÓN: fillPriceTable
  Propósito: crear las filas de una tabla con nombres de HTML y precios de JavaScript.
  Parámetros: `bodyId`, id del tbody; `inputSelector`, selector de los inputs del
  grupo; `prices`, objeto que relaciona cada value con su precio.
  Retorno: no retorna ningún valor.
  Cuándo y efecto: fillAllPriceTables la llama cuatro veces; crea e inserta nodos DOM.
  Conceptos nuevos: querySelectorAll, createElement, appendChild y limpieza.

  Los inputs determinan los nombres y el orden de las filas. `input.value` permite
  buscar el precio correspondiente sin duplicar los nombres. `document.createElement`
  crea un elemento DOM en memoria, pero aún no aparece en el árbol visible.
  `.appendChild(hijo)` lo inserta como último hijo. Vaciar `.textContent` elimina las
  filas anteriores y evita duplicados si la función vuelve a ejecutarse.
*/
function fillPriceTable(bodyId, inputSelector, prices) {
  var tableBody = document.getElementById(bodyId);
  var inputs = form.querySelectorAll(inputSelector);
  tableBody.textContent = "";

  /*
    CALLBACK ANÓNIMA DE inputs.forEach
    Propósito: construir e insertar una fila para un input del grupo.
    Parámetros: `input`, elemento actual entregado por forEach.
    Retorno: no retorna ningún valor.
    Cuándo y efecto: se llama una vez por input; crea celdas y cambia la tabla DOM.
    Conceptos nuevos: nodos creados en memoria y relación padre-hijo.
  */
  inputs.forEach(function (input) {
    var row = document.createElement("tr");
    var nameCell = document.createElement("td");
    var priceCell = document.createElement("td");
    var visibleName = getInputVisibleText(input);
    var numericPrice = prices[input.value];
    nameCell.textContent = visibleName;
    priceCell.textContent = usdFormatter.format(numericPrice) + " USD";
    row.appendChild(nameCell);
    row.appendChild(priceCell);
    tableBody.appendChild(row);
  });
}

/*
  FUNCIÓN: fillAllPriceTables
  Propósito: coordinar el llenado de las cuatro tablas de precios.
  Parámetros: ninguno.
  Retorno: no retorna ningún valor.
  Cuándo y efecto: se llama una vez al final; fillPriceTable modifica cada tbody.
  Conceptos nuevos: reutilización de una función con argumentos diferentes.
*/
function fillAllPriceTables() {
  fillPriceTable("drink-prices", 'input[name="drink"]', drinkPrices);
  fillPriceTable("size-prices", 'input[name="size"]', sizePrices);
  fillPriceTable("milk-prices", 'input[name="milk"]', milkPrices);
  fillPriceTable("extra-prices", 'input[name="extra"]', extraPrices);
}

/*
  CALLBACK ANÓNIMA DE optionInputs.forEach
  Propósito: registrar la misma reacción en cada input del formulario.
  Parámetros: `input`, elemento DOM actual entregado por forEach.
  Retorno: no retorna ningún valor.
  Cuándo y efecto: se llama ahora una vez por input y registra un listener.
  Conceptos nuevos: forEach y addEventListener.

  `.addEventListener("change", updateDrink)` registra un «escuchador»: cuando cambie
  ese input, el navegador llamará a updateDrink. Se pasa la función SIN paréntesis;
  `updateDrink()` la ejecutaría inmediatamente en vez de reservarla para el evento.
*/
optionInputs.forEach(function (input) {
  input.addEventListener("change", updateDrink);
});

/*
  CALLBACK ANÓNIMA DEL EVENTO click
  Propósito: reiniciar el formulario y sincronizar toda la vista.
  Parámetros: ninguno declarado; el navegador podría proporcionar un objeto evento,
  pero esta función no necesita usarlo.
  Retorno: no retorna ningún valor.
  Cuándo y efecto: el navegador la llama al hacer clic en resetButton; restablece los
  controles y actualiza taza, resumen y total.
  Conceptos nuevos: evento click, addEventListener y form.reset.

  `.reset()` es un método del formulario que restaura los valores definidos en HTML.
  No dispara por sí mismo los eventos change, por eso se llama explícitamente a
  updateDrink justo después.
*/
resetButton.addEventListener("click", function () {
  form.reset();
  updateDrink();
});

// Estas son llamadas de función: los paréntesis hacen que se ejecuten ahora.
fillAllPriceTables();
updateDrink();

/*
  ==========================================================================
  3. FLUJO COMPLETO DEL PROGRAMA
  ==========================================================================

  1. El navegador carga este script y lo procesa de arriba hacia abajo.
  2. JavaScript crea los objetos simples y el formateador `usdFormatter`.
  3. El código busca elementos en el DOM y guarda referencias en variables.
  4. Se definen las funciones; sus cuerpos quedan preparados, todavía sin ejecutarse.
  5. forEach recorre los inputs y addEventListener registra los eventos futuros.
  6. Se registra también el callback del botón de reinicio.
  7. fillAllPriceTables() toma nombres y orden de HTML, y precios de JavaScript.
  8. updateDrink() realiza el render inicial, es decir, muestra el primer estado.
  9. La persona interactúa con un control y el navegador detecta el evento change.
  10. El evento llama a updateDrink.
  11. updateDrink lee selecciones, calculateTotal calcula y las funciones de vista
      actualizan clases y textContent del DOM. La página cargada cambia sin reescribir
      el HTML del disco ni recargar la página completa.
*/
