# Prepara tu café con React, TypeScript y React-Bootstrap

Esta quinta evolución conserva las reglas, los precios y el aspecto general de `04-bootstrap-typescript`, pero cambia la manipulación manual del DOM por una interfaz declarativa creada con React.

## Requisitos y ejecución

- Node.js 20.19 o posterior
- npm

```bash
npm install
npm run dev
```

Vite mostrará una dirección local. No abras `index.html` directamente: Vite transforma TypeScript y JSX para el navegador.

## Comandos

- `npm run dev`: inicia el servidor de desarrollo.
- `npm run typecheck`: comprueba los tipos sin generar archivos.
- `npm run build`: ejecuta la comprobación de tipos y genera `dist/`.
- `npm run preview`: sirve localmente la compilación de producción.

## Qué cambia al usar React

### Componentes

Un componente es una función que devuelve una parte de la interfaz. `App` coordina la aplicación, `CustomizerForm` presenta los controles, `DrinkPreview` representa la bebida y `PriceReference` muestra los precios. Son pocos componentes porque cada uno tiene una responsabilidad visible; añadir más capas ocultaría la idea principal.

React-Bootstrap aporta componentes reales como `Form.Check`, `Button`, `Card`, `Row`, `Col` y `Table`. Bootstrap se instala con npm y su CSS se importa en `main.tsx`; no se usa CDN.

### Props

Las props son datos que un componente padre entrega a un componente hijo. Por ejemplo, `App` pasa la bebida elegida y `formattedTotal` a `DrinkPreview`. Las interfaces terminadas en `Props` indican con TypeScript qué datos y funciones acepta cada componente. El hijo usa las props, pero no cambia directamente el estado del padre.

### Estado

El estado representa información que puede cambiar mientras se usa la aplicación. `useState` conserva la bebida, el tamaño, la leche y los extras elegidos. Cuando se llama a una función como `setSize`, React guarda el nuevo estado y vuelve a renderizar lo necesario.

No se guarda el total como estado porque puede calcularse a partir de las elecciones actuales. Evitar estado duplicado impide que dos valores relacionados queden desincronizados.

### Renderizado declarativo

En la versión anterior, TypeScript buscaba nodos y cambiaba `textContent` o `className`. En React se describe cómo debe verse la interfaz para el estado actual. Expresiones como `{drinkName}` muestran datos y condiciones como `selectedExtras.includes("whippedCream") && ...` deciden si se renderiza la crema. React sincroniza el DOM.

### Eventos y controles

Los eventos conectan la interacción con el estado. `onChange` reacciona a radios y casillas; `onClick` restablece el pedido. Los controles son controlados: su propiedad `checked` depende del estado y el evento solicita el cambio correspondiente. Así, la interfaz visible siempre refleja los datos de React.

La regla de leche sigue siendo la misma: espresso fuerza «Sin leche», americano permite cualquier opción y las demás bebidas requieren leche. `changeDrink` mantiene el estado válido y `CustomizerForm` deshabilita las opciones incompatibles.

## Recorrido recomendado

1. Abre `src/catalog.ts` para ver tipos, nombres y precios.
2. Sigue el estado y los cálculos en `src/App.tsx`.
3. Observa props y eventos en `src/CustomizerForm.tsx`.
4. Revisa el renderizado condicional y las clases en `src/DrinkPreview.tsx`.
5. Compara esos archivos con `script.ts` de la evolución 04.
