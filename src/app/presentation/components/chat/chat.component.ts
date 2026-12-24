/* =============================================================================
 * PROYECTO       : Chat Aduanero
 * ARCHIVO        : chat.component.ts
 * COMPONENTE     : Presentación / chat
 * OBJETIVO       : Coordinar el lanzador y el panel de conversación.
 *
 * AUTOR          : Vladmir Molleapasa
 * DESARROLLO     : CLAUDE CODE
 *
 * FECHA CREACIÓN : 2026-12-24
 * ÚLTIMA REVISIÓN: 2026-12-24
 * VERSIÓN        : 0.1.0
 *
 * RESPONSABILIDAD: Mantener el estado visual del panel y el borrador, y llevar el
 *                  foco al lugar adecuado en cada cambio. Es el elemento que
 *                  incorpora la página anfitriona.
 *
 * ENTRADAS       : titulo y sugerencias; acciones del usuario
 * SALIDAS        : Lanzador o panel, nunca más de un panel
 * DEPENDENCIAS   : @angular/core; lanzador, conversacion y editor
 * RESTRICCIONES  : Estado solo en memoria. Sin envío, archivos, red ni
 *                  almacenamiento
 *
 * HISTORIAL DE MODIFICACIONES
 * -----------------------------------------------------------------------------
 * Fecha       Versión   Autor        Descripción
 * 2026-12-24  0.1.0     Claude Code  Creación inicial del componente.
 * =============================================================================
 */
import {
  afterNextRender,
  Component,
  inject,
  Injector,
  input,
  signal,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';

import { ConversacionComponent } from '../conversacion/conversacion.component';
import { EditorComponent } from '../editor/editor.component';
import { LanzadorComponent } from '../lanzador/lanzador.component';
import type { Sugerencia } from '../sugerencia';

/** Cerrado: no hay panel. Minimizado: el panel existe, oculto, con su borrador. */
type EstadoPanel = 'cerrado' | 'abierto' | 'minimizado';

/**
 * Raíz visual del chat.
 *
 * Flujo: lanzador → abrir → panel; el panel se minimiza (conserva el borrador) o se
 * cierra (lo descarta) y en ambos casos vuelve a mostrarse el lanzador.
 *
 * Usa Shadow DOM: los estilos de la página anfitriona no alcanzan al chat ni los del
 * chat a la página. Los componentes hijos se crean dentro de ese mismo límite.
 */
@Component({
  selector: 'app-chat',
  imports: [ConversacionComponent, EditorComponent, LanzadorComponent],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.css',
  encapsulation: ViewEncapsulation.ShadowDom,
})
export class ChatComponent {
  /** Nombre visible del asistente. */
  readonly titulo = input.required<string>();
  /** Consultas de ejemplo que se ofrecen en la conversación vacía. */
  readonly sugerencias = input.required<readonly Sugerencia[]>();

  protected readonly estado = signal<EstadoPanel>('cerrado');
  protected readonly borrador = signal('');

  private readonly editor = viewChild(EditorComponent);
  private readonly lanzador = viewChild(LanzadorComponent);
  private readonly injector = inject(Injector);

  /** Abre el panel o restaura el minimizado, y sitúa el foco en el editor. */
  protected abrir(): void {
    this.estado.set('abierto');
    this.trasMostrar(() => this.editor()?.enfocar());
  }

  /** Oculta el panel sin perder el borrador y devuelve el foco al lanzador. */
  protected minimizar(): void {
    this.estado.set('minimizado');
    this.trasMostrar(() => this.lanzador()?.enfocar());
  }

  /** Elimina el panel y el borrador, y devuelve el foco al lanzador. */
  protected cerrar(): void {
    this.borrador.set('');
    this.estado.set('cerrado');
    this.trasMostrar(() => this.lanzador()?.enfocar());
  }

  /**
   * Esc minimiza, porque es la acción que no pierde texto. Se ignora mientras un
   * método de entrada compone un carácter, ya que ahí Esc cancela la composición.
   */
  protected alPulsarEscape(evento: Event): void {
    if (!(evento as KeyboardEvent).isComposing) this.minimizar();
  }

  /**
   * Copia una sugerencia al editor, sin enviarla. Sustituye el contenido si está
   * vacío o es otra sugerencia intacta; si el usuario escribió algo, la añade debajo.
   */
  protected usarSugerencia(texto: string): void {
    const actual = this.borrador().trim();
    const reemplazable = !actual || this.sugerencias().some((s) => s.texto === actual);
    this.borrador.set(reemplazable ? texto : `${actual}\n\n${texto}`);
    this.trasMostrar(() => this.editor()?.enfocarAlFinal());
  }

  /** Ejecuta la acción cuando Angular ya ha llevado el nuevo estado a la página. */
  private trasMostrar(accion: () => void): void {
    afterNextRender({ write: accion }, { injector: this.injector });
  }
}
