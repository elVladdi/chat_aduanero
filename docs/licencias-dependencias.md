# Inventario de licencias de terceros — RNF-06

Fecha: 2026-12-23, revisado en la Corrección 01. Tarea CA-001. Elaborado por Desarrollo (Claude Code); pendiente de auditoría independiente. No es un dictamen jurídico.

Árbol cubierto: package-lock.json del SHA técnico ac0930eb3f9cd53089d4d01245bbd1aa31f6c7e8 (SHA-256 fa56174aa85d986a9205803a1ca121233866807ab8048dad6a06a94a6914a954). 351 entradas, 337 versiones distintas; incluye los binarios opcionales de todas las plataformas. En Windows x64 y Linux x64 se instalan 222.

El inventario anterior (389 entradas, SHA técnico 72e7ab1) se conserva en el historial de esta rama, commit 6a56dd6.

## Actualización CA-002 (maqueta visual)

Fecha: 2026-12-24 (UTC). SHA técnico 014fdc39b9d55d41d723eaea27faca90b5b8d5ef. Pendiente de auditoría.

- **Dependencias:** sin cambios. package-lock.json conserva la huella indicada arriba (calculada con finales de línea LF); el inventario sigue siendo válido y no se repitió.
- **Recursos nuevos:** ninguno de terceros. Los tres iconos y el CSS son originales; las fuentes son las instaladas en el sistema y no se distribuyen.
- **Avisos:** dist/3rdpartylicenses.txt es idéntico al de CA-001, SHA-256 2209276d1da26bee8cb5c93f5a70e0d1a273775c865fb25ad8e150ef981ca9d4. Contiene íntegro el LICENSE de los cuatro paquetes incluidos.
- **Material restringido:** ningún módulo de lightningcss ni caniuse-lite entre las 261 entradas analizadas, ni menciones en el JS. lightningcss y caniuse-lite siguen siendo solo herramientas de compilación.

Composición de main-7CDXT7OX.js (140.029 bytes; compilación local en Windows x64, Node.js 24.24.0), según `npx ng build --stats-json`:

| Origen | Bytes | Módulos con contenido | Licencia |
|---|---|---|---|
| @angular/core | 104.526 | 6 | MIT |
| Código propio, con su CSS y plantillas | 14.189 | 6 | Propio |
| @angular/platform-browser | 11.908 | 2 | MIT |
| rxjs | 8.585 | 22 | Apache-2.0 |
| @angular/common | 378 | 3 | MIT |
| Código de unión de esbuild | 443 | — | Sin origen de terceros en los metadatos |

Navegadores de prueba de CA-002, autorizados por Dirección en la sesión de Desarrollo solo para pruebas y capturas de esta tarea, sin modificar ni redistribuir:

