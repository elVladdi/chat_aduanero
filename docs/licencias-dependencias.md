# Inventario de licencias de terceros — RNF-06

Fecha: 2026-12-23. Tarea CA-001. Elaborado por Desarrollo (Claude Code); pendiente de auditoría independiente. No es un dictamen jurídico.

Árbol cubierto: package-lock.json del SHA técnico 72e7ab119bce866c59dd8eb5e3068ca4a23559a6 (SHA-256 7497683ce92fb4498d20af2a5d7427375bc5aec5f355c4d69396af71f41757cf). 389 entradas, 377 versiones distintas; incluye los binarios opcionales de todas las plataformas. En Windows x64 y Linux x64 se instalan 243.

## Resultado
| Licencia (SPDX) | Entradas | Uso, modificación y distribución | Obligación principal | Decisión |
|---|---|---|---|---|
| MIT | 336 | Permitidos | Conservar aviso y texto | Aceptada |
| ISC | 15 | Permitidos | Conservar aviso | Aceptada |
| Apache-2.0 | 10 | Permitidos | Conservar licencia y avisos; indicar cambios | Aceptada |
| BSD-2-Clause, BSD-3-Clause | 12 | Permitidos | Conservar aviso; no usar nombres como aval | Aceptada |
| Apache-2.0 AND BSD-3-Clause | 1 | Permitidos | Ambas anteriores | Aceptada |
| BlueOak-1.0.0 | 1 | Permitidos | Entregar texto o enlace | Aceptada |
| 0BSD | 1 | Permitidos | Ninguna | Aceptada |
| MPL-2.0 | 12 | Permitidos | Publicar los cambios a sus archivos si se distribuyen | **Aceptada por Dirección**, condicionada |
| CC-BY-4.0 | 1 | Permitidos | Atribución | **Aceptada por Dirección**, condicionada |

Ninguna entrada carece de licencia declarada.

### Decisiones de Dirección (2026-12-23, en la sesión de Desarrollo)
- **lightningcss 1.33.0 y sus 11 binarios (MPL-2.0):** se eligió «Angular 22, aceptar MPL-2.0». Alternativa descartada: Angular 21, sin MPL-2.0, pero con soporte hasta 2027-06 y vulnerabilidades en npm audit.
- **caniuse-lite 1.0.30001835 (CC-BY-4.0):** se eligió «Aceptar CC-BY-4.0». Atribución: datos de caniuse.com, https://github.com/browserslist/caniuse-lite.
- **Condición de ambas:** solo como herramientas de compilación, sin modificar ni redistribuir. Copiar node_modules o una caché de npm a otra organización es redistribuir: requiere revisarlo antes.

Coordinación debe registrar esta aceptación en DECISIONS.md.

## Qué se distribuye
El resultado compilado (dist) contiene código de @angular/core, @angular/common, @angular/platform-browser (MIT) y rxjs (Apache-2.0). La compilación genera dist/3rdpartylicenses.txt con sus textos; **debe acompañar siempre al artefacto**. No se incluyen fuentes, iconos ni otros recursos de terceros.

## Método
1. Se resolvió el árbol sin instalarlo (`npm install --package-lock-only --ignore-scripts`).
2. Se descargó el tarball oficial de cada entrada desde registry.npmjs.org y se comprobó su integridad: 389 de 389 coinciden con el lockfile.
3. Se comparó la licencia del package.json distribuido con la del lockfile: 389 de 389 coinciden.
4. Se clasificó automáticamente el texto de licencia incluido y se revisaron a mano las discrepancias y menciones a licencias restrictivas.
5. Solo después se instaló, con `npm ci --ignore-scripts`.

| Evidencia | Entradas | Significado |
|---|---|---|
| texto en paquete | 248 | El tarball oficial contiene el texto, coherente con la licencia declarada |
| repositorio (B) | 138 | El tarball solo la declara; el texto se comprobó en el repositorio oficial y la etiqueta de la versión |
| solo declaración (C) | 3 | varint, postcss-media-query-parser y proxy-agent-negotiate: declaran MIT en el paquete oficial, pero no se localizó el texto completo. Solo desarrollo; no se distribuyen |

