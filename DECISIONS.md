# Decisiones arquitectónicas y de gobierno

Fecha: 2026-12-23. Coordinación. Las decisiones históricas originales quedan en archive/agente_duda_razonable/DECISIONS.md.

| ID | Decisión / estado |
|---|---|
| CA-ADR-001 | Dirección solicita nuevo repositorio chat_aduanero y conservar lo necesario de gobernanza. No trasladar código ni ramas técnicas Tkinter/Python. |
| CA-ADR-002 | Mantener frontend exclusivamente, Clean Architecture de cuatro capas y puertos/adaptadores. |
| CA-ADR-003 | Diseñar un chat común reutilizable/configurable por módulo y agente; Duda Razonable como primer perfil. Independencia del proveedor de IA; API institucional como frontera. |
| CA-ADR-004 | Base de diseño Angular/TypeScript y Angular Elements para integrar un elemento personalizado en JSP/HTML/JS. Pendientes de validación la versión, toolchain, empaquetado y compatibilidad institucional. |
| CA-ADR-005 | Estructura convencional src/app con cuatro capas, sus subdirectorios y tests. Solo marcadores vacíos en main; ningún código ni dependencia autorizados aún. |
| CA-ADR-006 | Reutilizar gobierno, VMG, roles y auditorías históricas; gobernanza permanente separada del entregable. Codex y Claude Code autorizados según asignación, Copilot o auditor independiente autorizado, Dirección aprueba. |
| CA-ADR-007 | Usar IDs CA para la nueva línea web, sin trasladar conformidad técnica de CHAT-001/002. Roadmap pendiente de revisión, autorización individual antes de cada tarea. |

Pendientes: API/autenticación, navegadores, CSP, orígenes, sesión, entorno de compilación offline, dependencias, límites, despliegue y política de persistencia. Las decisiones no acreditan aceptación funcional.