| Navegador | Versión | Entorno | Condiciones |
|---|---|---|---|
| Microsoft Edge | 159.0.4402.78 | Equipo de desarrollo, Windows 11 x64 (10.0.26300) | Propietarias. Según los [términos de Microsoft Edge](https://www.microsoft.com/en-us/edge/server/download), en Windows rige la licencia del sistema operativo. Consultados mediante un buscador, no leídos íntegros; también en edge://terms |
| Google Chrome (CI) | La de la imagen de GitHub; la registra cada ejecución | windows-2025 x64 | Las ya descritas en «Herramientas fuera del lockfile» |

## Resultado
| Licencia (SPDX) | Entradas | Uso, modificación y distribución | Obligación principal | Decisión |
|---|---|---|---|---|
| MIT | 306 | Permitidos | Conservar aviso y texto | Aceptada |
| ISC | 14 | Permitidos | Conservar aviso | Aceptada |
| Apache-2.0 | 9 | Permitidos | Conservar licencia y avisos; indicar cambios | Aceptada |
| BSD-2-Clause, BSD-3-Clause | 5 | Permitidos | Conservar aviso; no usar nombres como aval | Aceptada |
| BlueOak-1.0.0 | 1 | Permitidos | Entregar texto o enlace | Aceptada |
| 0BSD | 3 (tslib y dos alias a tslib) | Permitidos | Ninguna; se conservan sus textos | Aceptada |
| MPL-2.0 | 12 | Permitidos | Al distribuir, incluso sin modificar: ver «Obligaciones de las licencias restringidas» | **Aceptada por Dirección**, condicionada |
| CC-BY-4.0 | 1 | Permitidos | Al compartir: ver «Obligaciones de las licencias restringidas» | **Aceptada por Dirección**, condicionada |

Ninguna entrada carece de licencia declarada.

### Decisiones de Dirección (ratificadas el 2026-12-23, CA-ADR-011)
- **lightningcss 1.33.0 y sus 11 binarios (MPL-2.0):** se eligió «Angular 22, aceptar MPL-2.0». Alternativa descartada: Angular 21, sin MPL-2.0, pero con soporte hasta 2027-06 y vulnerabilidades en npm audit.
- **caniuse-lite 1.0.30001835 (CC-BY-4.0):** se eligió «Aceptar CC-BY-4.0». Atribución: datos de caniuse.com, https://github.com/browserslist/caniuse-lite.
- **Condición de ambas:** solo como herramientas de compilación, sin modificar ni redistribuir. No autoriza trasladar node_modules ni una caché de npm.

### Obligaciones de las licencias restringidas
Se aplican solo si se distribuye el material; hoy no se distribuye.
- **MPL-2.0** (secciones 3.1 a 3.4 de https://www.mozilla.org/en-US/MPL/2.0/): **aunque no se modifique**, quien distribuya el código cubierto debe mantenerlo bajo MPL-2.0, conservar los avisos y, si entrega binarios, informar cómo obtener su código fuente. Los archivos modificados siguen bajo MPL-2.0. No alcanza al resto del proyecto.
- **CC-BY-4.0** (secciones 2 a 4 de https://creativecommons.org/licenses/by/4.0/legalcode.en): al compartir el material hay que atribuirlo según los avisos del proveedor, enlazar la licencia, indicar los cambios y no imponer restricciones adicionales.

## Qué se distribuye
El resultado compilado (dist) contiene código de @angular/core, @angular/common, @angular/platform-browser (MIT) y rxjs (Apache-2.0), según los metadatos de compilación detallados en agents/tasks/CA-001/correction-01-response.md. No contiene material MPL-2.0 ni CC-BY-4.0. La compilación genera dist/3rdpartylicenses.txt con sus textos íntegros (copia exacta en agents/tasks/CA-001/correction-01-3rdpartylicenses.txt); **debe acompañar siempre al artefacto**. No se incluyen fuentes, iconos ni otros recursos de terceros.

## Método
1. Se resolvió el árbol sin instalarlo (`npm install --package-lock-only --ignore-scripts`).
2. Se descargó el tarball oficial de cada entrada desde registry.npmjs.org y se comprobó su integridad: 389 de 389 coinciden con el lockfile.
3. Se comparó la licencia del package.json distribuido con la del lockfile: 389 de 389 coinciden.
4. Se clasificó automáticamente el texto de licencia incluido y se revisaron a mano las discrepancias y menciones a licencias restrictivas.
5. Después se instaló con `npm ci --ignore-scripts`. Tres paquetes MIT se instalaron entonces sin tener acreditado su texto, contra RNF-06; la Corrección 01 los elimina.
6. En la Corrección 01 se resolvió el nuevo árbol sin instalar, se comparó con el anterior y se acreditó el único paquete nuevo antes de instalarlo. Las demás versiones ya estaban verificadas; no se repitieron sus descargas.

Los pasos 2 y 3 se refieren al árbol inicial de 389 entradas.

| Evidencia | Entradas | Significado |
|---|---|---|
| texto en paquete | 232 | El tarball oficial contiene el texto, coherente con la licencia declarada |
| repositorio (B) | 119 | El tarball solo la declara; el texto se comprobó en el repositorio oficial y la etiqueta de la versión |

Repositorios de la evidencia B: angular/angular v22.3.4, evanw/esbuild v0.28.2, kriszyp/lmdb-js v3.5.9, kriszyp/msgpackr-extract v3.0.7, Brooooooklyn/nice v1.1.1, napi-rs/napi-rs @napi-rs/wasm-runtime@1.2.7 y [@napi-rs/wasm-runtime@1.2.6](https://github.com/napi-rs/napi-rs/blob/%40napi-rs/wasm-runtime%401.2.6/LICENSE) (esta última, localizada por Auditoría), oxc-project/oxc crates_v0.158.0, rolldown/rolldown v1.3.1 y v1.2.19, yuku-toolchain/yuku v0.27.0.

Recuento reproducible desde la raíz técnica:

~~~sh
node -e 'const p=require("./package-lock.json").packages,c={};for(const [k,v] of Object.entries(p))if(k){const l=v.license??"SIN LICENCIA";c[l]=(c[l]??0)+1}console.table(c)'
~~~

## Sustituciones (Corrección 01)
`overrides` de package.json elimina tres dependencias cuyo texto de licencia no existe en ninguna fuente oficial localizada:

| Eliminada | La introducía | Sustitución | Licencia |
|---|---|---|---|
| proxy-agent-negotiate 1.1.0 | https-proxy-agent 9.1.0 | https-proxy-agent 9.0.0, misma versión mayor | MIT, con LICENSE en el paquete (Copyright 2013 Nathan Rajlich) |
| postcss-media-query-parser 0.2.3 | beasties 0.5.5 | beasties se sustituye por un alias a tslib 2.8.1 | 0BSD, ya acreditada |
| varint 6.0.0 | sass-embedded 1.108.2 | sass-embedded se sustituye por un alias a tslib 2.8.1 | 0BSD, ya acreditada |

El alias deja un paquete inocuo donde Angular espera una herramienta que este proyecto no usa. Consecuencias en docs/fundamentos-web.md.

## Revisión manual
- **tslib:** su texto se parece a ISC, pero es 0BSD, como declara.
- **lightningcss:** las menciones a GPL y LGPL son la cláusula de licencias secundarias propia de MPL-2.0.
- **@modelcontextprotocol/core y server:** código Apache-2.0, con partes antiguas en MIT; su documentación es CC-BY-4.0. Solo desarrollo.
- **lmdb:** incluye LMDB (OpenLDAP Public License 2.8, permisiva) y lz4. El aviso de lz4 menciona GPLv2 para archivos fuera de `lib`; el paquete solo contiene `lib`, que es BSD-2-Clause.
- **rolldown y typescript:** incluyen avisos de componentes integrados. Una búsqueda de términos no halló GPL, LGPL, AGPL, SSPL ni restricciones no comerciales; no se leyó cada aviso completo.

## Herramientas fuera del lockfile
| Herramienta | Versión | Licencia | Evidencia | Uso |
|---|---|---|---|---|
| Node.js | 24.24.0 | MIT, con avisos de componentes | https://github.com/nodejs/node/blob/v24.24.0/LICENSE | Ejecución de herramientas |
| npm | 11.21.3 | Artistic-2.0 | https://github.com/npm/cli/blob/v11.21.3/LICENSE | Incluido en Node.js; sin modificar ni distribuir |
| actions/checkout | v7.0.1, 3d3c42e5aac5ba805825da76410c181273ba90b1 | MIT | LICENSE del repositorio en ese SHA | CI |
| actions/setup-node | v7.2.0, 8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce | MIT | LICENSE del repositorio en ese SHA | CI |
| Google Chrome (CI) | 159.0.8154.59, Windows x64 | Propietaria, condiciones de Google | https://www.google.com/chrome/terms/, consultada por Auditoría | Ejecuta las pruebas; no se modifica ni distribuye |
| Google Chrome for Testing (local) | 159.0.8154.112, Linux x64 | Propietaria; su archivo ABOUT remite a chrome://terms | Archivo ABOUT del navegador; términos no consultados directamente | Ejecuta las pruebas; no se modifica ni distribuye |
| Windows Server 2025 (CI) | 10.0.26100, imagen windows-2025-vs2026 20261213.340.1 | Propietaria, facilitada por GitHub | Condiciones de GitHub Actions: https://github.com/github/docs/blob/main/content/site-policy/github-terms/github-terms-for-additional-products-and-features.md | Entorno de CI |

**Pendiente:** el navegador del equipo de Dirección y el institucional se identificarán y autorizarán por separado. La licencia de Qwen no se ha evaluado; queda fuera de CA-001.

## Inventario completo
Propósito: las filas «aplicación» son dependencias de ejecución declaradas; las filas «desarrollo» sirven para compilar o servir localmente. «Requerido por» indica qué paquete introduce cada transitiva. Condiciones y decisión: las de su licencia en la tabla Resultado. El enlace abre los metadatos oficiales de la versión exacta, con su tarball y repositorio.

| Paquete | Versión | Relación | Ámbito | Requerido por | Licencia | Evidencia |
|---|---|---|---|---|---|---|
| [@ampproject/remapping](https://registry.npmjs.org/@ampproject/remapping/2.3.0) | 2.3.0 | transitiva | desarrollo | @angular/build | Apache-2.0 | texto en paquete |
| [@angular-devkit/architect](https://registry.npmjs.org/@angular-devkit/architect/0.2203.2) | 0.2203.2 | transitiva | desarrollo | @angular/build, @angular/cli | MIT | texto en paquete |
| [@angular-devkit/core](https://registry.npmjs.org/@angular-devkit/core/22.3.2) | 22.3.2 | transitiva | desarrollo | @angular-devkit/architect, @angular-devkit/schematics y 2 más | MIT | texto en paquete |
| [@angular-devkit/schematics](https://registry.npmjs.org/@angular-devkit/schematics/22.3.2) | 22.3.2 | transitiva | desarrollo | @angular/cli, @schematics/angular | MIT | texto en paquete |
| [@angular/build](https://registry.npmjs.org/@angular/build/22.3.2) | 22.3.2 | directa | desarrollo | — | MIT | texto en paquete |
| [@angular/cli](https://registry.npmjs.org/@angular/cli/22.3.2) | 22.3.2 | directa | desarrollo | — | MIT | texto en paquete |
| [@angular/common](https://registry.npmjs.org/@angular/common/22.3.4) | 22.3.4 | directa | aplicación | @angular/platform-browser | MIT | texto en paquete |
| [@angular/compiler](https://registry.npmjs.org/@angular/compiler/22.3.4) | 22.3.4 | directa | aplicación | @angular/build, @angular/compiler-cli y 1 más | MIT | texto en paquete |
| [@angular/compiler-cli](https://registry.npmjs.org/@angular/compiler-cli/22.3.4) | 22.3.4 | directa | desarrollo | @angular/build | MIT | repositorio (B) |
| [@angular/core](https://registry.npmjs.org/@angular/core/22.3.4) | 22.3.4 | directa | aplicación | @angular/build, @angular/common y 1 más | MIT | texto en paquete |
| [@angular/platform-browser](https://registry.npmjs.org/@angular/platform-browser/22.3.4) | 22.3.4 | directa | aplicación | @angular/build | MIT | texto en paquete |
| [@babel/code-frame](https://registry.npmjs.org/@babel/code-frame/8.1.8) | 8.1.8 | transitiva | desarrollo | @babel/core, @babel/template y 1 más | MIT | texto en paquete |
| [@babel/compat-data](https://registry.npmjs.org/@babel/compat-data/8.1.7) | 8.1.7 | transitiva | desarrollo | @babel/helper-compilation-targets | MIT | texto en paquete |
| [@babel/core](https://registry.npmjs.org/@babel/core/8.1.0) | 8.1.0 | transitiva | desarrollo | @angular/build, @angular/compiler-cli | MIT | texto en paquete |
| [@babel/generator](https://registry.npmjs.org/@babel/generator/8.1.9) | 8.1.9 | transitiva | desarrollo | @babel/core, @babel/traverse | MIT | texto en paquete |
| [@babel/helper-compilation-targets](https://registry.npmjs.org/@babel/helper-compilation-targets/8.1.5) | 8.1.5 | transitiva | desarrollo | @babel/core | MIT | texto en paquete |
| [@babel/helper-globals](https://registry.npmjs.org/@babel/helper-globals/8.1.7) | 8.1.7 | transitiva | desarrollo | @babel/traverse | MIT | texto en paquete |
| [@babel/helper-string-parser](https://registry.npmjs.org/@babel/helper-string-parser/8.1.8) | 8.1.8 | transitiva | desarrollo | @babel/types | MIT | texto en paquete |
| [@babel/helper-validator-identifier](https://registry.npmjs.org/@babel/helper-validator-identifier/8.1.8) | 8.1.8 | transitiva | desarrollo | @babel/code-frame, @babel/types | MIT | texto en paquete |
| [@babel/helper-validator-option](https://registry.npmjs.org/@babel/helper-validator-option/8.1.5) | 8.1.5 | transitiva | desarrollo | @babel/helper-compilation-targets | MIT | texto en paquete |
| [@babel/helpers](https://registry.npmjs.org/@babel/helpers/8.1.8) | 8.1.8 | transitiva | desarrollo | @babel/core | MIT | texto en paquete |
| [@babel/parser](https://registry.npmjs.org/@babel/parser/8.1.9) | 8.1.9 | transitiva | desarrollo | @babel/core, @babel/generator y 2 más | MIT | texto en paquete |
| [@babel/template](https://registry.npmjs.org/@babel/template/8.1.5) | 8.1.5 | transitiva | desarrollo | @babel/core, @babel/helpers y 1 más | MIT | texto en paquete |
| [@babel/traverse](https://registry.npmjs.org/@babel/traverse/8.1.8) | 8.1.8 | transitiva | desarrollo | @babel/core | MIT | texto en paquete |
| [@babel/types](https://registry.npmjs.org/@babel/types/8.1.8) | 8.1.8 | transitiva | desarrollo | @babel/core, @babel/generator y 4 más | MIT | texto en paquete |
| [@emnapi/core](https://registry.npmjs.org/@emnapi/core/2.0.0-alpha.6) | 2.0.0-alpha.6 | transitiva, opcional | desarrollo | @napi-rs/wasm-runtime, @oxc-parser/binding-wasm32-wasi y 1 más | MIT | texto en paquete |
| [@emnapi/core](https://registry.npmjs.org/@emnapi/core/2.0.0-beta.2) | 2.0.0-beta.2 | transitiva, opcional | desarrollo | @napi-rs/wasm-runtime, @oxc-parser/binding-wasm32-wasi y 1 más | MIT | texto en paquete |
| [@emnapi/runtime](https://registry.npmjs.org/@emnapi/runtime/2.0.0-alpha.6) | 2.0.0-alpha.6 | transitiva, opcional | desarrollo | @napi-rs/wasm-runtime, @oxc-parser/binding-wasm32-wasi y 1 más | MIT | texto en paquete |
| [@emnapi/runtime](https://registry.npmjs.org/@emnapi/runtime/2.0.0-beta.2) | 2.0.0-beta.2 | transitiva, opcional | desarrollo | @napi-rs/wasm-runtime, @oxc-parser/binding-wasm32-wasi y 1 más | MIT | texto en paquete |
| [@emnapi/wasi-threads](https://registry.npmjs.org/@emnapi/wasi-threads/2.2.0) | 2.2.0 | transitiva, opcional | desarrollo | @emnapi/core | MIT | texto en paquete |
| [@esbuild/aix-ppc64](https://registry.npmjs.org/@esbuild/aix-ppc64/0.28.2) | 0.28.2 | transitiva, opcional | desarrollo | esbuild | MIT | repositorio (B) |
| [@esbuild/android-arm](https://registry.npmjs.org/@esbuild/android-arm/0.28.2) | 0.28.2 | transitiva, opcional | desarrollo | esbuild | MIT | repositorio (B) |
| [@esbuild/android-arm64](https://registry.npmjs.org/@esbuild/android-arm64/0.28.2) | 0.28.2 | transitiva, opcional | desarrollo | esbuild | MIT | repositorio (B) |
| [@esbuild/android-x64](https://registry.npmjs.org/@esbuild/android-x64/0.28.2) | 0.28.2 | transitiva, opcional | desarrollo | esbuild | MIT | repositorio (B) |
| [@esbuild/darwin-arm64](https://registry.npmjs.org/@esbuild/darwin-arm64/0.28.2) | 0.28.2 | transitiva, opcional | desarrollo | esbuild | MIT | repositorio (B) |
| [@esbuild/darwin-x64](https://registry.npmjs.org/@esbuild/darwin-x64/0.28.2) | 0.28.2 | transitiva, opcional | desarrollo | esbuild | MIT | repositorio (B) |
| [@esbuild/freebsd-arm64](https://registry.npmjs.org/@esbuild/freebsd-arm64/0.28.2) | 0.28.2 | transitiva, opcional | desarrollo | esbuild | MIT | repositorio (B) |
| [@esbuild/freebsd-x64](https://registry.npmjs.org/@esbuild/freebsd-x64/0.28.2) | 0.28.2 | transitiva, opcional | desarrollo | esbuild | MIT | repositorio (B) |
| [@esbuild/linux-arm](https://registry.npmjs.org/@esbuild/linux-arm/0.28.2) | 0.28.2 | transitiva, opcional | desarrollo | esbuild | MIT | repositorio (B) |
| [@esbuild/linux-arm64](https://registry.npmjs.org/@esbuild/linux-arm64/0.28.2) | 0.28.2 | transitiva, opcional | desarrollo | esbuild | MIT | repositorio (B) |
| [@esbuild/linux-ia32](https://registry.npmjs.org/@esbuild/linux-ia32/0.28.2) | 0.28.2 | transitiva, opcional | desarrollo | esbuild | MIT | repositorio (B) |
| [@esbuild/linux-loong64](https://registry.npmjs.org/@esbuild/linux-loong64/0.28.2) | 0.28.2 | transitiva, opcional | desarrollo | esbuild | MIT | repositorio (B) |
| [@esbuild/linux-mips64el](https://registry.npmjs.org/@esbuild/linux-mips64el/0.28.2) | 0.28.2 | transitiva, opcional | desarrollo | esbuild | MIT | repositorio (B) |
| [@esbuild/linux-ppc64](https://registry.npmjs.org/@esbuild/linux-ppc64/0.28.2) | 0.28.2 | transitiva, opcional | desarrollo | esbuild | MIT | repositorio (B) |
| [@esbuild/linux-riscv64](https://registry.npmjs.org/@esbuild/linux-riscv64/0.28.2) | 0.28.2 | transitiva, opcional | desarrollo | esbuild | MIT | repositorio (B) |
| [@esbuild/linux-s390x](https://registry.npmjs.org/@esbuild/linux-s390x/0.28.2) | 0.28.2 | transitiva, opcional | desarrollo | esbuild | MIT | repositorio (B) |
| [@esbuild/linux-x64](https://registry.npmjs.org/@esbuild/linux-x64/0.28.2) | 0.28.2 | transitiva, opcional | desarrollo | esbuild | MIT | repositorio (B) |
| [@esbuild/netbsd-arm64](https://registry.npmjs.org/@esbuild/netbsd-arm64/0.28.2) | 0.28.2 | transitiva, opcional | desarrollo | esbuild | MIT | repositorio (B) |
| [@esbuild/netbsd-x64](https://registry.npmjs.org/@esbuild/netbsd-x64/0.28.2) | 0.28.2 | transitiva, opcional | desarrollo | esbuild | MIT | repositorio (B) |
| [@esbuild/openbsd-arm64](https://registry.npmjs.org/@esbuild/openbsd-arm64/0.28.2) | 0.28.2 | transitiva, opcional | desarrollo | esbuild | MIT | repositorio (B) |
| [@esbuild/openbsd-x64](https://registry.npmjs.org/@esbuild/openbsd-x64/0.28.2) | 0.28.2 | transitiva, opcional | desarrollo | esbuild | MIT | repositorio (B) |
| [@esbuild/openharmony-arm64](https://registry.npmjs.org/@esbuild/openharmony-arm64/0.28.2) | 0.28.2 | transitiva, opcional | desarrollo | esbuild | MIT | repositorio (B) |
| [@esbuild/sunos-x64](https://registry.npmjs.org/@esbuild/sunos-x64/0.28.2) | 0.28.2 | transitiva, opcional | desarrollo | esbuild | MIT | repositorio (B) |
| [@esbuild/win32-arm64](https://registry.npmjs.org/@esbuild/win32-arm64/0.28.2) | 0.28.2 | transitiva, opcional | desarrollo | esbuild | MIT | repositorio (B) |
| [@esbuild/win32-ia32](https://registry.npmjs.org/@esbuild/win32-ia32/0.28.2) | 0.28.2 | transitiva, opcional | desarrollo | esbuild | MIT | repositorio (B) |
| [@esbuild/win32-x64](https://registry.npmjs.org/@esbuild/win32-x64/0.28.2) | 0.28.2 | transitiva, opcional | desarrollo | esbuild | MIT | repositorio (B) |
| [@harperfast/extended-iterable](https://registry.npmjs.org/@harperfast/extended-iterable/1.0.7) | 1.0.7 | transitiva, opcional | desarrollo | lmdb | Apache-2.0 | texto en paquete |
| [@inquirer/ansi](https://registry.npmjs.org/@inquirer/ansi/2.1.2) | 2.1.2 | transitiva | desarrollo | @inquirer/checkbox, @inquirer/core y 2 más | MIT | texto en paquete |
| [@inquirer/checkbox](https://registry.npmjs.org/@inquirer/checkbox/5.3.2) | 5.3.2 | transitiva | desarrollo | @inquirer/prompts | MIT | texto en paquete |
| [@inquirer/confirm](https://registry.npmjs.org/@inquirer/confirm/6.4.0) | 6.4.0 | transitiva | desarrollo | @angular/build, @inquirer/prompts | MIT | texto en paquete |
| [@inquirer/core](https://registry.npmjs.org/@inquirer/core/12.1.2) | 12.1.2 | transitiva | desarrollo | @inquirer/checkbox, @inquirer/confirm y 8 más | MIT | texto en paquete |
| [@inquirer/editor](https://registry.npmjs.org/@inquirer/editor/5.5.1) | 5.5.1 | transitiva | desarrollo | @inquirer/prompts | MIT | texto en paquete |
| [@inquirer/expand](https://registry.npmjs.org/@inquirer/expand/5.2.2) | 5.2.2 | transitiva | desarrollo | @inquirer/prompts | MIT | texto en paquete |
| [@inquirer/external-editor](https://registry.npmjs.org/@inquirer/external-editor/3.1.2) | 3.1.2 | transitiva | desarrollo | @inquirer/editor | MIT | texto en paquete |
| [@inquirer/figures](https://registry.npmjs.org/@inquirer/figures/2.1.1) | 2.1.1 | transitiva | desarrollo | @inquirer/checkbox, @inquirer/core y 2 más | MIT | texto en paquete |
| [@inquirer/input](https://registry.npmjs.org/@inquirer/input/5.2.2) | 5.2.2 | transitiva | desarrollo | @inquirer/prompts | MIT | texto en paquete |
| [@inquirer/number](https://registry.npmjs.org/@inquirer/number/4.3.2) | 4.3.2 | transitiva | desarrollo | @inquirer/prompts | MIT | texto en paquete |
| [@inquirer/password](https://registry.npmjs.org/@inquirer/password/5.3.2) | 5.3.2 | transitiva | desarrollo | @inquirer/prompts | MIT | texto en paquete |
| [@inquirer/prompts](https://registry.npmjs.org/@inquirer/prompts/8.8.0) | 8.8.0 | transitiva | desarrollo | @angular/cli, @listr2/prompt-adapter-inquirer | MIT | texto en paquete |
| [@inquirer/rawlist](https://registry.npmjs.org/@inquirer/rawlist/5.4.2) | 5.4.2 | transitiva | desarrollo | @inquirer/prompts | MIT | texto en paquete |
| [@inquirer/search](https://registry.npmjs.org/@inquirer/search/4.4.2) | 4.4.2 | transitiva | desarrollo | @inquirer/prompts | MIT | texto en paquete |
| [@inquirer/select](https://registry.npmjs.org/@inquirer/select/5.3.2) | 5.3.2 | transitiva | desarrollo | @inquirer/prompts | MIT | texto en paquete |
| [@inquirer/type](https://registry.npmjs.org/@inquirer/type/4.3.0) | 4.3.0 | transitiva | desarrollo | @inquirer/checkbox, @inquirer/confirm y 10 más | MIT | texto en paquete |
| [@inquirer/type](https://registry.npmjs.org/@inquirer/type/4.3.2) | 4.3.2 | transitiva | desarrollo | @inquirer/checkbox, @inquirer/confirm y 10 más | MIT | texto en paquete |
| [@jridgewell/gen-mapping](https://registry.npmjs.org/@jridgewell/gen-mapping/0.3.13) | 0.3.13 | transitiva | desarrollo | @ampproject/remapping, @babel/generator | MIT | texto en paquete |
| [@jridgewell/gen-mapping](https://registry.npmjs.org/@jridgewell/gen-mapping/0.4.0-beta.0) | 0.4.0-beta.0 | transitiva | desarrollo | @ampproject/remapping, @babel/generator | MIT | texto en paquete |
| [@jridgewell/resolve-uri](https://registry.npmjs.org/@jridgewell/resolve-uri/3.1.3) | 3.1.3 | transitiva | desarrollo | @jridgewell/trace-mapping | MIT | texto en paquete |
| [@jridgewell/sourcemap-codec](https://registry.npmjs.org/@jridgewell/sourcemap-codec/1.6.0) | 1.6.0 | transitiva | desarrollo | @angular/compiler-cli, @jridgewell/gen-mapping y 2 más | MIT | texto en paquete |
| [@jridgewell/trace-mapping](https://registry.npmjs.org/@jridgewell/trace-mapping/0.3.31) | 0.3.31 | transitiva | desarrollo | @ampproject/remapping, @babel/generator y 1 más | MIT | texto en paquete |
| [@listr2/prompt-adapter-inquirer](https://registry.npmjs.org/@listr2/prompt-adapter-inquirer/4.3.4) | 4.3.4 | transitiva | desarrollo | @angular/cli | MIT | texto en paquete |
| [@lmdb/lmdb-darwin-arm64](https://registry.npmjs.org/@lmdb/lmdb-darwin-arm64/3.5.9) | 3.5.9 | transitiva, opcional | desarrollo | lmdb | MIT | repositorio (B) |
| [@lmdb/lmdb-darwin-x64](https://registry.npmjs.org/@lmdb/lmdb-darwin-x64/3.5.9) | 3.5.9 | transitiva, opcional | desarrollo | lmdb | MIT | repositorio (B) |
| [@lmdb/lmdb-linux-arm](https://registry.npmjs.org/@lmdb/lmdb-linux-arm/3.5.9) | 3.5.9 | transitiva, opcional | desarrollo | lmdb | MIT | repositorio (B) |
| [@lmdb/lmdb-linux-arm64](https://registry.npmjs.org/@lmdb/lmdb-linux-arm64/3.5.9) | 3.5.9 | transitiva, opcional | desarrollo | lmdb | MIT | repositorio (B) |
| [@lmdb/lmdb-linux-x64](https://registry.npmjs.org/@lmdb/lmdb-linux-x64/3.5.9) | 3.5.9 | transitiva, opcional | desarrollo | lmdb | MIT | repositorio (B) |
| [@lmdb/lmdb-win32-arm64](https://registry.npmjs.org/@lmdb/lmdb-win32-arm64/3.5.9) | 3.5.9 | transitiva, opcional | desarrollo | lmdb | MIT | repositorio (B) |
| [@lmdb/lmdb-win32-x64](https://registry.npmjs.org/@lmdb/lmdb-win32-x64/3.5.9) | 3.5.9 | transitiva, opcional | desarrollo | lmdb | MIT | repositorio (B) |
| [@modelcontextprotocol/core](https://registry.npmjs.org/@modelcontextprotocol/core/2.4.0) | 2.4.0 | transitiva | desarrollo | @modelcontextprotocol/server | Apache-2.0 | texto en paquete |
| [@modelcontextprotocol/server](https://registry.npmjs.org/@modelcontextprotocol/server/2.4.0) | 2.4.0 | transitiva | desarrollo | @angular/cli | Apache-2.0 | texto en paquete |
| [@msgpackr-extract/msgpackr-extract-darwin-arm64](https://registry.npmjs.org/@msgpackr-extract/msgpackr-extract-darwin-arm64/3.0.7) | 3.0.7 | transitiva, opcional | desarrollo | msgpackr-extract | MIT | repositorio (B) |
| [@msgpackr-extract/msgpackr-extract-darwin-x64](https://registry.npmjs.org/@msgpackr-extract/msgpackr-extract-darwin-x64/3.0.7) | 3.0.7 | transitiva, opcional | desarrollo | msgpackr-extract | MIT | repositorio (B) |
| [@msgpackr-extract/msgpackr-extract-linux-arm](https://registry.npmjs.org/@msgpackr-extract/msgpackr-extract-linux-arm/3.0.7) | 3.0.7 | transitiva, opcional | desarrollo | msgpackr-extract | MIT | repositorio (B) |
| [@msgpackr-extract/msgpackr-extract-linux-arm64](https://registry.npmjs.org/@msgpackr-extract/msgpackr-extract-linux-arm64/3.0.7) | 3.0.7 | transitiva, opcional | desarrollo | msgpackr-extract | MIT | repositorio (B) |
| [@msgpackr-extract/msgpackr-extract-linux-x64](https://registry.npmjs.org/@msgpackr-extract/msgpackr-extract-linux-x64/3.0.7) | 3.0.7 | transitiva, opcional | desarrollo | msgpackr-extract | MIT | repositorio (B) |
| [@msgpackr-extract/msgpackr-extract-win32-x64](https://registry.npmjs.org/@msgpackr-extract/msgpackr-extract-win32-x64/3.0.7) | 3.0.7 | transitiva, opcional | desarrollo | msgpackr-extract | MIT | repositorio (B) |
| [@napi-rs/nice](https://registry.npmjs.org/@napi-rs/nice/1.1.1) | 1.1.1 | transitiva, opcional | desarrollo | piscina | MIT | texto en paquete |
| [@napi-rs/nice-android-arm-eabi](https://registry.npmjs.org/@napi-rs/nice-android-arm-eabi/1.1.1) | 1.1.1 | transitiva, opcional | desarrollo | @napi-rs/nice | MIT | repositorio (B) |
| [@napi-rs/nice-android-arm64](https://registry.npmjs.org/@napi-rs/nice-android-arm64/1.1.1) | 1.1.1 | transitiva, opcional | desarrollo | @napi-rs/nice | MIT | repositorio (B) |
| [@napi-rs/nice-darwin-arm64](https://registry.npmjs.org/@napi-rs/nice-darwin-arm64/1.1.1) | 1.1.1 | transitiva, opcional | desarrollo | @napi-rs/nice | MIT | repositorio (B) |
| [@napi-rs/nice-darwin-x64](https://registry.npmjs.org/@napi-rs/nice-darwin-x64/1.1.1) | 1.1.1 | transitiva, opcional | desarrollo | @napi-rs/nice | MIT | repositorio (B) |
| [@napi-rs/nice-freebsd-x64](https://registry.npmjs.org/@napi-rs/nice-freebsd-x64/1.1.1) | 1.1.1 | transitiva, opcional | desarrollo | @napi-rs/nice | MIT | repositorio (B) |
| [@napi-rs/nice-linux-arm-gnueabihf](https://registry.npmjs.org/@napi-rs/nice-linux-arm-gnueabihf/1.1.1) | 1.1.1 | transitiva, opcional | desarrollo | @napi-rs/nice | MIT | repositorio (B) |
| [@napi-rs/nice-linux-arm64-gnu](https://registry.npmjs.org/@napi-rs/nice-linux-arm64-gnu/1.1.1) | 1.1.1 | transitiva, opcional | desarrollo | @napi-rs/nice | MIT | repositorio (B) |
| [@napi-rs/nice-linux-arm64-musl](https://registry.npmjs.org/@napi-rs/nice-linux-arm64-musl/1.1.1) | 1.1.1 | transitiva, opcional | desarrollo | @napi-rs/nice | MIT | repositorio (B) |
| [@napi-rs/nice-linux-ppc64-gnu](https://registry.npmjs.org/@napi-rs/nice-linux-ppc64-gnu/1.1.1) | 1.1.1 | transitiva, opcional | desarrollo | @napi-rs/nice | MIT | repositorio (B) |
| [@napi-rs/nice-linux-riscv64-gnu](https://registry.npmjs.org/@napi-rs/nice-linux-riscv64-gnu/1.1.1) | 1.1.1 | transitiva, opcional | desarrollo | @napi-rs/nice | MIT | repositorio (B) |
| [@napi-rs/nice-linux-s390x-gnu](https://registry.npmjs.org/@napi-rs/nice-linux-s390x-gnu/1.1.1) | 1.1.1 | transitiva, opcional | desarrollo | @napi-rs/nice | MIT | repositorio (B) |
| [@napi-rs/nice-linux-x64-gnu](https://registry.npmjs.org/@napi-rs/nice-linux-x64-gnu/1.1.1) | 1.1.1 | transitiva, opcional | desarrollo | @napi-rs/nice | MIT | repositorio (B) |
| [@napi-rs/nice-linux-x64-musl](https://registry.npmjs.org/@napi-rs/nice-linux-x64-musl/1.1.1) | 1.1.1 | transitiva, opcional | desarrollo | @napi-rs/nice | MIT | repositorio (B) |
| [@napi-rs/nice-openharmony-arm64](https://registry.npmjs.org/@napi-rs/nice-openharmony-arm64/1.1.1) | 1.1.1 | transitiva, opcional | desarrollo | @napi-rs/nice | MIT | repositorio (B) |
| [@napi-rs/nice-win32-arm64-msvc](https://registry.npmjs.org/@napi-rs/nice-win32-arm64-msvc/1.1.1) | 1.1.1 | transitiva, opcional | desarrollo | @napi-rs/nice | MIT | repositorio (B) |
| [@napi-rs/nice-win32-ia32-msvc](https://registry.npmjs.org/@napi-rs/nice-win32-ia32-msvc/1.1.1) | 1.1.1 | transitiva, opcional | desarrollo | @napi-rs/nice | MIT | repositorio (B) |
| [@napi-rs/nice-win32-x64-msvc](https://registry.npmjs.org/@napi-rs/nice-win32-x64-msvc/1.1.1) | 1.1.1 | transitiva, opcional | desarrollo | @napi-rs/nice | MIT | repositorio (B) |
| [@napi-rs/wasm-runtime](https://registry.npmjs.org/@napi-rs/wasm-runtime/1.2.6) | 1.2.6 | transitiva, opcional | desarrollo | @oxc-parser/binding-wasm32-wasi, @rolldown/binding-wasm32-wasi | MIT | repositorio (B) |
| [@napi-rs/wasm-runtime](https://registry.npmjs.org/@napi-rs/wasm-runtime/1.2.7) | 1.2.7 | transitiva, opcional | desarrollo | @oxc-parser/binding-wasm32-wasi, @rolldown/binding-wasm32-wasi | MIT | repositorio (B) |
| [@oxc-parser/binding-android-arm-eabi](https://registry.npmjs.org/@oxc-parser/binding-android-arm-eabi/0.158.0) | 0.158.0 | transitiva, opcional | desarrollo | oxc-parser | MIT | repositorio (B) |
| [@oxc-parser/binding-android-arm64](https://registry.npmjs.org/@oxc-parser/binding-android-arm64/0.158.0) | 0.158.0 | transitiva, opcional | desarrollo | oxc-parser | MIT | repositorio (B) |
| [@oxc-parser/binding-darwin-arm64](https://registry.npmjs.org/@oxc-parser/binding-darwin-arm64/0.158.0) | 0.158.0 | transitiva, opcional | desarrollo | oxc-parser | MIT | repositorio (B) |
| [@oxc-parser/binding-darwin-x64](https://registry.npmjs.org/@oxc-parser/binding-darwin-x64/0.158.0) | 0.158.0 | transitiva, opcional | desarrollo | oxc-parser | MIT | repositorio (B) |
| [@oxc-parser/binding-freebsd-x64](https://registry.npmjs.org/@oxc-parser/binding-freebsd-x64/0.158.0) | 0.158.0 | transitiva, opcional | desarrollo | oxc-parser | MIT | repositorio (B) |
| [@oxc-parser/binding-linux-arm-gnueabihf](https://registry.npmjs.org/@oxc-parser/binding-linux-arm-gnueabihf/0.158.0) | 0.158.0 | transitiva, opcional | desarrollo | oxc-parser | MIT | repositorio (B) |
| [@oxc-parser/binding-linux-arm-musleabihf](https://registry.npmjs.org/@oxc-parser/binding-linux-arm-musleabihf/0.158.0) | 0.158.0 | transitiva, opcional | desarrollo | oxc-parser | MIT | repositorio (B) |
| [@oxc-parser/binding-linux-arm64-gnu](https://registry.npmjs.org/@oxc-parser/binding-linux-arm64-gnu/0.158.0) | 0.158.0 | transitiva, opcional | desarrollo | oxc-parser | MIT | repositorio (B) |
| [@oxc-parser/binding-linux-arm64-musl](https://registry.npmjs.org/@oxc-parser/binding-linux-arm64-musl/0.158.0) | 0.158.0 | transitiva, opcional | desarrollo | oxc-parser | MIT | repositorio (B) |
| [@oxc-parser/binding-linux-ppc64-gnu](https://registry.npmjs.org/@oxc-parser/binding-linux-ppc64-gnu/0.158.0) | 0.158.0 | transitiva, opcional | desarrollo | oxc-parser | MIT | repositorio (B) |
| [@oxc-parser/binding-linux-riscv64-gnu](https://registry.npmjs.org/@oxc-parser/binding-linux-riscv64-gnu/0.158.0) | 0.158.0 | transitiva, opcional | desarrollo | oxc-parser | MIT | repositorio (B) |
| [@oxc-parser/binding-linux-riscv64-musl](https://registry.npmjs.org/@oxc-parser/binding-linux-riscv64-musl/0.158.0) | 0.158.0 | transitiva, opcional | desarrollo | oxc-parser | MIT | repositorio (B) |
| [@oxc-parser/binding-linux-s390x-gnu](https://registry.npmjs.org/@oxc-parser/binding-linux-s390x-gnu/0.158.0) | 0.158.0 | transitiva, opcional | desarrollo | oxc-parser | MIT | repositorio (B) |
| [@oxc-parser/binding-linux-x64-gnu](https://registry.npmjs.org/@oxc-parser/binding-linux-x64-gnu/0.158.0) | 0.158.0 | transitiva, opcional | desarrollo | oxc-parser | MIT | repositorio (B) |
| [@oxc-parser/binding-linux-x64-musl](https://registry.npmjs.org/@oxc-parser/binding-linux-x64-musl/0.158.0) | 0.158.0 | transitiva, opcional | desarrollo | oxc-parser | MIT | repositorio (B) |
| [@oxc-parser/binding-openharmony-arm64](https://registry.npmjs.org/@oxc-parser/binding-openharmony-arm64/0.158.0) | 0.158.0 | transitiva, opcional | desarrollo | oxc-parser | MIT | repositorio (B) |
| [@oxc-parser/binding-wasm32-wasi](https://registry.npmjs.org/@oxc-parser/binding-wasm32-wasi/0.158.0) | 0.158.0 | transitiva, opcional | desarrollo | @angular/build | MIT | repositorio (B) |
| [@oxc-parser/binding-win32-arm64-msvc](https://registry.npmjs.org/@oxc-parser/binding-win32-arm64-msvc/0.158.0) | 0.158.0 | transitiva, opcional | desarrollo | oxc-parser | MIT | repositorio (B) |
| [@oxc-parser/binding-win32-ia32-msvc](https://registry.npmjs.org/@oxc-parser/binding-win32-ia32-msvc/0.158.0) | 0.158.0 | transitiva, opcional | desarrollo | oxc-parser | MIT | repositorio (B) |
| [@oxc-parser/binding-win32-x64-msvc](https://registry.npmjs.org/@oxc-parser/binding-win32-x64-msvc/0.158.0) | 0.158.0 | transitiva, opcional | desarrollo | oxc-parser | MIT | repositorio (B) |
| [@oxc-project/types](https://registry.npmjs.org/@oxc-project/types/0.156.0) | 0.156.0 | transitiva | desarrollo | oxc-parser, rolldown | MIT | texto en paquete |
| [@oxc-project/types](https://registry.npmjs.org/@oxc-project/types/0.157.0) | 0.157.0 | transitiva | desarrollo | oxc-parser, rolldown | MIT | texto en paquete |
| [@oxc-project/types](https://registry.npmjs.org/@oxc-project/types/0.158.0) | 0.158.0 | transitiva | desarrollo | oxc-parser, rolldown | MIT | texto en paquete |
| [@parcel/watcher](https://registry.npmjs.org/@parcel/watcher/2.6.0) | 2.6.0 | transitiva | desarrollo | @angular/build, sass | MIT | texto en paquete |
| [@parcel/watcher-android-arm64](https://registry.npmjs.org/@parcel/watcher-android-arm64/2.6.0) | 2.6.0 | transitiva, opcional | desarrollo | @parcel/watcher | MIT | texto en paquete |
| [@parcel/watcher-darwin-arm64](https://registry.npmjs.org/@parcel/watcher-darwin-arm64/2.6.0) | 2.6.0 | transitiva, opcional | desarrollo | @parcel/watcher | MIT | texto en paquete |
| [@parcel/watcher-darwin-x64](https://registry.npmjs.org/@parcel/watcher-darwin-x64/2.6.0) | 2.6.0 | transitiva, opcional | desarrollo | @parcel/watcher | MIT | texto en paquete |
| [@parcel/watcher-freebsd-x64](https://registry.npmjs.org/@parcel/watcher-freebsd-x64/2.6.0) | 2.6.0 | transitiva, opcional | desarrollo | @parcel/watcher | MIT | texto en paquete |
| [@parcel/watcher-linux-arm-glibc](https://registry.npmjs.org/@parcel/watcher-linux-arm-glibc/2.6.0) | 2.6.0 | transitiva, opcional | desarrollo | @parcel/watcher | MIT | texto en paquete |
| [@parcel/watcher-linux-arm-musl](https://registry.npmjs.org/@parcel/watcher-linux-arm-musl/2.6.0) | 2.6.0 | transitiva, opcional | desarrollo | @parcel/watcher | MIT | texto en paquete |
| [@parcel/watcher-linux-arm64-glibc](https://registry.npmjs.org/@parcel/watcher-linux-arm64-glibc/2.6.0) | 2.6.0 | transitiva, opcional | desarrollo | @parcel/watcher | MIT | texto en paquete |
| [@parcel/watcher-linux-arm64-musl](https://registry.npmjs.org/@parcel/watcher-linux-arm64-musl/2.6.0) | 2.6.0 | transitiva, opcional | desarrollo | @parcel/watcher | MIT | texto en paquete |
| [@parcel/watcher-linux-x64-glibc](https://registry.npmjs.org/@parcel/watcher-linux-x64-glibc/2.6.0) | 2.6.0 | transitiva, opcional | desarrollo | @parcel/watcher | MIT | texto en paquete |
| [@parcel/watcher-linux-x64-musl](https://registry.npmjs.org/@parcel/watcher-linux-x64-musl/2.6.0) | 2.6.0 | transitiva, opcional | desarrollo | @parcel/watcher | MIT | texto en paquete |
| [@parcel/watcher-win32-arm64](https://registry.npmjs.org/@parcel/watcher-win32-arm64/2.6.0) | 2.6.0 | transitiva, opcional | desarrollo | @parcel/watcher | MIT | texto en paquete |
| [@parcel/watcher-win32-x64](https://registry.npmjs.org/@parcel/watcher-win32-x64/2.6.0) | 2.6.0 | transitiva, opcional | desarrollo | @parcel/watcher | MIT | texto en paquete |
| [@rolldown/binding-android-arm-eabi](https://registry.npmjs.org/@rolldown/binding-android-arm-eabi/1.2.19) | 1.2.19 | transitiva, opcional | desarrollo | rolldown | MIT | repositorio (B) |
| [@rolldown/binding-android-arm-eabi](https://registry.npmjs.org/@rolldown/binding-android-arm-eabi/1.3.1) | 1.3.1 | transitiva, opcional | desarrollo | rolldown | MIT | repositorio (B) |
| [@rolldown/binding-android-arm64](https://registry.npmjs.org/@rolldown/binding-android-arm64/1.2.19) | 1.2.19 | transitiva, opcional | desarrollo | rolldown | MIT | repositorio (B) |
| [@rolldown/binding-android-arm64](https://registry.npmjs.org/@rolldown/binding-android-arm64/1.3.1) | 1.3.1 | transitiva, opcional | desarrollo | rolldown | MIT | repositorio (B) |
| [@rolldown/binding-darwin-arm64](https://registry.npmjs.org/@rolldown/binding-darwin-arm64/1.2.19) | 1.2.19 | transitiva, opcional | desarrollo | rolldown | MIT | repositorio (B) |
| [@rolldown/binding-darwin-arm64](https://registry.npmjs.org/@rolldown/binding-darwin-arm64/1.3.1) | 1.3.1 | transitiva, opcional | desarrollo | rolldown | MIT | repositorio (B) |
| [@rolldown/binding-darwin-x64](https://registry.npmjs.org/@rolldown/binding-darwin-x64/1.2.19) | 1.2.19 | transitiva, opcional | desarrollo | rolldown | MIT | repositorio (B) |
| [@rolldown/binding-darwin-x64](https://registry.npmjs.org/@rolldown/binding-darwin-x64/1.3.1) | 1.3.1 | transitiva, opcional | desarrollo | rolldown | MIT | repositorio (B) |
| [@rolldown/binding-freebsd-x64](https://registry.npmjs.org/@rolldown/binding-freebsd-x64/1.2.19) | 1.2.19 | transitiva, opcional | desarrollo | rolldown | MIT | repositorio (B) |
| [@rolldown/binding-freebsd-x64](https://registry.npmjs.org/@rolldown/binding-freebsd-x64/1.3.1) | 1.3.1 | transitiva, opcional | desarrollo | rolldown | MIT | repositorio (B) |
| [@rolldown/binding-linux-arm-gnueabihf](https://registry.npmjs.org/@rolldown/binding-linux-arm-gnueabihf/1.2.19) | 1.2.19 | transitiva, opcional | desarrollo | rolldown | MIT | repositorio (B) |
| [@rolldown/binding-linux-arm-gnueabihf](https://registry.npmjs.org/@rolldown/binding-linux-arm-gnueabihf/1.3.1) | 1.3.1 | transitiva, opcional | desarrollo | rolldown | MIT | repositorio (B) |
| [@rolldown/binding-linux-arm64-gnu](https://registry.npmjs.org/@rolldown/binding-linux-arm64-gnu/1.2.19) | 1.2.19 | transitiva, opcional | desarrollo | rolldown | MIT | repositorio (B) |
| [@rolldown/binding-linux-arm64-gnu](https://registry.npmjs.org/@rolldown/binding-linux-arm64-gnu/1.3.1) | 1.3.1 | transitiva, opcional | desarrollo | rolldown | MIT | repositorio (B) |
| [@rolldown/binding-linux-arm64-musl](https://registry.npmjs.org/@rolldown/binding-linux-arm64-musl/1.2.19) | 1.2.19 | transitiva, opcional | desarrollo | rolldown | MIT | repositorio (B) |
| [@rolldown/binding-linux-arm64-musl](https://registry.npmjs.org/@rolldown/binding-linux-arm64-musl/1.3.1) | 1.3.1 | transitiva, opcional | desarrollo | rolldown | MIT | repositorio (B) |
| [@rolldown/binding-linux-ppc64-gnu](https://registry.npmjs.org/@rolldown/binding-linux-ppc64-gnu/1.2.19) | 1.2.19 | transitiva, opcional | desarrollo | rolldown | MIT | repositorio (B) |
| [@rolldown/binding-linux-ppc64-gnu](https://registry.npmjs.org/@rolldown/binding-linux-ppc64-gnu/1.3.1) | 1.3.1 | transitiva, opcional | desarrollo | rolldown | MIT | repositorio (B) |
| [@rolldown/binding-linux-s390x-gnu](https://registry.npmjs.org/@rolldown/binding-linux-s390x-gnu/1.2.19) | 1.2.19 | transitiva, opcional | desarrollo | rolldown | MIT | repositorio (B) |
| [@rolldown/binding-linux-s390x-gnu](https://registry.npmjs.org/@rolldown/binding-linux-s390x-gnu/1.3.1) | 1.3.1 | transitiva, opcional | desarrollo | rolldown | MIT | repositorio (B) |
| [@rolldown/binding-linux-x64-gnu](https://registry.npmjs.org/@rolldown/binding-linux-x64-gnu/1.2.19) | 1.2.19 | transitiva, opcional | desarrollo | rolldown | MIT | repositorio (B) |
| [@rolldown/binding-linux-x64-gnu](https://registry.npmjs.org/@rolldown/binding-linux-x64-gnu/1.3.1) | 1.3.1 | transitiva, opcional | desarrollo | rolldown | MIT | repositorio (B) |
| [@rolldown/binding-linux-x64-musl](https://registry.npmjs.org/@rolldown/binding-linux-x64-musl/1.2.19) | 1.2.19 | transitiva, opcional | desarrollo | rolldown | MIT | repositorio (B) |
| [@rolldown/binding-linux-x64-musl](https://registry.npmjs.org/@rolldown/binding-linux-x64-musl/1.3.1) | 1.3.1 | transitiva, opcional | desarrollo | rolldown | MIT | repositorio (B) |
| [@rolldown/binding-openharmony-arm64](https://registry.npmjs.org/@rolldown/binding-openharmony-arm64/1.2.19) | 1.2.19 | transitiva, opcional | desarrollo | rolldown | MIT | repositorio (B) |
| [@rolldown/binding-openharmony-arm64](https://registry.npmjs.org/@rolldown/binding-openharmony-arm64/1.3.1) | 1.3.1 | transitiva, opcional | desarrollo | rolldown | MIT | repositorio (B) |
| [@rolldown/binding-wasm32-wasi](https://registry.npmjs.org/@rolldown/binding-wasm32-wasi/1.2.19) | 1.2.19 | transitiva, opcional | desarrollo | rolldown | MIT | repositorio (B) |
| [@rolldown/binding-wasm32-wasi](https://registry.npmjs.org/@rolldown/binding-wasm32-wasi/1.3.1) | 1.3.1 | transitiva, opcional | desarrollo | rolldown | MIT | repositorio (B) |
| [@rolldown/binding-win32-arm64-msvc](https://registry.npmjs.org/@rolldown/binding-win32-arm64-msvc/1.2.19) | 1.2.19 | transitiva, opcional | desarrollo | rolldown | MIT | repositorio (B) |
| [@rolldown/binding-win32-arm64-msvc](https://registry.npmjs.org/@rolldown/binding-win32-arm64-msvc/1.3.1) | 1.3.1 | transitiva, opcional | desarrollo | rolldown | MIT | repositorio (B) |
| [@rolldown/binding-win32-x64-msvc](https://registry.npmjs.org/@rolldown/binding-win32-x64-msvc/1.2.19) | 1.2.19 | transitiva, opcional | desarrollo | rolldown | MIT | repositorio (B) |
| [@rolldown/binding-win32-x64-msvc](https://registry.npmjs.org/@rolldown/binding-win32-x64-msvc/1.3.1) | 1.3.1 | transitiva, opcional | desarrollo | rolldown | MIT | repositorio (B) |
| [@rolldown/pluginutils](https://registry.npmjs.org/@rolldown/pluginutils/1.1.2) | 1.1.2 | transitiva | desarrollo | rolldown | MIT | texto en paquete |
| [@schematics/angular](https://registry.npmjs.org/@schematics/angular/22.3.2) | 22.3.2 | transitiva | desarrollo | @angular/cli | MIT | texto en paquete |
| [@tybys/wasm-util](https://registry.npmjs.org/@tybys/wasm-util/0.10.5) | 0.10.5 | transitiva, opcional | desarrollo | @napi-rs/wasm-runtime | MIT | texto en paquete |
| [@types/gensync](https://registry.npmjs.org/@types/gensync/1.0.5) | 1.0.5 | transitiva | desarrollo | @babel/core | MIT | texto en paquete |
| [@types/jsesc](https://registry.npmjs.org/@types/jsesc/3.0.3) | 3.0.3 | transitiva | desarrollo | @babel/generator | MIT | texto en paquete |
| [@vitejs/plugin-basic-ssl](https://registry.npmjs.org/@vitejs/plugin-basic-ssl/2.3.0) | 2.3.0 | transitiva | desarrollo | @angular/build | MIT | texto en paquete |
| [@yuku-toolchain/darwin-arm64](https://registry.npmjs.org/@yuku-toolchain/darwin-arm64/0.27.0) | 0.27.0 | transitiva, opcional | desarrollo | yuku | MIT | repositorio (B) |
| [@yuku-toolchain/darwin-x64](https://registry.npmjs.org/@yuku-toolchain/darwin-x64/0.27.0) | 0.27.0 | transitiva, opcional | desarrollo | yuku | MIT | repositorio (B) |
| [@yuku-toolchain/linux-arm64](https://registry.npmjs.org/@yuku-toolchain/linux-arm64/0.27.0) | 0.27.0 | transitiva, opcional | desarrollo | yuku | MIT | repositorio (B) |
| [@yuku-toolchain/linux-x64](https://registry.npmjs.org/@yuku-toolchain/linux-x64/0.27.0) | 0.27.0 | transitiva, opcional | desarrollo | yuku | MIT | repositorio (B) |
| [@yuku-toolchain/win32-arm64](https://registry.npmjs.org/@yuku-toolchain/win32-arm64/0.27.0) | 0.27.0 | transitiva, opcional | desarrollo | yuku | MIT | repositorio (B) |
| [@yuku-toolchain/win32-x64](https://registry.npmjs.org/@yuku-toolchain/win32-x64/0.27.0) | 0.27.0 | transitiva, opcional | desarrollo | yuku | MIT | repositorio (B) |
| [agent-base](https://registry.npmjs.org/agent-base/9.0.0) | 9.0.0 | transitiva | desarrollo | https-proxy-agent | MIT | texto en paquete |
| [ajv](https://registry.npmjs.org/ajv/8.20.0) | 8.20.0 | transitiva | desarrollo | @angular-devkit/core, ajv-formats | MIT | texto en paquete |
| [ajv-formats](https://registry.npmjs.org/ajv-formats/3.0.1) | 3.0.1 | transitiva | desarrollo | @angular-devkit/core | MIT | texto en paquete |
| [ansi-escapes](https://registry.npmjs.org/ansi-escapes/7.3.0) | 7.3.0 | transitiva | desarrollo | log-update | MIT | texto en paquete |
| [ansi-regex](https://registry.npmjs.org/ansi-regex/6.6.0) | 6.6.0 | transitiva | desarrollo | strip-ansi | MIT | texto en paquete |
| [ansi-styles](https://registry.npmjs.org/ansi-styles/6.2.3) | 6.2.3 | transitiva | desarrollo | slice-ansi, wrap-ansi | MIT | texto en paquete |
| [ansi-styles](https://registry.npmjs.org/ansi-styles/7.0.0) | 7.0.0 | transitiva | desarrollo | slice-ansi, wrap-ansi | MIT | texto en paquete |
| [baseline-browser-mapping](https://registry.npmjs.org/baseline-browser-mapping/2.11.46) | 2.11.46 | transitiva | desarrollo | browserslist | Apache-2.0 | texto en paquete |
| [browserslist](https://registry.npmjs.org/browserslist/4.30.0) | 4.30.0 | transitiva | desarrollo | @angular/build, @babel/helper-compilation-targets y 1 más | MIT | texto en paquete |
| [buffer-from](https://registry.npmjs.org/buffer-from/1.1.2) | 1.1.2 | transitiva | desarrollo | source-map-support | MIT | texto en paquete |
| [caniuse-lite](https://registry.npmjs.org/caniuse-lite/1.0.30001835) | 1.0.30001835 | transitiva | desarrollo | browserslist | CC-BY-4.0 | texto en paquete |
| [chalk](https://registry.npmjs.org/chalk/6.0.1) | 6.0.1 | transitiva | desarrollo | ora | MIT | texto en paquete |
| [chardet](https://registry.npmjs.org/chardet/2.2.1) | 2.2.1 | transitiva | desarrollo | @inquirer/external-editor | MIT | texto en paquete |
| [chokidar](https://registry.npmjs.org/chokidar/5.0.0) | 5.0.0 | transitiva | desarrollo | @angular-devkit/core, @angular/build y 2 más | MIT | texto en paquete |
| [chokidar](https://registry.npmjs.org/chokidar/6.0.0) | 6.0.0 | transitiva | desarrollo | @angular-devkit/core, @angular/build y 2 más | MIT | texto en paquete |
| [cli-cursor](https://registry.npmjs.org/cli-cursor/5.0.0) | 5.0.0 | transitiva | desarrollo | log-update, ora | MIT | texto en paquete |
| [cli-spinners](https://registry.npmjs.org/cli-spinners/3.4.0) | 3.4.0 | transitiva | desarrollo | ora | MIT | texto en paquete |
| [cli-truncate](https://registry.npmjs.org/cli-truncate/6.2.1) | 6.2.1 | transitiva | desarrollo | listr2 | MIT | texto en paquete |
| [cli-width](https://registry.npmjs.org/cli-width/4.1.0) | 4.1.0 | transitiva | desarrollo | @inquirer/core | ISC | texto en paquete |
| [cliui](https://registry.npmjs.org/cliui/9.0.1) | 9.0.1 | transitiva | desarrollo | yargs | ISC | texto en paquete |
| [convert-source-map](https://registry.npmjs.org/convert-source-map/1.9.0) | 1.9.0 | transitiva | desarrollo | @angular/compiler-cli, @babel/core | MIT | texto en paquete |
| [convert-source-map](https://registry.npmjs.org/convert-source-map/2.0.0) | 2.0.0 | transitiva | desarrollo | @angular/compiler-cli, @babel/core | MIT | texto en paquete |
| [debug](https://registry.npmjs.org/debug/4.4.3) | 4.4.3 | transitiva | desarrollo | https-proxy-agent | MIT | texto en paquete |
| [detect-libc](https://registry.npmjs.org/detect-libc/2.1.2) | 2.1.2 | transitiva | desarrollo | @parcel/watcher, lightningcss y 1 más | Apache-2.0 | texto en paquete |
| [dts-resolver](https://registry.npmjs.org/dts-resolver/3.0.0) | 3.0.0 | transitiva | desarrollo | rolldown-plugin-dts | MIT | texto en paquete |
| [electron-to-chromium](https://registry.npmjs.org/electron-to-chromium/1.5.514) | 1.5.514 | transitiva | desarrollo | browserslist | ISC | texto en paquete |
| [emoji-regex](https://registry.npmjs.org/emoji-regex/10.6.0) | 10.6.0 | transitiva | desarrollo | string-width | MIT | texto en paquete |
| [empathic](https://registry.npmjs.org/empathic/2.1.0) | 2.1.0 | transitiva | desarrollo | @babel/core | MIT | texto en paquete |
| [entities](https://registry.npmjs.org/entities/9.0.0) | 9.0.0 | transitiva | desarrollo | parse5, parse5-html-rewriting-stream | BSD-2-Clause | texto en paquete |
| [environment](https://registry.npmjs.org/environment/1.1.0) | 1.1.0 | transitiva | desarrollo | ansi-escapes | MIT | texto en paquete |
| [esbuild](https://registry.npmjs.org/esbuild/0.28.2) | 0.28.2 | transitiva | desarrollo | @angular/build, vite | MIT | texto en paquete |
| [escalade](https://registry.npmjs.org/escalade/3.2.0) | 3.2.0 | transitiva | desarrollo | update-browserslist-db, yargs | MIT | texto en paquete |
| [fast-deep-equal](https://registry.npmjs.org/fast-deep-equal/3.1.3) | 3.1.3 | transitiva | desarrollo | ajv | MIT | texto en paquete |
| [fast-string-truncated-width](https://registry.npmjs.org/fast-string-truncated-width/3.0.3) | 3.0.3 | transitiva | desarrollo | fast-string-width | MIT | texto en paquete |
| [fast-string-width](https://registry.npmjs.org/fast-string-width/3.0.2) | 3.0.2 | transitiva | desarrollo | @inquirer/core, fast-wrap-ansi | MIT | texto en paquete |
| [fast-uri](https://registry.npmjs.org/fast-uri/3.1.9) | 3.1.9 | transitiva | desarrollo | ajv | BSD-3-Clause | texto en paquete |
| [fast-wrap-ansi](https://registry.npmjs.org/fast-wrap-ansi/0.2.4) | 0.2.4 | transitiva | desarrollo | @inquirer/core | MIT | texto en paquete |
| [fdir](https://registry.npmjs.org/fdir/6.5.0) | 6.5.0 | transitiva | desarrollo | tinyglobby | MIT | texto en paquete |
| [flru](https://registry.npmjs.org/flru/1.0.2) | 1.0.2 | transitiva | desarrollo | @babel/helper-compilation-targets | MIT | texto en paquete |
| [fsevents](https://registry.npmjs.org/fsevents/2.3.3) | 2.3.3 | transitiva, opcional | desarrollo | vite | MIT | texto en paquete |
| [gensync](https://registry.npmjs.org/gensync/1.0.0-beta.2) | 1.0.0-beta.2 | transitiva | desarrollo | @babel/core | MIT | texto en paquete |
| [get-caller-file](https://registry.npmjs.org/get-caller-file/2.0.5) | 2.0.5 | transitiva | desarrollo | yargs | ISC | texto en paquete |
| [get-east-asian-width](https://registry.npmjs.org/get-east-asian-width/1.7.0) | 1.7.0 | transitiva | desarrollo | is-fullwidth-code-point, string-width | MIT | texto en paquete |
| [get-tsconfig](https://registry.npmjs.org/get-tsconfig/5.0.0-beta.6) | 5.0.0-beta.6 | transitiva | desarrollo | rolldown-plugin-dts | MIT | texto en paquete |
| [hosted-git-info](https://registry.npmjs.org/hosted-git-info/10.1.1) | 10.1.1 | transitiva | desarrollo | npm-package-arg | ISC | texto en paquete |
| [https-proxy-agent](https://registry.npmjs.org/https-proxy-agent/9.0.0) | 9.0.0 | transitiva | desarrollo | @angular/build | MIT | texto en paquete |
| [iconv-lite](https://registry.npmjs.org/iconv-lite/0.7.3) | 0.7.3 | transitiva | desarrollo | @inquirer/external-editor | MIT | texto en paquete |
| [immutable](https://registry.npmjs.org/immutable/5.2.1) | 5.2.1 | transitiva | desarrollo | sass | MIT | texto en paquete |
| [import-meta-resolve](https://registry.npmjs.org/import-meta-resolve/4.2.0) | 4.2.0 | transitiva | desarrollo | @babel/core | MIT | texto en paquete |
| [is-extglob](https://registry.npmjs.org/is-extglob/2.1.1) | 2.1.1 | transitiva | desarrollo | is-glob | MIT | texto en paquete |
| [is-fullwidth-code-point](https://registry.npmjs.org/is-fullwidth-code-point/5.1.0) | 5.1.0 | transitiva | desarrollo | slice-ansi | MIT | texto en paquete |
| [is-glob](https://registry.npmjs.org/is-glob/4.0.3) | 4.0.3 | transitiva | desarrollo | @parcel/watcher | MIT | texto en paquete |
| [is-interactive](https://registry.npmjs.org/is-interactive/2.0.0) | 2.0.0 | transitiva | desarrollo | ora | MIT | texto en paquete |
| [is-unicode-supported](https://registry.npmjs.org/is-unicode-supported/2.1.0) | 2.1.0 | transitiva | desarrollo | log-symbols, ora | MIT | texto en paquete |
| [js-tokens](https://registry.npmjs.org/js-tokens/10.0.3) | 10.0.3 | transitiva | desarrollo | @babel/code-frame | MIT | texto en paquete |
| [jsesc](https://registry.npmjs.org/jsesc/3.1.0) | 3.1.0 | transitiva | desarrollo | @babel/generator | MIT | texto en paquete |
| [json-schema-traverse](https://registry.npmjs.org/json-schema-traverse/1.0.0) | 1.0.0 | transitiva | desarrollo | ajv | MIT | texto en paquete |
| [json5](https://registry.npmjs.org/json5/2.2.3) | 2.2.3 | transitiva | desarrollo | @babel/core | MIT | texto en paquete |
| [jsonc-parser](https://registry.npmjs.org/jsonc-parser/3.3.1) | 3.3.1 | transitiva | desarrollo | @angular-devkit/core, @angular-devkit/schematics y 3 más | MIT | texto en paquete |
| [lightningcss](https://registry.npmjs.org/lightningcss/1.33.0) | 1.33.0 | transitiva | desarrollo | vite | MPL-2.0 | texto en paquete |
| [lightningcss-android-arm64](https://registry.npmjs.org/lightningcss-android-arm64/1.33.0) | 1.33.0 | transitiva, opcional | desarrollo | lightningcss | MPL-2.0 | texto en paquete |
| [lightningcss-darwin-arm64](https://registry.npmjs.org/lightningcss-darwin-arm64/1.33.0) | 1.33.0 | transitiva, opcional | desarrollo | lightningcss | MPL-2.0 | texto en paquete |
| [lightningcss-darwin-x64](https://registry.npmjs.org/lightningcss-darwin-x64/1.33.0) | 1.33.0 | transitiva, opcional | desarrollo | lightningcss | MPL-2.0 | texto en paquete |
| [lightningcss-freebsd-x64](https://registry.npmjs.org/lightningcss-freebsd-x64/1.33.0) | 1.33.0 | transitiva, opcional | desarrollo | lightningcss | MPL-2.0 | texto en paquete |
| [lightningcss-linux-arm-gnueabihf](https://registry.npmjs.org/lightningcss-linux-arm-gnueabihf/1.33.0) | 1.33.0 | transitiva, opcional | desarrollo | lightningcss | MPL-2.0 | texto en paquete |
| [lightningcss-linux-arm64-gnu](https://registry.npmjs.org/lightningcss-linux-arm64-gnu/1.33.0) | 1.33.0 | transitiva, opcional | desarrollo | lightningcss | MPL-2.0 | texto en paquete |
| [lightningcss-linux-arm64-musl](https://registry.npmjs.org/lightningcss-linux-arm64-musl/1.33.0) | 1.33.0 | transitiva, opcional | desarrollo | lightningcss | MPL-2.0 | texto en paquete |
| [lightningcss-linux-x64-gnu](https://registry.npmjs.org/lightningcss-linux-x64-gnu/1.33.0) | 1.33.0 | transitiva, opcional | desarrollo | lightningcss | MPL-2.0 | texto en paquete |
| [lightningcss-linux-x64-musl](https://registry.npmjs.org/lightningcss-linux-x64-musl/1.33.0) | 1.33.0 | transitiva, opcional | desarrollo | lightningcss | MPL-2.0 | texto en paquete |
| [lightningcss-win32-arm64-msvc](https://registry.npmjs.org/lightningcss-win32-arm64-msvc/1.33.0) | 1.33.0 | transitiva, opcional | desarrollo | lightningcss | MPL-2.0 | texto en paquete |
| [lightningcss-win32-x64-msvc](https://registry.npmjs.org/lightningcss-win32-x64-msvc/1.33.0) | 1.33.0 | transitiva, opcional | desarrollo | lightningcss | MPL-2.0 | texto en paquete |
| [listr2](https://registry.npmjs.org/listr2/11.4.1) | 11.4.1 | transitiva | desarrollo | @angular/build, @angular/cli y 1 más | MIT | texto en paquete |
| [lmdb](https://registry.npmjs.org/lmdb/3.5.9) | 3.5.9 | transitiva, opcional | desarrollo | @angular/build | MIT | texto en paquete |
| [log-symbols](https://registry.npmjs.org/log-symbols/7.0.1) | 7.0.1 | transitiva | desarrollo | ora | MIT | texto en paquete |
| [log-update](https://registry.npmjs.org/log-update/8.0.0) | 8.0.0 | transitiva | desarrollo | listr2 | MIT | texto en paquete |
| [lru-cache](https://registry.npmjs.org/lru-cache/11.6.6) | 11.6.6 | transitiva | desarrollo | hosted-git-info | BlueOak-1.0.0 | texto en paquete |
| [magic-string](https://registry.npmjs.org/magic-string/1.4.5) | 1.4.5 | transitiva | desarrollo | @angular-devkit/schematics, @angular/build | MIT | texto en paquete |
| [mimic-function](https://registry.npmjs.org/mimic-function/5.0.1) | 5.0.1 | transitiva | desarrollo | onetime | MIT | texto en paquete |
| [mrmime](https://registry.npmjs.org/mrmime/2.0.1) | 2.0.1 | transitiva | desarrollo | @angular/build | MIT | texto en paquete |
| [ms](https://registry.npmjs.org/ms/2.1.3) | 2.1.3 | transitiva | desarrollo | debug | MIT | texto en paquete |
| [msgpackr](https://registry.npmjs.org/msgpackr/1.12.1) | 1.12.1 | transitiva, opcional | desarrollo | lmdb | MIT | texto en paquete |
| [msgpackr-extract](https://registry.npmjs.org/msgpackr-extract/3.0.7) | 3.0.7 | transitiva, opcional | desarrollo | msgpackr | MIT | texto en paquete |
| [mute-stream](https://registry.npmjs.org/mute-stream/3.0.0) | 3.0.0 | transitiva | desarrollo | @inquirer/core | ISC | texto en paquete |
| [nanoid](https://registry.npmjs.org/nanoid/3.3.20) | 3.3.20 | transitiva | desarrollo | postcss | MIT | texto en paquete |
| [node-addon-api](https://registry.npmjs.org/node-addon-api/6.1.0) | 6.1.0 | transitiva, opcional | desarrollo | @parcel/watcher, lmdb | MIT | texto en paquete |
| [node-addon-api](https://registry.npmjs.org/node-addon-api/7.1.1) | 7.1.1 | transitiva | desarrollo | @parcel/watcher, lmdb | MIT | texto en paquete |
| [node-gyp-build-optional-packages](https://registry.npmjs.org/node-gyp-build-optional-packages/5.2.2) | 5.2.2 | transitiva, opcional | desarrollo | lmdb, msgpackr-extract | MIT | texto en paquete |
| [node-releases](https://registry.npmjs.org/node-releases/2.0.70) | 2.0.70 | transitiva | desarrollo | browserslist | MIT | texto en paquete |
| [npm-package-arg](https://registry.npmjs.org/npm-package-arg/14.0.0) | 14.0.0 | transitiva | desarrollo | @angular/cli | ISC | texto en paquete |
| [obug](https://registry.npmjs.org/obug/3.0.0) | 3.0.0 | transitiva | desarrollo | @babel/core, @babel/traverse y 1 más | MIT | texto en paquete |
| [onetime](https://registry.npmjs.org/onetime/7.0.0) | 7.0.0 | transitiva | desarrollo | restore-cursor | MIT | texto en paquete |
| [ora](https://registry.npmjs.org/ora/10.0.0) | 10.0.0 | transitiva | desarrollo | @angular-devkit/schematics | MIT | texto en paquete |
| [ordered-binary](https://registry.npmjs.org/ordered-binary/1.6.3) | 1.6.3 | transitiva, opcional | desarrollo | lmdb | MIT | texto en paquete |
| [oxc-parser](https://registry.npmjs.org/oxc-parser/0.158.0) | 0.158.0 | transitiva | desarrollo | @angular/build, @schematics/angular | MIT | texto en paquete |
| [parse5](https://registry.npmjs.org/parse5/8.1.1) | 8.1.1 | transitiva | desarrollo | parse5-html-rewriting-stream, parse5-sax-parser | MIT | texto en paquete |
| [parse5-html-rewriting-stream](https://registry.npmjs.org/parse5-html-rewriting-stream/8.1.1) | 8.1.1 | transitiva | desarrollo | @angular/build, @angular/cli | MIT | texto en paquete |
| [parse5-sax-parser](https://registry.npmjs.org/parse5-sax-parser/8.0.1) | 8.0.1 | transitiva | desarrollo | parse5-html-rewriting-stream | MIT | texto en paquete |
| [picocolors](https://registry.npmjs.org/picocolors/1.1.1) | 1.1.1 | transitiva | desarrollo | postcss, update-browserslist-db | ISC | texto en paquete |
| [picomatch](https://registry.npmjs.org/picomatch/4.0.7) | 4.0.7 | transitiva | desarrollo | @angular-devkit/core, @angular/build y 4 más | MIT | texto en paquete |
| [piscina](https://registry.npmjs.org/piscina/5.3.2) | 5.3.2 | transitiva | desarrollo | @angular/build | MIT | texto en paquete |
| [postcss](https://registry.npmjs.org/postcss/8.5.35) | 8.5.35 | transitiva | desarrollo | @angular/build, vite | MIT | texto en paquete |
| [proc-log](https://registry.npmjs.org/proc-log/7.0.0) | 7.0.0 | transitiva | desarrollo | npm-package-arg | ISC | texto en paquete |
| [readdirp](https://registry.npmjs.org/readdirp/5.1.1) | 5.1.1 | transitiva | desarrollo | chokidar | MIT | texto en paquete |
| [reflect-metadata](https://registry.npmjs.org/reflect-metadata/0.2.2) | 0.2.2 | transitiva | desarrollo | @angular/compiler-cli | Apache-2.0 | texto en paquete |
| [require-from-string](https://registry.npmjs.org/require-from-string/2.0.2) | 2.0.2 | transitiva | desarrollo | ajv | MIT | texto en paquete |
| [resolve-pkg-maps](https://registry.npmjs.org/resolve-pkg-maps/1.0.0) | 1.0.0 | transitiva | desarrollo | get-tsconfig | MIT | texto en paquete |
| [restore-cursor](https://registry.npmjs.org/restore-cursor/5.1.0) | 5.1.0 | transitiva | desarrollo | cli-cursor | MIT | texto en paquete |
| [rolldown](https://registry.npmjs.org/rolldown/1.2.19) | 1.2.19 | transitiva | desarrollo | @angular/build, rolldown-plugin-dts y 1 más | MIT | texto en paquete |
| [rolldown](https://registry.npmjs.org/rolldown/1.3.1) | 1.3.1 | transitiva | desarrollo | @angular/build, rolldown-plugin-dts y 1 más | MIT | texto en paquete |
| [rolldown-plugin-dts](https://registry.npmjs.org/rolldown-plugin-dts/0.30.1) | 0.30.1 | transitiva | desarrollo | @angular/build | MIT | texto en paquete |
| [rxjs](https://registry.npmjs.org/rxjs/7.8.2) | 7.8.2 | directa | aplicación | @angular-devkit/architect, @angular-devkit/core y 3 más | Apache-2.0 | texto en paquete |
| [safer-buffer](https://registry.npmjs.org/safer-buffer/2.1.2) | 2.1.2 | transitiva | desarrollo | iconv-lite | MIT | texto en paquete |
| [sass](https://registry.npmjs.org/sass/1.108.2) | 1.108.2 | transitiva | desarrollo | @angular/build, vite | MIT | texto en paquete |
| [semver](https://registry.npmjs.org/semver/7.8.6) | 7.8.6 | transitiva | desarrollo | @angular/build, @angular/cli y 2 más | ISC | texto en paquete |
| [signal-exit](https://registry.npmjs.org/signal-exit/4.1.0) | 4.1.0 | transitiva | desarrollo | @inquirer/core, restore-cursor | ISC | texto en paquete |
| [slice-ansi](https://registry.npmjs.org/slice-ansi/10.0.1) | 10.0.1 | transitiva | desarrollo | cli-truncate, log-update | MIT | texto en paquete |
| [slice-ansi](https://registry.npmjs.org/slice-ansi/9.0.1) | 9.0.1 | transitiva | desarrollo | cli-truncate, log-update | MIT | texto en paquete |
| [source-map](https://registry.npmjs.org/source-map/0.6.1) | 0.6.1 | transitiva | desarrollo | @angular-devkit/core, source-map-support | BSD-3-Clause | texto en paquete |
| [source-map](https://registry.npmjs.org/source-map/0.8.0) | 0.8.0 | transitiva | desarrollo | @angular-devkit/core, source-map-support | BSD-3-Clause | texto en paquete |
| [source-map-js](https://registry.npmjs.org/source-map-js/1.3.0) | 1.3.0 | transitiva | desarrollo | postcss, sass | BSD-3-Clause | texto en paquete |
| [source-map-support](https://registry.npmjs.org/source-map-support/0.5.21) | 0.5.21 | transitiva | desarrollo | @angular/build | MIT | texto en paquete |
| [stdin-discarder](https://registry.npmjs.org/stdin-discarder/0.3.2) | 0.3.2 | transitiva | desarrollo | ora | MIT | texto en paquete |
| [string-width](https://registry.npmjs.org/string-width/7.2.0) | 7.2.0 | transitiva | desarrollo | cli-truncate, cliui y 5 más | MIT | texto en paquete |
| [string-width](https://registry.npmjs.org/string-width/8.3.0) | 8.3.0 | transitiva | desarrollo | cli-truncate, cliui y 5 más | MIT | texto en paquete |
| [strip-ansi](https://registry.npmjs.org/strip-ansi/7.2.0) | 7.2.0 | transitiva | desarrollo | cli-truncate, cliui y 3 más | MIT | texto en paquete |
| [tinyglobby](https://registry.npmjs.org/tinyglobby/0.2.17) | 0.2.17 | transitiva | desarrollo | @angular/build, vite | MIT | texto en paquete |
| [tslib](https://registry.npmjs.org/tslib/2.8.1) | 2.8.1 | directa | aplicación | @angular/build, @angular/common y 9 más | 0BSD | texto en paquete |
| [typescript](https://registry.npmjs.org/typescript/6.0.3) | 6.0.3 | directa | desarrollo | @angular/build, @angular/compiler-cli y 2 más | Apache-2.0 | texto en paquete |
| [update-browserslist-db](https://registry.npmjs.org/update-browserslist-db/1.4.0) | 1.4.0 | transitiva | desarrollo | browserslist | MIT | texto en paquete |
| [validate-npm-package-name](https://registry.npmjs.org/validate-npm-package-name/8.0.0) | 8.0.0 | transitiva | desarrollo | npm-package-arg | ISC | texto en paquete |
| [verkit](https://registry.npmjs.org/verkit/0.5.0) | 0.5.0 | transitiva | desarrollo | @babel/core, @babel/helper-compilation-targets | MIT | texto en paquete |
| [vite](https://registry.npmjs.org/vite/8.3.8) | 8.3.8 | transitiva | desarrollo | @angular/build, @vitejs/plugin-basic-ssl | MIT | texto en paquete |
| [weak-lru-cache](https://registry.npmjs.org/weak-lru-cache/1.2.3) | 1.2.3 | transitiva, opcional | desarrollo | lmdb | MIT | texto en paquete |
| [wrap-ansi](https://registry.npmjs.org/wrap-ansi/10.0.2) | 10.0.2 | transitiva | desarrollo | cliui, listr2 y 1 más | MIT | texto en paquete |
| [wrap-ansi](https://registry.npmjs.org/wrap-ansi/9.0.2) | 9.0.2 | transitiva | desarrollo | cliui, listr2 y 1 más | MIT | texto en paquete |
| [xxhash-wasm](https://registry.npmjs.org/xxhash-wasm/1.1.0) | 1.1.0 | transitiva | desarrollo | @angular/build | MIT | texto en paquete |
| [y18n](https://registry.npmjs.org/y18n/5.0.8) | 5.0.8 | transitiva | desarrollo | yargs | ISC | texto en paquete |
| [yargs](https://registry.npmjs.org/yargs/18.2.0) | 18.2.0 | transitiva | desarrollo | @angular/cli, @angular/compiler-cli | MIT | texto en paquete |
| [yargs-parser](https://registry.npmjs.org/yargs-parser/22.0.1) | 22.0.1 | transitiva | desarrollo | yargs | ISC | texto en paquete |
| [yoctocolors](https://registry.npmjs.org/yoctocolors/2.2.0) | 2.2.0 | transitiva | desarrollo | log-symbols | MIT | texto en paquete |
| [yuku](https://registry.npmjs.org/yuku/0.27.0) | 0.27.0 | transitiva | desarrollo | rolldown-plugin-dts | MIT | repositorio (B) |
| [zod](https://registry.npmjs.org/zod/4.6.7) | 4.6.7 | transitiva | desarrollo | @angular/cli, @modelcontextprotocol/core y 1 más | MIT | texto en paquete |
