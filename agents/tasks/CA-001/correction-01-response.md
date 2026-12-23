# CA-001 — Respuesta a la Corrección 01

Fecha: 2026-12-23. Rol: Desarrollo (Claude Code, según el encargo).
Estado: entregada, pendiente de revalidación independiente. Sin fusionar.

- Gobierno leído: 1452cb12e509c565a65acb5b7b56d4b505c8c294.
- SHA auditado: 72e7ab119bce866c59dd8eb5e3068ca4a23559a6. **SHA técnico nuevo: ac0930eb3f9cd53089d4d01245bbd1aa31f6c7e8**, misma rama y PR #1.
- Archivos técnicos modificados: package.json, package-lock.json (regenerado por npm 11.21.3), angular.json y tests/arranque.test.mjs. Sin cambios en aplicación, arquitectura ni CI.

## Matriz
| Hallazgo | Propuesta de Desarrollo | Resumen |
|---|---|---|
| AUDCA001-01 | Resuelto por eliminación | Las tres dependencias ya no están en el árbol |
| AUDCA001-02 | Resuelto | Obligaciones corregidas; composición y avisos de dist acreditados |
| AUDCA001-03 | Resuelto, con una reserva | Navegadores identificados y autorizados por Dirección para pruebas. Términos de Google no consultables desde este entorno |

El cierre corresponde al auditor.

## AUDCA001-01
Búsqueda del texto de licencia el 2026-12-23, en todas las versiones publicadas en npm y en el historial completo de cada repositorio oficial:

| Dependencia | Versiones de npm revisadas | Repositorio | Resultado |
|---|---|---|---|
| varint 6.0.0 | 15 (0.0.1 a 6.0.0) | chrisdickinson/varint | Declara MIT; ningún archivo de licencia en ningún commit |
| postcss-media-query-parser 0.2.3 | 5 (0.1.0 a 0.2.3) | dryoma/postcss-media-query-parser | Igual |
| proxy-agent-negotiate 1.1.0 | 2 (0.0.0 y 1.1.0) | TooTallNate/proxy-agents, packages/negotiate | Declara MIT; sin LICENSE en su directorio. No se usó el de paquetes hermanos |

No son acreditables sin inventar avisos, así que se eliminaron con `overrides`, conservando Angular 22:

| Eliminada | Medida |
|---|---|
| proxy-agent-negotiate | https-proxy-agent 9.1.0 → 9.0.0. **Único paquete nuevo:** MIT, LICENSE incluido (1.101 caracteres, Copyright 2013 Nathan Rajlich), integridad verificada antes de instalar |
| postcss-media-query-parser | beasties → alias a tslib 2.8.1, ya acreditado |
| varint | sass-embedded → alias a tslib 2.8.1, ya acreditado |

Angular carga esas herramientas solo para CSS crítico, Sass y descarga de fuentes, que el proyecto no usa. Consecuencias en docs/fundamentos-web.md.

El árbol pasa de 389 a 351 entradas: 41 versiones retiradas y 1 nueva. La referencia de @napi-rs/wasm-runtime 1.2.6 se corrigió con el LICENSE localizado por Auditoría.

## AUDCA001-02
**Ratificación:** CA-ADR-011 y correction-01-authorization.md. Las obligaciones de MPL-2.0 y CC-BY-4.0 se corrigieron en docs/licencias-dependencias.md, incluidas las que rigen sin modificar.

**Archivos de dist (3), SHA-256:**

| Archivo | Huella | Coincidencia |
|---|---|---|
| main-B7HEXIYK.js | 0bb1f11cc23132ec124c6d0bba0000089c7a8168498c38d15e00bd1399ae844b | Linux y CI Windows; idéntico byte a byte al de 72e7ab1 conservado en local |
| 3rdpartylicenses.txt | 2209276d1da26bee8cb5c93f5a70e0d1a273775c865fb25ad8e150ef981ca9d4 | Igual que el anterior |
| index.html (Linux) | 10cb6cc0874484a3024f8aa2ac596f2e0159e106170cdf3da078994be78cb70f | Difiere de 72e7ab1 solo en marcas de formato |
| index.html (CI Windows) | f694dda91d1777d5734b68851a057c9b4183ac6597e95ad0383af47c8c94c7f8 | Mismo contenido con finales de línea CRLF, comprobado |

