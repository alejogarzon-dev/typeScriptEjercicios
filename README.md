# ts-mood

Proyecto de ejemplo en TypeScript con varios programas de consola.

Incluye:
- `cajeroAutomatico.ts` — simulador de cajero bancario.
- `carritoDeCompras.ts` — carrito de compras con productos.
- `digiturno.ts` — sistema de turnos.
- `sistemaReservaDeHotel.ts` — reserva de habitaciones de hotel.
- `ventaDeVoletas.ts` — venta de boletas de estadio.

## Instalación

Instala las dependencias con npm:

```bash
npm install
```

También puedes usar Bun:

```bash
bun install
```

## Ejecución con Bun

Ejecuta cualquiera de los archivos TypeScript directamente con Bun:

```bash
bun run cajeroAutomatico.ts
bun run carritoDeCompras.ts
bun run digiturno.ts
bun run sistemaReservaDeHotel.ts
bun run ventaDeVoletas.ts
```

## Notas

- El proyecto usa TypeScript y dependencias de Node.
- Si prefieres compilar antes de ejecutar, usa:

```bash
npx tsc --noEmit
```

Y si quieres generar archivos `.js`:

```bash
npx tsc
```

Luego ejecuta el archivo generado con Node.
