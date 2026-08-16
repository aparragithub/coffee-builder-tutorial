# Preparador de café moderno

Aplicación independiente que carga un catálogo desde SQLite y calcula presupuestos en memoria. No guarda pedidos.

## Inicio rápido

Requiere una versión de Node.js compatible con Vite 8.

```bash
npm install
mkdir -p data
npm run db:setup
npm run dev
```

La base local queda en `data/coffee.db` y está ignorada por Git. Para usar otra ruta, copia `.env.example` a `.env` y cambia `DATABASE_URL`.

## Comandos

| Comando | Propósito |
|---|---|
| `npm run db:generate` | Genera una migración versionada desde el esquema Drizzle. |
| `npm run db:migrate` | Aplica migraciones pendientes. |
| `npm run db:seed` | Carga o actualiza el catálogo de forma idempotente. |
| `npm run db:setup` | Migra y carga el catálogo. |
| `npm test` | Ejecuta pruebas de dominio y aplicación una vez. |
| `npm run check` | Comprueba Svelte y TypeScript. |
| `npm run build` | Genera la compilación de producción. |

## Stack y decisiones

- **SvelteKit y Svelte 5**: renderizado inicial en servidor y reactividad local con runes.
- **TypeScript estricto**: contratos verificables entre catálogo, dominio e interfaz.
- **Tailwind CSS 4 con Vite**: CSS generado durante la compilación; no depende de Play CDN.
- **SQLite y Drizzle ORM**: almacenamiento local pequeño, consultas tipadas y migraciones explícitas.
- **Vitest**: pruebas rápidas para reglas y precios sin navegador.

## Flujo

```text
SQLite -> repositorio Drizzle -> getCatalog -> +page.server.ts
                                              |
                                              v
                                     página Svelte 5
                                              |
selección del usuario -> calculateQuote -> resumen y taza
```

El servidor accede a SQLite porque la base y sus credenciales pertenecen al entorno confiable. El navegador recibe un catálogo serializable; no abre archivos locales ni ejecuta SQL. El presupuesto permanece en el estado de la página y nunca se persiste.

## Capas y dependencias

1. `domain/` define dinero, catálogo, reglas y cálculo. No conoce SvelteKit, Drizzle ni SQLite.
2. `application/` expone los casos de uso `getCatalog` y `calculateQuote`.
3. `server/database/` adapta SQLite/Drizzle al puerto `CatalogRepository`.
4. `routes/` y `components/` presentan datos y gestionan interacción.

La regla clave es que las dependencias apuntan hacia el dominio. La infraestructura implementa sus contratos; el dominio no importa infraestructura.

## Patrones usados

- **Repository port**: permite que `getCatalog` dependa de una capacidad y no de Drizzle.
- **Use case como función**: hace explícitas las operaciones sin introducir clases vacías.
- **Money**: representa importes como enteros en centavos. Evita errores binarios como `0.1 + 0.2` y rechaza negativos, decimales o enteros inseguros.
- **Strategy conceptual**: `MilkRule` es una unión tipada y una función aplica cada comportamiento. Tres clases no aportarían valor.

No se usaron contenedor de inyección, repositorio genérico, CQRS, API pública, backend separado ni entidades de pedido: aumentarían conceptos sin resolver una necesidad real.

## Dos niveles de validación

La interfaz deshabilita leches incompatibles y corrige la selección al cambiar de bebida. Eso mejora la experiencia, pero un cliente puede manipular controles. Por ello `calculateQuote` vuelve a validar IDs, duplicados y reglas de leche. **La UI orienta; el dominio protege la regla de negocio.**

## Recorrido recomendado

1. `src/lib/domain/types.ts` y `money.ts` — lenguaje del negocio.
2. `src/lib/domain/drink-rules.ts` y `pricing.ts` — reglas y cálculo.
3. `src/lib/application/` — casos de uso.
4. `src/lib/server/database/schema.ts` y `drizzle-catalog-repository.ts` — adaptación de datos.
5. `src/routes/+page.server.ts` — carga en servidor.
6. `src/routes/+page.svelte` y `src/lib/components/` — interfaz reactiva.
7. `src/lib/domain/pricing.spec.ts` — comportamiento esperado ejecutable.

## Modelo de datos

`option_groups` ordena grupos y define radio/checkbox; `options` contiene nombres, centavos, orden, estado inicial y activo; `drink_rules` relaciona cada bebida con su regla de leche. Las claves foráneas están activadas. No existen tablas de pedidos.
