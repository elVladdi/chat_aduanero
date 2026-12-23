# CA-001 — Revalidación independiente de Corrección 01

Fecha: 2026-12-23. Auditor ejecutor: ChatGPT, auditor independiente autorizado por Dirección y autor del dictamen inicial. Desarrollo: Claude Code, ratificado por Dirección.

**DICTAMEN: CONFORME CON OBSERVACIONES NO BLOQUEANTES.** Se revalidan y cierran AUDCA001-01, AUDCA001-02 y AUDCA001-03 para el alcance específico de CA-001, sobre el SHA corregido. RNF-06 / CA001-AC05 conforme en el uso limitado autorizado y artefacto CA-001 acreditado. No autoriza redistribución de herramientas, producción institucional, validación del equipo de Dirección, cierre integrado, fusión ni inicio de CA-002. El juicio es técnico-documental, no un dictamen jurídico.

## 1. Identidad, alcance y método

| Elemento | Identificación |
|---|---|
| Repositorio | elVladdi/chat_aduanero |
| Rama técnica | dev/CA-001-fundamentos-web |
| SHA anterior auditado | 72e7ab119bce866c59dd8eb5e3068ca4a23559a6 |
| SHA corregido inmutable | ac0930eb3f9cd53089d4d01245bbd1aa31f6c7e8 |
| Base main | 520a781cd968560f53a250e3a6e0ca62108cba16 |
| PR | #1 abierta, no fusionada |
| Gobierno consultado | 91bf622f60ce9a8b9aa075644277ef58e31c3791 |
| Dictamen inicial | b6bc1e73152066d51e09b0af6a5632c1458307ab |
| Entrega corrección | a0ecf2e092eab080b39c28952c704d67a344c185 |
| Encargo | agents/tasks/CA-001/correction-01-audit-prompt.md |

Leídos encargo, dictamen inicial, correction-01-prompt.md, correction-01-authorization.md, correction-01-response.md, coordinator-review-02.md, correction-01-3rdpartylicenses.txt, DECISIONS.md, DOCS de licencias/fundamentos, AGENTS.md, PROTOCOL.md, CODING_STANDARDS.md, SECURITY.md y STATUS.md. Se contrastó exclusivamente el delta y evidencias relacionadas. Los números de línea de archivos técnicos se refieren al SHA corregido, los de gobierno al SHA consultado. No se reabren criterios conformes sin impacto.

Git: ahead 1, behind 0 frente al candidato inicial; cuatro rutas modificadas: package.json, package-lock.json, angular.json y tests/arranque.test.mjs, todas autorizadas. Ninguna otra ruta modificada; main, estructura de 15 marcadores, aplicación, cuatro capas, servidor estático y CI sin cambios. PR #1 continúa con 11 archivos añadidos frente a main. Sin gobierno en el código. Confirmados HEAD de rama técnica y base.

Método: inspección estática de las cuatro rutas; comparación de árboles de dependencias y huellas locales de textos recuperados; cotejo de fuentes oficiales focalizadas (licencia exacta nueva, fuente de Angular afectada, textos de los cuatro componentes distribuidos, condiciones de navegadores); reutilización de logs ya verificados por Coordinación, no repetición de npm ci, build, pruebas, CI, logs ni experimento offline. No se obtuvo bundle JS o stats JSON crudo ni se ejecutaron navegadores. Se delimita evidencia reproducible de Desarrollo y CI frente a comprobación independiente directa.

## 2. Matriz de revalidación

| Hallazgo original | Evidencia de cierre | Resultado |
|---|---|---|
| AUDCA001-01 | Tres versiones objetadas eliminadas; 351 entradas / 337 pares reales con inventario exacto; único par nuevo 9.0.0 acreditado; aliases de tslib ya licenciada; fuente Angular confirma caminos de ejecución excluidos; NAPI referencia exacta corregida. | CERRADO. Deuda técnica temporal, OBSCA001-04. |
| AUDCA001-02 | Ratificación CA-ADR-011; obligaciones MPL/CC corregidas; hash de copia de licencias igual al log CI; cuatro textos íntegros coincidentes con fuentes oficiales; composición esbuild reportada, hash del JS y recuento consistentes, exclusión material restringido para esta compilación. | CERRADO, solo artefacto CA-001 y compilación autorizada. |
| AUDCA001-03 | Navegadores efectivos identificados; CA-ADR-013 autoriza ambos para pruebas de CA-001; términos del proveedor localizados y finalidad expresamente prevista por Google, incluyendo CfT versión exacta disponible; entorno Actions de desarrollo/pruebas. | CERRADO, alcance limitado; precisión territorial y de condiciones de binario como observación, no permiso institucional. |

