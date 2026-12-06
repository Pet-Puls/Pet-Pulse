# Matriz de sustentación PetPulse

> Borrador del 6 de diciembre de 2026. Esta representación Markdown complementa la matriz XLSX; DOC-08 solicita expresamente entregar un XLSX. No certifica cumplimiento ni sustituye la evaluación del instructor.

Consultar también la [guía de sustentación](./Guia-sustentacion-PetPulse-borrador.md). La versión XLSX se conserva por separado.

## Instrucciones

### Estado

- **Detalle:** BORRADOR: no es una declaración de cumplimiento ni aprobación institucional.

### Referencia

- **Detalle:** EST-TEC-01 v1.0 se usa como referencia en borrador según el plan del instructor; documento completo no recibido.

### Alcance de filas

- **Detalle:** Las filas de adopción recogen únicamente los IDs y categorías expresados en el plan recibido. Las secciones no informadas se dejan sin atribuir.

### ID de producto

- **Detalle:** CAL-RF se refiere a los RF del documento de calidad; no equivale a los RF homónimos del documento maestro ni a requisitos de asignación.

### Estados

- **Detalle:** Parcial = existe evidencia incompleta; histórico = requiere repetición; pendiente/no verificable = no acreditado. Borrador no significa aprobado.

### Versión

- **Detalle:** Base de código e021553; API staging observada en ese commit mediante despliegue manual. Confirmar versión web y base en cada prueba.

### Evidencia

- **Detalle:** Vincular captura o registro que no exponga secretos ni datos personales: fecha, ambiente, versión, responsable, resultado esperado y observado.

### Responsables

- **Detalle:** Asignación preliminar según roles declarados por el equipo; confirmar responsables por acción.

### Zonas

- **Detalle:** San Martín (Bello), El Mirador, Madera y Tricentenario: observación y conversación según el usuario. Muestra, fechas y soportes no proporcionados.

### Uso

- **Detalle:** Completar requisitos de asignación y estándar; registrar evidencia real y revisión del equipo antes de entregar.

## Adopcion

### DOC-02

- **Sección:** 16
- **Categoría según plan:** Obligatorio crítico
- **Aplicabilidad:** Sí
- **Acción resumida del plan:** Necesidad, usuarios, alcance y correspondencia con producto.
- **Estado:** Parcial
- **Responsable propuesto:** Thomas Isaza
- **Evidencia disponible:** Documento maestro secciones 2–5; mezcla estados actuales y objetivos.
- **Pendiente:** Actualizar alcance y HU; contrastar con funcionalidades reales y requisitos de asignación.
- **Fuente:** <https://github.com/Pet-Puls/Pet-Pulse/blob/e0215539bb925c9ba96a1fcd19fb96dd2bae8b98/docs/PetPulse-Documento-Maestro.md>

### PROD-05

- **Sección:** 4
- **Categoría según plan:** Obligatorio corregible
- **Aplicabilidad:** Sí
- **Acción resumida del plan:** Revisar requisitos de asignación y evidenciar estado y brechas.
- **Estado:** No verificable aún
- **Responsable propuesto:** Thomas Isaza
- **Evidencia disponible:** Se tiene inventario técnico propio; no se aportaron requisitos de asignación.
- **Pendiente:** Obtener requisitos originales; añadir filas, relaciones y prueba para cada uno.
- **Fuente:** <https://github.com/Pet-Puls/Pet-Pulse/blob/e0215539bb925c9ba96a1fcd19fb96dd2bae8b98/docs/engineering/CALIDAD-REQUISITOS-Y-ROADMAP.md>

### ARQ-05

- **Sección:** 5
- **Categoría según plan:** Obligatorio corregible
- **Aplicabilidad:** Sí
- **Acción resumida del plan:** Justificar decisiones relevantes según la necesidad.
- **Estado:** Parcial
- **Responsable propuesto:** Thomas Isaza; Durman Vanegas; Steven Tobon; Liney Ricardo
- **Evidencia disponible:** Documento maestro describe arquitectura y límites; falta registro de decisiones.
- **Pendiente:** Revisar justificaciones, alternativas y restricciones con el equipo.
- **Fuente:** <https://github.com/Pet-Puls/Pet-Pulse/blob/e0215539bb925c9ba96a1fcd19fb96dd2bae8b98/docs/PetPulse-Documento-Maestro.md>

