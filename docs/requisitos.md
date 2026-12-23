# Requisitos del frontend Chat Aduanero (base de planificación)

Componente reutilizable de interfaz de conversación institucional, no un motor de IA. Primer contexto de integración: módulo web de Duda Razonable (JSP, HTML y JavaScript). Otros módulos podrán configurar sus agentes y capacidades sin cambiar el núcleo. Contratos institucionales aún por precisar.

| ID | Requisito |
|---|---|
| RF-01 | Ícono lanzador; abrir, minimizar/restaurar y cerrar un panel de chat en la página anfitriona, con gestión de foco. |
| RF-02 | Visualizar una conversación, identidad del agente, mensajes, estado y errores. |
| RF-03 | Prompts predefinidos por perfil, editables antes del envío. |
| RF-04 | Escribir y enviar consultas; gestionar envío en curso y cancelación cuando el contrato lo permita. |
| RF-05 | Comunicación REST mediante puerto y adaptador sustituible, con contrato institucional autorizado. |
| RF-06 | Seleccionar, revisar y remover adjuntos antes del envío. |
| RF-07 | Enviar los adjuntos permitidos por el perfil y contrato. |
| RF-08 | Mostrar respuestas en texto y Markdown seguro. |
| RF-09 | Presentar adjuntos de respuesta y descargarlos mediante acción explícita. |
| RF-10 | Manejar fallos, reintentos controlados, límites y estados de carga. |
| RF-11 | Estado y ciclo de vida aislados por instancia, módulo y contexto autorizado. |
| RF-12 | Configurar título, textos, prompts, capacidades y referencia del agente/contexto autorizada por perfil. |
| RF-13 | Integrar el widget compilado en una página JSP/HTML/JS sin exigir Angular en el anfitrión. |
| RF-14 | Resolver automáticamente el perfil asociado al módulo anfitrión a partir de configuración de despliegue autorizada; el servicio institucional determina el modelo correspondiente y valida el contexto. En producción bloquear el envío ante configuración/identidad inválidas; no usar el perfil de prueba. |
| RF-15 | En desarrollo, usar por defecto el perfil de prueba Qwen cuando esté disponible su adaptador real; permitir modo simulado explícito para pruebas aisladas, sin fingir respuestas del modelo. Conexión funcional de consulta y respuesta por API de prueba autorizada. |
| RNF-01 | Clean Architecture de cuatro capas, puertos y adaptadores; núcleo independiente del framework y del proveedor de IA. |
| RNF-02 | Usabilidad, accesibilidad, teclado/foco, redimensionamiento, respuesta no bloqueante y aislamiento CSS. |
| RNF-03 | Seguridad y privacidad desde el diseño; sin datos reales ni secretos; Markdown y archivos tratados como no confiables. |
| RNF-04 | Configurabilidad y extensibilidad con cambios acotados; documentar contrato y compatibilidad. |
| RNF-05 | Compilación reproducible, artefacto local, pruebas y documentación VMG; ejecución institucional sin Internet público. |
| RNF-06 | Toda dependencia directa/transitiva, herramienta y recurso de terceros debe tener licencia verificada para su versión exacta, compatible con el uso previsto de desarrollo y uso institucional SUNAT, incluida modificación/distribución si procede; conservar evidencia y cumplir las obligaciones. No incorporar componentes sin licencia clara y compatible. Verificar también la variante del modelo y el servicio de inferencia de prueba. |

No incluye backend/API del modelo, gestión de expedientes, evaluación documental, reglas aduaneras, RAG/OCR ni alteración del módulo SUNAT. No supone almacenamiento persistente, soporte streaming ni multiplexación de agentes simultáneos; se evaluarán si se requieren. Pendientes: versiones/navegadores, formato y autenticación API, límites de archivos, CSP, sesión, despliegue y disponibilidad de artefactos/dependencias.
