# CA-002 — Revisión de Coordinación 01

Fecha local: 2026-12-24. Rol: Coordinación (ChatGPT). Entrega de Claude Code en gobierno a4a486bb7c0e224ac7651214c0c13459bc89e4a0. Este registro no sustituye el dictamen independiente ni altera response.md.

- Base main: 3d1ac0b0497283c9cd9889a382c46fb3a8912d20. Candidato: 014fdc39b9d55d41d723eaea27faca90b5b8d5ef, rama dev/CA-002-maqueta-web. Comparación: 1 commit adelante, 0 atrás; 22 archivos modificados/añadidos/eliminados, limitados a presentation, main.ts y tests autorizados. Preservados los 15 .gitkeep; ningún cambio en application, domain, infrastructure, package.json, package-lock.json, angular.json, tsconfig.json, index.html ni CI. No hay gobierno en el delta técnico. La búsqueda de códigos internos en líneas añadidas del diff no encontró referencias; auditor verifica documentación VMG semántica.
- Coordinación abrió la [PR #2](https://github.com/elVladdi/chat_aduanero/pull/2) hacia main, sustituyendo la acción que Desarrollo no pudo realizar por falta de sesión/gh. Abierta y sin fusionar.
- [CI](https://github.com/elVladdi/chat_aduanero/actions/runs/51516280163), job 159209250353: concluida satisfactoriamente; checkout y git rev-parse HEAD muestran el SHA exacto. Windows Server 2025 x64, imagen windows-2025-vs2026 20261213.340; Node 24.24.0, npm 11.21.3; Chrome 159.0.8154.59. npm ci --ignore-scripts y npm test; 15/15 (12 interacción y 3 arranque, avisos, servidor), 0 fallos. Se leyó log, no se repitieron pruebas ni instalaciones.
- Huellas SHA-256 obtenidas de CI e idénticas a las de Desarrollo:

| Archivo | SHA-256 |
|---|---|
| main-7CDXT7OX.js | b8fd895dfec3ac4cf819bb9b764d449f964984c492f09dd477bcf07506cc3f73 |
| 3rdpartylicenses.txt | 2209276d1da26bee8cb5c93f5a70e0d1a273775c865fb25ad8e150ef981ca9d4 |
| index.html | 439e8907d7ccbde979a5adf89b07ccaf599c88a09dc381537270e9919578c0ae |

- Licencias: inventario sin cambio de lockfile (351 entradas/337 pares), aviso igual a CA-001. Composición y ausencia de material restringido según metadatos de Desarrollo en docs/licencias-dependencias.md, corroborados indirectamente por las huellas, no inspección directa del bundle/JSON. Se registran autorizaciones CA-ADR-016/017 conforme a response.md. Edge: términos consultados por buscador, no íntegros; auditor verificará suficiencia del uso restringido, sin convertir autorización en acreditación jurídica. No reinstalar ni rehacer auditoría CA-001.
- CSP: diff del servidor de pruebas añade solo style-src 'self' 'unsafe-inline'; no habilita scripts en línea ni carga externa general (se conserva excepción de imágenes data:). Aceptación limitada al servidor local de pruebas, no a política SUNAT. Revisar aislamiento efectivo y solución compatible con CSP del anfitrión en CA-003 previo a integración.
- Evidencias: se verificó existencia de ocho PNG registrados en agents/tasks/CA-002/evidencias/ y guía docs/maqueta-web.md. No se visualizaron ni ejecutó maqueta desde Coordinación; no se acredita calidad visual. La guía de fundamentos conserva valor histórico para CA-001 y la guía de maqueta la actualiza expresamente para uso actual. Zoom aproximado por viewport, no zoom real; equipos móviles reales, lector de pantalla, integración JSP, navegador/CSP institucionales no acreditados. Cierre descarta borrador previa etiqueta de control, sin confirmación. z-index 9999 puede competir con el huésped: valorar en integración.
- Estado: apta para auditoría independiente (no dictamen). Dirección debe validar visualmente en entorno autorizado y aprobar expresamente antes de fusionar. CA-003 no iniciada.