### ARQ-06

- **Sección:** 5
- **Categoría según plan:** Obligatorio corregible
- **Aplicabilidad:** Sí
- **Acción resumida del plan:** Justificación arquitectónica proporcional al problema y al equipo.
- **Estado:** Parcial
- **Responsable propuesto:** Thomas Isaza; Durman Vanegas; Steven Tobon; Liney Ricardo
- **Evidencia disponible:** Existe separación web/API/datos y explicación general.
- **Pendiente:** Validar diseño con flujos reales, dependencias y compromisos.
- **Fuente:** <https://github.com/Pet-Puls/Pet-Pulse/blob/e0215539bb925c9ba96a1fcd19fb96dd2bae8b98/docs/PetPulse-Documento-Maestro.md>

### PROD-01

- **Sección:** 4
- **Categoría según plan:** Obligatorio crítico
- **Aplicabilidad:** Sí
- **Acción resumida del plan:** Corregir brechas priorizadas y demostrar producto real.
- **Estado:** Parcial
- **Responsable propuesto:** Thomas Isaza; Durman Vanegas; Steven Tobon; Liney Ricardo
- **Evidencia disponible:** Hay producto conectado y CI; aún faltan pruebas completas de la versión actual.
- **Pendiente:** Acordar alcance vigente y corregir los bloqueantes encontrados al ensayar.
- **Fuente:** <https://github.com/Pet-Puls/Pet-Pulse/commit/e0215539bb925c9ba96a1fcd19fb96dd2bae8b98/checks>

### TST-04

- **Sección:** 11
- **Categoría según plan:** Obligatorio crítico
- **Aplicabilidad:** Sí
- **Acción resumida del plan:** Demostrar flujos críticos completos en ambiente representativo.
- **Estado:** Parcial
- **Responsable propuesto:** Thomas Isaza; Liney Ricardo; Durman Vanegas
- **Evidencia disponible:** Hay evidencias históricas de staging; no prueban cada flujo en la versión actual.
- **Pendiente:** Ejecutar pruebas por rol en staging y registrar fecha, versión y resultados.
- **Fuente:** <https://github.com/Pet-Puls/Pet-Pulse/blob/e0215539bb925c9ba96a1fcd19fb96dd2bae8b98/docs/engineering/CALIDAD-REQUISITOS-Y-ROADMAP.md>

### PROD-03

- **Sección:** No indicada en el plan
- **Categoría según plan:** Obligatorio crítico
- **Aplicabilidad:** Sí
- **Acción resumida del plan:** Entregar versión identificable.
- **Estado:** Parcial
- **Responsable propuesto:** Thomas Isaza; Durman Vanegas
- **Evidencia disponible:** API de staging desplegada manualmente en e021553 el 6-dic-2026; web y base deben identificarse al ensayo.
- **Pendiente:** Registrar commit, URL, versión web/API, fecha y estado de migraciones; revisar deriva de rama.
- **Fuente:** <https://github.com/Pet-Puls/Pet-Pulse/commit/e0215539bb925c9ba96a1fcd19fb96dd2bae8b98/checks>

### DOC-08

- **Sección:** No indicada en el plan
- **Categoría según plan:** Obligatorio crítico
- **Aplicabilidad:** Sí
- **Acción resumida del plan:** Presentar XLSX requisito–implementación–prueba–evidencia.
- **Estado:** Borrador
- **Responsable propuesto:** Thomas Isaza; equipo
- **Evidencia disponible:** Este archivo es una base preliminar; falta la asignación y estándar completos.
- **Pendiente:** Completar fuentes originales, pruebas, evidencias y revisión del equipo.
- **Fuente:** Sin registrar

### DOC-09

- **Sección:** No indicada en el plan
- **Categoría según plan:** Obligatorio crítico
- **Aplicabilidad:** Sí
- **Acción resumida del plan:** Presentar informe de pendientes y riesgos.
- **Estado:** Borrador
- **Responsable propuesto:** Thomas Isaza; equipo
- **Evidencia disponible:** Hoja Riesgos y guía de sustentación; falta validar responsables, prioridades y decisiones.
- **Pendiente:** Revisar y fechar los riesgos, planes y criterios de cierre.
- **Fuente:** Sin registrar

