#!/usr/bin/env node
/**
 * Escribe los dos archivos de datos de la portada en UN paso, desde la base de demostración de la
 * app, para que nunca queden de dos versiones distintas de la demo:
 *
 * - `src/data/cifras-de-la-demo.json`: lo escribe el exportador de la app
 *   (`scripts/exportar-cifras-de-la-demo.mjs`), con el mismo `--mes` y `--hoy`.
 * - `src/data/momentos.json`: lo que muestran los tres momentos animados de la portada.
 *   · `llega`, `hoyAntes`, `ayer`: «Entra solo» (un gasto de hoy con la Tarjeta Cóndor y la lista).
 *   · `ritmo`: «Te dice cómo vas». El veredicto lo arma `buildVerdict` del ESCRITORIO
 *     (`src/lib/verdict.ts` de la app), con el ritmo de `computeBudgetPace` del núcleo sobre los
 *     gastos diarios de las categorías con tope (este mes hasta hoy y los meses de historia).
 *   · `loQueViene`: «Lo que viene». Los pagos fijos estimados que el celular deja entrar, con el
 *     detector y el monto de la app (`leerSeriesDeLaBase`, `precioQueSeProyecta`) sobre la base
 *     sembrada, en su próxima fecha después de hoy, corrida al día hábil anterior
 *     (`correrAlHabil(…, "antes")`). Sin tarjetas: la demo no tiene extractos de tarjeta.
 *
 * Todo es sintético: no abre ninguna base de verdad ni sale a la red.
 *
 * Antes, en el repo de la app:  npm run build --workspace @presu/core
 * Uso (desde la raíz de este repo):
 *   node scripts/actualizar-datos-de-la-demo.mjs --app /ruta/a/Gastos_Personales [--mes 2026-11] [--hoy 2026-11-27]
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const WEB = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const arg = (nombre, defecto) => {
  const i = process.argv.indexOf(nombre);
  return i >= 0 ? process.argv[i + 1] : defecto;
};
const app = arg('--app');
const mes = arg('--mes', '2026-11');
const hoy = arg('--hoy', '2026-11-27');
if (!app || !/^\d{4}-\d{2}$/.test(mes) || !hoy.startsWith(`${mes}-`)) {
  console.error('Uso: node scripts/actualizar-datos-de-la-demo.mjs --app <repo de la app> [--mes AAAA-MM] [--hoy AAAA-MM-DD]');
  process.exit(2);
}
const APP = resolve(app);

// 1 · Las cifras, con el exportador de la app.
const SALIDA_CIFRAS = join(WEB, 'src', 'data', 'cifras-de-la-demo.json');
execFileSync(
  process.execPath,
  [join(APP, 'scripts', 'exportar-cifras-de-la-demo.mjs'), '--mes', mes, '--hoy', hoy, '--salida', SALIDA_CIFRAS],
  { cwd: APP, stdio: 'inherit' },
);
const cifras = JSON.parse(readFileSync(SALIDA_CIFRAS, 'utf8'));

/** Lo mínimo de `SqliteAdapter` sobre sql.js, como el exportador de la app. */
function adaptador(db) {
  const conParametros = (stmt, params) => {
    if (params.length) stmt.bind(params);
    return stmt;
  };
  return {
    prepare(sql) {
      return {
        run(...params) {
          const stmt = db.prepare(sql);
          try {
            stmt.run(params);
          } finally {
            stmt.free();
          }
          const id = db.exec('SELECT last_insert_rowid() AS id');
          return { changes: db.getRowsModified(), lastInsertRowid: id.length ? Number(id[0].values[0][0]) : 0 };
        },
        get(...params) {
          const stmt = conParametros(db.prepare(sql), params);
          try {
            return stmt.step() ? stmt.getAsObject() : undefined;
          } finally {
            stmt.free();
          }
        },
        all(...params) {
          const stmt = conParametros(db.prepare(sql), params);
          const filas = [];
          try {
            while (stmt.step()) filas.push(stmt.getAsObject());
          } finally {
            stmt.free();
          }
          return filas;
        },
      };
    },
    exec(sql) {
      db.exec(sql);
    },
    transaction(fn) {
      return (...args) => {
        db.exec('BEGIN');
        try {
          const r = fn(...args);
          db.exec('COMMIT');
          return r;
        } catch (e) {
          db.exec('ROLLBACK');
          throw e;
        }
      };
    },
  };
}

