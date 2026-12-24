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
 * ÚLTIMA REVISIÓN: 2026-12-24
 * VERSIÓN        : 0.2.0
 *
 * RESPONSABILIDAD: Único lugar que conoce todas las capas y las conecta. No
 *                  contiene reglas de negocio ni elementos visuales.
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
 * 2026-12-24  0.1.1     Claude Code  Documentación autónoma; sin cambios funcionales.
 * 2026-12-24  0.2.0     Claude Code  Inicia la maqueta del chat en lugar del diagnóstico.
 * =============================================================================
 */
/**
 * Organización del código en src/app. Las dependencias van siempre hacia domain:
 *
 * - domain: entidades y reglas del chat. No depende de Angular, HTTP ni navegador.
 * - application: casos de uso y puertos, es decir, las interfaces que necesitan.
 * - presentation: componentes de Angular. Usa application y domain.
 * - infrastructure: implementa los puertos (API, configuración, archivos).
 *
 * presentation e infrastructure no se conocen entre sí: este archivo entregará a
 * application las implementaciones concretas. Por ahora solo presentation tiene
 * código; las demás carpetas están reservadas.
 *
 * Flujo: index.html → main.ts → DemoComponent (página de ejemplo) → ChatComponent →
 * lanzador, o panel con conversación y editor. Es una maqueta visual: no envía
 * consultas ni lee archivos.
 *
 * Uso, con Node.js 24.15 o posterior de la rama 24:
 * - npm ci --ignore-scripts: instala las versiones exactas; requiere acceso a npm.
 * - npm start: servidor de desarrollo en http://127.0.0.1:4200/.
 * - npm run build: compila en dist.
 * - npm run serve:dist: sirve dist en http://127.0.0.1:4300/.
 * - npm test: compila y comprueba el resultado en Chrome o Edge.
 *
 * Las opciones de package.json y angular.json se explican en tsconfig.json.
 */
import { bootstrapApplication } from '@angular/platform-browser';

import { DemoComponent } from './app/presentation/demo.component';

// Un fallo de arranque deja la página vacía: se informa en la consola local.
bootstrapApplication(DemoComponent).catch((error: unknown) => console.error(error));