## Trazabilidad

### CAL-RF-01

- **Requisito resumido:** Autenticación y perfil
- **Necesidad:** Cuenta e identidad
- **Estado:** Implementado; evidencia actual pendiente
- **Implementación:** Clerk y API de perfiles
- **Prueba:** T-01
- **Responsable propuesto:** Thomas Isaza; Durman Vanegas
- **Brecha o siguiente acción:** Repetir inicio de sesión y asociación en staging.
- **Fuente:** <https://github.com/Pet-Puls/Pet-Pulse/blob/e0215539bb925c9ba96a1fcd19fb96dd2bae8b98/docs/engineering/CALIDAD-REQUISITOS-Y-ROADMAP.md>

### CAL-RF-02

- **Requisito resumido:** Roles y propiedad
- **Necesidad:** Acceso autorizado
- **Estado:** Parcial
- **Implementación:** Middleware y restricciones en API
- **Prueba:** T-02
- **Responsable propuesto:** Durman Vanegas
- **Brecha o siguiente acción:** Confirmar aislamiento entre cuentas y roles en staging.
- **Fuente:** <https://github.com/Pet-Puls/Pet-Pulse/blob/e0215539bb925c9ba96a1fcd19fb96dd2bae8b98/docs/engineering/CALIDAD-REQUISITOS-Y-ROADMAP.md>

### CAL-RF-03

- **Requisito resumido:** Crear, listar y editar mascota
- **Necesidad:** Gestión del tutor
- **Estado:** Parcial
- **Implementación:** Web y API de mascotas
- **Prueba:** T-03; T-04
- **Responsable propuesto:** Liney Ricardo; Durman Vanegas
- **Brecha o siguiente acción:** Verificar creación, edición, recarga y duplicado de forma segura.
- **Fuente:** <https://github.com/Pet-Puls/Pet-Pulse/blob/e0215539bb925c9ba96a1fcd19fb96dd2bae8b98/artifacts/api-server/src/routes/pets.ts>

### CAL-RF-04

- **Requisito resumido:** Foto privada de mascota
- **Necesidad:** Identificación y privacidad
- **Estado:** Probado históricamente; repetir
- **Implementación:** Supabase Storage y API
- **Prueba:** T-05
- **Responsable propuesto:** Steven Tobon; Durman Vanegas
- **Brecha o siguiente acción:** Repetir flujo con imagen ficticia y dejar evidencia.
- **Fuente:** <https://github.com/Pet-Puls/Pet-Pulse/blob/e0215539bb925c9ba96a1fcd19fb96dd2bae8b98/docs/engineering/CALIDAD-REQUISITOS-Y-ROADMAP.md>

### CAL-RF-05

- **Requisito resumido:** QR limitado, consentimiento y revocación
- **Necesidad:** Identificación
- **Estado:** Probado históricamente; repetir
- **Implementación:** Generación y revocación de QR
- **Prueba:** T-06
- **Responsable propuesto:** Liney Ricardo; Durman Vanegas
- **Brecha o siguiente acción:** Comprobar campos compartidos y revocación con datos ficticios.
- **Fuente:** <https://github.com/Pet-Puls/Pet-Pulse/blob/e0215539bb925c9ba96a1fcd19fb96dd2bae8b98/docs/engineering/CALIDAD-REQUISITOS-Y-ROADMAP.md>

### CAL-RF-06

- **Requisito resumido:** Perfil de proveedor y revisión
- **Necesidad:** Oferta y moderación
- **Estado:** Parcial
- **Implementación:** Perfil, revisión administrativa y directorio
- **Prueba:** T-07
- **Responsable propuesto:** Liney Ricardo; Durman Vanegas
- **Brecha o siguiente acción:** Repetir flujo de aprobación sin cambiar perfiles reales.
- **Fuente:** <https://github.com/Pet-Puls/Pet-Pulse/blob/e0215539bb925c9ba96a1fcd19fb96dd2bae8b98/docs/engineering/CALIDAD-REQUISITOS-Y-ROADMAP.md>

### CAL-RF-07