// 2 · La misma base, en memoria.
const require = createRequire(import.meta.url);
const nucleo = require(join(APP, 'packages', 'core', 'dist', 'index.js'));
const { baseDeDemostracion } = require(join(APP, 'packages', 'core', 'dist', 'demo', 'index.js'));
const base = baseDeDemostracion(mes, hoy);
const categoria = new Map(base.categorias.map((c) => [c.id, c]));
const cuenta = new Map(base.cuentas.map((c) => [c.id, c]));
const fila = (m) => ({
  id: m.id,
  fecha: m.fecha,
  comercio: m.comercio,
  categoria: categoria.get(m.categoria).nombre,
  color: categoria.get(m.categoria).color,
  cuenta: cuenta.get(m.cuenta).nombre,
  tipoDeCuenta: cuenta.get(m.cuenta).tipo,
  banco: cuenta.get(m.cuenta).banco,
  monto: m.monto,
});
const esGasto = (m) => m.tipo === 'debit' && (m.clase === 'real_expense' || m.clase === 'financial_cost');
const delDia = (f) => base.movimientos.filter((m) => m.fecha === f && m.clase === 'real_expense').sort((a, b) => b.id - a.id);

// 3 · «Entra solo». La escena pasa el último día con un gasto de Banco Andino hasta `hoy`: si la
// demo no tiene movimientos el día de `hoy`, la escena es del día anterior que sí tiene (el aviso
// tiene que ser un movimiento que está en la base, o el total del mes dejaría de ser el de las cifras).
const deAndino = (m) => cuenta.get(m.cuenta).banco === 'Banco Andino';
const diaDeLaEscena = [...new Set(base.movimientos.filter((m) => m.clase === 'real_expense' && deAndino(m)).map((m) => m.fecha))]
  .filter((f) => f <= hoy)
  .sort()
  .at(-1);
if (!diaDeLaEscena) throw new Error(`la demo no tiene gastos de Banco Andino hasta el ${hoy}`);
const deHoy = delDia(diaDeLaEscena);
const llega =
  deHoy.find((m) => cuenta.get(m.cuenta).nombre === 'Tarjeta Cóndor') ??
  [...deHoy].filter(deAndino).sort((a, b) => b.monto - a.monto)[0];
const anterior = [...new Set(base.movimientos.filter((m) => m.clase === 'real_expense').map((m) => m.fecha))]
  .filter((f) => f < diaDeLaEscena)
  .sort()
  .at(-1);
const ayer = delDia(anterior)
  .filter((m, i, todos) => todos.findIndex((y) => y.categoria === m.categoria) === i)
  .slice(0, 3);

// 4 · «Te dice cómo vas».
const nombreDeCategoria = new Map(base.categorias.map((c) => [c.nombre, c.id]));
const conTope = new Set(cifras.topes.map((t) => nombreDeCategoria.get(t.categoria)));
const [anio, numMes] = mes.split('-').map(Number);
const diasDelMes = new Date(Date.UTC(anio, numMes, 0)).getUTCDate();
const diaDeHoy = Number(hoy.slice(8, 10));
const mesMenos = (n) => {
  const total = anio * 12 + (numMes - 1) - n;
  return `${Math.floor(total / 12)}-${String((total % 12) + 1).padStart(2, '0')}`;
};
function diarios(ym, categorias = conTope) {
  const por = new Map();
  for (const m of base.movimientos) {
    if (!m.fecha.startsWith(`${ym}-`) || !categorias.has(m.categoria)) continue;
    const signo = esGasto(m) ? 1 : m.clase === 'refund' ? -1 : 0;
    if (!signo) continue;
    const d = Number(m.fecha.slice(8, 10));
    por.set(d, (por.get(d) ?? 0) + signo * m.monto);
  }
  return [...por].sort((a, b) => a[0] - b[0]).map(([day, amount]) => ({ day, amount }));
}
const meses = [];
for (let i = 1; i <= 6; i++) {
  const ym = mesMenos(i);
  if (base.movimientos.some((m) => m.fecha.startsWith(`${ym}-`))) meses.push(ym);
}
const actual = diarios(mes);
const limite = cifras.topes.reduce((s, t) => s + t.tope, 0);
const gastadoConTope = cifras.topes.reduce((s, t) => s + t.gastado, 0);
const sumaDiaria = actual.reduce((s, d) => s + d.amount, 0);
if (Math.round(sumaDiaria) !== gastadoConTope)
  throw new Error(`los gastos diarios con tope (${sumaDiaria}) no suman lo de las cifras (${gastadoConTope})`);
