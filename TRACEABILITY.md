# Trazabilidad de requisitos

Referencias vigentes: docs/requisitos.md y BACKLOG.md. Cada tarea autorizada identifica RF/RNF, criterios, pruebas, SHA técnico, PR, dictamen y aprobación. No hay cobertura funcional acreditada todavía. La prueba de estructura (15 marcadores) no certifica arquitectura funcional.

| Requisitos | Tareas previstas |
|---|---|
| RF-01–04 | CA-002, CA-004/005, CA-009 |
| RF-05 | CA-004/005/006/006B, CA-009 |
| RF-06/07 | CA-002, CA-007, CA-009 |
| RF-08/09 | CA-002, CA-008/009 |
| RF-10/11 | CA-002, CA-004–006, CA-006B, CA-009 |
| RF-12 | CA-004/005, CA-009 |
| RF-13 | CA-003, CA-010 |
| RF-14 | CA-004/005/006/006B, CA-009/010 |
| RF-15 | CA-004/005/006, CA-009 |
| RNF-01–05 | Transversales según backlog y encargo |
| RNF-06 | Desde CA-001 y cada cambio de dependencia; CA-006 (Qwen/servicio), CA-009/010 (revisión de inventario y distribución) |

La auditoría CHAT-001/002 del repositorio anterior solo acredita el alcance desktop histórico. No asignar sus pruebas ni dictámenes al nuevo frontend.

CA-001 autorizada: agents/tasks/CA-001/prompt.md (CA001-AC01–07, RNF-01/03 parcial/05/06), authorization.md. Pendiente de implementación y evidencia; no acredita cobertura todavía.

CA-001 — revalidación 2c68a10b0725711d3878efdcf44c662466206f25: CA001-AC01–07 técnicamente conformes dentro del alcance (observaciones no bloqueantes), RNF-06/AC05 cerrado sobre ac0930eb3f9cd53089d4d01245bbd1aa31f6c7e8; CI 3/3, inventario 351 entradas. RNF-01/03/05 en alcance inicial, no se acredita cobertura de RF funcionales o entrega SUNAT. Validación humana de arranque y aprobación de integración pendientes. OBSCA001-04 se rastrea a CA-002 (CSS convencional y verificación de build/arranque), y cualquier nueva composición/terceros a RNF-06.

CA-001 cerrado por Dirección: merge 3d1ac0b0497283c9cd9889a382c46fb3a8912d20 con árbol idéntico a b6a7cd0; revisión de comentarios directa y dispensa puntual de auditoría adicional (approval.md). CA-002 autorizada: RF-01 y representación visual parcial RF-02–04/06/08–10, RNF-01/02/03/05/06 en alcance. Criterios en agents/tasks/CA-002/prompt.md. No acreditar funcionalidades de API, adjuntos, Markdown o perfiles dinámicos hasta sus tareas.

CA-002 — dictamen independiente d8188b73f0dccabdd976a0f8248dd823a4d8bcc8: CONFORME CON OBSERVACIONES NO BLOQUEANTES sobre 014fdc39b9d55d41d723eaea27faca90b5b8d5ef; PR #2 abierta, CI 15/15 en run 51516280163. CA002-AC01–06 satisfechos en alcance técnico/documental: RF-01 interacción local del lanzador/panel, representación visual parcial RF-02–04/06/08–10 (sin envío, archivos, descarga ni API), RNF-01/02/03/05/06 en alcance. OBSCA002-01–03 con seguimiento en BACKLOG.md; evidencia visual de Desarrollo inspeccionada por auditor, no validación de Dirección. No acreditar integración JSP, perfiles, acceso a modelos, accesibilidad integral o funcionamiento institucional. Pendiente aprobación visual y autorización expresa de fusión; CA-003 no iniciada.
