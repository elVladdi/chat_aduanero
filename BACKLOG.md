# Backlog técnico — propuesta

Estado oficial en STATUS.md. IDs CA diferencian la línea web de los antecedentes CHAT.

| ID | Dependencia | Trazabilidad | Estado |
|---|---|---|---|
| CA-GOV-001 | Migración | Gobierno | Base de trabajo habilitada |
| CA-001 | CA-GOV-001 | RNF-01/05/06 | Aprobada, integrada y cerrada (merge 3d1ac0b) |
| CA-002 | CA-001 | RF-01–04,06,08–10; RNF-02 | Entregada, PR #2 y CI 15/15; pendiente auditoría y validación visual |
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

## Observaciones no bloqueantes vigentes de CA-001 (revalidación 2c68a10)

| ID | Seguimiento mínimo |
|---|---|
| OBSCA001-01 | Preferir usuario no privilegiado; excepción sandbox solo contenedor aislado autorizado; documentar comportamiento del wrapper externo. |
| OBSCA001-02 | Precisar límites de red, archivos y dist confiable cuando se intervenga guía; servidor únicamente de pruebas. |
| OBSCA001-03 | Vigilar dts-resolver obsoleta; no actualizar por obsolescencia aislada. |
| OBSCA001-04 | Aliases a tslib temporales; CSS convencional sin Sass, inlineCritical false, fonts false, sin fuentes remotas; revisar los tres overrides antes de cambiar Angular/configuración o activar caminos afectados. CA-002 deberá probar build/arranque con CSS real y revisar composición/avisos del nuevo dist. |
| OBSCA001-05 | Registrar fuentes oficiales y límites de términos/territorio/navegadores en próxima actualización del inventario; identificar y autorizar entorno/navegador nuevo antes de uso. |

No se define tarea de corrección independiente para estas observaciones; CA-002 reporta build con CSS real y avisos idénticos; su auditoría está pendiente. La condición de uso solo compilación de CA-ADR-011 y el ámbito de CA-ADR-013 no se amplían.

Seguimiento propuesto para CA-010: revisar política de comentarios de autoría/historial del HTML compilado frente a documentación VMG en archivos fuente; eliminar comentarios no necesarios solo si Dirección autoriza el empaquetado correspondiente, manteniendo avisos/licencias requeridos. No modificar build ahora.

Seguimiento para CA-003 (no iniciada): evaluar CSP del anfitrión y alternativa compatible con estilos de Angular sin relajar política institucional; revisar superposición/z-index. CA-ADR-017 se limita al servidor de pruebas de CA-002.
