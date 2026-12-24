/* =============================================================================
 * PROYECTO       : Chat Aduanero
 * ARCHIVO        : sugerencia.ts
 * COMPONENTE     : Presentación / contrato de sugerencias
 * OBJETIVO       : Definir la forma de una consulta sugerida.
 *
 * AUTOR          : Vladmir Molleapasa
 * DESARROLLO     : CLAUDE CODE
 *
 * FECHA CREACIÓN : 2026-12-24
 * ÚLTIMA REVISIÓN: 2026-12-24
 * VERSIÓN        : 0.1.0
 *
 * RESPONSABILIDAD: Compartir un mismo tipo entre la página que aporta las
 *                  sugerencias y los componentes que las muestran.
 *
 * ENTRADAS       : Ninguna
 * SALIDAS        : Tipo Sugerencia
 * DEPENDENCIAS   : Ninguna
 * RESTRICCIONES  : Solo describe datos de interfaz; no contiene lógica
 *
 * HISTORIAL DE MODIFICACIONES
 * -----------------------------------------------------------------------------
 * Fecha       Versión   Autor        Descripción
 * 2026-12-24  0.1.0     Claude Code  Creación inicial del componente.
 * =============================================================================
 */
/** Consulta de ejemplo que el usuario puede copiar al editor. */
export interface Sugerencia {
  /** Texto corto del botón; debe ser distinto en cada sugerencia de la lista. */
  readonly titulo: string;
  /** Consulta completa que se coloca en el editor, todavía sin enviar. */
  readonly texto: string;
}