Repositorios de la evidencia B: angular/angular v22.3.4, bufbuild/protobuf-es v2.17.0, evanw/esbuild v0.28.2, kriszyp/lmdb-js v3.5.9, kriszyp/msgpackr-extract v3.0.7, Brooooooklyn/nice v1.1.1, napi-rs/napi-rs (@napi-rs/wasm-runtime@1.2.7, que se usa también como evidencia de 1.2.6), oxc-project/oxc crates_v0.158.0, rolldown/rolldown v1.3.1 y v1.2.19, yuku-toolchain/yuku v0.27.0, sass/embedded-host-node 1.108.2.

Recuento reproducible desde la raíz técnica:

~~~sh
node -e 'const p=require("./package-lock.json").packages,c={};for(const [k,v] of Object.entries(p))if(k){const l=v.license??"SIN LICENCIA";c[l]=(c[l]??0)+1}console.table(c)'
~~~

## Revisión manual
- **tslib:** su texto se parece a ISC, pero es 0BSD, como declara.
- **lightningcss:** las menciones a GPL y LGPL son la cláusula de licencias secundarias propia de MPL-2.0.
- **@modelcontextprotocol/core y server:** código Apache-2.0, con partes antiguas en MIT; su documentación es CC-BY-4.0. Solo desarrollo.
- **lmdb:** incluye LMDB (OpenLDAP Public License 2.8, permisiva) y lz4. El aviso de lz4 menciona GPLv2 para archivos fuera de `lib`; el paquete solo contiene `lib`, que es BSD-2-Clause.
- **rolldown, typescript y sass-embedded:** incluyen avisos de componentes integrados. Una búsqueda de términos no halló GPL, LGPL, AGPL, SSPL ni restricciones no comerciales; no se leyó cada aviso completo.

## Herramientas fuera del lockfile
| Herramienta | Versión | Licencia | Evidencia | Uso |
|---|---|---|---|---|
| Node.js | 24.24.0 | MIT, con avisos de componentes | https://github.com/nodejs/node/blob/v24.24.0/LICENSE | Ejecución de herramientas |
| npm | 11.21.3 | Artistic-2.0 | https://github.com/npm/cli/blob/v11.21.3/LICENSE | Incluido en Node.js; sin modificar ni distribuir |
| actions/checkout | v7.0.1, 3d3c42e5aac5ba805825da76410c181273ba90b1 | MIT | LICENSE del repositorio en ese SHA | CI |
| actions/setup-node | v7.2.0, 8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce | MIT | LICENSE del repositorio en ese SHA | CI |
| Chrome o Edge | El instalado en cada equipo | Propietaria, condiciones de Google o Microsoft | No verificada | Ejecuta las pruebas; no se instala ni distribuye |

