/* =============================================================================
 * PROYECTO       : Chat Aduanero
 * ARCHIVO        : main.ts
 * COMPONENTE     : Punto de composición
 * OBJETIVO       : Arrancar la aplicación Angular con su componente raíz.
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
 * ENTRADAS       : Elemento <app-raiz> de index.html
 * SALIDAS        : Aplicación iniciada
 * DEPENDENCIAS   : @angular/platform-browser; presentation
 * RESTRICCIONES  : Sin red, almacenamiento ni lógica de chat
 *
 * HISTORIAL DE MODIFICACIONES
 * -----------------------------------------------------------------------------
 * Fecha       Versión   Autor        Descripción
 * 2026-12-23  0.1.0     Claude Code  Creación inicial del componente.
 * =============================================================================
 */
/**
 * Límite externo de las cuatro capas: aquí se conectarán los adaptadores de
 * infrastructure con los puertos de application. Por ahora solo hay presentation.
 */
import { bootstrapApplication } from '@angular/platform-browser';

import { DiagnosticoComponent } from './app/presentation/diagnostico.component';

// Un fallo de arranque deja la página vacía: se informa en la consola local.
bootstrapApplication(DiagnosticoComponent).catch((error: unknown) => console.error(error));
