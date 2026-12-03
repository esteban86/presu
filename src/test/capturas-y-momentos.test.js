/**
 * Los momentos animados y las capturas reales dicen las MISMAS cifras (#39, revisión final).
 *
 * `src/data/capturas-cifras.json` guarda lo que se lee en las capturas reales de la app, las que van
 * compuestas en las escenas de `public/capturas/escenas/` (cómo se
 * leyó, en su campo `_como`). `src/data/momentos.json` lo escribe `scripts/actualizar-datos-de-la-demo.mjs`
 * con el código de la app sobre la misma base. Si una captura se vuelve a tomar con otra demo, o el
 * generador cambia su cálculo, esta prueba lo dice antes de que la página muestre dos cifras.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { formatCOPCompact } from '../lib/format.js';

const leer = (f) => JSON.parse(readFileSync(join(process.cwd(), 'src', 'data', f), 'utf8'));
const momentos = leer('momentos.json');
const cifras = leer('cifras-de-la-demo.json');
const capturas = leer('capturas-cifras.json');

describe('los momentos dicen lo mismo que las capturas', () => {
  it('«Lo que viene»: los cuatro pagos, con su día y su monto', () => {
    expect(momentos.loQueViene.map((p) => ({ nombre: p.nombre, dia: Number(p.fecha.slice(8, 10)), monto: p.monto }))).toEqual(
      capturas['celular-lo-que-viene'],
    );
  });

  it('«Te dice cómo vas»: lo que te queda, el tope y lo gastado con tope', () => {
    const c = capturas['escritorio-inicio'];
    expect(momentos.ritmo.tope - momentos.ritmo.gastado).toBe(c.teQuedan);
    expect(momentos.ritmo.tope).toBe(c.tope);
    expect(momentos.ritmo.gastado).toBe(c.gastadoConTope);
  });

  it('«Entra solo»: el total del mes es el que el Inicio del celular dice en compacto', () => {
    expect(formatCOPCompact(cifras.gastos)).toBe(capturas['celular-inicio'].enTodoElMesCompacto);
  });
});
