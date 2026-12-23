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
 * ÚLTIMA REVISIÓN: 2026-12-23
 * VERSIÓN        : 0.1.0
 *
 * TAREA          : CA-001
 * REQUERIMIENTOS : RNF-01, RNF-05
 * EXPERIMENTO    : No aplica
 *
 * ENTRADAS       : Ninguna
 * SALIDAS        : Texto de diagnóstico en la página
 * DEPENDENCIAS   : @angular/core
 * RESTRICCIONES  : Provisional; CA-002 lo sustituye por la maqueta
 *
 * HISTORIAL DE MODIFICACIONES
 * -----------------------------------------------------------------------------
 * Fecha       Versión   Autor        Descripción
 * 2026-12-23  0.1.0     Claude Code  Creación inicial del componente.
 * =============================================================================
 */
import { Component } from '@angular/core';

/** Componente raíz de diagnóstico, creado por main.ts. No tiene estado ni eventos. */
@Component({
  selector: 'app-raiz',
  template: '<h1>Chat Aduanero — entorno de desarrollo</h1>',
})
export class DiagnosticoComponent {}
