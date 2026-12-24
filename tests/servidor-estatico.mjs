/* =============================================================================
 * PROYECTO       : Chat Aduanero
 * ARCHIVO        : servidor-estatico.mjs
 * COMPONENTE     : Utilidad de pruebas
 * OBJETIVO       : Servir localmente la compilación de dist sin dependencias.
 *
 * AUTOR          : Vladmir Molleapasa
 * DESARROLLO     : CLAUDE CODE
 *
 * FECHA CREACIÓN : 2026-12-23
 * ÚLTIMA REVISIÓN: 2026-12-24
 * VERSIÓN        : 0.1.2
 *
 * RESPONSABILIDAD: Entregar la compilación tal como se generó, con una política
 *                  que impide cargar recursos externos. Lo usan las pruebas de
 *                  arranque y el comando npm run serve:dist.
 *
 * ENTRADAS       : Carpeta dist; puerto opcional en la variable PORT (4300)
 * SALIDAS        : Servidor HTTP en 127.0.0.1
 * DEPENDENCIAS   : Biblioteca estándar de Node.js
 * RESTRICCIONES  : Solo desarrollo y pruebas, no producción. Supone que dist procede
 *                  de esta compilación: seguiría enlaces simbólicos añadidos
 *
 * HISTORIAL DE MODIFICACIONES
 * -----------------------------------------------------------------------------
 * Fecha       Versión   Autor        Descripción
 * 2026-12-23  0.1.0     Claude Code  Creación inicial del componente.
 * 2026-12-24  0.1.1     Claude Code  Documentación autónoma; sin cambios funcionales.
 * 2026-12-24  0.1.2     Claude Code  Admite los estilos que Angular inserta en la página.
 * =============================================================================
 */
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = fileURLToPath(new URL('../dist', import.meta.url));
const TIPOS = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};
// Content-Security-Policy: el navegador rechaza todo recurso ajeno a este origen, salvo el icono vacío.
// Angular añade el CSS de cada componente en elementos <style>, que default-src bloquearía: se
// admiten estilos en línea, pero no scripts. Un sistema que integre el chat con una política más
// estricta deberá autorizar esos estilos, por ejemplo mediante un nonce.
const POLITICA = "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'";

/**
 * Inicia el servidor en la interfaz local, inaccesible desde otros equipos.
 *
 * Responde 200 con el archivo o 404 si no existe o la ruta no es válida. Quien lo
 * invoca debe cerrarlo con close(). La promesa se rechaza si el puerto está ocupado.
 * @param {number} puerto 0 para que el sistema asigne uno libre.
 * @param {(estado: number, ruta: string) => void} registrar aviso de cada respuesta.
 * @returns {Promise<import('node:http').Server>} servidor ya a la escucha.
 */
export async function iniciarServidor(puerto, registrar = () => {}) {
  const servidor = createServer(async (solicitud, respuesta) => {
    let estado = 200;
    let contenido = '';
    let tipo = 'text/plain; charset=utf-8';
    try {
      // 1. VALIDACIÓN DE RUTA — se rechaza la que, ya resuelta, sale de dist.
      const { pathname } = new URL(solicitud.url ?? '/', 'http://local');
      const relativa = decodeURIComponent(pathname === '/' ? '/index.html' : pathname);
      const archivo = resolve(RAIZ, `.${relativa}`);
      if (!archivo.startsWith(RAIZ + sep)) throw new Error('Ruta no permitida');
      // 2. LECTURA — un archivo inexistente termina también en 404.
      contenido = await readFile(archivo);
      tipo = TIPOS[extname(archivo)] ?? 'application/octet-stream';
    } catch {
      estado = 404;
      contenido = 'No encontrado';
    }
    // 3. RESPUESTA — siempre con la política de contenido restringida.
    respuesta.writeHead(estado, { 'Content-Type': tipo, 'Content-Security-Policy': POLITICA });
    respuesta.end(contenido);
    registrar(estado, solicitud.url ?? '');
  });
  await new Promise((listo, fallo) => {
    servidor.once('error', fallo);
    servidor.listen(puerto, '127.0.0.1', listo);
  });
  return servidor;
}

// Ejecución directa: npm run serve:dist
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const servidor = await iniciarServidor(Number(process.env.PORT ?? 4300));
  console.log(`Compilación disponible en http://127.0.0.1:${servidor.address().port}/`);
}
