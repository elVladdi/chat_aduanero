# Backlog técnico — propuesta

Estado oficial en STATUS.md. IDs CA diferencian la línea web de los antecedentes CHAT.

| ID | Dependencia | Trazabilidad | Estado |
|---|---|---|---|
| CA-GOV-001 | Migración | Gobierno | Base de trabajo habilitada |
| CA-001 | CA-GOV-001 | RNF-01/05/06 | No conforme (RNF-06); Corrección 01 autorizada, asignada a Claude Code; pendiente ejecución/revalidación |
| CA-002 | CA-001 | RF-01–04,06,08–10; RNF-02 | Pendiente |
| CA-003 | CA-002 | RF-13; RNF-02/04/05 | Pendiente |
| CA-004 | CA-003 | RF-02–05,11/12,14/15; RNF-01/04 | Pendiente |
| CA-005 | CA-004 | RF-02–05,10–12,14/15 | Pendiente |
| CA-006 | CA-005 + servicio/contrato Qwen de prueba acordado | RF-05,10/11,14/15; RNF-03/05 | Pendiente |
| CA-006B | CA-006 + contrato institucional autorizado | RF-05,10/11,14; RNF-03/05 | Pendiente |
| CA-007 | CA-006 | RF-06/07; RNF-03 | Pendiente |
| CA-008 | CA-006/007 | RF-08/09; RNF-03 | Pendiente |
| CA-009 | CA-008 | RF-01–15; RNF-01–06 | Pendiente |
| CA-010 | CA-009 + CA-006B + entorno autorizado | RF-13/14; RNF-04/05/06 | Pendiente |

Estándares VMG, seguridad y pruebas aplican desde CA-001. Deuda histórica de Tkinter no se traslada como defectos activos: consultar archivo histórico si aporta una lección aplicable. Revisión de dependencias y fijación de acciones CI se valorará en CA-001.

CA-007/008 pueden comprobarse con un contrato de prueba y adaptadores simulados autorizados cuando la variante Qwen elegida no soporte algún tipo de adjunto. La transferencia/descarga real institucional queda sujeta al contrato de CA-006B; no atribuir capacidades a Qwen sin verificarlas.

RNF-06 es transversal desde CA-001: inventario y evidencia de licencias por versión, revisión de dependencias directas y transitivas y cumplimiento de avisos de distribución. Toda incorporación o cambio de versión exige revalidación; CA-006 verifica también la licencia de la variante Qwen y servicio/herramienta elegidos. Incumplimientos bloquean la aceptación.
