# Estado del proyecto — Chat Aduanero

Fecha: 2026-12-23. Coordinación.

- Repositorio: elVladdi/chat_aduanero. Base main: 520a781cd968560f53a250e3a6e0ca62108cba16; estructura de 15 directorios con 15 archivos .gitkeep vacíos; cuatro capas bajo src/app y tests. Sin código ni configuración, sin instalaciones, sin CI ni validación funcional.
- Rama permanente: gov/GOV-001-inicializacion. CA-GOV-001: migración y preparación de gobernanza realizadas; habilitada como base de trabajo por Dirección al autorizar CA-001; no se fusiona a main. 35 archivos documentales originales preservados en archive/agente_duda_razonable, correspondientes al SHA de gobierno original 80ca4284f7709aa3d08b112db577cf61b899fe5f. Commit de archivo c82060af5cdb99e284decffb618ee7ca8bba1f5c.
- CHAT-001: aprobado e integrado en el repositorio anterior, únicamente antecedente desktop. CHAT-002: conformidad técnica en el repositorio anterior con observaciones no bloqueantes; no fue validado visualmente ni fusionado. Ninguno se acredita en la línea web.
- No se trasladó código Tkinter/Python ni ramas técnicas, PRs, registros de CI o historial Git original. El repositorio de origen permanece intacto; Dirección decide su conservación/eliminación.
- CA-001 (fundamentos web): AUTORIZADA, asignada a Codex el 2026-12-23. Encargo agents/tasks/CA-001/prompt.md y autorización en authorization.md; rama técnica prevista dev/CA-001-fundamentos-web desde main 520a781cd968560f53a250e3a6e0ca62108cba16. Pendiente ejecución; sin PR, candidato o pruebas. CA-002 permitirá ver maqueta en navegador y sigue sin autorización.
- Pendientes institucionales: contrato REST, autenticación, navegador, políticas de seguridad, distribución offline, entorno autorizado y perfiles de integración. No se ha probado el componente.

- Decisiones de Dirección CA-ADR-008/009: perfil vinculado automáticamente al módulo SUNAT y Qwen como modelo de prueba por defecto solo en desarrollo. Se añaden RF-14/15 y se separa la conexión de prueba CA-006 de la institucional CA-006B. Ninguna conexión implementada ni probada; variante y servicio Qwen, contrato y entorno pendientes. CA-001 está autorizada; no incluye la conexión a Qwen.

- CA-ADR-010 de Dirección: licencias compatibles obligatorias para todas las dependencias. RNF-06 y estándares VMG actualizados; revisión previa y en cada cambio de versión, incluyendo transitivas, herramientas y modelo de prueba. No hay inventario validado aún: main no contiene dependencias.
