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
| CA-ADR-008 | Dirección requiere seleccionar el agente/modelo conforme al módulo SUNAT donde se despliega. Configuración autorizada de módulo/perfil y resolución del modelo validada por el servicio institucional. Sin selección arbitraria de endpoint/modelo en el navegador. |
| CA-ADR-009 | Dirección requiere conectar Qwen para las pruebas de desarrollo y utilizar el modelo de prueba por defecto en ese entorno. Se incorpora CA-006 para conexión real Qwen y CA-006B para contrato institucional. Variante/version, servicio (Ollama local propuesto), API y entorno pendientes de confirmación. No utilizar Qwen de prueba por fallback en producción. |
| CA-ADR-010 | Dirección exige que todas las bibliotecas utilizadas posean licencias que permitan su uso previsto. Aplicación transversal a dependencias directas/transitivas, herramientas, recursos y modelos de prueba. Verificar versiones, evidencia y obligaciones antes de incorporación; no aceptar licencias desconocidas, ambiguas o incompatibles. RNF-06. |
| CA-ADR-011 | CA-001: Dirección ratificó a Claude Code como ejecutor efectivo (2026-12-23). El mismo día, ratificó expresamente el uso de lightningcss 1.33.0 y 11 binarios (MPL-2.0) y caniuse-lite 1.0.30001835 (CC-BY-4.0) exclusivamente para compilación, sin modificar ni redistribuir, sujeto a acreditar avisos y composición de dist. Ver agents/tasks/CA-001/correction-01-authorization.md. No autoriza transferencia de node_modules/caché, distribución del material restringido, ni sustituye acreditación de derechos/condiciones. AUDCA001-02 exige aún verificar el artefacto y obligaciones; no implica aprobar RNF-06 o la PR. |
| CA-ADR-012 | Dirección indica que usará Claude Code por ahora. Se establece como desarrollador preferente temporal de los siguientes encargos autorizados, manteniendo Codex como alternativa ya autorizada. La asignación se registra en cada encargo; no se altera el rol de auditor independiente. |
| CA-ADR-013 | Dirección autorizó expresamente Google Chrome en CI GitHub y Chrome for Testing en contenedor de desarrollo, exclusivamente para pruebas CA-001: «Sí, autorizo ambos navegadores solo para pruebas de CA-001», según registro de Desarrollo en agents/tasks/CA-001/correction-01-response.md (a0ecf2e092eab080b39c28952c704d67a344c185). Sin modificación ni redistribución; no implica autorización institucional ni de navegadores de Dirección. Condiciones del proveedor y suficiencia de evidencia pendientes de revalidación AUDCA001-03. |

Pendientes: API/autenticación, navegadores, CSP, orígenes, sesión, entorno de compilación offline, dependencias, límites, despliegue y política de persistencia. Las decisiones no acreditan aceptación funcional.
