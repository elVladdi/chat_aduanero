/* =============================================================================
 * PROYECTO       : Chat Aduanero
 * ARCHIVO        : demo.component.ts
 * COMPONENTE     : Presentación / página de demostración
 * OBJETIVO       : Mostrar el chat dentro de una página anfitriona de ejemplo.
 *
 * AUTOR          : Vladmir Molleapasa
 * DESARROLLO     : CLAUDE CODE
 *
 * FECHA CREACIÓN : 2026-12-24
 * ÚLTIMA REVISIÓN: 2026-12-24
 * VERSIÓN        : 0.1.0
 *
 * RESPONSABILIDAD: Hacer de página anfitriona durante el desarrollo y entregar al
 *                  chat los textos provisionales que, en una integración real,
 *                  aportará cada módulo.
 *
 * ENTRADAS       : Ninguna
 * SALIDAS        : Página local con el chat incorporado
 * DEPENDENCIAS   : @angular/core; chat.component.ts; sugerencia.ts
 * RESTRICCIONES  : No representa un sistema real ni una identidad visual oficial.
 *                  Los textos son ejemplos de interfaz, no reglas de revisión
 *                  documental
 *
 * HISTORIAL DE MODIFICACIONES
 * -----------------------------------------------------------------------------
 * Fecha       Versión   Autor        Descripción
 * 2026-12-24  0.1.0     Claude Code  Creación inicial del componente.
 * =============================================================================
 */
import { Component, ViewEncapsulation } from '@angular/core';

import { ChatComponent } from './components/chat/chat.component';
import type { Sugerencia } from './components/sugerencia';

/**
 * Componente raíz, creado por main.ts en el elemento <app-raiz> de index.html.
 *
 * Es la única pieza que conoce el caso de Duda Razonable: el chat recibe título y
 * sugerencias como entradas, de modo que otro módulo puede usarlo con las suyas.
 * Sus estilos no se encapsulan porque también definen el fondo de la página, igual
 * que haría un anfitrión; el chat queda protegido de ellos por su propio aislamiento.
 */
@Component({
  selector: 'app-raiz',
  imports: [ChatComponent],
  templateUrl: './demo.component.html',
  styleUrl: './demo.component.css',
  encapsulation: ViewEncapsulation.None,
})
export class DemoComponent {
  /** Nombre del asistente que muestra el encabezado del panel. */
  protected readonly titulo = 'Asistente de Duda Razonable';

  /** Consultas de ejemplo; se copian al editor y el usuario puede modificarlas. */
  protected readonly sugerencias: readonly Sugerencia[] = [
    {
      titulo: 'Identificar documentos comerciales',
      texto: 'Identifique los documentos comerciales disponibles y enumere cuáles son.',
    },
    {
      titulo: 'Contrastar factura con DAM',
      texto: 'Contraste los datos de la factura comercial con los de la DAM y señale las diferencias.',
    },
    {
      titulo: 'Revisar documentos comerciales',
      texto: 'Revise los documentos comerciales y resuma la información principal de cada uno.',
    },
    {
      titulo: 'Verificar cobertura documental',
      texto: 'Verifique qué documentos están disponibles y cuáles podrían faltar.',
    },
  ];
}
