/* =============================================================================
 * PROYECTO       : Chat Aduanero
 * ARCHIVO        : arranque.test.mjs
 * COMPONENTE     : Pruebas de arranque
 * OBJETIVO       : Verificar la compilación en un navegador real sin red externa.
 *
 * AUTOR          : Vladmir Molleapasa
 * DESARROLLO     : CLAUDE CODE
 *
 * FECHA CREACIÓN : 2026-12-23
 * ÚLTIMA REVISIÓN: 2026-12-24
 * VERSIÓN        : 0.3.0
 *
 * RESPONSABILIDAD: Acreditar que la compilación arranca, usa solo recursos
 *                  locales e incluye las licencias de terceros. Se ejecuta con
 *                  npm test, que compila antes, e incorpora panel.test.mjs.
 *
 * ENTRADAS       : Carpeta dist; Chrome o Edge instalado. Las variables opcionales se
 *                  describen en navegador.mjs
 * SALIDAS        : Resultado de node:test, navegador usado y huellas de dist
 * DEPENDENCIAS   : Biblioteca estándar de Node.js; navegador.mjs;
 *                  panel.test.mjs; servidor-estatico.mjs
 * RESTRICCIONES  : No acredita diseño, integración en otro sistema ni otros
 *                  navegadores
 *
 * HISTORIAL DE MODIFICACIONES
 * -----------------------------------------------------------------------------
 * Fecha       Versión   Autor        Descripción
 * 2026-12-23  0.1.0     Claude Code  Creación inicial del componente.
 * 2026-12-23  0.2.0     Claude Code  Identifica navegador y compilación; limita --no-sandbox.
 * 2026-12-24  0.2.1     Claude Code  Documentación autónoma; sin cambios funcionales.
 * 2026-12-24  0.3.0     Claude Code  Comprueba la maqueta; navegador.mjs maneja el navegador.
 * =============================================================================
 */
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import { after, before, test } from 'node:test';

import { abrirNavegador, identificarNavegador, seleccionarNavegador } from './navegador.mjs';
// Registra las pruebas del panel, para que npm test ejecute ambos archivos.
import './panel.test.mjs';
import { iniciarServidor } from './servidor-estatico.mjs';

// Respuestas del servidor local, para comprobar qué recursos pidió la página.
const respuestas = [];
let servidor;
let origen;

before(async () => {
  servidor = await iniciarServidor(0, (estado, ruta) => respuestas.push({ estado, ruta }));
  origen = `http://127.0.0.1:${servidor.address().port}`;
});

after(() => {
  servidor.closeAllConnections();
  servidor.close();
});

test('la maqueta arranca en el navegador sin red externa y con el chat cerrado', async (t) => {
  const navegador = seleccionarNavegador();
  t.diagnostic(`Navegador: ${await identificarNavegador(navegador)}`);
  const pagina = await abrirNavegador(navegador);
  try {
    const chat = "document.querySelector('app-raiz app-chat')?.shadowRoot";
    await pagina.visitar(`${origen}/`, `${chat}?.querySelector('app-lanzador button')`);
    assert.equal(
      await pagina.evaluar(`${chat}.querySelector('app-lanzador button').ariaLabel`),
      'Abrir chat: Asistente de Duda Razonable',
    );
    assert.equal(await pagina.evaluar(`${chat}.querySelector('[role=dialog]')`), null);
    // Incluye los estilos o recursos que rechazaría la política de contenido.
    assert.deepEqual(pagina.errores, []);
  } finally {
    await pagina.cerrar();
  }
  // Todo recurso solicitado existe en la compilación, incluido algún script.
  assert.ok(respuestas.some(({ ruta }) => ruta.endsWith('.js')));
  assert.deepEqual(respuestas.filter(({ estado }) => estado !== 200), []);
});

test('la compilación incluye los avisos de licencia de terceros', async (t) => {
  // Las huellas permiten identificar después qué archivos se probaron. Se busca
  // el nombre de cada paquete; el texto de su licencia no se compara.
  for (const archivo of await readdir(new URL('../dist/', import.meta.url))) {
    const contenido = await readFile(new URL(`../dist/${archivo}`, import.meta.url));
    t.diagnostic(`SHA-256 ${createHash('sha256').update(contenido).digest('hex')} ${archivo}`);
  }
  const avisos = await readFile(new URL('../dist/3rdpartylicenses.txt', import.meta.url), 'utf8');
  for (const paquete of ['@angular/core', '@angular/platform-browser', 'rxjs']) {
    assert.ok(avisos.includes(`Package: ${paquete}\n`), `Falta el aviso de ${paquete}`);
  }
});

test('el servidor local no entrega archivos ajenos a la compilación', async () => {
  // La segunda ruta intenta salir de dist con una barra codificada (%2f).
  for (const ruta of ['/inexistente.js', '/..%2fpackage.json']) {
    assert.equal((await fetch(origen + ruta)).status, 404, ruta);
  }
});
