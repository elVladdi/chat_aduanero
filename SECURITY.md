# Seguridad y privacidad — Chat Aduanero

No publicar expedientes, DAM, datos reales/personales, secretos, rutas personales, URLs internas, logs sensibles ni capturas de módulos reales en GitHub, CI o agentes externos. Solo fixtures ficticios mínimos. Validación real únicamente en canal y equipo institucional autorizado.

- El componente es un cliente: no contiene credenciales de proveedor/modelo, no llama directamente a modelos con claves privadas; autenticación, autorización, selección del modelo y aislamiento de expedientes son responsabilidad del servicio autorizado. No presumir esquema ni autenticación de la API.
- Configuración y destinos autorizados; evitar destinos arbitrarios, redirecciones no autorizadas y transmisiones de datos fuera de la institución. Sin CDN/CDN de fuentes ni telemetría externa. Integración pendiente de política institucional de CSP, sesión, CORS/CSRF y orígenes.
- Aislar perfil, módulo e instancia del chat. No guardar mensajes, archivos ni tokens en almacenamiento persistente del navegador por defecto. Limpiar estado y recursos temporales cuando corresponda. No registrar contenido de mensajes ni errores sensibles.
- Markdown no confiable: texto y subconjunto permitido, sin HTML activo/scripts ni recursos remotos automáticos; sanitizar enlaces, evitar XSS y acceso no autorizado. No ejecutar instrucciones procedentes de respuestas.
- Adjuntos: selección explícita, validación básica de tamaño/tipo/cantidad según contrato, envío autorizado, nombre de descarga seguro, revocar URL temporal. Los controles de cliente no sustituyen permisos, análisis de archivos ni validación del servidor. No aceptar descarga automática.
- Revisión de staged, diff, dependencias, licencias, artefactos de compilación, mensajes y screenshots antes de publicar. Dependencias fijadas y artefactos reutilizables sin Internet público, sujeto a aprobación y verificación. Evaluar accesibilidad/teclado y fallos de red, cancelación e aislamiento en pruebas.
- No certificar seguridad institucional, API real o integración hasta disponer de autorización y evidencia. Documentar límites y riesgos en gobernanza.
