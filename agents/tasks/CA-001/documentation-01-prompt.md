# CA-001 — Ajuste documental 01: autonomía técnica de los archivos

Fecha: 2026-12-23. Coordinación: ChatGPT. Desarrollador: Claude Code. Dirección autorizó explícitamente corregir ahora antes de fusionar: «Sí, corregir ahora antes de fusionar». Decisión CA-ADR-015. Este ajuste no constituye reapertura de hallazgos de licencia cerrados.

Repositorio elVladdi/chat_aduanero. Leer AGENTS.md, PROTOCOL.md, CODING_STANDARDS.md actualizado, templates/header_typescript.txt, DECISIONS.md, STATUS.md y la revalidación correction-01-audit-response.md en gov/GOV-001-inicializacion. Rama técnica existente dev/CA-001-fundamentos-web, candidato revalidado de partida ac0930eb3f9cd53089d4d01245bbd1aa31f6c7e8, PR #1 abierta hacia main. Verificar HEAD previo a cambios; no sobrescribir ni fusionar.

## Objetivo

Que otro desarrollador entienda el código, sus responsabilidades y restricciones sin acceder a archivos de gobernanza. Retirar del cuerpo y encabezados de fuentes los identificadores de coordinación y sustituirlos cuando aporten valor por requisitos, responsabilidades y límites expresados en lenguaje natural. Trazabilidad interna permanece en gobierno y registros de trabajo.

## Rutas autorizadas (solo comentarios)
- .gitignore
- .github/workflows/ci.yml
- tsconfig.json (JSONC)
- src/index.html
- src/main.ts
- src/app/presentation/diagnostico.component.ts
- tests/arranque.test.mjs
- tests/servidor-estatico.mjs

Son los ocho archivos comentables con TAREA CA-001, REQUERIMIENTOS RNF, EXPERIMENTO y, en el diagnóstico, una restricción que cita CA-002. Buscar otras referencias en el mismo archivo. Remover esos campos internos y sustituir por RESPONSABILIDAD / criterios técnicos claros si agrega valor, conforme a plantilla adaptada. Por ejemplo: en diagnóstico «Provisional; será sustituido por la interfaz de conversación. No realiza consultas ni comunicación API» en lugar de citar tarea. Mantener propósito, autor/desarrollador reales, creación, última revisión y versión/historial coherentes; agregar entrada de cambio documental, sin IDs de gobierno en el texto técnico. Documentar propósito y flujo de cada archivo sin redundancia ni añadir referencias a documentos privados. Explicar en comentarios técnicos relacionados aquellos detalles de configuración no comentable que resulten indispensables; no crear guía/archivo adicional sin autorización separada.

No modificar contenido ejecutable, imports, tipos, cadenas de usuario, HTML funcional, opciones YAML/JSONC, reglas de exclusión .gitignore, scripts, asserts, flags o configuración; solo comentarios válidos en cada sintaxis. Preservar shebang/doctype y semántica. package.json, package-lock.json, angular.json, estructura, código de aplicación, pruebas y licencias no cambian. No añadir librerías ni crear carpetas, código o documentos de gobierno en rama técnica. No empezar CA-002.

## Evidencia y aceptación

1. Comprobar por diff que solo los ocho archivos esperados se modificaron y todos los cambios son comentarios (incluido historial), sin cambiar tokens/semántica de código, markup funcional, configuración, lockfile ni reglas gitignore. Verificar ausencia de IDs internos (CA-, CHAT-, RF-, RNF-, ADR, AUD, OBS y rutas de gobierno, cuando sean referencias de coordinación) en archivos técnicos; no confundir con códigos legítimos de terceros. Mostrar resumen por archivo, ejemplos de requisito técnico autónomo y revisión de sintaxis. No repetir auditoría de arquitectura/licencias ya conformes.
2. Si se demuestra que el delta es exclusivamente documental, no reinstalar npm ni repetir suites manuales. CI de PR puede ejecutarse automáticamente al actualizarla; no desactivar ni modificar workflow ni fabricar éxito. Registrar evidencia del nuevo SHA/CI si está disponible y reutilizar CI previa únicamente como evidencia de equivalencia funcional, sin adjudicar su ejecución al nuevo SHA. Los comentarios del HTML/recursos pueden alterar bytes/hash del artefacto sin alterar comportamiento; distinguir equivalencia semántica de identidad binaria. Si CI genera nuevos hashes, registrar y contrastar avisos/compilación con candidato anterior; si cambia algo funcional o composición/licencias injustificadamente, detener e informar; no certificar igualdad byte a byte no probada.
3. Publicar un commit técnico únicamente documental en misma rama y PR, con SHA nuevo. Registrar agents/tasks/CA-001/documentation-01-response.md en gobierno con rutas, diff y evidencia, comparación de comportamiento y cualquier limitación. No tocar STATUS/DECISIONS ni cerrar auditoría por cuenta propia. Coordinación pedirá revalidación independiente limitada al diff; validar arranque en equipo de Dirección y solicitar fusión solo tras conformidad. No fusionar ni iniciar CA-002.

La conformidad previa corresponde al candidato ac0930eb3f9cd53089d4d01245bbd1aa31f6c7e8. No se traslada automáticamente a nuevo SHA; el ajuste debe ser revalidado de forma focalizada.