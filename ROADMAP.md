# Hoja de ruta incremental — propuesta

| ID | Entrega y objetivo |
|---|---|
| CA-GOV-001 | Migrar gobernanza y estructura técnica vacía; conservar antecedentes, sin código desktop. |
| CA-001 | Fundamentos web: toolchain, entorno, arranque/build reproducible y prueba mínima; decidir versiones y dependencias; verificar licencias directas/transitivas e inventario. |
| CA-002 | Maqueta visual del chat en navegador, lanzador y panel, prompts, editor, adjuntos y estados; sin API; aprobación visual. |
| CA-003 | Prueba de encapsulación/exportación Angular Elements en anfitrión HTML/JS equivalente a JSP, sin backend y sin exigir Angular al host. |
| CA-004 | Entidades, puertos, casos de uso y perfiles independientes del modelo; perfil por módulo y perfil Qwen por defecto en desarrollo; primer perfil institucional Duda Razonable. |
| CA-005 | Prototipo interactivo con adaptador simulado, dos perfiles de prueba y aislamiento de instancias. |
| CA-006 | Adaptador REST de desarrollo para Qwen: conexión real de prueba, consulta/respuesta, estados y errores; selección por perfil; verificar licencia del modelo y servicio de prueba; sin datos reales. |
| CA-006B | Adaptador REST institucional, validación de perfiles por módulo y resolución autorizada de modelo, sujeto a contrato y entorno SUNAT; no fallback a prueba. |
| CA-007 | Selección y envío de adjuntos con controles del cliente. |
| CA-008 | Texto, Markdown seguro y recepción/descarga de adjuntos. |
| CA-009 | Regresiones e integración de seguridad, accesibilidad, resiliencia y aislamiento; pruebas de navegador. |
| CA-010 | Empaquetado local, guía de integración JSP y aceptación en entorno autorizado. |

Cada encargo requiere aprobación individual, auditoría independiente y evidencia. La maqueta será visible en CA-002. No se fija fecha ni se certifica integración JSP o conexión real antes de conocer contrato y entorno. No implementar servidor o motor.

RNF-06 se aplica durante todo el desarrollo y se comprueba nuevamente antes de la distribución institucional: no incorporar terceros con licencias no acreditadas o incompatibles.