const pace = nucleo.computeBudgetPace({
  priorMonths: meses.map((ym) => diarios(ym)),
  actual,
  limit: limite,
  dayOfMonth: diaDeHoy,
  daysInMonth: diasDelMes,
});
// El veredicto del escritorio, tal cual: `src/lib/verdict.ts` con su import del núcleo apuntado al construido.
const fuenteDelVeredicto = readFileSync(join(APP, 'src', 'lib', 'verdict.ts'), 'utf8');
const importDelNucleo = /^import \{([^}]*)\} from "@presu\/core";$/m;
const nombres = fuenteDelVeredicto
  .match(importDelNucleo)[1]
  .split(',')
  .map((s) => s.trim())
  .filter((s) => s && !s.startsWith('type '));
const carpeta = mkdtempSync(join(tmpdir(), 'veredicto-'));
const copia = join(carpeta, 'verdict.ts');
writeFileSync(
  copia,
  fuenteDelVeredicto.replace(
    importDelNucleo,
    `import { createRequire } from "node:module";\nconst { ${nombres.join(', ')} } = createRequire(import.meta.url)(${JSON.stringify(join(APP, 'packages', 'core', 'dist', 'index.js'))});`,
  ),
);
const { buildVerdict } = await import(pathToFileURL(copia).href);
const ingresoUsual = (() => {
  const v = meses
    .map((ym) => base.movimientos.filter((m) => m.fecha.startsWith(`${ym}-`) && m.clase === 'real_income').reduce((s, m) => s + m.monto, 0))
    .sort((a, b) => a - b);
  return v.length ? v[Math.floor(v.length / 2)] : undefined;
})();
const veredicto = buildVerdict({
  income: cifras.ingresos,
  incomeKnown: true,
  expenses: cifras.gastos,
  balance: cifras.balance,
  budgetLimit: limite,
  budgetSpent: gastadoConTope,
  budgetPct: (gastadoConTope / limite) * 100,
  isCurrentMonth: true,
  usualMonthlyIncome: ingresoUsual,
  pace: {
    verdict: pace.verdict,
    expectedByToday: pace.expectedByToday,
    cold: pace.projectionBasis === 'linear',
    mensaje: nucleo.mensajeDelPace(pace, limite),
  },
});
let acumulado = 0;
const porDia = new Map(actual.map((d) => [d.day, d.amount]));
const lleva = [];
for (let d = 1; d <= diaDeHoy; d++) {
  acumulado += porDia.get(d) ?? 0;
  lleva.push(Math.round(acumulado));
}
// Cada dona, con su propio ritmo y la forma canónica del núcleo (`formaDeLaDona`): lo hecho, lo que
// va por encima de donde irías hoy (ámbar) y la muesca de dónde irías hoy.
const donas = cifras.topes.map((t) => {
  const id = nombreDeCategoria.get(t.categoria);
  const sola = new Set([id]);
  const p = nucleo.computeBudgetPace({
    priorMonths: meses.map((ym) => diarios(ym, sola)),
    actual: diarios(mes, sola),
    limit: t.tope,
    dayOfMonth: diaDeHoy,
    daysInMonth: diasDelMes,
  });
  const forma = nucleo.formaDeLaDona(t.gastado, t.tope, nucleo.ritmoParaLaDona(p));
  return {
    categoria: t.categoria,
    color: categoria.get(id).color,
    gastado: t.gastado,
    tope: t.tope,
    pct: Math.round((t.gastado / t.tope) * 100),
    tramos: forma.tramos.map((x) => ({ tipo: x.tipo, desde: Number(x.desde.toFixed(4)), hasta: Number(x.hasta.toFixed(4)) })),
    muesca: forma.muesca == null ? null : Number(forma.muesca.toFixed(4)),
  };
});
const ritmo = {
  dia: diaDeHoy,
  diasDelMes,
  tope: limite,
  gastado: gastadoConTope,
  veredicto: { estado: veredicto.status, tono: veredicto.tone, segmentos: veredicto.segments },
  // Acumulado del día 1 a hoy, y la curva «para cerrar en tu tope» del día 1 al último.
  lleva,
  paraCerrarEnTuTope: pace.expectedCurve.slice(1, diasDelMes + 1).map((n) => Math.round(n)),
  esperadoHoy: Math.round(pace.expectedByToday),
  donas,
};

