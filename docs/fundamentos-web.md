# Fundamentos web (CA-001)

Fecha: 2026-12-23. Versión 0.1.0, con la Corrección 01. Código: rama dev/CA-001-fundamentos-web, SHA ac0930eb3f9cd53089d4d01245bbd1aa31f6c7e8. Pendiente de auditoría y aprobación.

## Preparación
1. Instalar Node.js 24.24.0 para Windows x64 desde https://nodejs.org (incluye npm 11.21.3). Mínimo admitido: 24.15.0. No se necesitan paquetes globales.
2. Tener Chrome o Edge para las pruebas. Si está en otra ruta, indicarla en la variable `NAVEGADOR`.
3. En la raíz del repositorio, en la rama técnica: `npm ci --ignore-scripts`. **Este paso requiere acceso al registro de npm.**

`--ignore-scripts` evita ejecutar código de instalación de terceros; la compilación no lo necesita. Si PowerShell bloquea `npm`, usar `npm.cmd`.

## Comandos
| Comando | Efecto |
|---|---|
| `npm start` | Servidor de desarrollo en http://127.0.0.1:4200/ |
| `npm run build` | Compila en dist |
| `npm run serve:dist` | Sirve dist en http://127.0.0.1:4300/ (puerto configurable con `PORT`) |
| `npm test` | Compila y ejecuta las 3 pruebas |

La página debe mostrar solo: «Chat Aduanero — entorno de desarrollo». Ctrl+C detiene el servidor.

## Uso sin Internet público
| Situación | Estado |
|---|---|
| Compilar y probar con node_modules ya instalado | Verificado en Linux con la red desconectada, en el SHA inicial 72e7ab1; no repetido tras la corrección |
| Abrir la página compilada | Verificado: todos los recursos se obtienen del servidor local. No se vigila el tráfico propio del navegador |
| Instalar sin red con la caché vacía | **No es posible** |
| Trasladar node_modules o una caché de npm a un equipo desconectado | **No autorizado** (CA-ADR-011); tampoco probado |

Para una futura entrega desconectada bastará la carpeta dist, con su 3rdpartylicenses.txt, servida por HTTP. El procedimiento institucional no se ha desarrollado.

## Versiones elegidas
| Componente | Versión | Motivo |
|---|---|---|
| Angular | 22.3.4 (CLI y build 22.3.2) | Versión activa; soporte activo hasta 2027-06 y LTS hasta 2028-06 |
| TypeScript | 6.0.3 | Angular 22 exige >=6.0 <6.1 |
| Node.js | 24.24.0 | LTS admitida por Angular 22, con soporte hasta 2028-04 |
| RxJS / tslib | 7.8.2 / 2.8.1 | RxJS es obligatoria para Angular; tslib, para su código compilado |

Fuentes: `versions.md` y `releases.md` en angular/angular (adev/src/content/reference) y `schedule.json` en nodejs/Release. Son referencias de desarrollo: la compatibilidad con el entorno y los navegadores de SUNAT está pendiente.

## Sustituciones en package.json
package.json no admite comentarios; sus `overrides` se explican aquí. Eliminan dependencias sin texto de licencia acreditable (AUDCA001-01):

| Override | Consecuencia |
|---|---|
| beasties → tslib | No se puede insertar CSS crítico en el HTML. Por eso angular.json fija `inlineCritical: false` |
| sass-embedded → tslib | No se puede usar Sass (.scss); los estilos se escriben en CSS |
| https-proxy-agent 9.0.0 | Solo se usaría para descargar fuentes al compilar, desactivado con `fonts: false` |

Usar Sass o CSS crítico detiene la compilación con un error (comprobado). Habilitarlos requiere retirar el override y acreditar antes las licencias. La descarga de fuentes sigue siendo posible, pero contraviene la norma de recursos locales. Al actualizar Angular hay que revisar los tres.

## Flujo y capas
index.html → main.ts (composición) → presentation/diagnostico.component.ts → texto en pantalla.

domain, application e infrastructure siguen sin código, por lo que aún no hay dependencias entre capas que verificar.

## Archivos
| Archivo | Propósito |
|---|---|
| package.json | Versiones exactas y comandos |
| package-lock.json | Generado por npm 11.21.3; no se edita a mano |
| angular.json | Compilación y servidor; analítica de Angular desactivada; avisos de licencias activados; sin CSS crítico ni descarga de fuentes |
| tsconfig.json | TypeScript y plantillas en modo estricto |
| src/index.html, src/main.ts | Página de desarrollo y punto de composición |
| src/app/presentation/diagnostico.component.ts | Componente raíz provisional |
| tests/servidor-estatico.mjs | Servidor local de dist, solo para desarrollo y pruebas |
| tests/arranque.test.mjs | Pruebas |
| .github/workflows/ci.yml | CI en Windows x64 |
| .gitignore | Exclusiones |

package.json, package-lock.json y angular.json no admiten comentarios: esta tabla sustituye su encabezado VMG.

## Qué acreditan las pruebas
1. El componente se muestra en un navegador real con la resolución de nombres de host bloqueada y una política de contenido que solo admite el origen local. Todos los recursos solicitados responden 200.
2. dist incluye los avisos de Angular y RxJS.
3. El servidor local no entrega archivos fuera de dist.

La salida registra además el navegador usado, con su versión, y la huella SHA-256 de cada archivo de dist.

Usan el ejecutor incluido en Node.js en lugar de un marco como Vitest: evita añadir dependencias y licencias que hoy no se necesitan. Conviene revisarlo cuando haya lógica o componentes que probar por separado.

## Límites
- Sin comprobar: equipo de Dirección, navegadores y políticas de SUNAT, integración en JSP y Angular Elements (CA-003).
- El bloqueo de nombres de host no impide conexiones a direcciones IP ni el tráfico propio del navegador.
- El servidor local supone una carpeta dist generada por esta compilación: seguiría enlaces simbólicos que alguien añadiera.
- No ejecutar las pruebas como root. `CONTENEDOR_AISLADO=1` desactiva el aislamiento de Chrome (`--no-sandbox`) y solo debe usarse en un contenedor de pruebas aislado y autorizado.
- La política de contenido del servidor local es de prueba; no representa la institucional.
