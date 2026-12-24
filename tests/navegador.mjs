/* =============================================================================
 * PROYECTO       : Chat Aduanero
 * ARCHIVO        : navegador.mjs
 * COMPONENTE     : Utilidad de pruebas
 * OBJETIVO       : Abrir la compilación en un navegador real y manejarla.
 *
 * AUTOR          : Vladmir Molleapasa
 * DESARROLLO     : CLAUDE CODE
 *
 * FECHA CREACIÓN : 2026-12-24
 * ÚLTIMA REVISIÓN: 2026-12-24
 * VERSIÓN        : 0.1.0
 *
 * RESPONSABILIDAD: Iniciar Chrome o Edge sin ventana y enviarle teclado, ratón y
 *                  tamaños de pantalla mediante su protocolo de depuración, sin
 *                  instalar herramientas de prueba.
 *
 * ENTRADAS       : Variables opcionales: NAVEGADOR, ruta de otro ejecutable
 *                  compatible; CONTENEDOR_AISLADO=1, desactiva el aislamiento de
 *                  Chrome; CAPTURAS, carpeta existente donde guardar imágenes
 * SALIDAS        : Sesión de navegador; imágenes PNG si se solicitan
 * DEPENDENCIAS   : Biblioteca estándar de Node.js 24
 * RESTRICCIONES  : Solo pruebas. No ejecutar como root ni usar CONTENEDOR_AISLADO
 *                  fuera de un contenedor de pruebas
 *
 * HISTORIAL DE MODIFICACIONES
 * -----------------------------------------------------------------------------
 * Fecha       Versión   Autor        Descripción
 * 2026-12-24  0.1.0     Claude Code  Creación inicial del componente.
 * =============================================================================
 */
import assert from 'node:assert/strict';
import { execFile, spawn } from 'node:child_process';
import { once } from 'node:events';
import { existsSync } from 'node:fs';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import { setTimeout as esperar } from 'node:timers/promises';
import { promisify } from 'node:util';

// Se usa el primero que exista; NAVEGADOR tiene prioridad.
const NAVEGADORES = [
  process.env.NAVEGADOR,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
];
const LIMITE_MS = 30_000;
// Código y texto que el protocolo exige para cada tecla usada en las pruebas.
const TECLAS = {
  Tab: { windowsVirtualKeyCode: 9 },
  Enter: { windowsVirtualKeyCode: 13, text: '\r' },
  Escape: { windowsVirtualKeyCode: 27 },
};

const ejecutar = promisify(execFile);

/** Devuelve la ruta del primer navegador disponible, que es el que se ejecuta. */
export function seleccionarNavegador() {
  const navegador = NAVEGADORES.find((ruta) => ruta && existsSync(ruta));
  assert.ok(navegador, 'Se requiere Chrome o Edge; indique su ruta en NAVEGADOR');
  return navegador;
}

