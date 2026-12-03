/**
 * Lo que encontró la crítica de la portada del 2026-12-02 (repo de la app:
 * docs/criticas/presu-io-portada/2026-12-02.md), para que no vuelva.
 *
 * - H-01: ningún texto nombra el Mac y el iPhone sin Windows («en el Mac y en el iPhone»).
 * - H-02: el cuadro 0 de cada animación de los momentos es su estado final: antes de animarse, sin
 *   JavaScript o con «reducir movimiento», ningún momento se ve vacío.
 * - H-03: un solo formulario, igual en el hero y en el cierre: solo el correo, la misma línea de
 *   autorización con el enlace a la política, sin «Persona / Empresa».
 * - H-08: el texto secundario más tenue llega a 4,5:1 sobre el fondo (WCAG AA).
 *
 * Se revisa el HTML CONSTRUIDO. Corre `npm run build` antes.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'parse5';
import { describe, expect, it } from 'vitest';

const RAIZ = process.cwd();
const RUTA = join(RAIZ, 'dist', 'index.html');
const NO_VISIBLE = new Set(['script', 'style', 'template', 'noscript']);
const atributo = (n, nombre) => n.attrs?.find((a) => a.name === nombre)?.value;
const clases = (n) => (atributo(n, 'class') ?? '').split(/\s+/);
const textoDe = (n) =>
  n.nodeName === '#text' ? n.value : NO_VISIBLE.has(n.nodeName) ? '' : (n.childNodes ?? []).map(textoDe).join(' ');
const colapsar = (s) => s.replace(/\s+/g, ' ').trim();
function buscar(n, cumple, salida = []) {
  if (cumple(n)) salida.push(n);
  for (const h of n.childNodes ?? []) buscar(h, cumple, salida);
  return salida;
}
function cargar() {
  expect(existsSync(RUTA), 'falta dist/index.html: corre npm run build').toBe(true);
  const html = readFileSync(RUTA, 'utf8');
  return { html, doc: parse(html) };
}

/** Las @keyframes de un CSS (también minificado): nombre y bloques `[selectores, declaraciones]`. */
export function keyframesDe(css) {
  const salida = [];
  const re = /@keyframes\s+([\w-]+)\s*\{/g;
  let m;
  while ((m = re.exec(css))) {
    let d = 1;
    let j = re.lastIndex;
    for (; j < css.length && d > 0; j++) d += css[j] === '{' ? 1 : css[j] === '}' ? -1 : 0;
    const cuerpo = css.slice(re.lastIndex, j - 1);
    const bloques = [...cuerpo.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((b) => [
      b[1].split(',').map((x) => x.trim()),
      b[2]
        .split(';')
        .map((x) => x.trim().replace(/\s+/g, ' ').replace(/\s*:\s*/, ':'))
        .filter((x) => x && !x.startsWith('animation-timing-function'))
        .sort(),
    ]);
    salida.push({ nombre: m[1], bloques });
  }
  return salida;
}
const esCero = (s) => s === '0%' || s === 'from';
const esCien = (s) => s === '100%' || s === 'to';

describe('crítica de la portada (2026-12-02)', () => {
  it('H-01: nada nombra el Mac y el iPhone sin Windows', () => {
    const { doc } = cargar();
    const bloques = buscar(doc, (n) => ['p', 'li', 'h1', 'h2', 'h3', 'figcaption', 'button'].includes(n.tagName));
    for (const b of bloques) {
      const t = colapsar(textoDe(b));
      if (/\bMac\b/.test(t) && /\biPhone\b/.test(t)) expect(t, `«${t}» nombra Mac e iPhone sin Windows`).toMatch(/Windows/);
      expect(t).not.toMatch(/en el Mac y en el iPhone/i);
    }
  });

  it('H-01: el control del propio test reconoce la frase vieja', () => {
    expect('Tres cosas, en el Mac y en el iPhone.').toMatch(/en el Mac y en el iPhone/i);
  });

  it('H-02: el cuadro 0 de cada animación de los momentos es su estado final', () => {
    const { html } = cargar();
    const css = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('\n');
    const deMomentos = keyframesDe(css).filter((k) => /^(es|m2|m3)-/.test(k.nombre));
    expect(deMomentos.length, 'no encontré las animaciones de los momentos').toBeGreaterThan(20);
    for (const k of deMomentos) {
      const cero = k.bloques.find(([sel]) => sel.some(esCero));
      const cien = k.bloques.find(([sel]) => sel.some(esCien));
      expect(cero, `${k.nombre} sin cuadro 0`).toBeDefined();
      expect(cien, `${k.nombre} sin cuadro final`).toBeDefined();
      expect(cero[1], `${k.nombre}: el cuadro 0 no es el final`).toEqual(cien[1]);
    }
  });

  it('H-02: el control del propio test caza un cuadro 0 vacío', () => {
    const [k] = keyframesDe('@keyframes m3-app{0%{opacity:0}4%,to{opacity:1}}');
    const cero = k.bloques.find(([sel]) => sel.some(esCero));
    const cien = k.bloques.find(([sel]) => sel.some(esCien));
    expect(cero[1]).not.toEqual(cien[1]);
  });

  it('H-03: un solo formulario, igual en el hero y en el cierre', () => {
    const { doc } = cargar();
    const forms = buscar(doc, (n) => n.tagName === 'form');
    expect(forms.length).toBe(2);
    const notas = forms.map((f) => {
      const visibles = buscar(
        f,
        (n) => n.tagName === 'input' && !clases(n).includes('hp') && atributo(n, 'type') !== 'hidden',
      );
      expect(visibles.map((n) => atributo(n, 'type')), `#${atributo(f, 'id')}: solo el correo`).toEqual(['email']);
      expect(buscar(f, (n) => atributo(n, 'name') === 'perfil')).toEqual([]);
      expect(buscar(f, (n) => atributo(n, 'name') === 'botcheck').length, 'sin honeypot').toBe(1);
      const [nota] = buscar(f, (n) => clases(n).includes('capture-note'));
      expect(buscar(nota, (n) => n.tagName === 'a' && atributo(n, 'href') === '/privacidad').length).toBe(1);
      return colapsar(textoDe(nota));
    });
    expect(notas[0]).toBe(notas[1]);
    expect(notas[0]).toMatch(/autorizas el tratamiento de tus datos/);
  });

  it('H-08: el texto secundario más tenue llega a 4,5:1 sobre el fondo', () => {
    const tokens = readFileSync(join(RAIZ, 'src', 'styles', 'tokens', 'colors.css'), 'utf8');
    const oscuro = tokens.slice(tokens.indexOf('[data-theme="dark"]'), tokens.indexOf('[data-theme="light"]'));
    const color = (nombre) => new RegExp(`${nombre}:\\s*(#[0-9A-Fa-f]{6})`).exec(oscuro)[1];
    const lum = (hex) => {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
      const lin = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
      return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
    };
    const contraste = (a, b) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);
    for (const fondo of ['--bg-base', '--surface']) {
      expect(contraste(color('--text-tertiary'), color(fondo)), `--text-tertiary sobre ${fondo}`).toBeGreaterThanOrEqual(4.5);
    }
  });
});