// 5 · «Lo que viene».
const mesSiguiente = (() => {
  const total = anio * 12 + numMes;
  return `${Math.floor(total / 12)}-${String((total % 12) + 1).padStart(2, '0')}`;
})();
const proxima = (dia) => {
  const enEste = `${mes}-${String(dia).padStart(2, '0')}`;
  const cruda = enEste > hoy ? enEste : `${mesSiguiente}-${String(dia).padStart(2, '0')}`;
  return nucleo.correrAlHabil(cruda, 'antes');
};
/**
 * El día típico de un pago que varía y no trae día del detector, como `diaTipico` del celular
 * (mobile/src/db/dia-del-mes.ts): la mediana de los días de sus cobros si TODOS caen a ±5 días de ella;
 * si no, `null`. Versión corta: no busca el día a los dos lados del cambio de mes (la demo no tiene
 * pagos de fin de mes que varíen).
 */
function diaTipico(fechas) {
  if (fechas.length === 0) return null;
  const dias = fechas.map((f) => Number(f.slice(8, 10))).sort((a, b) => a - b);
  const k = Math.floor(dias.length / 2);
  const dia = dias.length % 2 ? dias[k] : Math.round((dias[k - 1] + dias[k]) / 2);
  return dias.every((d) => Math.abs(d - dia) <= 5) ? dia : null;
}