Hallazgos bloqueantes pendientes: 0. Las observaciones no autorizan cambiar dependencias, configuración o navegador fuera de encargo aprobado.

## 3. AUDCA001-01 — Eliminación, licencias y mantenibilidad

### 3.1 Cobertura exacta del delta

Recuento por entradas de package-lock.json (excluida la raíz): 351; pares reales nombre/versión: 337, contabilizando el campo name en los alias; filas del inventario: 337. Coincidencia de todos los pares y SPDX, sin pares faltantes ni extra. 232 entradas con texto en paquete y 119 con repositorio (B); ninguna declarada solo categoría C. Comparación con 389 entradas / 377 pares originales: 41 pares retirados, 1 nuevo, 38 entradas menos. Las integridades registradas de pares conservados coinciden con el anterior. No se descargaron de nuevo tarballs.

SHA-256 independiente sobre texto UTF-8 del lockfile recuperado: fa56174aa85d986a9205803a1ca121233866807ab8048dad6a06a94a6914a954, coincide exactamente con inventario. Conteos: MIT 306; ISC 14; Apache-2.0 9; BSD-2-Clause 1; BSD-3-Clause 4; BlueOak-1.0.0 1; 0BSD 3; MPL-2.0 12; CC-BY-4.0 1. No se confunde 0BSD duplicada por alias con bibliotecas nuevas.