No hay CSS. Las huellas constan en el registro de CI del SHA nuevo.

**Composición de main-B7HEXIYK.js** (93.263 bytes), obtenida de los metadatos de esbuild con `npx ng build --stats-json` sobre este código, Node.js 24.24.0, Linux x64. El JS de esa compilación tiene la misma huella:

| Origen | Bytes | Módulos con contenido | Licencia |
|---|---|---|---|
| @angular/core | 71.693 | 5 | MIT |
| @angular/platform-browser | 11.900 | 2 | MIT |
| rxjs | 8.568 | 22 | Apache-2.0 |
| @angular/common | 378 | 3 | MIT |
| Código propio | 281 | 2 | Propio |
| Código de unión de esbuild | 443 | — | Sin origen de terceros en los metadatos |

- **Exclusión:** ningún módulo de lightningcss ni caniuse-lite aparece en el bundle ni entre las entradas analizadas. Tampoco hay menciones en el JS.
- **No incluidos:** @angular/compiler y tslib no aportan código.
- **Avisos:** el texto de cada uno de los cuatro componentes incluidos coincide íntegro con el LICENSE de su paquete. RxJS no distribuye archivo NOTICE. No falta ningún aviso.
- **Copia exacta:** correction-01-3rdpartylicenses.txt, en esta carpeta; su SHA-256 es el de la tabla.

## AUDCA001-03
La prueba registra ahora producto y versión del ejecutable que lanza, no de los instalados:

| Entorno | Navegador efectivo | Plataforma | Método |
|---|---|---|---|
| CI | Google Chrome 159.0.8154.59 (chrome.exe) | Windows Server 2025 10.0.26100 x64 | Datos de versión del archivo ejecutado |
| Local | Google Chrome for Testing 159.0.8154.112 | Linux x64, contenedor | `--version` del ejecutable |

**Rectificación:** la entrega inicial decía «Chrome» en local. El comando google-chrome de ese contenedor es un envoltorio de Chrome for Testing, que además añade `--no-sandbox` al ejecutarse como root. No se reconstruye qué navegador usó la CI anterior: la afirmación se limita al nuevo candidato.

**Condiciones:**
- Chrome: https://www.google.com/chrome/terms/ y https://policies.google.com/terms, según la consulta del dictamen (sección 5.5). **Desarrollo no pudo abrirlas:** la red de este entorno no las admite.
- Chrome for Testing: su archivo ABOUT indica copyright de Google y remite a chrome://terms. No se verificó si tiene condiciones específicas.
- Windows y Chrome de CI: vienen en la imagen de GitHub. Las condiciones de GitHub Actions permiten su uso «to develop and test your application(s)».

**Autoridad del uso:** el encargo CA-001, autorizado por Dirección, pide CI en Windows x64 y comprobación en navegador real (alcance, punto 5). Además, el 2026-12-23, en la sesión de Desarrollo, se preguntó a Dirección si autorizaba Google Chrome en la CI de GitHub y Chrome for Testing en el contenedor de desarrollo, solo para pruebas de CA-001. Respondió: «Sí, autorizo ambos navegadores solo para pruebas de CA-001». Es uso de prueba, sin modificar ni redistribuir el navegador; no acredita autorización institucional.

## Comprobaciones
| Comprobación | Resultado |
|---|---|
| `npm ci --ignore-scripts` en Linux y Windows x64 | 222 paquetes, 0 vulnerabilidades |
| `npm test` en Linux | 3/3 |
| CI sobre ac0930e | 3/3: https://github.com/elVladdi/chat_aduanero/actions/runs/51434339806 |

**Reutilizado:** verificación de las versiones que no cambian y dist conservado de 72e7ab1. **No repetido:** ejecución con la red desconectada, `npm start` y prueba negativa.

## Observaciones
- OBSCA001-01: `--no-sandbox` ya no depende de ser root; exige `CONTENEDOR_AISLADO=1`. Fases VMG añadidas en obtenerDom.
- Límites de red, sandbox y dist confiable precisados en docs/fundamentos-web.md. El servidor y dts-resolver no se modificaron.

## Pendiente
- Coordinación: registrar la autorización de navegadores en DECISIONS.md y encargar la revalidación.
- Dirección: comprobar el arranque en su equipo.
- CA-002 no se ha iniciado.
