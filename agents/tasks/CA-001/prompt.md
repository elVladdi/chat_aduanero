# CA-001 — Fundamentos del frontend web

Fecha: 2026-12-23. Coordinación: ChatGPT. Desarrollador asignado: Codex. Dirección: VMG. Autorización de inicio: registrada en authorization.md. Auditoría posterior: GitHub Copilot u otro auditor independiente expresamente autorizado por Dirección.

## Referencias y base de trabajo

- Repositorio: elVladdi/chat_aduanero.
- Gobierno: gov/GOV-001-inicializacion; leer este encargo, AGENTS.md, PROTOCOL.md, CODING_STANDARDS.md, SECURITY.md, docs/requisitos.md, docs/arquitectura.md, DECISIONS.md, STATUS.md y templates/header_typescript.txt en dicha rama. Referenciar el SHA efectivo leído.
- Rama técnica: dev/CA-001-fundamentos-web, crear desde main 520a781cd968560f53a250e3a6e0ca62108cba16. Si main cambió, informar y solicitar actualización de base; no sobrescribir cambios ni importar gobierno.
- Trazabilidad: RNF-01, RNF-05, RNF-06; RNF-03 en su alcance. CA-ADR-004/005/008/009/010. Sin certificación funcional de RF.
- Base inicial verificada: 15 directorios y 15 archivos .gitkeep vacíos, ningún código, configuración o dependencia.

## Objetivo

Construir el punto de partida mínimo, reproducible y verificable de Angular + TypeScript para el componente web Chat Aduanero. Dejar listo el entorno para que CA-002 implemente la maqueta en navegador; CA-003 probará la exportación como Angular Elements y la integración con un anfitrión HTML/JS equivalente a JSP. No adelantar esas funcionalidades.

## Alcance técnico autorizado

1. Comprobar entorno de ejecución y seleccionar versiones estables, soportadas y compatibles de Node.js, npm, Angular, Angular CLI/build, TypeScript y dependencias estrictamente indispensables, consultando documentación oficial vigente y verificando requisitos reales. Justificar elección y verificar versiones/licencias, no usar latest flotante; priorizar un entorno reproducible en Windows x64. No usar paquetes globales como requisito de arranque; usar scripts npm y versiones locales. Si el entorno objetivo de SUNAT no está confirmado, distinguir referencia de desarrollo y compatibilidad institucional aún pendiente.
2. Inicializar solo la base técnica Angular mínima en el repositorio existente. Mantener src/app/presentation, application, domain, infrastructure y sus subdirectorios, tests y todos los .gitkeep. Usar TypeScript estricto, configuración mínima, punto de entrada/composición explícito y un componente raíz de diagnóstico en presentation que permita verificar arranque. Mostrar únicamente texto inequívoco: Chat Aduanero — entorno de desarrollo. No incluir diseño del chat, lanzador, pantalla de conversación, componentes genéricos innecesarios ni ejemplos generados. No crear módulos vacíos adicionales ni introducir Angular/DOM/HTTP en domain o application.
3. Incorporar package.json, lockfile npm, angular.json, configuración TypeScript, .gitignore y fuentes/recursos mínimos para compilar, arrancar y probar. Fijar versiones y permitir instalación reproducible con npm ci. Proporcionar comandos npm para desarrollo, compilación, comprobaciones/pruebas. Recursos locales: no CDN, fuentes remotas, telemetría externa, servicios de IA ni llamadas API. No versionar node_modules, cachés, binarios de desarrollo, dist ni datos personales. No iniciar ni instalar Qwen/Ollama.
4. Entregar un build ejecutable servido como recursos estáticos locales. Distinguir preparación con dependencias previamente aprovisionadas, instalación en entorno de desarrollo y ejecución sin Internet público; no afirmar que se puede instalar offline a partir de un caché vacío. Documentar requisitos para futura distribución desconectada sin desarrollar aún instalador ni bundle institucional completo.
5. Pruebas mínimas focalizadas y CI técnica en PR (Windows x64 y versión seleccionada) que instale desde lockfile, ejecute las pruebas y compile. Usar acciones imprescindibles verificadas, fijadas a SHA íntegro cuando se incorporen al workflow, y documentar su identificación; evitar CI innecesariamente costosa. Comprobar la página mínima en navegador real cuando el entorno lo permita (no requiere maqueta). Si no hay navegador/utilidad disponible, registrar limitación, no crear capturas ficticias ni declarar validación visual. La comprobación funcional humana del arranque queda pendiente de Dirección si no está demostrada.
6. Licencias RNF-06: antes de incorporar los terceros, verificar las licencias de las versiones exactas directas y transitivas, herramientas y recursos usados, con evidencia oficial y evaluación de compatibilidad con uso, modificación cuando proceda y distribución institucional. Usar el árbol resuelto/lockfile para cobertura, no solo package.json. Preferir licencias permisivas; no presumir compatibilidad si faltan pruebas o condiciones, ni instalar/incorporar componentes dudosos sin resolución. Si la verificación de una licencia o compatibilidad no puede resolverse, reportar bloqueo y proponer alternativa. Registrar inventario reproducible en gobierno, con nombre, versión, relación, propósito, evidencia oficial, licencia/SPDX, condiciones y decisión; agrupar referencias verificables sin omitir dependencias. Conservar avisos/atribuciones/textos de licencia necesarios en la entrega técnica según obligaciones, no documentación de gobierno. No certificar la licencia de Qwen aún.
7. Aplicar VMG (encabezados y documentación semántica en español, fechas, autor y desarrollador reales, historial, entradas/salidas y responsabilidades; etapas numeradas cuando corresponda), incluso para pruebas y configuraciones comentables propias. Formatos sin comentarios/generados: documentar propósito, procedencia y generación en gobernanza, no insertar comentarios inválidos ni editar lockfile a mano.

