# Arquitectura objetivo — frontend web

Estado: diseño base de planificación, no implementación. Angular y TypeScript para construir un widget independiente; Angular Elements como mecanismo previsto de exportación a un elemento personalizado. El anfitrión SUNAT puede continuar en JSP/HTML/JS, cargando los recursos compilados locales; no necesita migrar a Angular. Compatibilidad real, versión, encapsulación CSS, CSP, sesión, carga del bundle y ciclo de vida se verifican en una prueba de integración antes de aceptar.

~~~text
Página JSP/HTML/JS (anfitrión; fuera del repositorio)
  → elemento personalizado del chat (composición y configuración autorizada)
    → presentation: lanzador, panel, mensajes, controles y estados
      → application: casos de uso y puertos de configuración / conversación / archivos
        → domain: entidades, estados e invariantes del chat
    → infrastructure: implementaciones de puertos (REST, recursos y configuración)
      → API institucional autorizada (fuera del repositorio)
        → modelo/agente seleccionado por el servicio (fuera del repositorio)
~~~

Dependencias de código: domain no depende de otro nivel; application depende de domain y declara puertos; presentation depende de application/domain; infrastructure implementa puertos de application y usa tipos de domain/application. La composición externa conecta UI y adaptadores. El dominio no importa Angular, DOM, HTTP, storage o proveedor. No incorporar lógica aduanera en ninguna capa.

| Carpeta | Responsabilidad |
|---|---|
| src/app/presentation/components | Angular UI: icono, panel, conversación, prompts, editor, adjuntos, estados y accesibilidad. |
| src/app/application/use_cases | Orquestación de apertura/sesión/envío/recepción, selección y descarga conforme al contrato. |
| src/app/application/ports | Interfaces del núcleo para transporte, perfil/contexto y operaciones de archivos según necesidad. |
| src/app/domain/entities | Mensaje, conversación, adjunto y perfil de agente (según requisitos). |
| src/app/domain/services | Reglas puras: límites, estados e invariantes del cliente. |
| src/app/infrastructure/api | Adaptadores REST institucional y Qwen de desarrollo; adaptador simulado explícito para pruebas aisladas. |
| src/app/infrastructure/storage | Operaciones de recursos/descarga en navegador; sin persistencia por defecto. |
| src/app/infrastructure/config | Resolución/validación del perfil por entorno y módulo anfitrión; parámetros autorizados. |
| tests | Pruebas unitarias, integración y navegador según encargo. |

El núcleo común no conoce un proveedor de IA. El perfil del primer agente, Duda Razonable, define identidad visual, indicaciones rápidas, capacidades y referencia de contexto; otro módulo configura su perfil sin duplicar el núcleo. El servicio controla permisos, contexto y modelo; el cliente no elige URLs arbitrarias, no contiene secretos ni reglas de inferencia. No inventar formato API institucional: hasta tener contrato, usar puertos conceptuales y un adaptador simulado claramente identificado, únicamente al autorizarlo.

## Resolución del perfil y modelo por entorno

1. En desarrollo el punto de composición usa por defecto el perfil de prueba Qwen. El adaptador específico Qwen transforma solicitud/respuesta del servicio de prueba al contrato interno. Antes de implementar la conexión se usa exclusivamente el modo simulado identificado; una indisponibilidad de Qwen debe notificarse, no confundirse con respuesta real.
2. En despliegue institucional, la integración suministra identidad de módulo y contexto por configuración autorizada. La aplicación carga su perfil (prompts, capacidades, referencia del agente); el servicio institucional autentica, autoriza y resuelve el modelo habilitado. No confiar en parámetros del cliente como prueba de autorización. No hardcodear un modelo o endpoint único en el núcleo ni solicitar al usuario que seleccione modelo. Si no existe perfil válido, bloquear envío con un error claro; no conectar Qwen de desarrollo. El mismo widget sirve a diferentes módulos sin modificar las cuatro capas.
3. El adaptador Qwen es una implementación del puerto de conversación, no una dependencia de domain, application o presentation. Configuración de prueba separada, sin secretos ni datos reales; no incorporar un servidor al proyecto. Modelo/tag/version, servicio de inferencia y endpoint, formato de API y entorno de ejecución se acuerdan antes de CA-006. Se propone evaluar Qwen local mediante Ollama, pendiente de confirmación, incluyendo compatibilidad de origen/CORS y configuración segura. No se presupone soporte de archivos, visión o streaming de la variante elegida.
4. Probar tanto el perfil por defecto en desarrollo y conexión real a Qwen como perfiles distintos de anfitrión, aislamiento, módulo desconocido, fallo de red y ausencia de fallback en producción. La conexión institucional constituye una etapa independiente y requiere contrato y entorno autorizados.

Conservar estructura inicial y añadir solo piezas necesarias por tarea. Construcción/desarrollo y demo en navegador independientes del anfitrión; entrega futura del bundle y guía de integración versionada en gobernanza. No incorporar gobernanza en el bundle ni en ramas técnicas. Pendientes: versiones de Angular/Node/TypeScript y navegador, políticas CSP, autenticación/session, contrato de API, límites de adjuntos, estrategia de despliegue y aprovisionamiento desconectado. Descripción detallada de flujos, contratos, parámetros y pruebas se actualiza con cada implementación real.