- **Requisito resumido:** Mapa y consulta de lugares
- **Necesidad:** Explorar servicios y zonas
- **Estado:** Parcial
- **Implementación:** Leaflet y lugares externos
- **Prueba:** T-08
- **Responsable propuesto:** Liney Ricardo
- **Brecha o siguiente acción:** Confirmar disponibilidad externa y distinguir lugar de GPS animal.
- **Fuente:** <https://github.com/Pet-Puls/Pet-Pulse/blob/e0215539bb925c9ba96a1fcd19fb96dd2bae8b98/docs/engineering/CALIDAD-REQUISITOS-Y-ROADMAP.md>

### CAL-RF-08

- **Requisito resumido:** Servicios y disponibilidad
- **Necesidad:** Oferta del proveedor
- **Estado:** Parcial
- **Implementación:** Catálogo y agenda de proveedor
- **Prueba:** T-09
- **Responsable propuesto:** Durman Vanegas; Liney Ricardo
- **Brecha o siguiente acción:** Probar servicios activos, duplicados y disponibilidad con datos ficticios.
- **Fuente:** <https://github.com/Pet-Puls/Pet-Pulse/blob/e0215539bb925c9ba96a1fcd19fb96dd2bae8b98/docs/engineering/CALIDAD-REQUISITOS-Y-ROADMAP.md>

### CAL-RF-09

- **Requisito resumido:** Citas sin dobles reservas
- **Necesidad:** Coordinación tutor-proveedor
- **Estado:** Parcial
- **Implementación:** API de citas y bloqueo de horarios
- **Prueba:** T-10
- **Responsable propuesto:** Durman Vanegas; Steven Tobon
- **Brecha o siguiente acción:** Repetir solicitud y respuesta por roles; registrar límites de concurrencia y avisos.
- **Fuente:** <https://github.com/Pet-Puls/Pet-Pulse/blob/e0215539bb925c9ba96a1fcd19fb96dd2bae8b98/docs/engineering/CALIDAD-REQUISITOS-Y-ROADMAP.md>

### CAL-RF-10

- **Requisito resumido:** Reportes de mascota perdida
- **Necesidad:** Coordinación comunitaria
- **Estado:** Probado históricamente; repetir
- **Implementación:** Reporte persistente con consentimiento
- **Prueba:** T-11
- **Responsable propuesto:** Durman Vanegas; Liney Ricardo
- **Brecha o siguiente acción:** Repetir creación y cierre; no afirmar espera natural de 72 horas.
- **Fuente:** <https://github.com/Pet-Puls/Pet-Pulse/blob/e0215539bb925c9ba96a1fcd19fb96dd2bae8b98/docs/engineering/CALIDAD-REQUISITOS-Y-ROADMAP.md>

### CAL-RF-11

- **Requisito resumido:** Historial de salud y recordatorios
- **Necesidad:** Cuidado
- **Estado:** Pendiente
- **Implementación:** No acreditado como funcional
- **Prueba:** No definida
- **Responsable propuesto:** Durman Vanegas; Steven Tobon
- **Brecha o siguiente acción:** Confirmar si el requisito de asignación lo exige; no presentarlo como hecho.
- **Fuente:** <https://github.com/Pet-Puls/Pet-Pulse/issues/16>

### CAL-RF-12

- **Requisito resumido:** Notificaciones y estado de entrega
- **Necesidad:** Comunicación
- **Estado:** Parcial
- **Implementación:** Cola y transporte experimental; entrega no comprobada
- **Prueba:** No definida
- **Responsable propuesto:** Durman Vanegas
- **Brecha o siguiente acción:** Confirmar requisitos y estado real de correo; no prometer envío automático.
- **Fuente:** <https://github.com/Pet-Puls/Pet-Pulse/issues/17>

### CAL-RF-13

- **Requisito resumido:** Eliminación, exportación y retención
- **Necesidad:** Gobernanza de datos
- **Estado:** Pendiente
- **Implementación:** Procedimiento y políticas por validar
- **Prueba:** No definida
- **Responsable propuesto:** Thomas Isaza; Steven Tobon
- **Brecha o siguiente acción:** Definir procedimiento y hacer ensayo autorizado en ambiente aislado.
- **Fuente:** <https://github.com/Pet-Puls/Pet-Pulse/issues/11>

### CAL-RF-14

