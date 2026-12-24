/* =============================================================================
 * PROYECTO       : Chat Aduanero
 * ARCHIVO        : diagnostico.component.ts
 * COMPONENTE     : Presentación / diagnóstico
 * OBJETIVO       : Mostrar que el entorno de desarrollo arranca correctamente.
 *
 * AUTOR          : Vladmir Molleapasa
 * DESARROLLO     : CLAUDE CODE
 *
 * FECHA CREACIÓN : 2026-12-23
 * ÚLTIMA REVISIÓN: 2026-12-24
 * VERSIÓN        : 0.1.1
 *
 * RESPONSABILIDAD: Confirmar a la vista que Angular compila, arranca y muestra
 *                  un componente de la capa de presentación.
 *
 * ENTRADAS       : Ninguna
 * SALIDAS        : Texto de diagnóstico en la página
 * DEPENDENCIAS   : @angular/core
 * RESTRICCIONES  : Provisional; será sustituido por la interfaz de conversación. No
 *                  realiza consultas ni comunicación con una API
 *
 * HISTORIAL DE MODIFICACIONES
 * -----------------------------------------------------------------------------
 * Fecha       Versión   Autor        Descripción
 * 2026-12-23  0.1.0     Claude Code  Creación inicial del componente.
 * 2026-12-24  0.1.1     Claude Code  Documentación autónoma; sin cambios funcionales.
 * =============================================================================
 */
import { Component } from '@angular/core';

/**
 * Componente raíz de diagnóstico, creado por main.ts. No tiene estado ni eventos.
 *
 * Su selector debe coincidir con el elemento <app-raiz> de index.html, y
 * tests/arranque.test.mjs comprueba el texto exacto de la plantilla.
 */
@Component({
  selector: 'app-raiz',
  template: '<h1>Chat Aduanero — entorno de desarrollo</h1>',
})
export class DiagnosticoComponent {}
