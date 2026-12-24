# CA-002 — Respuesta de Desarrollo

Fecha: 2026-12-24 (UTC). Rol: Desarrollo (Claude Code, según el encargo).
Estado: rama publicada. **PR y CI pendientes.** Sin auditar ni fusionar.

- Gobierno leído: 7a6af517eb4a5bc6dd6dc56610f7138e0c291bbc.
- Base: main 3d1ac0b0497283c9cd9889a382c46fb3a8912d20, sin cambios al publicar.
- Rama: dev/CA-002-maqueta-web. **Candidato: 014fdc39b9d55d41d723eaea27faca90b5b8d5ef**, un commit.
- PR: no abierta. El equipo no tiene `gh` ni sesión de GitHub en el navegador de trabajo. Se abre en https://github.com/elVladdi/chat_aduanero/compare/main...dev/CA-002-maqueta-web?expand=1
- Guía, diseño y validación de Dirección: docs/maqueta-web.md.

## Autorizaciones de Dirección
Solicitadas en la sesión de Desarrollo, antes de usarlas:

| Consulta | Respuesta |
|---|---|
| Microsoft Edge 159.0.4402.78 local y Chrome de la CI, solo para pruebas y capturas de CA-002 | «Autorizo ambos» |
| Modificar tests/servidor-estatico.mjs para admitir estilos en línea | «Autorizo el ajuste» |

**Motivo del ajuste:** Angular inserta el CSS de los componentes en elementos `<style>` y la política anterior los bloqueaba. Se añadió solo `style-src 'self' 'unsafe-inline'`. Los scripts en línea y los recursos externos siguen bloqueados.

## Criterios
| ID | Propuesta | Evidencia |
|---|---|---|
| AC01 | Cumplido | Cambios solo en presentation, main.ts y tests; 15 .gitkeep; sin códigos internos en el código |
| AC02 | Cumplido en Edge | Pruebas de ciclo de vida, foco, teclado y seis tamaños |
| AC03 | Cumplido en Edge | Tres controles deshabilitados; sin solicitudes al servidor ni almacenamiento |
| AC04 | Parcial | Compilación y arranque local con CSS correctos; **falta la CI** |
| AC05 | Cumplido en local | Lockfile y configuración intactos; composición en docs/licencias-dependencias.md |
| AC06 | Parcial | Ocho capturas reales y guía; **falta la aprobación visual de Dirección** |

La conformidad corresponde al auditor.

## Archivos técnicos
| Archivo | Cambio |
|---|---|
| src/main.ts | Inicia DemoComponent |
| src/app/presentation/demo.component.{ts,html,css} | Página anfitriona de ejemplo; aporta título y sugerencias |
| src/app/presentation/components/chat/ | Estado, foco, borrador y panel |
| src/app/presentation/components/lanzador/, conversacion/, editor/ | Botón flotante; bienvenida y sugerencias; consulta y controles |
| src/app/presentation/components/sugerencia.ts | Tipo compartido |
| src/app/presentation/diagnostico.component.ts | Eliminado: lo sustituye la maqueta |
| tests/navegador.mjs | Nuevo: maneja Chrome o Edge con la biblioteca estándar de Node.js |
| tests/panel.test.mjs | Nuevo: 12 pruebas de interacción |
| tests/arranque.test.mjs | Comprueba la maqueta e incorpora panel.test.mjs, porque package.json no se modifica |
| tests/servidor-estatico.mjs | Política de estilos autorizada |

No se modificaron package.json, package-lock.json, angular.json, tsconfig.json, .gitignore, la CI ni src/index.html.

## Pruebas
Windows 11 x64, Node.js 24.24.0, npm 11.21.3, Edge 159.0.4402.78 sin ventana, node_modules ya instalado:

| Comprobación | Resultado |
|---|---|
| `npm test` | 15/15 |
| `npm start` | Responde 200; no se evaluó su aspecto por separado |

Las 15 pruebas son las 3 de arranque, avisos y servidor local, y 12 del panel: apertura con teclado, minimizar/restaurar/cerrar, foco no atrapado, sugerencias, controles deshabilitados, aislamiento de estilos y accesibilidad de los controles en 1280x800, 768x1024, 375x667, 320x568, 640x400 y 320x200.

La prueba de arranque leía el HTML con `--dump-dom`, que no muestra el contenido de Shadow DOM. Ahora consulta la página en ejecución; conserva el bloqueo de nombres de host, las respuestas 200, las huellas y los avisos, y añade que no haya errores de consola.

**Defectos hallados por las pruebas y corregidos antes de publicar:** una regla `*` del anfitrión cambiaba la tipografía del chat, y el ancho de los botones del encabezado se aplicaba a los del editor.

| Archivo de dist (local) | SHA-256 |
|---|---|
| main-7CDXT7OX.js | b8fd895dfec3ac4cf819bb9b764d449f964984c492f09dd477bcf07506cc3f73 |
| 3rdpartylicenses.txt | 2209276d1da26bee8cb5c93f5a70e0d1a273775c865fb25ad8e150ef981ca9d4 |
| index.html | 439e8907d7ccbde979a5adf89b07ccaf599c88a09dc381537270e9919578c0ae |

## Evidencia visual
Capturas de Edge sobre la compilación local de las mismas fuentes que el candidato, en agents/tasks/CA-002/evidencias/. Sin datos reales. Se repiten definiendo `CAPTURAS` con una carpeta existente al ejecutar `npm test`.

| Vista | Archivo |
|---|---|
| Cerrado, 1280x800 | escritorio-cerrado.png |
| Abierto | escritorio-abierto.png |
| Con una sugerencia copiada | escritorio-sugerencia.png |
| Minimizado | escritorio-minimizado.png |
| Estrecho, cerrado y abierto | 375x667-cerrado.png, 375x667-abierto.png |
| Mínimo probado en vertical | 320x568-abierto.png |
| Equivalente a 1280x800 con zoom del 200 % | 640x400-abierto.png |

## Limitaciones
- Las de docs/maqueta-web.md. No se acredita integración SUNAT, API, modelo, Markdown, envío ni accesibilidad completa.
- Cerrar descarta el borrador sin pedir confirmación; el botón lo anuncia.
- Las fechas del código usan UTC, como en la entrega anterior.

## Pendiente
- Abrir la PR y registrar aquí la CI del SHA exacto.
- Dirección: validar el aspecto con docs/maqueta-web.md.
- Coordinación: registrar las autorizaciones, revisar docs/fundamentos-web.md, que aún describe el diagnóstico, y encargar la auditoría.
- CA-003 no se ha iniciado.