- **Requisito resumido:** Analítica administrativa real
- **Necesidad:** Supervisión
- **Estado:** Pendiente
- **Implementación:** Métricas de demo son simuladas
- **Prueba:** No definida
- **Responsable propuesto:** Thomas Isaza; Steven Tobon
- **Brecha o siguiente acción:** No afirmar analítica operativa sin evidencia; confirmar exigencia original.
- **Fuente:** <https://github.com/Pet-Puls/Pet-Pulse/issues/18>

## Pruebas

### T-01

- **Rol:** Tutor/proveedor
- **Flujo:** Acceso y persistencia
- **Procedimiento resumido:** Ingresar con cuenta autorizada; comprobar rol y recarga.
- **Resultado esperado:** Se abre el espacio correcto y se conserva la información propia.
- **Estado / resultado observado:** No ejecutado en esta versión
- **Ambiente:** Staging
- **Versión de referencia:** e0215539bb925c9ba96a1fcd19fb96dd2bae8b98
- **Responsable propuesto:** Thomas Isaza
- **Evidencia:** Sin registrar
- **Precaución:** Usar cuentas autorizadas; no registrar credenciales.

### T-02

- **Rol:** Tutor/proveedor
- **Flujo:** Aislamiento por cuenta
- **Procedimiento resumido:** Con dos cuentas QA, intentar ver o modificar un recurso ajeno.
- **Resultado esperado:** Se deniega el acceso sin exponer datos.
- **Estado / resultado observado:** Pendiente
- **Ambiente:** Staging aislado
- **Versión de referencia:** e0215539bb925c9ba96a1fcd19fb96dd2bae8b98
- **Responsable propuesto:** Durman Vanegas
- **Evidencia:** Sin registrar
- **Precaución:** Evitar cuentas reales o datos sensibles.

### T-03

- **Rol:** Tutor
- **Flujo:** Perfil de mascota
- **Procedimiento resumido:** Crear mascota ficticia, editar y recargar.
- **Resultado esperado:** El perfil y los cambios persisten.
- **Estado / resultado observado:** Pendiente
- **Ambiente:** Staging
- **Versión de referencia:** e0215539bb925c9ba96a1fcd19fb96dd2bae8b98
- **Responsable propuesto:** Liney Ricardo
- **Evidencia:** Sin registrar
- **Precaución:** Requiere autorización para crear registros QA.

### T-04

- **Rol:** Tutor
- **Flujo:** Duplicado con tilde
- **Procedimiento resumido:** Intentar guardar un nombre y especie ya existentes usando variantes de espacios y tildes.
- **Resultado esperado:** Se muestra conflicto y no se crea otra ficha.
- **Estado / resultado observado:** Pendiente en staging
- **Ambiente:** Staging
- **Versión de referencia:** e0215539bb925c9ba96a1fcd19fb96dd2bae8b98
- **Responsable propuesto:** Durman Vanegas; Liney Ricardo
- **Evidencia:** Pruebas locales de API; falta evidencia E2E.
- **Precaución:** Usar únicamente datos QA: un fallo podría crear un registro.

### T-05

- **Rol:** Tutor
- **Flujo:** Fotografía privada
- **Procedimiento resumido:** Subir foto ficticia permitida y comprobar acceso autorizado.
- **Resultado esperado:** Foto disponible al titular sin exposición pública indebida.
- **Estado / resultado observado:** Histórica; repetir
- **Ambiente:** Staging
- **Versión de referencia:** e0215539bb925c9ba96a1fcd19fb96dd2bae8b98
- **Responsable propuesto:** Steven Tobon
- **Evidencia:** <https://github.com/Pet-Puls/Pet-Pulse/blob/e0215539bb925c9ba96a1fcd19fb96dd2bae8b98/docs/engineering/CALIDAD-REQUISITOS-Y-ROADMAP.md>
- **Precaución:** La evidencia histórica no confirma esta versión.

### T-06

- **Rol:** Tutor
- **Flujo:** QR y consentimiento
- **Procedimiento resumido:** Generar QR QA, comprobar datos visibles y revocarlo.
- **Resultado esperado:** Solo se comparte lo autorizado; el enlace revocado no funciona.
- **Estado / resultado observado:** Histórica; repetir
- **Ambiente:** Staging
- **Versión de referencia:** e0215539bb925c9ba96a1fcd19fb96dd2bae8b98
- **Responsable propuesto:** Liney Ricardo
- **Evidencia:** <https://github.com/Pet-Puls/Pet-Pulse/blob/e0215539bb925c9ba96a1fcd19fb96dd2bae8b98/docs/engineering/CALIDAD-REQUISITOS-Y-ROADMAP.md>
- **Precaución:** Usar perfil ficticio y avisar antes de generar o revocar.

