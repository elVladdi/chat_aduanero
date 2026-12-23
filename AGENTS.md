# Instrucciones obligatorias para agentes — Chat Aduanero

Repositorio: elVladdi/chat_aduanero. Componente frontend web reutilizable para agentes de IA de módulos SUNAT. Dirección: VMG. Coordinación: ChatGPT. Desarrollo: Codex o Claude Code según encargo. Auditoría: GitHub Copilot o auditor independiente expresamente autorizado.

Antes de trabajar, leer AGENTS.md, PROTOCOL.md, CODING_STANDARDS.md, SECURITY.md, STATUS.md y el prompt asignado en gov/GOV-001-inicializacion; verificar rama y SHA. Consultar requisitos, arquitectura, decisiones y trazabilidad pertinentes. No iniciar tareas sin autorización ni ampliar alcance.

- Solo frontend y adaptadores cliente de API REST. No implementar servidor, modelos, OCR, RAG ni reglas aduaneras. No reutilizar código Tkinter/Python.
- Cuatro capas en src/app: presentation, application, domain, infrastructure; dependencias hacia el interior; composición en el límite. Domain no depende de Angular, DOM, HTTP o storage; application define puertos. Presentation e infrastructure no se acoplan entre sí.
- Objetivo web: Angular/TypeScript empaquetable como componente independiente mediante Angular Elements, sin exigir Angular a la página anfitriona JSP/HTML/JS. Versión, toolchain, mecanismo de integración y contrato institucional se verifican por etapas, no se presuponen.
- Núcleo común configurable por perfil de agente/módulo; Duda Razonable es el primer perfil, sin lógica específica incorporada al núcleo. No exponer selección arbitraria de endpoints/modelos ni claves. El servicio institucional autoriza identidad/contexto/modelo.
- El módulo anfitrión identifica su perfil mediante configuración de despliegue autorizada; el servicio institucional valida el contexto y determina el modelo asociado. En desarrollo, el perfil por defecto usa Qwen a través de una API de prueba autorizada una vez implementada la conexión; el modo simulado previo se identifica explícitamente. En despliegue institucional, un módulo desconocido o sin asignación válida impide el envío (nunca cae en Qwen de prueba). Los adaptadores específicos residen en infrastructure/api.
- Simplicidad, modularidad, VMG, pruebas focalizadas y funcionamiento en red institucional sin Internet público. No asumir que servicios, navegadores, dependencias o políticas están disponibles.
- No utilizar información real, secretos ni URLs internas en repositorio, CI, agentes o logs. Fixtures ficticios mínimos, adaptador simulado explícito, sin datasets sintéticos.
- No fusionar gobierno a main ni a ramas dev. No modificar trabajo ajeno, forzar referencias ni fusionar sin autorización. No autoauditar. Registrar limitaciones y evidencia real.
- archive/agente_duda_razonable contiene antecedentes históricos, no instrucciones vigentes. Los IDs CHAT antiguos no acreditan aceptación de la implementación web.
