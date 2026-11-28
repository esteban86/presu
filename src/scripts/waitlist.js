// src/scripts/waitlist.js — envío del formulario de waitlist al Worker de
// Cloudflare (dedup por correo + guardado + correo de bienvenida/notificación
// vía Resend, todo del lado del Worker).
// Portado de `index.html` (IIFE de waitlist): `send()` ~L1273-1287. Hace I/O de
// red → sin test unitario aquí (se valida a mano en staging).

import { apiBase } from './api.js';

/**
 * Envía un registro de waitlist al Worker (POST JSON). Callback-style
 * (igual que el `send()` original) para conectarlo directo a los
 * formularios sin reescribir el flujo ok/already/fail.
 *
 * @param {object} payload - body del POST (perfil, correo, nombre, ref, ...).
 * @param {(res: object) => void} ok - nuevo registro: éxito.
 * @param {() => void} fail - error de red o respuesta inesperada.
 * @param {() => void} [already] - el correo ya estaba inscrito. Si se omite, se trata como `ok`.
 */
export function send(payload, ok, fail, already) {
  fetch(apiBase(location.hostname), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
    .then((r) => r.json().catch(() => ({ status: 'error' })))
    .then((res) => {
      if (res && res.status === 'ok') ok(res);
      else if (res && res.status === 'already') {
        if (already) already();
        else ok(res);
      } else if (res && res.status === 'full') {
        alert('¡Se llenaron los 1.000 cupos antes del lanzamiento! 🙌 Te avisamos si abrimos más.');
      } else fail();
    })
    .catch(fail);
}