### T-07

- **Rol:** Proveedor/admin
- **Flujo:** Perfil y aprobación
- **Procedimiento resumido:** Revisar publicación de un proveedor QA aprobado.
- **Resultado esperado:** Solo los perfiles aprobados aparecen en el directorio.
- **Estado / resultado observado:** Parcial histórica
- **Ambiente:** Staging
- **Versión de referencia:** e0215539bb925c9ba96a1fcd19fb96dd2bae8b98
- **Responsable propuesto:** Durman Vanegas
- **Evidencia:** <https://github.com/Pet-Puls/Pet-Pulse/blob/e0215539bb925c9ba96a1fcd19fb96dd2bae8b98/docs/engineering/CALIDAD-REQUISITOS-Y-ROADMAP.md>
- **Precaución:** No guardar perfil real: puede volver a revisión.

### T-08

- **Rol:** Tutor
- **Flujo:** Mapa y búsqueda
- **Procedimiento resumido:** Buscar una zona; comprobar mensaje de ubicación externa.
- **Resultado esperado:** El mapa distingue lugares externos de ubicación real de mascota.
- **Estado / resultado observado:** Pendiente
- **Ambiente:** Staging
- **Versión de referencia:** e0215539bb925c9ba96a1fcd19fb96dd2bae8b98
- **Responsable propuesto:** Liney Ricardo
- **Evidencia:** Sin registrar
- **Precaución:** Revisar disponibilidad y política del proveedor externo.

### T-09

- **Rol:** Proveedor
- **Flujo:** Servicio y duplicado
- **Procedimiento resumido:** Con proveedor QA, intentar repetir un servicio activo con variante de tilde.
- **Resultado esperado:** La API rechaza el duplicado; conserva el servicio previo.
- **Estado / resultado observado:** Pendiente en staging
- **Ambiente:** Staging
- **Versión de referencia:** e0215539bb925c9ba96a1fcd19fb96dd2bae8b98
- **Responsable propuesto:** Durman Vanegas
- **Evidencia:** Sin registrar
- **Precaución:** Un fallo podría crear un servicio; requiere autorización.

### T-10

- **Rol:** Tutor/proveedor
- **Flujo:** Cita completa
- **Procedimiento resumido:** Solicitar cita QA y atenderla desde proveedor; revisar ambos estados.
- **Resultado esperado:** La solicitud se registra y las transiciones autorizadas se reflejan.
- **Estado / resultado observado:** Parcial histórica
- **Ambiente:** Staging
- **Versión de referencia:** e0215539bb925c9ba96a1fcd19fb96dd2bae8b98
- **Responsable propuesto:** Thomas Isaza; Durman Vanegas
- **Evidencia:** <https://github.com/Pet-Puls/Pet-Pulse/blob/e0215539bb925c9ba96a1fcd19fb96dd2bae8b98/docs/engineering/CALIDAD-REQUISITOS-Y-ROADMAP.md>
- **Precaución:** No prometer avisos de correo ni pruebas no registradas.

### T-11

- **Rol:** Tutor
- **Flujo:** Alerta de pérdida
- **Procedimiento resumido:** Crear y cerrar reporte ficticio con consentimiento.
- **Resultado esperado:** El reporte cambia de estado y se conserva tras recargar.
- **Estado / resultado observado:** Parcial histórica
- **Ambiente:** Staging
- **Versión de referencia:** e0215539bb925c9ba96a1fcd19fb96dd2bae8b98
- **Responsable propuesto:** Liney Ricardo
- **Evidencia:** <https://github.com/Pet-Puls/Pet-Pulse/blob/e0215539bb925c9ba96a1fcd19fb96dd2bae8b98/docs/engineering/CALIDAD-REQUISITOS-Y-ROADMAP.md>
- **Precaución:** No usar mascotas reales ni esperar 72 horas ficticias.

## Riesgos

### R-01