**Pendiente:** Dirección debe confirmar que el navegador del equipo de desarrollo está autorizado institucionalmente. La licencia de Qwen no se ha evaluado; queda fuera de CA-001.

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
| [@bufbuild/protobuf](https://registry.npmjs.org/@bufbuild/protobuf/2.17.0) | 2.17.0 | transitiva | desarrollo | sass-embedded | (Apache-2.0 AND BSD-3-Clause) | repositorio (B) |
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
| [beasties](https://registry.npmjs.org/beasties/0.5.5) | 0.5.5 | transitiva | desarrollo | @angular/build | Apache-2.0 | texto en paquete |
| [boolbase](https://registry.npmjs.org/boolbase/2.0.0) | 2.0.0 | transitiva | desarrollo | css-select, nth-check | ISC | texto en paquete |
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
| [colorjs.io](https://registry.npmjs.org/colorjs.io/0.7.1) | 0.7.1 | transitiva | desarrollo | sass-embedded | MIT | texto en paquete |
| [convert-source-map](https://registry.npmjs.org/convert-source-map/1.9.0) | 1.9.0 | transitiva | desarrollo | @angular/compiler-cli, @babel/core | MIT | texto en paquete |
| [convert-source-map](https://registry.npmjs.org/convert-source-map/2.0.0) | 2.0.0 | transitiva | desarrollo | @angular/compiler-cli, @babel/core | MIT | texto en paquete |
| [css-select](https://registry.npmjs.org/css-select/7.0.0) | 7.0.0 | transitiva | desarrollo | beasties | BSD-2-Clause | texto en paquete |
| [css-what](https://registry.npmjs.org/css-what/8.1.0) | 8.1.0 | transitiva | desarrollo | beasties, css-select | BSD-2-Clause | texto en paquete |
| [debug](https://registry.npmjs.org/debug/4.4.3) | 4.4.3 | transitiva | desarrollo | https-proxy-agent | MIT | texto en paquete |
| [detect-libc](https://registry.npmjs.org/detect-libc/2.1.2) | 2.1.2 | transitiva | desarrollo | @parcel/watcher, lightningcss y 1 más | Apache-2.0 | texto en paquete |
| [dom-serializer](https://registry.npmjs.org/dom-serializer/3.2.0) | 3.2.0 | transitiva | desarrollo | beasties, domutils | MIT | texto en paquete |
| [domelementtype](https://registry.npmjs.org/domelementtype/3.0.0) | 3.0.0 | transitiva | desarrollo | dom-serializer, domhandler y 2 más | BSD-2-Clause | texto en paquete |
| [domhandler](https://registry.npmjs.org/domhandler/6.0.1) | 6.0.1 | transitiva | desarrollo | beasties, css-select y 3 más | BSD-2-Clause | texto en paquete |
| [domutils](https://registry.npmjs.org/domutils/4.1.2) | 4.1.2 | transitiva | desarrollo | css-select, htmlparser2 | BSD-2-Clause | texto en paquete |
| [dts-resolver](https://registry.npmjs.org/dts-resolver/3.0.0) | 3.0.0 | transitiva | desarrollo | rolldown-plugin-dts | MIT | texto en paquete |
| [electron-to-chromium](https://registry.npmjs.org/electron-to-chromium/1.5.514) | 1.5.514 | transitiva | desarrollo | browserslist | ISC | texto en paquete |
| [emoji-regex](https://registry.npmjs.org/emoji-regex/10.6.0) | 10.6.0 | transitiva | desarrollo | string-width | MIT | texto en paquete |
| [empathic](https://registry.npmjs.org/empathic/2.1.0) | 2.1.0 | transitiva | desarrollo | @babel/core | MIT | texto en paquete |
| [entities](https://registry.npmjs.org/entities/8.1.0) | 8.1.0 | transitiva | desarrollo | dom-serializer, htmlparser2 y 2 más | BSD-2-Clause | texto en paquete |
| [entities](https://registry.npmjs.org/entities/9.0.0) | 9.0.0 | transitiva | desarrollo | dom-serializer, htmlparser2 y 2 más | BSD-2-Clause | texto en paquete |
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
| [has-flag](https://registry.npmjs.org/has-flag/4.0.0) | 4.0.0 | transitiva | desarrollo | supports-color | MIT | texto en paquete |
| [hosted-git-info](https://registry.npmjs.org/hosted-git-info/10.1.1) | 10.1.1 | transitiva | desarrollo | npm-package-arg | ISC | texto en paquete |
| [htmlparser2](https://registry.npmjs.org/htmlparser2/12.0.0) | 12.0.0 | transitiva | desarrollo | beasties | MIT | texto en paquete |
| [https-proxy-agent](https://registry.npmjs.org/https-proxy-agent/9.1.0) | 9.1.0 | transitiva | desarrollo | @angular/build | MIT | texto en paquete |
| [iconv-lite](https://registry.npmjs.org/iconv-lite/0.7.3) | 0.7.3 | transitiva | desarrollo | @inquirer/external-editor | MIT | texto en paquete |
| [immutable](https://registry.npmjs.org/immutable/5.2.1) | 5.2.1 | transitiva | desarrollo | sass, sass-embedded | MIT | texto en paquete |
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
| [nth-check](https://registry.npmjs.org/nth-check/3.0.1) | 3.0.1 | transitiva | desarrollo | css-select | BSD-2-Clause | texto en paquete |
| [obug](https://registry.npmjs.org/obug/3.0.0) | 3.0.0 | transitiva | desarrollo | @babel/core, @babel/traverse y 1 más | MIT | texto en paquete |
| [onetime](https://registry.npmjs.org/onetime/7.0.0) | 7.0.0 | transitiva | desarrollo | restore-cursor | MIT | texto en paquete |
| [ora](https://registry.npmjs.org/ora/10.0.0) | 10.0.0 | transitiva | desarrollo | @angular-devkit/schematics | MIT | texto en paquete |
| [ordered-binary](https://registry.npmjs.org/ordered-binary/1.6.3) | 1.6.3 | transitiva, opcional | desarrollo | lmdb | MIT | texto en paquete |
| [oxc-parser](https://registry.npmjs.org/oxc-parser/0.158.0) | 0.158.0 | transitiva | desarrollo | @angular/build, @schematics/angular | MIT | texto en paquete |
| [parse5](https://registry.npmjs.org/parse5/8.1.1) | 8.1.1 | transitiva | desarrollo | parse5-html-rewriting-stream, parse5-sax-parser | MIT | texto en paquete |
| [parse5-html-rewriting-stream](https://registry.npmjs.org/parse5-html-rewriting-stream/8.1.1) | 8.1.1 | transitiva | desarrollo | @angular/build, @angular/cli | MIT | texto en paquete |
| [parse5-sax-parser](https://registry.npmjs.org/parse5-sax-parser/8.0.1) | 8.0.1 | transitiva | desarrollo | parse5-html-rewriting-stream | MIT | texto en paquete |
| [picocolors](https://registry.npmjs.org/picocolors/1.1.1) | 1.1.1 | transitiva | desarrollo | beasties, postcss y 1 más | ISC | texto en paquete |
| [picomatch](https://registry.npmjs.org/picomatch/4.0.7) | 4.0.7 | transitiva | desarrollo | @angular-devkit/core, @angular/build y 4 más | MIT | texto en paquete |
| [piscina](https://registry.npmjs.org/piscina/5.3.2) | 5.3.2 | transitiva | desarrollo | @angular/build | MIT | texto en paquete |
| [postcss](https://registry.npmjs.org/postcss/8.5.35) | 8.5.35 | transitiva | desarrollo | @angular/build, beasties y 2 más | MIT | texto en paquete |
| [postcss-media-query-parser](https://registry.npmjs.org/postcss-media-query-parser/0.2.3) | 0.2.3 | transitiva | desarrollo | beasties | MIT | solo declaración (C) |
| [postcss-safe-parser](https://registry.npmjs.org/postcss-safe-parser/7.1.0) | 7.1.0 | transitiva | desarrollo | beasties | MIT | texto en paquete |
| [proc-log](https://registry.npmjs.org/proc-log/7.0.0) | 7.0.0 | transitiva | desarrollo | npm-package-arg | ISC | texto en paquete |
| [proxy-agent-negotiate](https://registry.npmjs.org/proxy-agent-negotiate/1.1.0) | 1.1.0 | transitiva | desarrollo | https-proxy-agent | MIT | solo declaración (C) |
| [readdirp](https://registry.npmjs.org/readdirp/5.1.1) | 5.1.1 | transitiva | desarrollo | chokidar | MIT | texto en paquete |
| [reflect-metadata](https://registry.npmjs.org/reflect-metadata/0.2.2) | 0.2.2 | transitiva | desarrollo | @angular/compiler-cli | Apache-2.0 | texto en paquete |
| [require-from-string](https://registry.npmjs.org/require-from-string/2.0.2) | 2.0.2 | transitiva | desarrollo | ajv | MIT | texto en paquete |
| [resolve-pkg-maps](https://registry.npmjs.org/resolve-pkg-maps/1.0.0) | 1.0.0 | transitiva | desarrollo | get-tsconfig | MIT | texto en paquete |
| [restore-cursor](https://registry.npmjs.org/restore-cursor/5.1.0) | 5.1.0 | transitiva | desarrollo | cli-cursor | MIT | texto en paquete |
| [rolldown](https://registry.npmjs.org/rolldown/1.2.19) | 1.2.19 | transitiva | desarrollo | @angular/build, rolldown-plugin-dts y 1 más | MIT | texto en paquete |
| [rolldown](https://registry.npmjs.org/rolldown/1.3.1) | 1.3.1 | transitiva | desarrollo | @angular/build, rolldown-plugin-dts y 1 más | MIT | texto en paquete |
| [rolldown-plugin-dts](https://registry.npmjs.org/rolldown-plugin-dts/0.30.1) | 0.30.1 | transitiva | desarrollo | @angular/build | MIT | texto en paquete |
| [rxjs](https://registry.npmjs.org/rxjs/7.8.2) | 7.8.2 | directa | aplicación | @angular-devkit/architect, @angular-devkit/core y 4 más | Apache-2.0 | texto en paquete |
| [safer-buffer](https://registry.npmjs.org/safer-buffer/2.1.2) | 2.1.2 | transitiva | desarrollo | iconv-lite | MIT | texto en paquete |
| [sass](https://registry.npmjs.org/sass/1.108.2) | 1.108.2 | transitiva | desarrollo | @angular/build, sass-embedded-all-unknown y 2 más | MIT | texto en paquete |
| [sass-embedded](https://registry.npmjs.org/sass-embedded/1.108.2) | 1.108.2 | transitiva | desarrollo | @angular/build, vite | MIT | texto en paquete |
| [sass-embedded-all-unknown](https://registry.npmjs.org/sass-embedded-all-unknown/1.108.2) | 1.108.2 | transitiva, opcional | desarrollo | sass-embedded | MIT | repositorio (B) |
| [sass-embedded-android-arm](https://registry.npmjs.org/sass-embedded-android-arm/1.108.2) | 1.108.2 | transitiva, opcional | desarrollo | sass-embedded | MIT | repositorio (B) |
| [sass-embedded-android-arm64](https://registry.npmjs.org/sass-embedded-android-arm64/1.108.2) | 1.108.2 | transitiva, opcional | desarrollo | sass-embedded | MIT | repositorio (B) |
| [sass-embedded-android-riscv64](https://registry.npmjs.org/sass-embedded-android-riscv64/1.108.2) | 1.108.2 | transitiva, opcional | desarrollo | sass-embedded | MIT | repositorio (B) |
| [sass-embedded-android-x64](https://registry.npmjs.org/sass-embedded-android-x64/1.108.2) | 1.108.2 | transitiva, opcional | desarrollo | sass-embedded | MIT | repositorio (B) |
| [sass-embedded-darwin-arm64](https://registry.npmjs.org/sass-embedded-darwin-arm64/1.108.2) | 1.108.2 | transitiva, opcional | desarrollo | sass-embedded | MIT | repositorio (B) |
| [sass-embedded-darwin-x64](https://registry.npmjs.org/sass-embedded-darwin-x64/1.108.2) | 1.108.2 | transitiva, opcional | desarrollo | sass-embedded | MIT | repositorio (B) |
| [sass-embedded-linux-arm](https://registry.npmjs.org/sass-embedded-linux-arm/1.108.2) | 1.108.2 | transitiva, opcional | desarrollo | sass-embedded | MIT | repositorio (B) |
| [sass-embedded-linux-arm64](https://registry.npmjs.org/sass-embedded-linux-arm64/1.108.2) | 1.108.2 | transitiva, opcional | desarrollo | sass-embedded | MIT | repositorio (B) |
| [sass-embedded-linux-musl-arm](https://registry.npmjs.org/sass-embedded-linux-musl-arm/1.108.2) | 1.108.2 | transitiva, opcional | desarrollo | sass-embedded | MIT | repositorio (B) |
| [sass-embedded-linux-musl-arm64](https://registry.npmjs.org/sass-embedded-linux-musl-arm64/1.108.2) | 1.108.2 | transitiva, opcional | desarrollo | sass-embedded | MIT | repositorio (B) |
| [sass-embedded-linux-musl-riscv64](https://registry.npmjs.org/sass-embedded-linux-musl-riscv64/1.108.2) | 1.108.2 | transitiva, opcional | desarrollo | sass-embedded | MIT | repositorio (B) |
| [sass-embedded-linux-musl-x64](https://registry.npmjs.org/sass-embedded-linux-musl-x64/1.108.2) | 1.108.2 | transitiva, opcional | desarrollo | sass-embedded | MIT | repositorio (B) |
| [sass-embedded-linux-riscv64](https://registry.npmjs.org/sass-embedded-linux-riscv64/1.108.2) | 1.108.2 | transitiva, opcional | desarrollo | sass-embedded | MIT | repositorio (B) |
| [sass-embedded-linux-x64](https://registry.npmjs.org/sass-embedded-linux-x64/1.108.2) | 1.108.2 | transitiva, opcional | desarrollo | sass-embedded | MIT | repositorio (B) |
| [sass-embedded-unknown-all](https://registry.npmjs.org/sass-embedded-unknown-all/1.108.2) | 1.108.2 | transitiva, opcional | desarrollo | sass-embedded | MIT | repositorio (B) |
| [sass-embedded-win32-arm64](https://registry.npmjs.org/sass-embedded-win32-arm64/1.108.2) | 1.108.2 | transitiva, opcional | desarrollo | sass-embedded | MIT | repositorio (B) |
| [sass-embedded-win32-x64](https://registry.npmjs.org/sass-embedded-win32-x64/1.108.2) | 1.108.2 | transitiva, opcional | desarrollo | sass-embedded | MIT | repositorio (B) |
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
| [supports-color](https://registry.npmjs.org/supports-color/8.1.1) | 8.1.1 | transitiva | desarrollo | sass-embedded | MIT | texto en paquete |
| [sync-child-process](https://registry.npmjs.org/sync-child-process/1.1.1) | 1.1.1 | transitiva | desarrollo | sass-embedded | MIT | texto en paquete |
| [sync-message-port](https://registry.npmjs.org/sync-message-port/1.2.0) | 1.2.0 | transitiva | desarrollo | sync-child-process | MIT | texto en paquete |
| [tinyglobby](https://registry.npmjs.org/tinyglobby/0.2.17) | 0.2.17 | transitiva | desarrollo | @angular/build, vite | MIT | texto en paquete |
| [tslib](https://registry.npmjs.org/tslib/2.8.1) | 2.8.1 | directa | aplicación | @angular/build, @angular/common y 9 más | 0BSD | texto en paquete |
| [typescript](https://registry.npmjs.org/typescript/6.0.3) | 6.0.3 | directa | desarrollo | @angular/build, @angular/compiler-cli y 2 más | Apache-2.0 | texto en paquete |
| [update-browserslist-db](https://registry.npmjs.org/update-browserslist-db/1.4.0) | 1.4.0 | transitiva | desarrollo | browserslist | MIT | texto en paquete |
| [validate-npm-package-name](https://registry.npmjs.org/validate-npm-package-name/8.0.0) | 8.0.0 | transitiva | desarrollo | npm-package-arg | ISC | texto en paquete |
| [varint](https://registry.npmjs.org/varint/6.0.0) | 6.0.0 | transitiva | desarrollo | sass-embedded | MIT | solo declaración (C) |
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