| Reserva original | Comprobación sobre nuevo lockfile |
|---|---|
| varint 6.0.0 | Ausente; sass-embedded real 1.108.2 y su árbol específico retirados. Alias node_modules/sass-embedded L5140 resuelve a tslib 2.8.1. |
| postcss-media-query-parser 0.2.3 | Ausente; beasties real 0.5.5 retirado. Alias node_modules/beasties L3487 resuelve a tslib 2.8.1. |
| proxy-agent-negotiate 1.1.0 | Ausente; https-proxy-agent 9.1.0 sustituido por 9.0.0 L4029, depende de agent-base 9.0.0 y debug ya acreditados. |
| @napi-rs/wasm-runtime 1.2.6 | Referencia de evidencia B corregida a [LICENSE exacta](https://github.com/napi-rs/napi-rs/blob/%40napi-rs/wasm-runtime%401.2.6/LICENSE), ya acreditada en auditoría inicial; dos entradas L3183 y L5463. No se reabre. |

Los alias de tslib comparten nombre real, versión, resolved, licencia 0BSD e integridad con tslib directa L5311 (sha512-oJFu94HQb+KVduSUQL7wnpmqnfmLsOA/nAh6b6EH0wCEoK0/mPeXU6c3wKDV83MkOuHPRHtSXKKU99IBazS/2w==). Los nombres de ruta siguen siendo beasties/sass-embedded pero su contenido no corresponde a esas herramientas. Se conserva [LICENSE.txt oficial de tslib v2.8.1](https://github.com/microsoft/tslib/blob/v2.8.1/LICENSE.txt), ya acreditado; no se exige otra descarga.

Único par nuevo, https-proxy-agent 9.0.0: [package.json exacto](https://github.com/TooTallNate/proxy-agents/blob/https-proxy-agent%409.0.0/packages/https-proxy-agent/package.json) confirma nombre, versión, MIT y Node >=20; [LICENSE exacta](https://github.com/TooTallNate/proxy-agents/blob/https-proxy-agent%409.0.0/packages/https-proxy-agent/LICENSE) (blob 008728cb51847dcff9c68cf1d9c30d76b9323457; 1.101 caracteres, aviso Nathan Rajlich 2013) coincide en identificación/longitud con el texto de paquete reportado. MIT permite los usos previstos preservando aviso y texto aplicables en copias/redistribuciones. Integridad registrada en lock: sha512-/MVmHp58WkOypgFhCLk4fzpPcFQvTJ/e6LBI7irpIO2HfxUbpmYoHF+KzipzJpxxzJu7aJNWQ0xojJ/dzV2G5g==, tarball e integridad verificados por Desarrollo antes de instalar (reutilizado; no descargado de nuevo por Auditoría). Inventario fila L335 registra versión/evidencia. Resuelta reserva en el candidato actual; no se declara retrospectivamente conforme la incorporación anterior.

### 3.2 Evaluación técnica de los overrides

El package.json L31–35 fuerza dos alias npm y una versión menor distinta a la solicitada por Angular build. No son sustituciones semánticas de Beasties o Sass Embedded. En el lockfile @angular/build sigue solicitando explícitamente beasties 0.5.5, sass-embedded 1.108.2 y https-proxy-agent 9.1.0; npm aplica overrides. El mecanismo no se presenta como soporte garantizado por Angular ni como implementación de esas herramientas.

Inspección independiente de Angular CLI/build **v22.3.2**, versión exacta:
- [index-html-generator.ts L83–92](https://github.com/angular/angular-cli/blob/v22.3.2/packages/angular/build/src/utils/index-file/index-html-generator.ts#L83-L92): registra plugins de fuentes y CSS crítico solo si opciones fonts.inline / styles.inlineCritical son verdaderas. [inline-critical-css.ts L20–36](https://github.com/angular/angular-cli/blob/v22.3.2/packages/angular/build/src/utils/index-file/inline-critical-css.ts#L20-L36) importa beasties de forma diferida al invocar la función. angular.json L25–29 configura estilos minify true, inlineCritical false, fonts false; para development L32–37 optimization false. No se usa esa herramienta con configuración vigente.
- [sass-language.ts L47–52 y L132–142](https://github.com/angular/angular-cli/blob/v22.3.2/packages/angular/build/src/tools/esbuild/stylesheets/sass-language.ts#L132-L142): servicio Sass se carga al encontrar un archivo Sass. [css-language.ts](https://github.com/angular/angular-cli/blob/v22.3.2/packages/angular/build/src/tools/esbuild/stylesheets/css-language.ts), [bundle-options.ts L63–65](https://github.com/angular/angular-cli/blob/v22.3.2/packages/angular/build/src/tools/esbuild/stylesheets/bundle-options.ts#L63-L65) y [stylesheet-plugin-factory.ts L124 y L271–272](https://github.com/angular/angular-cli/blob/v22.3.2/packages/angular/build/src/tools/esbuild/stylesheets/stylesheet-plugin-factory.ts#L124) ofrecen camino CSS separado, sin llamada al procesamiento Sass por simple CSS. No se confunde minificación normal con critical CSS. Desarrollo reporta error al habilitar Sass/critical CSS, no se reprodujo. El candidato no tiene CSS ni Sass.
- [inline-fonts.ts L196–212](https://github.com/angular/angular-cli/blob/v22.3.2/packages/angular/build/src/utils/index-file/inline-fonts.ts#L196-L212): uso de https-proxy-agent se limita al camino de obtención de fuentes con proxy/según Node; fonts false lo excluye. No acreditar compatibilidad funcional de la versión menor anterior en caminos que no se usan. Prohibición de fuentes remotas ya vigente; no generar un caso de proxy fuera del alcance.

**Juicio:** admisible como excepción temporal documentada para esta base mínima y razonablemente viable como punto de partida de CA-002 con CSS estándar local. CI del nuevo SHA demuestra la compilación/arranque de diagnóstico, no el futuro CSS. No bloquea por una funcionalidad no requerida. No es la estrategia preferida de mantenimiento a largo plazo: aliases pueden romperse si Angular cambia importaciones de estáticas/diferidas, validación de dependencias o flags; el nombre de paquete es semánticamente engañoso sin la guía; el downgrade sale de la versión fijada por build. docs/fundamentos-web.md sección Sustituciones explica consecuencias y revisión antes de actualizar. Registrar OBSCA001-04: mantener versiones fijas y restricciones explícitas (solo CSS ordinario, inlineCritical false y fonts false, sin Sass, sin fuentes remotas; no habilitar rutas afectadas); en CA-002 cuando Dirección autorice, comprobar compilación y arranque reales de la maqueta con estilos CSS (incluidos estilos de componentes según uso), no ejecutar ahora. Revisar los tres overrides antes de cambiar versión/configuración de Angular y antes de aceptar nuevos mecanismos que pudieran activarlos. Si se necesita Sass/critical CSS o aparece fallo de CSS normal, sustituir por alternativa legítima y acreditar licencias; no añadir abstracciones ni cambiar Angular por principio. No se exige que se conserven perpetuamente los alias.

**AUDCA001-01 CERRADO.**

## 4. AUDCA001-02 — Autorización y artefacto

CA-ADR-011 y correction-01-authorization.md registran el «Sí, ratifico con esas condiciones» de Dirección: lightningcss 1.33.0 y once binarios (MPL-2.0) y caniuse-lite 1.0.30001835 (CC-BY-4.0) solo compilación, sin modificar ni redistribuir, sujeto a avisos y composición. Los 13 permanecen en lock y todos en dev. El inventario corrige síntesis MPL (secc. 3.1–3.4; incluso código cubierto sin modificar si se distribuye; preservar avisos y fuentes de cubierto o acceso correspondiente, no de todo proyecto), CC-BY (secc. 2–4; atribución, enlace, cambios y sin restricciones adicionales incompatibles al compartir). Consultadas [MPL oficial](https://www.mozilla.org/en-US/MPL/2.0/) y [CC BY 4.0 oficial](https://creativecommons.org/licenses/by/4.0/legalcode.en), acorde a revisión inicial; el uso restringido sin redistribuir es compatible. No se expande aceptación a entrega de node_modules/caché, ni se presume que clasificación dev sola acredita exclusión.

### 4.1 Correspondencia de huellas y textos

| Archivo | SHA-256 reportado y contrastado con logs por Coordinación (Windows) |
|---|---|
| main-B7HEXIYK.js | 0bb1f11cc23132ec124c6d0bba0000089c7a8168498c38d15e00bd1399ae844b |
| 3rdpartylicenses.txt | 2209276d1da26bee8cb5c93f5a70e0d1a273775c865fb25ad8e150ef981ca9d4 |
| index.html | f694dda91d1777d5734b68851a057c9b4183ac6597e95ad0383af47c8c94c7f8 |

Reutilizada corroboración de las tres huellas en CI exacta. Comprobación independiente nueva **solo documental**: calculé SHA-256 sobre bytes UTF-8 de correction-01-3rdpartylicenses.txt recuperado en gobierno (blob 3bdb41765fb45f7bda16f87c3b2ea92e47f3f580; 14.957 caracteres): **2209276d1da26bee8cb5c93f5a70e0d1a273775c865fb25ad8e150ef981ca9d4**, idéntico al registro de CI. No se normalizaron finales de línea antes de hash. Separados cuatro bloques por delimitadores de aviso; cotejo exacto del cuerpo de licencia tras eliminar espacio externo de formato del extractor:

| Paquete distribuido | Texto de origen oficial exacto | Cotejo |
|---|---|---|
| @angular/core 22.3.4 | [MIT Angular v22.3.4](https://github.com/angular/angular/blob/v22.3.4/LICENSE) | Igual, texto completo, aviso Google |
| @angular/common 22.3.4 | mismo | Igual |
| @angular/platform-browser 22.3.4 | mismo | Igual |
| rxjs 7.8.2 | [Apache-2.0 RxJS 7.8.2](https://github.com/ReactiveX/rxjs/blob/7.8.2/LICENSE.txt) | Igual, texto completo |

No hay etiquetas/permisos omitidos entre los cuatro reportados ni MPL/CC-BY en el archivo de avisos. RxJS sin archivo NOTICE distribuido según cotejo de Desarrollo; fuente exacta de licencia íntegra confirmada (no se realizó descarga adicional del tarball). Extractor ng build activado; aviso debe entregarse siempre con dist. No afirmar que la prueba de tres nombres por sí sola comprueba avisos.

### 4.2 Composición y alcance probatorio

correction-01-response.md registra composición obtenida con stats-json de esbuild sobre candidato nuevo, Node exacto, Linux x64. El hash del JS de esa compilación coincide con CI Windows anterior en tabla, y Desarrollo reporta identidad byte a byte con antiguo JS conservado; se reutiliza el resultado, no se infiere por nombre. Suma de contribuciones comprobada: 71.693 core + 11.900 platform-browser + 8.568 RxJS + 378 common + 281 propio + 443 unión esbuild = **93.263 bytes**; 32 módulos terceros con contenido (5+2+22+3), 2 propios, código de unión del bundler sin origen tercero según metadatos reportados. 4 orígenes de terceros coherentes exactamente con la copia de avisos y sus versiones lockfile. Se reporta ausencia de módulos/entradas lightningcss/caniuse-lite, no aportación de compiler/tslib, no CSS ni otros recursos; los 3 archivos con hashes cubren el dist descrito. La diferencia de hash HTML Windows/Linux por CRLF es comprobación declarada por Desarrollo, no comprobación independiente de los dos archivos.

No se obtuvo stats JSON crudo ni JS para recalcular composición/hash directamente; se acredita por evidencia técnica de metadatos reportada y relación de hash Linux/CI contrastada, copia íntegra de avisos verificada independientemente, recuentos consistentes, fuente/configuración sin CSS/fuentes y comprobación de autorización. Suficiente para la compilación concreta de CA-001 bajo el encargo (no certificación general de todo build futuro). No queda dato material contradictorio que justifique repetir build o pedir otro artefacto de la misma evidencia en esta etapa. Cualquier nueva composición requiere revisar avisos/exclusión del material restringido, incluido código/datos generados cuando se incorporen estilos. No autorizar redistribución de herramientas ni ampliar la licencia a producción. **AUDCA001-02 CERRADO**.

## 5. AUDCA001-03 — Navegadores exactos y autorización

CA-ADR-013, respuesta de Desarrollo a0ecf2e: Dirección registra expresamente «Sí, autorizo ambos navegadores solo para pruebas de CA-001». No es autorización de Edge, otro binario, uso personal o entorno institucional.

| Entorno | Identidad y evidencia | Uso |
|---|---|---|
| CI GitHub windows-2025 | Google Chrome 159.0.8154.59 (chrome.exe, win32 x64); Windows Server 2025 10.0.26100; datos del archivo seleccionado extraídos por PowerShell; versión y producto en log verificado por Coordinación | Prueba headless de página local, navegador preinstalado, no modificado/redistribuido |
| Linux contenedor de Desarrollo | Google Chrome for Testing 159.0.8154.112 Linux x64, salida --version del wrapper google-chrome reportada por Desarrollo, con rectificación expresa de identidad anterior; ABOUT del binario remite a chrome://terms según Desarrollo | Prueba headless de contenido propio confiable, no modificación/redistribución del binario; no se acredita identidad de navegador histórico |

Inspección tests/arranque.test.mjs L62–83 y L116–124: se elige una ruta, se identifica **esa misma ruta** y se pasa como argumento de obtenerDom; Windows consulta ProductName/ProductVersion vía Get-Item LiteralPath y variable de entorno, sin interpolar ruta personal; Linux ejecuta --version; log muestra basename, plataforma y arquitectura (esta última del proceso Node, coincide con entorno x64 reportado). No se infiere versión solo del orden de rutas. Se reutiliza evidencia exacta de CI y declaración local; no se asegura hash/procedencia de cada ejecutable ni se reconstruye antigua CI. Versión local exacta además corroborada como disponible oficialmente: [panel Chrome for Testing](https://googlechromelabs.github.io/chrome-for-testing/?sec_link_scene=im&theme=light&use_xbridge3=true), snapshot consultado 2026-12-22T11:11:34.474Z, Stable 159.0.8154.112 r1739869, binario linux64 publicado por Google. Esto confirma existencia de versión, no verificación del archivo instalado en contenedor.

### 5.1 Condiciones oficiales y suficiencia

Fuentes consultadas por Auditoría el 2026-12-23:
- [Términos adicionales de Chrome](https://www.google.com/chrome/terms/) (30-09-2025): aplican al ejecutable, remiten a términos generales y a chrome://credits para partes abiertas; condiciones específicas de componentes (AVC). La prueba de texto local no codifica/reproduce video ni utiliza esos derechos específicos; no se alega derecho a copiar/modificar/redistribuir el ejecutable.
- [Términos generales Google](https://policies.google.com/terms), vigentes 30-07-2026, sección software: licencia de uso mundial, no exclusiva, sin regalía, personal/no transferible; no habilita copiar, modificar, distribuir, vender ni arrendar software; las partes abiertas se rigen también por sus licencias aplicables. Uso en nombre de organización requiere representante autorizado; Dirección autoriza el proyecto/entorno de pruebas, no se presume representación institucional. La prueba no automatiza acceso a contenido de Google ni utiliza cuenta del usuario.
- [Chrome for Testing documentación oficial](https://developer.chrome.com/docs/automation-and-testing/chrome-for-testing), [descarga de binarios versionados](https://developer.chrome.com/docs/automation-and-testing/download-test-binaries) y [automatización y pruebas](https://developer.chrome.com/docs/automation-and-testing): Google ofrece explícitamente un ejecutable de Chrome destinado a pruebas/automatización de aplicaciones web y contenido confiable; no navegación general. La publicación de versión exacta linux64 y referencia chrome://terms del ABOUT reportada vinculan esta variante con condiciones de uso del ejecutable Chrome, no con la licencia del repositorio de scripts. No localicé condiciones separadas que contradigan el uso descrito; no leí directamente chrome://terms del binario local ni el ABOUT original. No adjudico Apache-2.0 de scripts al ejecutable.
- [GitHub Terms for Additional Products and Features, Actions](https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features#actions) (27-08-2026): uso de runners hospedados permitido para desarrollo/pruebas del software asociado; no habilita redistribución ni reemplaza condiciones de cada producto. El uso Windows preinstalado, sin distribuir VM/SO, se circunscribe a ese servicio; no se pretende licencia de Windows independiente.

La consulta de términos generales devolvió la versión territorial EE.UU., incluso con hl=es-419 y gl=pe/PE; no se ha acreditado ubicación jurídica del runner/contendor ni aceptación de términos de una organización institucional. No se afirma revisión de edición territorial de Perú ni certificación de todas las cláusulas/avisos del binario. Para este caso preciso de automatización de página local confiable, sin empaquetado ni redistribución, el permiso mundial de uso identificado, la finalidad de producto explícita y oferta oficial de CfT, con la autorización registrada y la evidencia del binario en CI, aportan evidencia positiva suficiente del uso previsto, distinta de mera gratuidad o instalación. La incertidumbre residual (territorio y ausencia de lectura directa de términos embebidos en CfT) no demuestra incompatibilidad ni es material para aceptar la prueba CA-001 en su alcance; no extrapolar a otros usos ni a SUNAT. Si se cambia de edición, entorno, jurisdicción aplicable, modalidad de uso o se incorpora otro navegador, identificar versión/condiciones y autorización antes de nueva utilización. En el equipo de Dirección registrar navegador/permiso correspondiente cuando ejecute su validación. La autorización de Dirección no sustituye condiciones de Google. **AUDCA001-03 CERRADO**.

## 6. CI reutilizada, regresiones y VMG

[CI run 51434339806 / job 158935120226](https://github.com/elVladdi/chat_aduanero/actions/runs/51434339806/job/158935120226): metadatos comprobados, completed/success, head SHA ac0930eb3f9cd53089d4d01245bbd1aa31f6c7e8, nueve pasos success. Logs ya comprobados por Coordinación: checkout/rev-parse exacto, Windows x64, Node 24.24.0/npm 11.21.3, npm ci --ignore-scripts (222 instalados, 223 auditados, 0 vulnerabilidades reportadas entonces), build y **3/3** aprobadas; identidad de navegador y tres huellas anteriores. CI workflow y sus permisos de lectura, checkout explícito, acciones fijadas por SHA y credenciales no persistidas permanecen intactos. No se afirma ausencia actual de vulnerabilidades por resultado histórico. Desarrollo reporta 3/3 en Linux del SHA nuevo. No se rehicieron ensayos. Offline del sistema únicamente reportado en SHA inicial, sin repetición tras corrección; no se acredita offline Windows/Linux del SHA nuevo ni equipo de Dirección.

VMG afectado:
- Los tres JSON/lockfile no comentables se explican en fundamentos-web.md y licencias-dependencias.md (incluida regeneración npm exacta, alias, finalidad y limitaciones); no editar a mano. El archivo comentable modificado tests/arranque.test.mjs retiene creación/autor/desarrollador/historial 0.1.0 y registra 0.2.0, fecha, entradas/salidas/restricciones. Nuevos auxiliares con JSDoc español, nombres comprensibles, etapas numeradas de perfil/ejecución/limpieza en obtenerDom L87–114 e identificación y hashes agrupados mediante diagnósticos. VMG suficiente para el delta. No se reauditan los ocho encabezados anteriores.
- Test de avisos L126–135 calcula SHA-256 de cada archivo top-level de dist antes de aserción de tres paquetes; para los 3 archivos actuales es suficiente, no sustituye esta verificación documental. El test negativo de servidor L138–142 y comprobación DOM/200 se conservan. Guía explica ejecución, restricciones y trazabilidad.
- OBSCA001-01: tratamiento material conforme. L99 añade --no-sandbox solo por opt-in CONTENEDOR_AISLADO=1, elimina detección UID 0 automática del código propio; CI Windows no establece opt-in por configuración. No comprueba aislamiento real por sí mismo: responsabilidad del entorno autorizado. Wrapper Linux, según Desarrollo, añade --no-sandbox si root independientemente del test; por tanto no declarar que el opt-in controla wrappers externos. Uso del contenedor de prueba acotado autorizado, perfil temporal sin datos, no ejecutar pruebas como root fuera de contenedor aislado; no usar contenido no confiable. No verifica seguridad de contenedor. Mantener preferencia de usuario sin privilegios; no es código distribuido.
- OBSCA001-02: límites de red (DNS no impide IP/tráfico propio de navegador) y dist confiable sin enlaces/junctions precisados en guía, no reabrir servidor sin nuevo riesgo. En sección «Qué acreditan las pruebas» aún se usa enunciado absoluto de archivos fuera de dist; los límites explícitos y rutas negativas acotan su interpretación. Precisar al intervenir documentación; no bloquea. No afirmar aislamiento de red a nivel sistema por CSP/host resolver ni CDN/telemetría de navegador fuera de alcance.
- OBSCA001-03: mantener obsolescencia de dts-resolver 3.0.0 dev como deuda no bloqueante; no se aportó nueva evidencia de defecto.
- OBSCA001-04 (media, mantenibilidad): overrides documentados como excepción temporal, restricciones y prueba CSS ordinario en CA-002 establecidas en sección 3.2; revisar antes de modificar Angular/configuración. No certificar estilos aún.
- OBSCA001-05 (baja, documental): registrar en inventario condiciones oficiales de navegadores y esta conclusión de alcance, incluidas limitaciones CfT y territorio; la guía genérica Chrome/Edge/NAVEGADOR no autoriza automáticamente otros ejecutables. Antes de validar en equipo de Dirección registrar versión y autorización correspondiente; no se exige certificar entorno SUNAT. No ampliar CA-ADR-013.

## 7. Dictamen y siguiente paso

**CONFORME CON OBSERVACIONES NO BLOQUEANTES**. Cerrados los tres hallazgos bloqueantes y CA001-AC05/RNF-06 en el uso autorizado específico. AC01–04 y AC06–07 mantienen conformidad previa en alcance con las observaciones indicadas; no se reauditan. Solución de overrides aceptada de manera temporal y restringida, no arquitectura definitiva. No quedan hallazgos bloqueantes en el candidato corregido.

Apto para que Dirección realice validación humana de arranque en su equipo autorizado, sin transferir herramientas/cachés restringidas y sin presumir compatibilidad institucional. No fusionar PR #1 ni iniciar CA-002 sin aprobación posterior expresa. No modificar código ni STATUS/DECISIONS. Registro exclusivo de este dictamen en agents/tasks/CA-001/correction-01-audit-response.md, rama gov/GOV-001-inicializacion, commit separado, sin force. Solo aplica al SHA corregido indicado.