- **Riesgo / pendiente:** Falta el estándar completo y requisitos de asignación
- **Impacto:** No se puede validar todos los IDs ni concluir cumplimiento.
- **Prioridad propuesta:** Alta
- **Responsable propuesto:** Thomas Isaza
- **Acción:** Solicitar documentos, contrastar y completar matriz.
- **Estado:** Abierto
- **Momento:** Antes de entrega

### R-02

- **Riesgo / pendiente:** Despliegue de API desde commit manual con rama thomas
- **Impacto:** Un despliegue posterior desde la rama antigua puede retirar la corrección.
- **Prioridad propuesta:** Alta
- **Responsable propuesto:** Thomas Isaza; Durman Vanegas
- **Acción:** Acordar estrategia de ramas y registrar web/API; no modificar sin autorización.
- **Estado:** Abierto
- **Momento:** Antes del ensayo

### R-03

- **Riesgo / pendiente:** Duplicados ya existentes y controles sin unicidad en base
- **Impacto:** Los existentes permanecen; escrituras simultáneas pueden escapar a la validación de mascotas/proveedores.
- **Prioridad propuesta:** Alta
- **Responsable propuesto:** Durman Vanegas; Steven Tobon
- **Acción:** Evaluar garantía transaccional e índices; no eliminar registros ni migrar sin autorización.
- **Estado:** Abierto
- **Momento:** Antes de afirmar prevención garantizada

### R-04

- **Riesgo / pendiente:** Diferencias entre documentos y numeraciones RF
- **Impacto:** Una misma etiqueta puede apuntar a requisitos distintos.
- **Prioridad propuesta:** Alta
- **Responsable propuesto:** Thomas Isaza
- **Acción:** Mantener prefijos por fuente; reconciliar con la asignación original.
- **Estado:** Abierto
- **Momento:** Antes de entrega

### R-05

- **Riesgo / pendiente:** Pruebas históricas no cubren la versión actual
- **Impacto:** No se puede afirmar aceptación integral ni ausencia de errores bloqueantes.
- **Prioridad propuesta:** Alta
- **Responsable propuesto:** Liney Ricardo; Durman Vanegas
- **Acción:** Ejecutar casos del alcance acordado y guardar resultados fechados.
- **Estado:** Abierto
- **Momento:** Antes de sustentación

### R-06

- **Riesgo / pendiente:** Notificaciones y datos de salud
- **Impacto:** Prometer correo o historial sin verificar desvirtúa el alcance.
- **Prioridad propuesta:** Alta
- **Responsable propuesto:** Durman Vanegas
- **Acción:** Verificar exigencia original y declarar límites; priorizar corrección si corresponde.
- **Estado:** Abierto
- **Momento:** Antes de entrega

### R-07

- **Riesgo / pendiente:** Observación territorial sin registro de muestra
- **Impacto:** No se sustenta representatividad ni resultados cuantitativos.
- **Prioridad propuesta:** Media
- **Responsable propuesto:** Thomas Isaza
- **Acción:** Documentar fechas, método y número solo con evidencias; no extrapolar.
- **Estado:** Abierto
- **Momento:** Antes de exposición

### R-08

- **Riesgo / pendiente:** Accesos, datos y servicios externos
- **Impacto:** Una prueba puede modificar datos o exponer información; terceros pueden fallar.
- **Prioridad propuesta:** Alta
- **Responsable propuesto:** Steven Tobon; Thomas Isaza
- **Acción:** Usar QA autorizado, ocultar datos personales y preparar alternativa de exposición.
- **Estado:** Abierto
- **Momento:** Durante el ensayo

### R-09

- **Riesgo / pendiente:** Nombres y especies no garantizan identidad única
- **Impacto:** Dos mascotas distintas pueden compartir nombre y especie.
- **Prioridad propuesta:** Media
- **Responsable propuesto:** Thomas Isaza; Durman Vanegas
- **Acción:** Explicar la regla acordada y evaluar excepción futura con el equipo.
- **Estado:** Abierto
- **Momento:** Antes de declarar alcance

## Fuentes

### F-01

- **Fuente:** Plan comunicado por el instructor
- **Autor / procedencia:** Texto proporcionado por el usuario
- **Fecha:** Sin archivo adjunto original
- **Alcance o limitación:** Fuente de las acciones y categorías expresamente indicadas; no sustituye EST-TEC-01.
- **Enlace:** Sin registrar

