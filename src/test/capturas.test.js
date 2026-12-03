/**
 * Las escenas de la portada (#39): fondos hechos con IA con las CAPTURAS REALES de la app compuestas
 * en las pantallas (`public/capturas/escenas/`; ver el comentario de `Galeria.astro`). Van en el hero,
 * en «Te suena» y en la galería «Así se ve Presu».
 *
 * - Cada `<img>` de `/capturas/` tiene `alt` en español, sin cifras, que nombra el aparato y dice
 *   que la pantalla es de Presu con datos de ejemplo; `width` y `height` iguales a los del archivo
 *   (sin saltos al cargar).
 * - Solo la del hero carga de una (`eager`, `fetchpriority="high"`): está arriba del pliegue. Las
 *   demás, perezosas.
 * - Cada archivo de `public/capturas/` se usa en la portada y pesa como mucho 400 KB.
 * - La galería: una escena por pestaña, cada panel con `aria-labelledby` a su pestaña, una sola a la vista.
 * - No queda ningún hueco de captura.
 *
 * Se revisa el HTML CONSTRUIDO. Corre `npm run build` antes.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { parse } from 'parse5';
import { describe, expect, it } from 'vitest';
import { dimensionesWebp } from '../lib/dimensiones-webp.js';

const RAIZ = process.cwd();
const RUTA = join(RAIZ, 'dist', 'index.html');
const CARPETA = join(RAIZ, 'public', 'capturas');
const TOPE_DE_PESO = 400 * 1024;
const CIFRA = /\$\s?\d|\d{1,3}\.\d{3}/;

const atributo = (n, nombre) => n.attrs?.find((a) => a.name === nombre)?.value;
const clases = (n) => (atributo(n, 'class') ?? '').split(/\s+/);
function buscar(n, cumple, salida = []) {
  if (cumple(n)) salida.push(n);
  for (const h of n.childNodes ?? []) buscar(h, cumple, salida);
  if (n.content) buscar(n.content, cumple, salida);
  return salida;
}
function archivos(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.name.startsWith('.') ? [] : e.isDirectory() ? archivos(join(dir, e.name)) : [join(dir, e.name)],
  );
}

function cargar() {
  expect(existsSync(RUTA), 'falta dist/index.html: corre npm run build').toBe(true);
  return parse(readFileSync(RUTA, 'utf8'));
}
const capturasDe = (raiz) =>
  buscar(raiz, (n) => n.nodeName === 'img' && (atributo(n, 'src') ?? '').startsWith('/capturas/'));
const galeriaDe = (doc) => buscar(doc, (n) => atributo(n, 'data-galeria') !== undefined)[0];
const heroDe = (doc) => buscar(doc, (n) => n.nodeName === 'section' && clases(n).includes('hero'))[0];

describe('escenas con las pantallas reales', () => {
  it('cada escena tiene alt en español sin cifras, que dice que la pantalla es de Presu con datos de ejemplo', () => {
    const imgs = capturasDe(cargar());
    expect(imgs.length).toBeGreaterThanOrEqual(6);
    for (const img of imgs) {
      const src = atributo(img, 'src');
      const alt = atributo(img, 'alt') ?? '';
      expect(alt.length, `${src}: alt muy corto`).toBeGreaterThan(40);
      expect(alt, `${src}: alt con cifras`).not.toMatch(CIFRA);
      expect(alt, `${src}: alt sin el aparato`).toMatch(/\b(Mac|iPhone)\b/);
      expect(alt, `${src}: alt sin decir que es Presu con datos de ejemplo`).toMatch(/Presu[^.]*datos de ejemplo/);
    }
  });

  it('width y height iguales a los del archivo; solo la del hero carga de una', () => {
    const doc = cargar();
    const hero = heroDe(doc);
    const delHero = new Set(capturasDe(hero));
    // Desde el golpe (`ElMesEnUnaFrase`) el hero no lleva escena; si vuelve a llevar, es una y carga de una.
    expect(delHero.size, 'el hero con más de una escena').toBeLessThanOrEqual(1);
    for (const img of capturasDe(doc)) {
      const src = atributo(img, 'src');
      const { ancho, alto } = dimensionesWebp(src);
      expect(atributo(img, 'width'), `${src} width`).toBe(String(ancho));
      expect(atributo(img, 'height'), `${src} height`).toBe(String(alto));
      if (delHero.has(img)) {
        expect(atributo(img, 'loading')).toBe('eager');
        expect(atributo(img, 'fetchpriority')).toBe('high');
      } else {
        expect(atributo(img, 'loading'), `${src} sin loading="lazy"`).toBe('lazy');
        expect(atributo(img, 'fetchpriority'), `${src}: solo el hero tiene prioridad`).toBeUndefined();
      }
    }
  });

  it('cada archivo de public/capturas se usa en la portada y pesa ≤ 400 KB', () => {
    expect(existsSync(CARPETA), 'falta public/capturas').toBe(true);
    const todos = archivos(CARPETA).map((f) => `/${relative(join(RAIZ, 'public'), f)}`);
    expect(todos.length).toBeGreaterThan(0);
    const usadas = new Set(capturasDe(cargar()).map((i) => atributo(i, 'src')));
    for (const f of todos) {
      expect(statSync(join(RAIZ, 'public', f)).size, `${f} pesa más de 400 KB`).toBeLessThanOrEqual(TOPE_DE_PESO);
      expect(usadas, `${f} no se usa`).toContain(f);
    }
    for (const f of usadas) expect(todos, `${f} no está en public/`).toContain(f);
  });

  it('la galería: una escena por pestaña, con aria-labelledby, y una sola a la vista', () => {
    const galeria = galeriaDe(cargar());
    expect(galeria, 'falta [data-galeria]').toBeDefined();
    const pestanas = buscar(galeria, (n) => atributo(n, 'role') === 'tab');
    const paneles = buscar(galeria, (n) => atributo(n, 'role') === 'tabpanel');
    expect(pestanas.length).toBe(paneles.length);
    expect(paneles.length).toBeGreaterThanOrEqual(3);
    for (const p of pestanas) expect(paneles.map((x) => atributo(x, 'id'))).toContain(atributo(p, 'aria-controls'));
    for (const panel of paneles) {
      expect(pestanas.map((x) => atributo(x, 'id')), 'panel sin aria-labelledby a su pestaña').toContain(
        atributo(panel, 'aria-labelledby'),
      );
      expect(capturasDe(panel).length, 'panel sin escena').toBe(1);
    }
    expect(pestanas.filter((p) => atributo(p, 'aria-selected') === 'true').length).toBe(1);
    expect(paneles.filter((p) => atributo(p, 'aria-hidden') !== 'true').length).toBe(1);
  });

  it('no queda ningún hueco de captura', () => {
    expect(buscar(cargar(), (n) => clases(n).includes('hueco-captura'))).toEqual([]);
  });
});