// Los pagos que se repiten, con el detector de la app sobre la base SEMBRADA (la misma que siembran
// el exportador y los pantallazos): `leerSeriesDeLaBase`, y de cada serie lo que «Lo que viene» del
// celular deja entrar como pago fijo estimado (`estadoEnLaCaja`, mobile/src/db/series.ts): confianza
// alta, o media si su monto varía; mensual o quincenal; todos sus cobros en cuentas de ahorro. Su
// monto es `precioQueSeProyecta(serie)` y su día `diaAncla`, como en `leerPagosFijos`.
const initSqlJs = require(join(APP, 'node_modules', 'sql.js'));
const SQL = await initSqlJs();
const sembrada = adaptador(new SQL.Database());
sembrada.exec('PRAGMA foreign_keys = ON;');
sembrada.exec(readFileSync(join(APP, 'electron', 'database', 'schema.sql'), 'utf-8'));
// Lo que el detector lee y `schema.sql` no trae (lo agregan las migraciones del escritorio y el
// esquema del celular): los comercios canónicos, el uuid de cada fila y la cuarentena de cuentas.
// Con ellos, la siembra pone cada movimiento en su comercio, como en los aparatos.
for (const [tabla, columna, tipo] of [
  ['transactions', 'uuid', 'TEXT'],
  ['transactions', 'canonical_merchant_id', 'INTEGER'],
  ['transactions', 'currency', "TEXT DEFAULT 'COP'"],
  ['accounts', 'pending_confirmation', 'INTEGER DEFAULT 0'],
]) {
  const hay = sembrada.prepare(`PRAGMA table_info(${tabla})`).all().some((c) => c.name === columna);
  if (!hay) sembrada.exec(`ALTER TABLE ${tabla} ADD COLUMN ${columna} ${tipo}`);
}
sembrada.exec(
  'CREATE TABLE IF NOT EXISTS canonical_merchants (id INTEGER PRIMARY KEY AUTOINCREMENT, uuid TEXT, name TEXT NOT NULL, category_id INTEGER, notes TEXT, created_at TEXT)',
);
const demo = require(join(APP, 'packages', 'core', 'dist', 'demo', 'index.js'));
demo.sembrarBaseDeDemostracion(sembrada, demo.baseDeDemostracion(mes, hoy));
// Una columna que el detector nombra y `schema.sql` no tiene (de una migración) entra vacía, con su
// alias resuelto a la tabla; se anota cuál, para que quede a la vista en la salida.
const TABLA_DEL_ALIAS = { t: 'transactions', a: 'accounts', b: 'budgets', cm: 'canonical_merchants', cat: 'categories', c: 'categories', madre: 'categories' };
let leidas;
for (let intento = 0; intento < 20 && !leidas; intento++) {
  try {
    leidas = nucleo.leerSeriesDeLaBase(sembrada);
  } catch (e) {
    const falta = /no such column: (\w+)\.(\w+)/.exec(String(e?.message ?? e));
    const tabla = falta && TABLA_DEL_ALIAS[falta[1]];
    if (!tabla) throw e;
    console.log(`(la base en memoria no tenía ${tabla}.${falta[2]}: entra vacía)`);
    sembrada.exec(`ALTER TABLE ${tabla} ADD COLUMN ${falta[2]}`);
  }
}
if (!leidas) throw new Error('el detector de series no pudo leer la base en memoria');
const { lectura, series } = leidas;
const datos = lectura.datosDelCobro;
const pagos = series
  .filter((x) => x.confianza === 'alta' || (x.confianza === 'media' && x.varia))
  .filter((x) => x.cadencia === 'mensual' || x.cadencia === 'quincenal')
  .filter((x) => x.ids.length > 0 && x.ids.every((id) => datos.get(id)?.tipoDeCuenta === 'bank_account'))
  .map((x) => ({ x, dia: x.diaAncla ?? diaTipico(x.ids.map((id) => datos.get(id)?.fecha).filter(Boolean)) }))
  // Sin día (cobros dispersos en el mes), el celular lo reparte en el mes: no sale con fecha en la lista.
  .filter(({ dia }) => dia != null)
  .map(({ x, dia }) => ({ nombre: x.nombre, fecha: proxima(dia), monto: Math.round(nucleo.precioQueSeProyecta(x)) }));
// Las tarjetas NO van: «Lo que viene» del celular muestra una tarjeta con el mínimo y la fecha que
// trae su EXTRACTO (`lo-que-viene-pure.ts`), y la demo no tiene extractos de tarjeta. Inventarlos
// sería mostrar algo que la app no mostraría con esta base.
const loQueViene = [...pagos].sort((a, b) => a.fecha.localeCompare(b.fecha) || b.monto - a.monto);

const momentos = {
  _origen: `node scripts/actualizar-datos-de-la-demo.mjs --app <repo de la app> --mes ${mes} --hoy ${hoy}: la MISMA base que cifras-de-la-demo.json.`,
  mes,
  hoy,
  diaDeLaEscena,
  llega: fila(llega),
  hoyAntes: deHoy.filter((m) => m.id !== llega.id).map(fila),
  ayer: ayer.map(fila),
  ritmo,
  loQueViene,
  // El golpe del hero: los últimos gastos del mes hasta `hoy`, como llegan (avisos, correos, extractos).
  delMes: base.movimientos
    .filter((m) => m.clase === 'real_expense' && m.fecha <= hoy && m.fecha.startsWith(mes))
    .sort((a, b) => b.fecha.localeCompare(a.fecha) || b.id - a.id)
    .slice(0, 24)
    .map(fila),
};
writeFileSync(join(WEB, 'src', 'data', 'momentos.json'), `${JSON.stringify(momentos, null, 2)}\n`);
console.log(`momentos.json escrito: ${veredicto.status} · ${loQueViene.length} pagos por venir`);
