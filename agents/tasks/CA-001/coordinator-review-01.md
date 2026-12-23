# CA-001 — Revisión de Coordinación 01

Fecha: 2026-12-23. Coordinación: ChatGPT. Alcance: verificación de entrega y preparación de auditoría independiente. No es dictamen de auditoría ni aprobación.

## Candidato
- PR #1 abierta, sin fusión: https://github.com/elVladdi/chat_aduanero/pull/1
- Rama dev/CA-001-fundamentos-web; SHA 72e7ab119bce866c59dd8eb5e3068ca4a23559a6; padre y base main 520a781cd968560f53a250e3a6e0ca62108cba16.
- Entrega de Desarrollo en gobierno 6a56dd6c25e49e9e33841a48580f43b84077515a: response.md, docs/fundamentos-web.md y docs/licencias-dependencias.md. Ejecutor real Claude Code, indicado por Desarrollo como asignado por Dirección en su sesión; se solicita ratificación específica, sin atribuirlo a Codex.
- Verificación Git: 11 nuevos archivos técnicos, ninguno eliminado/modificado; los 15 blobs .gitkeep originales coinciden. Sin documentos de gobierno ni código de otras etapas en la PR.

## CI verificada, reutilizar evidencia
- https://github.com/elVladdi/chat_aduanero/actions/runs/51429395312/job/158918033239
- Job verificar, Windows Server 2025 x64 (Node de plataforma x64), Node 24.24.0, npm 11.21.3. En logs: checkout y git rev-parse HEAD coinciden con SHA exacto. Instala 243 paquetes (244 auditados), 0 vulnerabilidades reportadas en esa ejecución de npm. npm test compila main-B7HEXIYK.js y comprueba 3/3, 0 fallidas: diagnóstico en navegador real con restricciones de red, presencia de avisos de terceros, rechazo de rutas ajenas. CI satisfactoria.
- Por inspección, acciones fijadas a SHA, permisos contents: read, npm ci --ignore-scripts. No se repitieron pruebas ni instalaciones.
- Desarrollo reporta Linux x64, prueba de arranque con Chrome y ejecución/compilación sin conectividad tras aprovisionar; no se repitió ni se acredita equipo de Dirección o SUNAT. El test de navegador no equivale a una prueba completa de aislamiento de red a nivel del sistema ni a validación institucional.

## Licencias: verificación y reservas
- Se comparó el package-lock.json del SHA candidato con las filas del inventario: 389 entradas (377 pares únicos nombre/versión), todos los pares representados y ninguno sin licencia declarada. Conteos coinciden: MIT 336; ISC 15; Apache-2.0 10; BSD-2-Clause 8; BSD-3-Clause 4; Apache-2.0 AND BSD-3-Clause 1; BlueOak-1.0.0 1; 0BSD 1; MPL-2.0 12; CC-BY-4.0 1. No se repitió verificación de integridad de cada tarball.
- Tres dependencias de desarrollo tienen solo declaración oficial MIT según inventario, sin texto completo localizado: varint 6.0.0, postcss-media-query-parser 0.2.3, proxy-agent-negotiate 1.1.0. RNF-06 exige compatibilidad y evidencia suficiente de versión exacta. Verificar textos, titularidad/avisos y condiciones mediante fuentes oficiales, o justificar con evidencia equivalente trazable. Una aceptación interna no sustituye derechos que falten. Si no resulta acreditable, hallazgo bloqueante y alternativa focalizada. No se aprueban automáticamente por no distribuirse.
- Reserva adicional advertida por Coordinación: para @napi-rs/wasm-runtime 1.2.6 (2 entradas del lockfile), el inventario emplea como evidencia el repositorio/etiqueta de 1.2.7. Comprobar versión 1.2.6 exacta o demostrar equivalencia de texto y procedencia con evidencia oficial; no inferirla por proximidad de versión.
- Desarrollo documenta aceptación de Dirección en su sesión de lightningcss 1.33.0 y 11 binarios MPL-2.0, y caniuse-lite 1.0.30001835 CC-BY-4.0, solo compilación sin modificación/redistribución. Se solicita confirmación específica y auditor verifica alcance/obligaciones/ausencia de esos componentes en dist. No autorizar distribución de node_modules/caché sin revisión adicional.
- Revisar evidencia de avisos de componentes incorporados, incluido lmdb/lz4, y suficiencia de la prueba del archivo 3rdpartylicenses.txt. Se reportaron herramientas externas (Node/npm, acciones y navegador) e incertidumbre de condiciones de Chrome/Edge. Verificar qué navegador se emplea cuando sea trazable y condiciones del uso previsto; Dirección confirma autorización del entorno propio, sin presumir permiso institucional. Verificar dependencia obsoleta dts-resolver como posible observación, no vulnerabilidad por sí sola.

## Decisión de Coordinación
Entrega técnicamente disponible para auditoría independiente. AC05 pendiente de resolución de reservas; conformidad y aprobación NO emitidas. CA-001 no se fusiona y CA-002 sigue no autorizada. Encargo audit-prompt.md. No modificar código ni repetir verificaciones sin motivo.
