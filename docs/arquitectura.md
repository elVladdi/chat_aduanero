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
| src/app/infrastructure/api | Adaptador REST y adaptador de prueba claramente simulado. |
| src/app/infrastructure/storage | Operaciones de recursos/descarga en navegador; sin persistencia por defecto. |
| src/app/infrastructure/config | Resolución/validación de perfiles y parámetros autorizados. |
| tests | Pruebas unitarias, integración y navegador según encargo. |

El núcleo común no conoce un proveedor de IA. El perfil del primer agente, Duda Razonable, define identidad visual, indicaciones rápidas, capacidades y referencia de contexto; otro módulo configura su perfil sin duplicar el núcleo. El servicio controla permisos, contexto y modelo; el cliente no elige URLs arbitrarias, no contiene secretos ni reglas de inferencia. No inventar formato API institucional: hasta tener contrato, usar puertos conceptuales y un adaptador simulado claramente identificado, únicamente al autorizarlo.

Conservar estructura inicial y añadir solo piezas necesarias por tarea. Construcción/desarrollo y demo en navegador independientes del anfitrión; entrega futura del bundle y guía de integración versionada en gobernanza. No incorporar gobernanza en el bundle ni en ramas técnicas. Pendientes: versiones de Angular/Node/TypeScript y navegador, políticas CSP, autenticación/session, contrato de API, límites de adjuntos, estrategia de despliegue y aprovisionamiento desconectado. Descripción detallada de flujos, contratos, parámetros y pruebas se actualiza con cada implementación real.
