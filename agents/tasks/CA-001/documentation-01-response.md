# CA-001 — Respuesta al Ajuste documental 01

Fecha: 2026-12-24 (UTC). Rol: Desarrollo (Claude Code, según el encargo).
Estado: entregado, pendiente de revalidación limitada al diff. Sin fusionar.

- Gobierno leído: 06638b7a8357c16f547cbfdc5c224eae1cf13f52.
- Candidato de partida: ac0930eb3f9cd53089d4d01245bbd1aa31f6c7e8. **SHA técnico nuevo: b6a7cd0483cb1896137a698909e849346a7cc929**, misma rama y PR #1.
- Un commit, ocho archivos, solo comentarios.

## Cambios
En los ocho archivos se retiraron TAREA, REQUERIMIENTOS y EXPERIMENTO, se añadió RESPONSABILIDAD y se actualizaron revisión, versión e historial.

| Archivo | Versión | Explicación añadida |
|---|---|---|
| .gitignore | 0.1.1 | Origen de cada grupo excluido y límite de la exclusión |
| .github/workflows/ci.yml | 0.1.1 | Qué comprueba, qué navegador usa y qué no hace |
| tsconfig.json | 0.1.1 | Opciones de package.json y angular.json, que no admiten comentarios |
| src/index.html | 0.1.1 | Papel de la página y del elemento app-raiz |
| src/main.ts | 0.1.1 | Capas, regla de dependencias, flujo y comandos de uso |
| src/app/presentation/diagnostico.component.ts | 0.1.1 | Carácter provisional y relación con index.html y la prueba |
| tests/servidor-estatico.mjs | 0.1.1 | Contrato, errores y límite con enlaces simbólicos |
| tests/arranque.test.mjs | 0.2.1 | Variables, límites de cada comprobación y uso seguro |

**Ejemplos de requisito autónomo:**
- Diagnóstico: antes citaba la tarea siguiente; ahora, «Provisional; será sustituido por la interfaz de conversación. No realiza consultas ni comunicación con una API».
- Licencias: tsconfig.json explica que 3rdpartylicenses.txt debe acompañar a la compilación y por qué existen los tres overrides.

Se precisó también un comentario inexacto del servidor: decía que nada fuera de dist es accesible, sin mencionar los enlaces simbólicos.

## Equivalencia con ac0930e
| Archivos | Método | Resultado |
|---|---|---|
| main.ts, diagnostico.component.ts y dos .mjs | Comparación de tokens con el analizador de TypeScript, sin comentarios; `node --check` en los .mjs | Iguales, sin errores |
| tsconfig.json | Tokens y valor interpretado | Iguales |
| ci.yml | Valor YAML interpretado | Igual |
| .gitignore | Reglas sin comentarios | Iguales |
| index.html | Contenido sin comentarios; doctype en la primera línea | Igual |

Se usó el TypeScript ya presente en el contenedor; no se instaló nada. La búsqueda de códigos internos, campos retirados y rutas de gobierno en los archivos técnicos no da resultados.

## CI del SHA nuevo
Automática, en Windows x64: https://github.com/elVladdi/chat_aduanero/actions/runs/51507582136. 3/3 correctas, 222 paquetes, 0 vulnerabilidades, Google Chrome 159.0.8154.59.

| Archivo de dist | SHA-256 | Frente a la CI de ac0930e |
|---|---|---|
| main-B7HEXIYK.js | 0bb1f11cc23132ec124c6d0bba0000089c7a8168498c38d15e00bd1399ae844b | Idéntico |
| 3rdpartylicenses.txt | 2209276d1da26bee8cb5c93f5a70e0d1a273775c865fb25ad8e150ef981ca9d4 | Idéntico |
| index.html | 87d41268d56d7601512f318ad06b31d394dfa6a7c657a0dccf41f49dbcddfc22 | Distinto: la compilación conserva sus comentarios |

No se repitieron pruebas manuales ni la revisión de licencias.

## Limitaciones
- La claridad para un desarrollador externo es una valoración del auditor; Desarrollo no la ha contrastado con un tercero.
- El encabezado de index.html viaja en la página compilada, con autoría e historial. No contiene datos sensibles. Si no se desea en la entrega final, requiere otra decisión.
- Los mensajes de commit y la PR conservan códigos internos, como permite el estándar.

## Pendiente
- Coordinación: revalidación limitada al diff.
- Dirección: comprobar el arranque en su equipo.
- CA-002 no se ha iniciado.
