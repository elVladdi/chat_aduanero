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
 * VERSIÓN        : 0.2.0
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
 * 2026-12-23  0.2.0     Claude Code  Identifica navegador y compilación; limita --no-sandbox.
 * =============================================================================
 */
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import { after, before, test } from 'node:test';
import { promisify } from 'node:util';

import { iniciarServidor } from './servidor-estatico.mjs';

const NAVEGADORES = [
  process.env.NAVEGADOR,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
];

const ejecutar = promisify(execFile);
const respuestas = [];
let servidor;
let origen;

before(async () => {
  servidor = await iniciarServidor(0, (estado, ruta) => respuestas.push({ estado, ruta }));
  origen = `http://127.0.0.1:${servidor.address().port}`;
});

after(() => servidor.close());

/** Devuelve la ruta del primer navegador disponible, que es el que se ejecuta. */
function seleccionarNavegador() {
  const navegador = NAVEGADORES.find((ruta) => ruta && existsSync(ruta));
  assert.ok(navegador, 'Se requiere Chrome o Edge; indique su ruta en NAVEGADOR');
  return navegador;
}

/** Devuelve producto y versión del ejecutable, sin su ruta. */
async function identificarNavegador(navegador) {
  // En Windows, --version abre el navegador: se leen los datos del archivo.
  const { stdout } =
    process.platform === 'win32'
      ? await ejecutar(
          'powershell',
          [
            '-NoProfile',
            '-Command',
            '$v = (Get-Item -LiteralPath $env:EJECUTABLE).VersionInfo; "$($v.ProductName) $($v.ProductVersion)"',
          ],
          { env: { ...process.env, EJECUTABLE: navegador } },
        )
      : await ejecutar(navegador, ['--version']);
  return `${stdout.trim()} (${basename(navegador)}, ${process.platform} ${process.arch})`;
}

/** Abre la URL en un navegador sin ventana y devuelve el DOM ya renderizado. */
async function obtenerDom(navegador, url) {
  // 1. PERFIL — temporal y vacío, para no usar datos del usuario.
  const perfil = await mkdtemp(join(tmpdir(), 'chat-aduanero-'));
  try {
    // 2. EJECUCIÓN — carga la página y espera a que Angular la muestre.
    const { stdout } = await ejecutar(
      navegador,
      [
        '--headless',
        '--disable-gpu',
        '--no-first-run',
        // Solo para contenedores aislados sin usuario propio; se habilita a mano.
        ...(process.env.CONTENEDOR_AISLADO === '1' ? ['--no-sandbox'] : []),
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
    // 3. LIMPIEZA — en Windows el navegador puede tardar en liberar su perfil.
    await rm(perfil, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
  }
}

test('el componente raíz se muestra en el navegador sin red externa', async (t) => {
  const navegador = seleccionarNavegador();
  t.diagnostic(`Navegador: ${await identificarNavegador(navegador)}`);
  const dom = await obtenerDom(navegador, `${origen}/`);
  assert.match(dom, /<app-raiz[^>]*><h1>Chat Aduanero — entorno de desarrollo<\/h1><\/app-raiz>/);
  // Todo recurso solicitado existe en la compilación, incluido algún script.
  assert.ok(respuestas.some(({ ruta }) => ruta.endsWith('.js')));
  assert.deepEqual(respuestas.filter(({ estado }) => estado !== 200), []);
});

test('la compilación incluye los avisos de licencia de terceros', async (t) => {
  // Las huellas vinculan el registro de la prueba con los archivos compilados.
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
  for (const ruta of ['/inexistente.js', '/..%2fpackage.json']) {
    assert.equal((await fetch(origen + ruta)).status, 404, ruta);
  }
});
