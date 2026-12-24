# Maqueta visual web (CA-002)

Fecha: 2026-12-24 (UTC). Versión 0.1.0. Código: rama dev/CA-002-maqueta-web, SHA 014fdc39b9d55d41d723eaea27faca90b5b8d5ef. Pendiente de auditoría y de aprobación visual de Dirección.

La preparación del entorno y los comandos son los de docs/fundamentos-web.md. En ese documento, la página de diagnóstico y las «3 pruebas» describen CA-001; esta maqueta los sustituye.

## Validación de Dirección
1. En la raíz del repositorio: `git fetch origin` y `git switch dev/CA-002-maqueta-web`. Anotar el resultado de `git rev-parse HEAD`.
2. Si node_modules ya está instalado, no hace falta reinstalar: package-lock.json no cambia.
3. `npm start` y abrir http://127.0.0.1:4200/. Ctrl+C lo detiene.

| Paso | Resultado esperado |
|---|---|
| Pulsar el botón redondo inferior derecho | Se abre un panel; el cursor queda en «Su consulta» |
| Pulsar un ejemplo y modificar el texto | El ejemplo se copia al editor y se puede editar; no se envía |
| Pulsar otro ejemplo | Sustituye al anterior si estaba intacto; si se modificó, se añade debajo |
| Pulsar Esc o Minimizar | El panel se oculta; el botón indica «Restaurar chat» |
| Pulsar «Restaurar chat» | Reaparece el mismo panel con su borrador |
| Pulsar Cerrar y volver a abrir | El borrador se ha descartado |
| Escribir en «Campo de la página» con el panel abierto | La página sigue disponible |
| Estrechar la ventana y ampliar el zoom al 200 % | El panel se adapta y todos los controles siguen accesibles |
| Intentar Adjuntar, Descargar y Enviar | Están deshabilitados, con su explicación debajo |

Anotar además el navegador y su versión. Aspectos que Dirección debe valorar: colores, tamaño del panel, textos, ejemplos y que cerrar descarte el borrador sin preguntar (el botón lo anuncia en su texto de ayuda).

## Diseño
- **Paleta:** verde petróleo #1b5560, fondos neutros y ámbar para el aviso de maqueta. Es una propuesta propia, no una identidad oficial.
- **Tipografía:** fuentes ya instaladas en el sistema (Segoe UI o equivalente).
- **Iconos:** tres dibujos originales en SVG: conversación, minimizar y cerrar.
- **Contraste calculado:** texto, entre 6,3:1 y 14,6:1; bordes de los controles, 4,1:1.
- **Tamaños:** panel de 420 px; hasta 520 px de ancho ocupa toda la ventana; con 520 px de alto o menos se desplaza completo, con el encabezado fijo.

## Componentes
~~~text
index.html → main.ts → DemoComponent (página de ejemplo; aporta título y ejemplos)
  → ChatComponent (estado, borrador y foco)
    → LanzadorComponent      evento pulsado
    → ConversacionComponent  evento elegida
    → EditorComponent        texto en ambos sentidos
~~~

| Estado | Panel | Borrador | Foco |
|---|---|---|---|
| cerrado | No existe | Vacío | Lanzador |
| abierto | Visible | En memoria | Editor |
| minimizado | Oculto | Se conserva | Lanzador |

Esc minimiza solo si el foco está dentro del panel. El diálogo no es modal: no retiene el foco.

domain, application e infrastructure siguen sin código. El estado del panel es puramente visual, por lo que permanece en presentation.

## Preparación para la integración
- ChatComponent recibe `titulo` y `sugerencias` como entradas; no menciona Duda Razonable. Otro módulo puede aportar las suyas.
- Shadow DOM aísla los estilos en ambos sentidos. Se probó con estilos agresivos del anfitrión, incluidos `*` y `!important`.
- **Política de contenido (CSP):** Angular inserta el CSS en elementos `<style>`. Un anfitrión que prohíba estilos en línea mostraría el chat sin formato. CA-003 deberá resolverlo con un nonce u otra vía, según la política institucional.
- **Superposición:** el chat usa `z-index: 9999`; podría competir con elementos del anfitrión.

## Límites
- Sin envío, respuestas, archivos, descargas, Markdown, API, perfiles ni almacenamiento.
- La accesibilidad se comprobó en foco, teclado, etiquetas y contraste. No se probaron lectores de pantalla ni se certifica conformidad.
- El zoom se comprobó reduciendo el área visible, no con el zoom del navegador.
- Sin comprobar: teléfonos reales, teclado en pantalla, Firefox, Safari, navegadores de SUNAT e integración en JSP.
