/* =============================================================================
 * PROYECTO       : Chat Aduanero
 * ARCHIVO        : conversacion.component.ts
 * COMPONENTE     : Presentación / conversación
 * OBJETIVO       : Mostrar la conversación vacía y sus consultas sugeridas.
 *
 * AUTOR          : Vladmir Molleapasa
 * DESARROLLO     : CLAUDE CODE
 *
 * FECHA CREACIÓN : 2026-12-24
 * ÚLTIMA REVISIÓN: 2026-12-24
 * VERSIÓN        : 0.1.0
 *
 * RESPONSABILIDAD: Recibir al usuario y avisar de la sugerencia que elige. Aquí
 *                  se mostrarán los mensajes cuando exista conversación.
 *
 * ENTRADAS       : sugerencias
 * SALIDAS        : Evento elegida
 * DEPENDENCIAS   : @angular/core; sugerencia.ts
 * RESTRICCIONES  : No contiene mensajes ni simula respuestas
 *
 * HISTORIAL DE MODIFICACIONES
 * -----------------------------------------------------------------------------
 * Fecha       Versión   Autor        Descripción
 * 2026-12-24  0.1.0     Claude Code  Creación inicial del componente.
 * =============================================================================
 */
import { Component, input, output } from '@angular/core';

import type { Sugerencia } from '../sugerencia';

/** Zona central y desplazable del panel. */
@Component({
  selector: 'app-conversacion',
  templateUrl: './conversacion.component.html',
  styleUrl: './conversacion.component.css',
})
export class ConversacionComponent {
  /** Consultas de ejemplo, en el orden en que se muestran. */
  readonly sugerencias = input.required<readonly Sugerencia[]>();
  /** Emite el texto completo de la sugerencia; quien escucha decide su destino. */
  readonly elegida = output<string>();
}
