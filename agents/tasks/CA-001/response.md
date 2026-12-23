# CA-001 — Respuesta de Desarrollo

Fecha: 2026-12-23. Rol: Desarrollo. Ejecutado por Claude Code por indicación directa del usuario; el encargo nombra a Codex. Los encabezados reflejan al agente real.
Estado: entregado, pendiente de auditoría y comprobación de Dirección. Sin fusionar.

## Candidato
- Gobierno leído: db8ca6fbaf20be4c66993fcec11be434e7492166.
- Base main: 520a781cd968560f53a250e3a6e0ca62108cba16, coincide con la fijada.
- Rama: dev/CA-001-fundamentos-web. SHA técnico: 72e7ab119bce866c59dd8eb5e3068ca4a23559a6.
- PR: https://github.com/elVladdi/chat_aduanero/pull/1 (hacia main, abierta).
- Archivos: 11 nuevos, descritos en docs/fundamentos-web.md. Ninguno modificado o eliminado.

## Criterios
| ID | Resultado | Evidencia |
|---|---|---|
| AC01 | Cumplido | 15 .gitkeep intactos; código solo en presentation y en el punto de composición; sin archivos de gobierno |
| AC02 | Cumplido | Versiones exactas; `npm ci --ignore-scripts` correcto en Linux y Windows x64 |
| AC03 | Cumplido en desarrollo y CI | Compila, se sirve y se muestra en Chrome; también con la red del sistema desconectada (Linux) |
| AC04 | Cumplido | 3/3 pruebas en local y en CI sobre el SHA exacto |
| AC05 | Inventario completo, con reservas indicadas abajo | docs/licencias-dependencias.md |
| AC06 | Cumplido por autorrevisión | Encabezados y comentarios VMG; sin secretos, datos reales ni direcciones internas |
| AC07 | Cumplido | docs/fundamentos-web.md |

## Evidencia
| Comprobación | Linux x64 (local) | Windows x64 (CI, windows-2025) |
|---|---|---|
| Node.js / npm | 24.24.0 / 11.21.3 | 24.24.0 / 11.21.3 |
| `npm ci --ignore-scripts` | 243 paquetes, 0 vulnerabilidades | 243 paquetes, 0 vulnerabilidades |
| `npm test` (compila y prueba) | 3/3 | 3/3 |
| `npm test` sin red | 3/3 | No realizado |
| `npm start` | Texto visible en Chrome | No realizado |
| Prueba negativa (texto alterado) | Falla, como debe | No realizado |

CI: https://github.com/elVladdi/chat_aduanero/actions/runs/51429395312. Compilación: main-B7HEXIYK.js, 93,26 kB, mismo nombre con hash en ambos sistemas.

## Decisiones
- **Licencias:** Angular 22 requiere lightningcss (MPL-2.0) y caniuse-lite (CC-BY-4.0). Se consultó antes de instalar y Dirección aceptó ambas solo como herramientas de compilación.
- **Pruebas:** con Node.js y un navegador real, sin marco adicional.
- **Instalación:** sin scripts de terceros.
- **.vscode/launch.json:** no se añade; los comandos npm bastan.

## Reservas y limitaciones
- Tres paquetes de desarrollo (varint, postcss-media-query-parser, proxy-agent-negotiate) declaran MIT, pero no se localizó su texto completo.
- Las condiciones de Chrome o Edge no se verificaron; se usa el navegador ya instalado.
- npm avisa de que dts-resolver 3.0.0, transitiva de desarrollo, está obsoleta. No es una vulnerabilidad.
- Sin comprobar: equipo de Dirección y navegadores institucionales.

## Pendiente
- Coordinación: ratificar al ejecutor, registrar en DECISIONS.md la aceptación de licencias, actualizar STATUS.md y encargar la auditoría.
- Dirección: comprobar el arranque con docs/fundamentos-web.md y aceptar o rechazar las reservas de licencias.
- CA-002 no se ha iniciado.
