/* =============================================================================
 * PROYECTO       : Chat Aduanero
 * ARCHIVO        : panel.test.mjs
 * COMPONENTE     : Pruebas del panel de chat
 * OBJETIVO       : Verificar el comportamiento visual del chat en un navegador
 *                  real.
 *
 * AUTOR          : Vladmir Molleapasa
 * DESARROLLO     : CLAUDE CODE
 *
 * FECHA CREACIÓN : 2026-12-24
 * ÚLTIMA REVISIÓN: 2026-12-24
 * VERSIÓN        : 0.1.0
 *
 * RESPONSABILIDAD: Acreditar apertura, minimizado, cierre, foco, teclado,
 *                  borrador, sugerencias, controles deshabilitados, aislamiento
 *                  de estilos y adaptación al tamaño. Se ejecuta desde
 *                  arranque.test.mjs con npm test.
 *
 * ENTRADAS       : Carpeta dist; Chrome o Edge instalado
 * SALIDAS        : Resultado de node:test; capturas si se define CAPTURAS
 * DEPENDENCIAS   : navegador.mjs; servidor-estatico.mjs
 * RESTRICCIONES  : No evalúa la calidad del diseño, lectores de pantalla ni otros
 *                  navegadores. El zoom se representa reduciendo el área visible
 *
 * HISTORIAL DE MODIFICACIONES
 * -----------------------------------------------------------------------------
 * Fecha       Versión   Autor        Descripción
 * 2026-12-24  0.1.0     Claude Code  Creación inicial del componente.
 * =============================================================================
 */
import assert from 'node:assert/strict';
import { after, before, beforeEach, describe, test } from 'node:test';

import { abrirNavegador, seleccionarNavegador } from './navegador.mjs';
import { iniciarServidor } from './servidor-estatico.mjs';

// Expresiones que se evalúan en la página. El chat vive en un Shadow DOM.
const RAIZ = "document.querySelector('app-chat').shadowRoot";
const LANZADOR = `${RAIZ}.querySelector('app-lanzador button')`;
const PANEL = `${RAIZ}.querySelector('[role=dialog]')`;
const AREA = `${RAIZ}.querySelector('textarea')`;
const FOCO = `${RAIZ}.activeElement`;
const boton = (texto) =>
  `[...${RAIZ}.querySelectorAll('button')].find((b) => (b.ariaLabel ?? b.textContent).trim().startsWith('${texto}'))`;