### F-02

- **Fuente:** EST-TEC-01 v1.0
- **Autor / procedencia:** Borrador, según el plan
- **Fecha:** Pendiente de recibir
- **Alcance o limitación:** Falta texto completo y confirmación de secciones no indicadas.
- **Enlace:** Sin registrar

### F-03

- **Fuente:** Requisitos de asignación del proyecto
- **Autor / procedencia:** Fuente académica original
- **Fecha:** Pendiente de recibir
- **Alcance o limitación:** No se puede determinar la lista completa ni su cumplimiento.
- **Enlace:** Sin registrar

### F-04

- **Fuente:** Documento maestro PetPulse
- **Autor / procedencia:** Repositorio, commit e021553
- **Fecha:** Consultado 6-dic-2026
- **Alcance o limitación:** Contiene alcance objetivo y pasajes desactualizados.
- **Enlace:** <https://github.com/Pet-Puls/Pet-Pulse/blob/e0215539bb925c9ba96a1fcd19fb96dd2bae8b98/docs/PetPulse-Documento-Maestro.md>

### F-05

- **Fuente:** Calidad, requisitos y roadmap
- **Autor / procedencia:** Repositorio, commit e021553
- **Fecha:** Consultado 6-dic-2026
- **Alcance o limitación:** Casos y evidencias históricas; usar prefijo CAL para sus RF.
- **Enlace:** <https://github.com/Pet-Puls/Pet-Pulse/blob/e0215539bb925c9ba96a1fcd19fb96dd2bae8b98/docs/engineering/CALIDAD-REQUISITOS-Y-ROADMAP.md>

### F-06

- **Fuente:** CI del commit e021553
- **Autor / procedencia:** GitHub Actions
- **Fecha:** Consultado 6-dic-2026
- **Alcance o limitación:** Checks de Windows y Ubuntu exitosos; no sustituye pruebas de aceptación.
- **Enlace:** <https://github.com/Pet-Puls/Pet-Pulse/commit/e0215539bb925c9ba96a1fcd19fb96dd2bae8b98/checks>

### F-07

- **Fuente:** Medellín: plataforma de registro
- **Autor / procedencia:** Alcaldía de Medellín
- **Fecha:** 21-oct-2026
- **Alcance o limitación:** 7.953 registros en esa plataforma, no población ni usuarios PetPulse.
- **Enlace:** <https://www.medellin.gov.co/es/sala-de-prensa/noticias/el-distrito-de-medellin-cuenta-con-una-plataforma-renovada-para-registrar-animales-de-compania-y-de-manejo-especial/>

### F-08

- **Fuente:** Medellín: identificación con microchip
- **Autor / procedencia:** Alcaldía de Medellín
- **Fecha:** Consulta 6-dic-2026
- **Alcance o limitación:** Servicio público existente; no equivale ni está integrado al QR de PetPulse.
- **Enlace:** <https://www.medellin.gov.co/es/secretaria-medio-ambiente/proteccion-y-bienestar-animal/animales-de-compania/microchip/>

### F-09

- **Fuente:** Bello: unidad de atención animal
- **Autor / procedencia:** Actualidad, medio de prensa
- **Fecha:** 4-dic-2025
- **Alcance o limitación:** Contexto periodístico; no prueba demanda o impacto de PetPulse.
- **Enlace:** <https://actualidad.com.co/politica/blog/2025/12/04/bello-lanza-unidad-de-atencion-animal/>

### F-10

- **Fuente:** Zonas y métodos de observación
- **Autor / procedencia:** Usuario / equipo
- **Fecha:** Comunicado 6-dic-2026
- **Alcance o limitación:** San Martín (Bello), El Mirador, Madera y Tricentenario; fechas, muestra y soportes pendientes.
- **Enlace:** Sin registrar

### F-11

- **Fuente:** Presentación previa mejorada
- **Autor / procedencia:** Archivo compartido por el usuario en Descargas
- **Fecha:** Archivo fechado 19-nov-2026
- **Alcance o limitación:** Tiene propuesta, arquitectura y límites; no se sabe qué se dijo oralmente ni qué soportes se entregaron.
- **Enlace:** Sin registrar
