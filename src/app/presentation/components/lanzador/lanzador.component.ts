/* =============================================================================
 * PROYECTO       : Chat Aduanero
 * ARCHIVO        : lanzador.component.ts
 * COMPONENTE     : Presentación / lanzador
 * OBJETIVO       : Ofrecer el botón flotante que muestra el chat.
 *
 * AUTOR          : Vladmir Molleapasa
 * DESARROLLO     : CLAUDE CODE
 *
 * FECHA CREACIÓN : 2026-12-24
 * ÚLTIMA REVISIÓN: 2026-12-24
 * VERSIÓN        : 0.1.0
 *
 * RESPONSABILIDAD: Avisar de que el usuario quiere abrir o restaurar el panel.
 *                  Quien lo usa decide qué hacer.
 *
 * ENTRADAS       : titulo; minimizado
 * SALIDAS        : Evento pulsado
 * DEPENDENCIAS   : @angular/core
 * RESTRICCIONES  : No conoce el panel ni guarda estado
 *
 * HISTORIAL DE MODIFICACIONES
 * -----------------------------------------------------------------------------
 * Fecha       Versión   Autor        Descripción
 * 2026-12-24  0.1.0     Claude Code  Creación inicial del componente.
 * =============================================================================
 */
import { Component, type ElementRef, input, output, viewChild } from '@angular/core';

/** Botón flotante; solo está en la página mientras el panel no está visible. */
@Component({
  selector: 'app-lanzador',
  templateUrl: './lanzador.component.html',
  styleUrl: './lanzador.component.css',
})
export class LanzadorComponent {
  /** Nombre del asistente, para identificar el chat ante lectores de pantalla. */
  readonly titulo = input.required<string>();
  /** Indica que hay un panel que restaurar; el botón lo muestra con texto. */
  readonly minimizado = input(false);
  /** Se emite al activar el botón con ratón, toque o teclado. */
  readonly pulsado = output<void>();

  private readonly boton = viewChild.required<ElementRef<HTMLButtonElement>>('boton');

  /** Lleva el foco al botón cuando el panel deja de estar visible. */
  enfocar(): void {
    this.boton().nativeElement.focus();
  }
}