/** Devuelve producto y versión del ejecutable, sin su ruta, que podría ser personal. */
export async function identificarNavegador(navegador) {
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

/** Repite una consulta hasta que devuelve un valor; falla al agotar el límite. */
async function hasta(consulta, descripcion) {
  const fin = Date.now() + LIMITE_MS;
  while (Date.now() < fin) {
    const valor = await consulta();
    if (valor) return valor;
    await esperar(50);
  }
  throw new Error(`Tiempo agotado: ${descripcion}`);
}

/**
 * Inicia un navegador con un perfil vacío y devuelve la sesión que lo maneja.
 *
 * Quien la abre debe llamar a cerrar(). El arreglo errores reúne excepciones y avisos
 * de error de la página, incluidos los recursos que rechaza su política de contenido.
 */
export async function abrirNavegador(navegador) {
  // 1. PERFIL — temporal y vacío, para no usar datos del usuario.
  const perfil = await mkdtemp(join(tmpdir(), 'chat-aduanero-'));
  // 2. EJECUCIÓN — el puerto 0 hace que el navegador elija uno libre y lo anote.
  const proceso = spawn(
    navegador,
    [
      '--headless',
      '--disable-gpu',
      '--no-first-run',
      // Solo para contenedores aislados sin usuario propio; se habilita a mano.
      ...(process.env.CONTENEDOR_AISLADO === '1' ? ['--no-sandbox'] : []),
      `--user-data-dir=${perfil}`,
      '--remote-debugging-port=0',
      // Todo nombre de host falla, salvo el servidor local. No bloquea otras
      // direcciones IP; en la página lo hace la política del servidor.
      '--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE 127.0.0.1',
      'about:blank',
    ],
    { stdio: 'ignore' },
  );
  const terminado = once(proceso, 'exit');
  terminado.catch(() => {});

  let conexion;
  const cerrar = async () => {
    // El cierre ordenado termina también los procesos auxiliares del navegador.
    if (conexion?.readyState === WebSocket.OPEN) {
      conexion.send(JSON.stringify({ id: 0, method: 'Browser.close' }));
    } else {
      proceso.kill();
    }
    await Promise.race([terminado, esperar(10_000, undefined, { ref: false })]);
    if (proceso.exitCode === null) proceso.kill();
    // En Windows el navegador puede tardar en liberar su perfil.
    await rm(perfil, { recursive: true, force: true, maxRetries: 20, retryDelay: 250 });
  };

  try {
    // 3. CONEXIÓN — se localiza la pestaña inicial y se abre su canal de control.
    const puerto = await hasta(async () => {
      const texto = await readFile(join(perfil, 'DevToolsActivePort'), 'utf8').catch(() => '');
      return texto.includes('\n') && texto.split('\n')[0];
    }, 'inicio del navegador');
    const pestana = await hasta(async () => {
      const lista = await (await fetch(`http://127.0.0.1:${puerto}/json/list`)).json();
      return lista.find(({ type }) => type === 'page');
    }, 'pestaña inicial');
    conexion = new WebSocket(pestana.webSocketDebuggerUrl);
    await once(conexion, 'open');
  } catch (error) {
    await cerrar();
    throw error;
  }

  // 4. MENSAJES — cada orden lleva un número y se resuelve con su respuesta.
  const errores = [];
  const pendientes = new Map();
  let numero = 0;
  conexion.addEventListener('message', ({ data }) => {
    const { id, method, params, result, error } = JSON.parse(data);
    if (method === 'Runtime.exceptionThrown') errores.push(params.exceptionDetails.text);
    if (method === 'Log.entryAdded' && params.entry.level === 'error') errores.push(params.entry.text);
    if (method === 'Runtime.consoleAPICalled' && params.type === 'error') {
      errores.push(params.args.map(({ value, description }) => value ?? description).join(' '));
    }
    const orden = pendientes.get(id);
    if (!orden) return;
    pendientes.delete(id);
    if (error) orden.reject(new Error(error.message));
    else orden.resolve(result);
  });
  const ordenar = (method, params = {}) => {
    const orden = Promise.withResolvers();
    pendientes.set(++numero, orden);
    conexion.send(JSON.stringify({ id: numero, method, params }));
    return orden.promise;
  };

  /** Evalúa una expresión en la página y devuelve su valor. */
  const evaluar = async (expression) => {
    const { result, exceptionDetails } = await ordenar('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (exceptionDetails) {
      throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
    }
    return result.value;
  };

  // 5. SESIÓN — operaciones disponibles para las pruebas.
  await Promise.all([ordenar('Page.enable'), ordenar('Runtime.enable'), ordenar('Log.enable')]);
  return {
    errores,
    evaluar,
    cerrar,
    /** Carga una URL y espera a que la expresión indicada sea verdadera. */
    async visitar(url, lista) {
      await ordenar('Page.navigate', { url });
      await hasta(() => evaluar(`location.href === ${JSON.stringify(url)} && Boolean(${lista})`), lista);
    },
    /** Fija el área visible en píxeles CSS. */
    async dimensionar(width, height, deviceScaleFactor = 1) {
      await ordenar('Emulation.setDeviceMetricsOverride', {
        width,
        height,
        deviceScaleFactor,
        mobile: false,
      });
    },
    /** Pulsa una tecla de TECLAS, con Mayús si se indica. */
    async pulsar(key, mayus = false) {
      const datos = { key, code: key, modifiers: mayus ? 8 : 0, ...TECLAS[key] };
      await ordenar('Input.dispatchKeyEvent', { type: datos.text ? 'keyDown' : 'rawKeyDown', ...datos });
      await ordenar('Input.dispatchKeyEvent', { ...datos, type: 'keyUp', text: undefined });
    },
    /** Escribe texto en el elemento con foco. */
    async escribir(text) {
      await ordenar('Input.insertText', { text });
    },
    /** Hace clic con el ratón en un punto del área visible. */
    async clic(x, y) {
      for (const type of ['mousePressed', 'mouseReleased']) {
        await ordenar('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 });
      }
    },
    /** Guarda una imagen PNG en CAPTURAS; sin esa variable no hace nada. */
    async capturar(nombre) {
      if (!process.env.CAPTURAS) return;
      const { data } = await ordenar('Page.captureScreenshot', { format: 'png' });
      await writeFile(join(process.env.CAPTURAS, `${nombre}.png`), Buffer.from(data, 'base64'));
    },
  };
}
