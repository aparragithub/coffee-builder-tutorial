# Prepara tu café con Bootstrap y TypeScript

Esta evolución conserva la interfaz de Bootstrap y el comportamiento de `02-bootstrap`, pero cambia el archivo JavaScript por TypeScript. TypeScript permite describir qué tipo de dato espera cada variable, parámetro y elemento del DOM. Vite transforma `script.ts` en código que el navegador puede ejecutar.

## Requisitos

- Node.js 20.19 o posterior
- npm

## Primeros pasos

```bash
npm install
npm run dev
```

Abre la dirección local que muestre Vite. Al guardar un cambio, Vite actualizará la página durante el desarrollo.

## Comandos

- `npm run dev`: inicia el servidor de desarrollo.
- `npm run typecheck`: comprueba los tipos sin generar archivos.
- `npm run build`: comprueba los tipos y crea la versión de producción en `dist/`.
- `npm run preview`: sirve localmente la versión creada en `dist/`.

## Qué observar

- `type PriceMap = Record<string, number>` indica que cada clave de precio contiene un número.
- `querySelector<HTMLInputElement>` comunica el tipo concreto de elemento buscado.
- Los parámetros y retornos de las funciones están tipados.
- `strict: true` activa comprobaciones que ayudan a detectar errores antes de abrir la página.
- El HTML carga `script.ts` como módulo. Vite se encarga de transformarlo; no se abre `index.html` directamente desde el sistema de archivos.

Bootstrap continúa cargándose desde su CDN porque esta evolución se centra en TypeScript y Vite, no en cambiar la estrategia de estilos.