## Rutas permitidas

- Raíz técnica: package.json, package-lock.json, angular.json, tsconfig*.json, .gitignore; configuración mínima local necesaria del proyecto y pruebas, según herramienta seleccionada y justificada en la entrega; opcional configuración .vscode/launch.json solo si permite depuración local reproducible sin imponer extensiones innecesarias.
- src/index.html, src/main.ts, src/styles.css si imprescindible, src/app/ (punto de composición y módulo/componente raíz mínimo de diagnóstico en presentation). Preservar cuatro capas y marcadores; no implementar el núcleo de dominio, casos de uso o adaptadores aún.
- tests/ (pruebas focalizadas); configuración de pruebas estrictamente necesaria. .github/workflows/ (CI mínima); avisos técnicos obligatorios de licencias de terceros si proceden.
- Gobierno, exclusivamente en su rama: agents/tasks/CA-001/response.md, docs/fundamentos-web.md, docs/licencias-dependencias.md. No copiar los archivos de gobierno a la PR. Cualquier ruta técnica fuera de la lista requiere autorización previa de Coordinación/Dirección; ningún README adicional.

## Criterios de aceptación

| ID | Criterio | Evidencia |
|---|---|---|
| CA001-AC01 | Base correcta: estructura completa y 15 marcadores intactos, cuatro capas y dependencias hacia el interior; rama técnica desde main fijado, sin documentos de gobierno. | Diff y listado de rutas. |
| CA001-AC02 | Toolchain compatible, fijado y reproducible, TypeScript estricto; instalación limpia desde lockfile. | Versiones y comandos/resultado; referencia oficial; commit de lockfile. |
| CA001-AC03 | Compilación satisfactoria; ejecución/servido local y comprobación de entrada mínima; sin red pública durante ejecución. | Comandos, exits, logs publicables y verificación de navegador/red cuando sea posible, limitaciones precisas si no pueden comprobarse. |
| CA001-AC04 | Pruebas focalizadas de arranque/componente, verificación de compilación/tipos y CI Windows sobre el SHA exacto del candidato. | Conteos, comandos, CI/URL/checkout SHA y resultados. |
| CA001-AC05 | RNF-06: inventario completo de versiones exactas directas y transitivas, licencias comprobadas y obligaciones identificadas; ninguna licencia desconocida o incompatible sin autorización. | Inventario y método de cobertura del árbol resuelto; fuentes oficiales; avisos/atribuciones que correspondan; auditoría independiente posterior. |
| CA001-AC06 | VMG y seguridad: archivos propios conformes, sin secretos, datos reales, endpoints internos, descargas automáticas en ejecución ni artefactos innecesarios. | Inspección, mapeo archivos/estándar, diff y limitaciones. |
| CA001-AC07 | Guía reproducible en gobierno para Dirección: preparación, npm ci, arranque local, URL local comunicada por el servidor, pruebas, build, aprovisionamiento y ejecución sin Internet público; diferenciación de verificado/pendiente. | docs/fundamentos-web.md y response.md. |

## Exclusiones

No implementar elementos personalizados/Angular Elements todavía, maqueta del chat, prompts, envío de consultas, archivos, Markdown, perfiles dinámicos, API REST institucional o Qwen, servidor de aplicación, lógica documental o aduanera. No agregar dependencias de etapas futuras. No modificar módulos SUNAT ni usar datos reales. No anticipar CA-002. No fusionar PR propia.

## Entrega y revisión

Publicar rama técnica y abrir una PR hacia main, referenciar SHA base y candidato definitivo, listado de archivos, comandos y resultados de las pruebas/CI exactas, inventario de licencias, documentación y limitaciones. Registrar response.md y guías en la rama de gobierno con commit aparte, reconsultando HEAD; no modificar STATUS.md ni encargo. Si falta acceso de escritura o capacidad de prueba, informar sin fingir resultados. Coordinación revisará antes de emitir el encargo de auditoría independiente. La aprobación de Dirección y fusión se solicitan después del dictamen y las comprobaciones que correspondan. No iniciar CA-002.
