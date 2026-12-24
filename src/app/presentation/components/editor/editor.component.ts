/* =============================================================================
 * PROYECTO       : Chat Aduanero
 * ARCHIVO        : editor.component.ts
 * COMPONENTE     : Presentación / editor
 * OBJETIVO       : Permitir escribir la consulta y mostrar sus acciones.
 *
 * AUTOR          : Vladmir Molleapasa
 * DESARROLLO     : CLAUDE CODE
 *
 * FECHA CREACIÓN : 2026-12-24
 * ÚLTIMA REVISIÓN: 2026-12-24
 * VERSIÓN        : 0.1.0
 *
 * RESPONSABILIDAD: Editar el borrador que conserva el chat y presentar,
 *                  deshabilitados, los controles de archivos y de envío.
 *
 * ENTRADAS       : texto; pulsaciones del usuario
 * SALIDAS        : texto actualizado
 * DEPENDENCIAS   : @angular/core
 * RESTRICCIONES  : No envía, no abre el selector de archivos y no descarga
 *
 * HISTORIAL DE MODIFICACIONES
 * -----------------------------------------------------------------------------
 * Fecha       Versión   Autor        Descripción
 * 2026-12-24  0.1.0     Claude Code  Creación inicial del componente.
 * =============================================================================
 */
import { Component, type ElementRef, model, viewChild } from '@angular/core';

/** Zona inferior del panel: archivos, texto de la consulta y envío. */
@Component({
  selector: 'app-editor',
  templateUrl: './editor.component.html',
  styleUrl: './editor.component.css',
})
export class EditorComponent {
  /** Borrador, enlazado en ambos sentidos con el componente que lo contiene. */
  readonly texto = model.required<string>();

  private readonly area = viewChild.required<ElementRef<HTMLTextAreaElement>>('area');

  /** Lleva el foco al texto y conserva la posición del cursor. */
  enfocar(): void {
    this.area().nativeElement.focus();
  }

  /** Lleva el foco al final del texto, tras copiar en él una sugerencia. */
  enfocarAlFinal(): void {
    const area = this.area().nativeElement;
    area.focus();
    area.setSelectionRange(area.value.length, area.value.length);
    area.scrollTop = area.scrollHeight;
  }
}
