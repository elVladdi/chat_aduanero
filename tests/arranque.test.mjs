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
 * ÚLTIMA REVISIÓN: 2026-12-23
 * VERSIÓN        : 0.1.0
 *
 * TAREA          : CA-001
 * REQUERIMIENTOS : RNF-03, RNF-05, RNF-06
 * EXPERIMENTO    : No aplica
 *
 * ENTRADAS       : Carpeta dist; Chrome o Edge instalado (o variable NAVEGADOR)
 * SALIDAS        : Resultado de node:test
 * DEPENDENCIAS   : Biblioteca estándar de Node.js; servidor-estatico.mjs
 * RESTRICCIONES  : No acredita diseño, integración ni navegador institucional
 *
 * HISTORIAL DE MODIFICACIONES
 * -----------------------------------------------------------------------------
 * Fecha       Versión   Autor        Descripción
 * 2026-12-23  0.1.0     Claude Code  Creación inicial del componente.
 * =============================================================================
 */
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import { promisify } from 'node:util';

import { iniciarServidor } from './servidor-estatico.mjs';

const NAVEGADORES = [
  process.env.NAVEGADOR,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
];

const respuestas = [];
let servidor;
let origen;

before(async () => {
  servidor = await iniciarServidor(0, (estado, ruta) => respuestas.push({ estado, ruta }));
  origen = `http://127.0.0.1:${servidor.address().port}`;
});

after(() => servidor.close());

/** Abre la URL en un navegador sin ventana y devuelve el DOM ya renderizado. */
async function obtenerDom(url) {
  const navegador = NAVEGADORES.find((ruta) => ruta && existsSync(ruta));
  assert.ok(navegador, 'Se requiere Chrome o Edge; indique su ruta en NAVEGADOR');
  const perfil = await mkdtemp(join(tmpdir(), 'chat-aduanero-'));
  try {
    const { stdout } = await promisify(execFile)(
      navegador,
      [
        '--headless',
        '--disable-gpu',
        '--no-first-run',
        // Chrome no admite su aislamiento cuando lo ejecuta root (contenedores).
        ...(process.getuid?.() === 0 ? ['--no-sandbox'] : []),
        `--user-data-dir=${perfil}`,
        // Todo nombre de host falla: la página solo puede usar el servidor local.
        '--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE 127.0.0.1',
        '--virtual-time-budget=5000',
        '--dump-dom',
        url,
      ],
      { timeout: 60_000 },
    );
    return stdout;
  } finally {
    // En Windows el navegador puede tardar en liberar su perfil.
    await rm(perfil, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
  }
}

test('el componente raíz se muestra en el navegador sin red externa', async () => {
  const dom = await obtenerDom(`${origen}/`);
  assert.match(dom, /<app-raiz[^>]*><h1>Chat Aduanero — entorno de desarrollo<\/h1><\/app-raiz>/);
  // Todo recurso solicitado existe en la compilación, incluido algún script.
  assert.ok(respuestas.some(({ ruta }) => ruta.endsWith('.js')));
  assert.deepEqual(respuestas.filter(({ estado }) => estado !== 200), []);
});

test('la compilación incluye los avisos de licencia de terceros', async () => {
  const avisos = await readFile(new URL('../dist/3rdpartylicenses.txt', import.meta.url), 'utf8');
  for (const paquete of ['@angular/core', '@angular/platform-browser', 'rxjs']) {
    assert.ok(avisos.includes(`Package: ${paquete}\n`), `Falta el aviso de ${paquete}`);
  }
});

test('el servidor local no entrega archivos ajenos a la compilación', async () => {
  for (const ruta of ['/inexistente.js', '/..%2fpackage.json']) {
    assert.equal((await fetch(origen + ruta)).status, 404, ruta);
  }
});