describe('panel de chat', () => {
  const solicitudes = [];
  let servidor;
  let url;
  let pagina;

  before(async () => {
    servidor = await iniciarServidor(0, (_estado, ruta) => solicitudes.push(ruta));
    url = `http://127.0.0.1:${servidor.address().port}/`;
    pagina = await abrirNavegador(seleccionarNavegador());
  });

  after(async () => {
    await pagina?.cerrar();
    servidor.closeAllConnections();
    servidor.close();
  });

  // Cada prueba parte de la página recién cargada, con el chat cerrado.
  beforeEach(async () => {
    pagina.errores.length = 0;
    await pagina.dimensionar(1280, 800);
    await pagina.visitar(url, `document.querySelector('app-chat')?.shadowRoot && ${LANZADOR}`);
  });

  /** Hace clic con el ratón en el centro de un elemento, tras desplazarlo a la vista. */
  async function clicEn(elemento) {
    const { x, y } = await pagina.evaluar(`(() => {
      const e = ${elemento};
      e.scrollIntoView({ block: 'nearest' });
      const r = e.getBoundingClientRect();
      return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
    })()`);
    await pagina.clic(x, y);
  }

  /** Comprueba una condición de la página, con espera breve al refresco de Angular. */
  async function comprobar(expresion, mensaje) {
    const cumple = await pagina.evaluar(`new Promise((listo) => {
      const fin = performance.now() + 2000;
      (function revisar() {
        if (${expresion}) listo(true);
        else if (performance.now() > fin) listo(false);
        else setTimeout(revisar, 20);
      })();
    })`);
    assert.ok(cumple, mensaje);
  }

  test('se abre con el teclado, sitúa el foco en el editor y muestra un solo panel', async () => {
    await pagina.capturar('escritorio-cerrado');
    assert.equal(await pagina.evaluar(`${PANEL} === null`), true);
    // Tab: campo de la página y después lanzador.
    await pagina.pulsar('Tab');
    await pagina.pulsar('Tab');
    await comprobar(`${FOCO} === ${LANZADOR}`, 'Tab debe llegar al lanzador');
    await pagina.pulsar('Enter');
    await comprobar(`${AREA} && ${FOCO} === ${AREA}`, 'El foco debe pasar al editor');
    assert.equal(await pagina.evaluar(`${RAIZ}.querySelectorAll('[role=dialog]').length`), 1);
    assert.equal(await pagina.evaluar(`${LANZADOR} === null`), true);
    const texto = await pagina.evaluar(`${PANEL}.innerText`);
    assert.match(texto, /Asistente de Duda Razonable/);
    assert.match(texto, /Modo maqueta · sin conexión al modelo/);
    await pagina.capturar('escritorio-abierto');
    assert.deepEqual(pagina.errores, []);
  });

  test('Esc minimiza y restaurar conserva el borrador; cerrar lo descarta', async () => {
    await clicEn(LANZADOR);
    await comprobar(`${AREA} && ${FOCO} === ${AREA}`, 'Panel abierto');
    await pagina.escribir('Primera línea');
    await pagina.pulsar('Enter');
    await pagina.escribir('Segunda línea');
    await pagina.pulsar('Escape');
    await comprobar(`${LANZADOR} && ${FOCO} === ${LANZADOR}`, 'El foco vuelve al lanzador');
    assert.equal(await pagina.evaluar(`${PANEL}.checkVisibility()`), false);
    await pagina.capturar('escritorio-minimizado');

    await pagina.pulsar('Enter');
    await comprobar(`${PANEL}.checkVisibility() && ${FOCO} === ${AREA}`, 'Panel restaurado');
    assert.equal(await pagina.evaluar(`${AREA}.value`), 'Primera línea\nSegunda línea');
    assert.equal(await pagina.evaluar(`${RAIZ}.querySelectorAll('[role=dialog]').length`), 1);

    await clicEn(boton('Minimizar chat'));
    await comprobar(`${LANZADOR} && !${PANEL}.checkVisibility()`, 'El botón también minimiza');
    await clicEn(LANZADOR);
    await comprobar(`${PANEL}.checkVisibility()`, 'Panel restaurado de nuevo');

    await clicEn(boton('Cerrar chat y descartar borrador'));
    await comprobar(`!${PANEL} && ${FOCO} === ${LANZADOR}`, 'Panel eliminado');
    await clicEn(LANZADOR);
    await comprobar(`${AREA}?.value === ''`, 'El panel nuevo empieza vacío');
  });

  test('el foco puede volver a la página con el panel abierto', async () => {
    await clicEn(LANZADOR);
    await comprobar(`${AREA} && ${FOCO} === ${AREA}`, 'Panel abierto');
    // Hacia atrás: 4 sugerencias, cerrar, minimizar y campo de la página. Edge y
    // Chrome pueden incluir además la zona desplazable, de ahí el margen.
    let enPagina = false;
    for (let i = 0; i < 9 && !enPagina; i++) {
      await pagina.pulsar('Tab', true);
      enPagina = await pagina.evaluar("document.activeElement.id === 'demo-campo'");
    }
    assert.ok(enPagina, 'Mayús+Tab debe salir del panel');
    await pagina.escribir('texto');
    assert.equal(await pagina.evaluar("document.querySelector('#demo-campo').value"), 'texto');
    // Esc fuera del chat pertenece a la página y no debe cambiar el panel.
    await pagina.pulsar('Escape');
    assert.equal(await pagina.evaluar(`${PANEL}.checkVisibility()`), true);
  });

  test('las sugerencias se copian al editor sin perder lo que escribió el usuario', async () => {
    await clicEn(LANZADOR);
    await comprobar(`${AREA}`, 'Panel abierto');
    assert.equal(await pagina.evaluar(`${RAIZ}.querySelectorAll('li button').length`), 4);
    await clicEn(boton('Contrastar factura con DAM'));
    await comprobar(`${AREA}.value.startsWith('Contraste') && ${FOCO} === ${AREA}`, 'Copiada');
    await pagina.capturar('escritorio-sugerencia');
    // Otra sugerencia reemplaza a la anterior si sigue intacta.
    await clicEn(boton('Identificar documentos'));
    await comprobar(`${AREA}.value.startsWith('Identifique')`, 'Reemplazada');
    // Tras editarla, la siguiente se añade debajo.
    await pagina.escribir(' Añadido.');
    await clicEn(boton('Verificar cobertura'));
    await comprobar(`/^Identifique.* Añadido\\.\\n\\nVerifique/.test(${AREA}.value)`, 'Añadida debajo');
  });

  test('enviar, adjuntar y descargar están deshabilitados y no provocan ninguna acción', async () => {
    await clicEn(LANZADOR);
    await comprobar(`${AREA}`, 'Panel abierto');
    await pagina.escribir('Consulta de prueba');
    const previas = solicitudes.length;
    for (const nombre of ['Adjuntar', 'Descargar', 'Enviar']) {
      assert.equal(await pagina.evaluar(`${boton(nombre)}.disabled`), true, nombre);
      await clicEn(boton(nombre));
    }
    assert.equal(await pagina.evaluar(`${AREA}.value`), 'Consulta de prueba');
    assert.equal(await pagina.evaluar(`${RAIZ}.querySelector('input, form, a')`), null);
    assert.equal(solicitudes.length, previas, 'No debe haber solicitudes al servidor');
    assert.equal(await pagina.evaluar('localStorage.length + sessionStorage.length'), 0);
  });

  test('los estilos de la página no alteran el chat', async () => {
    await clicEn(LANZADOR);
    await comprobar(`${AREA}`, 'Panel abierto');
    const medir = () =>
      pagina.evaluar(`[...${PANEL}.querySelectorAll('*'), ${PANEL}].map((e) => {
        const s = getComputedStyle(e), r = e.getBoundingClientRect();
        return [e.localName, s.color, s.backgroundColor, s.font, s.textTransform, r.width, r.height].join();
      })`);
    const antes = await medir();
    assert.ok(antes.some((e) => e.startsWith('header,rgb(255, 255, 255),rgb(27, 85, 96)')), 'CSS aplicado');
    await pagina.evaluar(`document.body.append(Object.assign(document.createElement('style'), {
      textContent: 'html{font-size:9px} body{color:red;text-transform:uppercase;letter-spacing:4px}'
        + '*{font:30px serif} button,textarea,h2,p,header{background:lime!important;padding:40px!important}',
    }))`);
    assert.deepEqual(await medir(), antes);
  });

  // 640 x 400 equivale al área que deja una ventana de 1280 x 800 con zoom del 200 %;
  // 320 x 200, al 400 %.
  for (const [ancho, alto] of [[1280, 800], [768, 1024], [375, 667], [320, 568], [640, 400], [320, 200]]) {
    test(`todos los controles son accesibles en ${ancho} x ${alto}`, async () => {
      await pagina.dimensionar(ancho, alto);
      await pagina.capturar(`${ancho}x${alto}-cerrado`);
      await clicEn(LANZADOR);
      await comprobar(`${AREA} && ${FOCO} === ${AREA}`, 'Panel abierto');
      await pagina.capturar(`${ancho}x${alto}-abierto`);
      // Cada control, llevado a la vista, debe quedar completo, sin que otro lo tape;
      // el encabezado debe seguir visible después de cualquier desplazamiento.
      const fallos = await pagina.evaluar(`(() => {
        const raiz = ${RAIZ}, fallos = [];
        const visible = (e) => {
          const r = e.getBoundingClientRect();
          return r.left >= 0 && r.top >= 0 && r.right <= innerWidth && r.bottom <= innerHeight
            && e.contains(raiz.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2));
        };
        for (const e of raiz.querySelectorAll('button, textarea')) {
          e.scrollIntoView({ block: 'center' });
          if (e.localName === 'button' && e.scrollWidth > e.clientWidth) fallos.push('texto recortado: ' + e.textContent);
          if (!visible(e)) fallos.push(e.ariaLabel ?? e.textContent.trim());
          for (const b of raiz.querySelectorAll('header button')) if (!visible(b)) fallos.push(b.ariaLabel);
        }
        const p = ${PANEL};
        if (p.scrollWidth > p.clientWidth) fallos.push('desplazamiento horizontal');
        return fallos;
      })()`);
      assert.deepEqual(fallos, []);
    });
  }
});
