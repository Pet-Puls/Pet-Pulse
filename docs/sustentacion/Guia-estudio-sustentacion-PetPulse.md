# PetPulse: guía de estudio para la nueva sustentación

**Documento de trabajo para el equipo · Corte de revisión: 6 de diciembre de 2026**

Este documento ayuda a estudiar, ensayar y sustentar el proyecto con fidelidad a las evidencias disponibles. No certifica cumplimiento ni aprobación. El estándar completo EST-TEC-01 y los requisitos originales de asignación no estaban entre los archivos recibidos. Los flujos críticos deben ensayarse y registrarse en la versión que se vaya a presentar. Las decisiones propuestas aquí deben ser confirmadas por el equipo.

## 1. Por qué hay una nueva sustentación

Según el plan compartido, las notas del instructor reportaron una correspondencia insuficiente entre los criterios de asignación del proyecto, la idea de negocio y su implementación tecnológica. No identificaron requisitos técnicos individuales incumplidos. Por eso no podemos afirmar si la causa fue una explicación incompleta, una brecha funcional o una combinación de ambas.

La respuesta del equipo debe conectar cinco elementos: **necesidad → usuario → función implementada → prueba → evidencia**. Cuando falte alguno, se debe mostrar la brecha y su plan de atención, no completar el espacio con una suposición.

**Respuesta sugerida:** «Debemos aclarar cómo el problema que identificamos se relaciona con las funciones construidas y demostrar sus recorridos. También debemos contrastar el producto con los requisitos originales y mostrar las pruebas, la versión y los pendientes».

## 2. Qué exige el plan recibido

Las categorías y acciones siguientes se reproducen de manera resumida del plan proporcionado; no reemplazan el texto completo del estándar. Según ese plan, EST-TEC-01 v1.0 tiene control de cambios en estado «Borrador» y no se acredita aprobación institucional. La clasificación de un requisito individual y la decisión final corresponden a su revisión con las fuentes completas y al instructor.

- **DOC-02, sección 16, obligatorio crítico:** precisar necesidad, usuarios y alcance; contrastar historias y funciones con el producto. Trabajo pendiente: actualizar y reconciliar los documentos y el producto.
- **PROD-05, sección 4, obligatorio corregible:** comparar cada requisito de asignación con implementación, estado y evidencia. Bloqueo: aún no se han recibido los requisitos de asignación originales.
- **ARQ-05 y ARQ-06, sección 5, obligatorios corregibles:** justificar las decisiones técnicas según el problema, las restricciones y el equipo. Las justificaciones de esta guía son propuestas para validación; no son prueba de una comparación histórica formal.
- **PROD-01, sección 4, y TST-04, sección 11, obligatorios críticos:** corregir las brechas priorizadas y demostrar los flujos críticos completos en un ambiente representativo sin errores bloqueantes. Aún se requieren ensayos documentados de la versión final.
- **PROD-03, obligatorio crítico:** entregar una versión identificable. Registrar web, API, base de datos o migraciones, ambiente y fecha; no confundir el commit de GitHub con todos los despliegues.
- **DOC-08, obligatorio crítico:** entregar una matriz XLSX requisito–implementación–prueba–evidencia. La matriz preliminar existente debe completarse; una versión Markdown no reemplaza el XLSX solicitado.
- **DOC-09, obligatorio crítico:** entregar un informe de pendientes y riesgos con estado, impacto, responsables y acciones; el borrador requiere revisión y fechas.

Las secciones de PROD-03, DOC-08 y DOC-09 no se indicaron en el plan recibido; no se les asigna una sección en esta guía. La proporcionalidad descrita en el plan no exige complejidad, tecnologías concretas ni un número fijo de módulos por sí mismos. No se debe declarar un requisito obligatorio crítico como satisfecho sin evidencia verificable.

## 3. La idea de negocio y el problema

PetPulse es un **prototipo académico web** que busca ayudar a personas tutoras a organizar información básica de sus mascotas y facilitar el encuentro y la coordinación con proveedores locales. También contempla compartir una ficha controlada y apoyar la comunicación ante una pérdida. Una persona proveedora puede presentar su oferta y recibir solicitudes; la administración revisa perfiles comerciales.

El equipo informó que observó y conversó sobre el problema en **San Martín, El Mirador y Madera, en Bello, y Tricentenario, en Medellín**. El hallazgo comunicado fue el poco conocimiento del sector y la dificultad para localizar personas o proveedores que ofrecen servicios para mascotas. Esta es una exploración cualitativa reportada por el equipo: no se han aportado fechas, cantidad de participantes ni registros, y no demuestra una muestra representativa o una demanda cuantificada.

**Respuesta sugerida:** «Identificamos una dificultad para conocer y localizar servicios para mascotas en sectores de Bello y Medellín. Proponemos un directorio para consultar proveedores y una coordinación inicial de citas; el mapa aporta lugares externos de referencia. Los resultados del mapa no son proveedores verificados por PetPulse y todavía debemos documentar mejor nuestras conversaciones».

### Usuarios y valor propuesto

- **Tutor:** consultar opciones, organizar el perfil de su mascota, controlar la información compartida y solicitar una cita.
- **Proveedor:** presentar su perfil, servicios y disponibilidad para recibir solicitudes.
- **Administrador:** revisar el estado de los perfiles de proveedor y consultar conteos básicos del sistema.
- **Visitante:** consultar partes públicas disponibles, como el directorio, y acceder a una ficha pública cuando dispone del enlace autorizado.

El valor propuesto es una hipótesis razonable del equipo, no una prueba de impacto medido. No hay evidencia aportada de ingresos, cantidad de clientes, acuerdos comerciales, reducción de tiempos o rentabilidad. La presentación incluye una posible visibilidad destacada para proveedores como idea futura; no hay cobros o suscripciones demostrados en el producto. No debe afirmarse que el proyecto tiene un modelo comercial validado.

## 4. Alcance: qué se puede decir y qué no

La existencia de código significa «implementado en el repositorio», no automáticamente «probado en la versión desplegada». Las pruebas históricas deben identificarse con su fecha y repetirse cuando sean críticas para la entrega.

- **Cuentas y roles:** existen integración de identidad, perfiles y controles de rol/propiedad en el servidor. La aceptación completa por rol debe ensayarse en staging.
- **Mascotas, foto y QR:** existen operaciones de perfiles, fotografía privada y ficha pública con consentimiento y revocación. Hay pruebas históricas en staging con datos ficticios; repetir los flujos necesarios.
- **Proveedores, servicios y disponibilidad:** existen perfil, revisión administrativa, catálogo y horarios. Se observó en la revisión una pantalla de un proveedor identificado como QA y aprobado; verla no prueba por sí sola todas las operaciones o su persistencia.
- **Directorio y mapa:** el directorio consulta proveedores aprobados. El mapa muestra lugares externos no verificados; la ubicación del navegador corresponde a la persona usuaria, no a una mascota.
- **Citas:** existen solicitud y transiciones entre tutor y proveedor. Hay pruebas históricas parciales y una prueba de concurrencia local con PostgreSQL; falta completar los escenarios de aceptación y concurrencia en staging. Solicitar una cita no significa que esté confirmada.
- **Reportes de pérdida:** existen creación, renovación y cierre. En una prueba histórica se adelantó manualmente el vencimiento; no se comprobó una espera natural de 72 horas.
- **Administración:** el código consulta conteos de cuentas, mascotas, perfiles de proveedor y perfiles pendientes. Eso no equivale a una analítica completa y gobernada; sus definiciones y conciliación siguen pendientes.
- **PWA y demo:** la aplicación web es adaptable e instalable como PWA; no es una aplicación nativa. Su página offline es estática y no garantiza operación completa sin conexión. `/demo` usa datos simulados y almacenamiento local del navegador: no demuestra persistencia del sistema conectado.
- **Salud, correo y privacidad:** historial de salud y recordatorios pendientes; entrega real de correo no acreditada; avisos automáticos de WhatsApp fuera del alcance. La política y el procedimiento completo de eliminación/exportación y recuperación siguen pendientes.
- **GPS, pagos y atención médica:** el rastreo GPS real de mascotas, pagos y diagnósticos o consultas médicas en línea no forman parte del alcance operativo documentado.

**Respuesta sugerida sobre límites:** «Mostramos un prototipo conectado en staging y una demostración separada con datos ficticios. El historial de salud, la entrega de correo y la recuperación integral siguen pendientes. No afirmamos operación productiva validada ni rastreo GPS».

## 5. Relación entre necesidad, función y evidencia

- **Necesidad:** encontrar opciones de cuidado en la zona. **Función:** directorio de proveedores aprobados y mapa de lugares externos. **Evidencia necesaria:** búsqueda en staging, explicación de la fuente y resultado visible. **Límite:** los lugares del mapa no están verificados por PetPulse.
- **Necesidad:** facilitar el contacto entre tutor y proveedor. **Función:** perfil comercial, servicios, disponibilidad y solicitud de cita. **Evidencia necesaria:** recorrido de extremo a extremo con cuentas QA y estados en ambos roles. **Límite:** pruebas históricas parciales y avisos sin entrega acreditada.
- **Necesidad:** organizar datos de la mascota y compartir contacto de forma controlada. **Función:** perfil privado, fotografía y ficha QR. **Evidencia necesaria:** comprobar propiedad, datos autorizados y revocación en una cuenta QA. **Límite:** no mostrar datos personales en capturas.
- **Necesidad:** comunicar una pérdida. **Función:** reporte temporal con consentimiento y cierre. **Evidencia necesaria:** creación, consulta autorizada y cierre con datos ficticios. **Límite:** no representa rastreo GPS ni una espera natural no realizada.

Una evidencia completa debe tener identificador, requisito de origen, ambiente y URL, versión o referencia, fecha, responsable, pasos, resultado esperado, resultado observado y soporte sin información sensible. Registrar también fallos y acciones correctivas.

## 6. Requisitos del documento final y trazabilidad

El archivo «Documento final.docx», sección 11, contiene 21 RF del propio proyecto. Son útiles para la comparación, pero no se ha acreditado que sean los requisitos de asignación del instructor. Su numeración no equivale a la de la hoja de calidad: por ejemplo, **RF-09 del documento final** trata disponibilidad; **CAL-RF-09** en la matriz preliminar trata citas. Mantener el prefijo y la fuente en cada fila; no unirlos solo porque coincida el número.

Para estudiar el catálogo del documento final:

- **DOCFINAL-RF-01 y 02:** registro, verificación, acceso y recuperación; hay integración de Clerk y observaciones históricas, pero debe verificarse el recorrido vigente.
- **DOCFINAL-RF-03 a 05:** mascotas, foto privada y QR; hay código y pruebas históricas parciales; repetir propiedad, consentimiento y revocación con QA.
- **DOCFINAL-RF-06 y 07:** perfil de proveedor y revisión administrativa; hay implementación; confirmar el flujo completo por roles.
- **DOCFINAL-RF-08 y 09:** servicios y disponibilidad; hay implementación y pruebas históricas parciales; revisar variantes y excepciones pertinentes.
- **DOCFINAL-RF-10 a 13:** solicitud, confirmación/rechazo, propuesta de cambio y cancelación de citas; hay implementación y pruebas históricas parciales, no aceptación completa en la versión actual.
- **DOCFINAL-RF-14 a 16:** creación y gestión de reportes de pérdida; hay pruebas históricas parciales; diferenciar vencimiento adelantado de espera real.
- **DOCFINAL-RF-17 a 20:** directorio, mapa, soporte y PWA; las capacidades son diferentes: enlaces de soporte no equivalen a servicio atendido con SLA, y mapa no equivale a GPS.
- **DOCFINAL-RF-21:** solicitud de datos o eliminación; el procedimiento y las políticas requieren aprobación y ensayo.

La matriz de entrega debe incorporar cada RF del documento final, relacionarlo con CAL-RF cuando corresponda y, al recibirlos, agregar los requisitos de asignación con su fuente original. No se debe suponer equivalencia ni cumplimiento.

## 7. Arquitectura: cómo explicarla

El recorrido general es: **navegador o PWA → aplicación React → API Express → PostgreSQL y, cuando corresponde, Storage**. Clerk gestiona identidad; la API aplica reglas de rol y propiedad. El mapa consulta fuentes externas. El contrato OpenAPI y las validaciones compartidas ayudan a mantener coherencia entre interfaz y servidor.

- **React, TypeScript y Vite:** interfaz web adaptable y componentes reutilizables; necesita pruebas en dispositivos y navegadores.
- **Express y validación de API:** concentran reglas y verifican solicitudes y permisos; requieren despliegue y pruebas propias.
- **PostgreSQL y Drizzle:** modelan relaciones y persistencia; se deben controlar migraciones, respaldos y recuperación.
- **Clerk:** gestiona autenticación; existe dependencia de configuración y del proveedor. En staging se ha observado modo de desarrollo.
- **Supabase Storage:** se usa para fotos privadas; se requieren permisos correctos y pruebas de recuperación y acceso.
- **Vercel y Render:** separan la publicación de web y API; hay que verificar que ambos despliegues corresponden a versiones compatibles.
- **Leaflet y servicios externos de lugares:** aportan mapa y búsqueda; dependen de disponibilidad y no acreditan datos verificados.

**Respuesta sugerida:** «Elegimos una aplicación web adaptable para llegar desde distintos dispositivos y separamos interfaz, reglas de servidor y datos. Esto facilita organizar responsabilidades, aunque introduce dependencias externas y exige controlar despliegues, permisos y recuperación».

Estas son justificaciones técnicas proporcionales propuestas para el equipo; no se debe afirmar que se realizó una evaluación comparativa formal de alternativas si no existe su registro.

## 8. Roles y explicación del trabajo

- **Thomas Isaza, full stack y Scrum Master:** presentar problema, alcance, coordinación, trazabilidad e integración.
- **Durman Vanegas, backend:** explicar API, reglas, permisos, citas y límites de notificaciones.
- **Steven Tobon, bases de datos:** explicar entidades, relaciones, migraciones, persistencia, Storage y riesgos de recuperación.
- **Liney Ricardo, frontend:** explicar interfaz adaptable, PWA, directorio y recorridos por rol.

Los roles fueron comunicados por el equipo. La división concreta de intervenciones y acciones es una propuesta por confirmar; cada persona debe poder explicar lo que efectivamente conoce y realizó.

## 9. Plan de demostración responsable

Antes del ensayo, identificar cuentas y registros QA, confirmar autorización de sus propietarios y acordar qué operaciones se pueden ejecutar. No crear, editar, revocar o eliminar datos reales por comodidad. No mostrar contraseñas, tokens, teléfonos ni otros datos personales.

1. **Presentar la necesidad:** explicar los sectores explorados y la limitación de la evidencia territorial.
2. **Tutor:** ingresar con cuenta autorizada y consultar una mascota de prueba. Si está autorizado, demostrar foto o QR y explicar consentimiento y revocación.
3. **Proveedor:** mostrar perfil aprobado, catálogo y disponibilidad de una cuenta QA. Mostrar en el directorio la información que se hace pública.
4. **Cita:** si hay autorización y datos QA adecuados, solicitar y gestionar una cita; mostrar el estado esperado y el observado en ambos roles. No prometer que llegó una notificación.
5. **Pérdida:** si está autorizado, mostrar el flujo ficticio y su cierre; explicar la ubicación aproximada y las limitaciones de las pruebas de vencimiento.
6. **Administrador:** con cuenta autorizada, mostrar revisión de proveedores y distinguir conteos básicos de analítica avanzada.
7. **Evidencia:** abrir la fila del requisito en la matriz, mostrar prueba y versión, y señalar pendientes.

Si un servicio falla, registrar el fallo, su impacto y el siguiente paso. Se puede usar una evidencia anterior como respaldo, identificando fecha y ambiente, pero no presentarla como prueba actual ni sustituir con `/demo` una prueba de persistencia.

## 10. Pruebas y estado verificable

La ejecución CI de GitHub Actions correspondiente al commit **ee34acc** de `main` terminó correctamente el 6 de diciembre de 2026 en Ubuntu y Windows: instalación congelada, pruebas del workspace, typecheck y compilación. El workflow no despliega la aplicación ni demuestra por sí mismo la aceptación de todos los flujos, seguridad integral o funcionamiento de los proveedores externos.

Existe una prueba de concurrencia de citas que requiere una base local aislada y una variable específica; sin ella se omite. La documentación registra una ejecución local histórica con una respuesta 201, otra 409 y una sola cita; no acredita concurrencia en staging. Las pruebas históricas de foto, QR, proveedor, citas y pérdida se describen en el documento de calidad; deben conservar su fecha y sus límites.

La presentación previa menciona «72 pruebas aprobadas» el 16 de noviembre. Es un dato histórico, no una cifra verificada para la versión actual. Usar el enlace de Actions y los resultados de la ejecución que se presente, sin inventar un conteo.

Un issue cerrado señala su estado en GitHub, no sustituye evidencia de cada criterio. En issues cerrados revisados se observaron listas sin marcar y ausencia de comentarios; en particular, el issue de E2E está cerrado, mientras el manual técnico describe que faltan recorridos E2E automatizados por rol. Esta discrepancia se debe revisar, no ocultar ni usar como prueba concluyente.

## 11. Versión y riesgos para la entrega

- **Código de referencia:** `main` en `ee34accb342815f62a2f864519e5cecd8e0da1f4` al corte indicado; incluye la documentación Markdown posterior a los cambios de duplicados.
- **API de staging:** en la revisión del 6 de diciembre Render mostraba `e021553` como despliegue manual activo. El servicio estaba asociado a la rama `thomas`; un despliegue posterior desde otra revisión podría cambiar el código. Confirmar el estado nuevamente antes de sustentar.
- **Web y base:** sus versiones y migraciones deben comprobarse y anotarse al ensayo. No inferirlas del commit del repositorio ni del endpoint de salud.
- **Duplicados:** el código incluye validaciones para mascotas, servicios y perfiles de proveedor con normalización de espacios y tildes; distingue «ñ» de «n». Esto no elimina duplicados previos. En mascotas y perfiles de proveedor no se ha acreditado una garantía de unicidad en base de datos para solicitudes simultáneas; la regla de nombre y especie también puede bloquear mascotas diferentes con esos mismos datos. La validación en staging requiere prueba con QA.
- **Otros riesgos:** disponibilidad de servicios gratuitos, arranque en frío, datos externos no verificados, accesibilidad por validar, recuperación integral y falta de las fuentes académicas originales.

Cada riesgo debe registrar impacto, responsable confirmado, medida, estado y fecha; no asignar una fecha de cierre inventada. No se deben ejecutar migraciones o borrar datos sin autorización y procedimiento.

## 12. Preguntas frecuentes para practicar

**¿Qué problema resuelve?** Facilita la consulta de servicios locales para mascotas y la coordinación entre tutores y proveedores; también organiza información básica y permite compartirla de forma controlada. El impacto todavía no está medido.

**¿De dónde salió la necesidad?** De observaciones y conversaciones reportadas por el equipo en los sectores indicados. No tenemos aún fechas, tamaño de muestra ni soportes completos; no afirmamos que represente a toda la población.

**¿Cuál es el modelo de negocio?** Actualmente es un proyecto académico sin cobros demostrados. La visibilidad destacada de proveedores es una hipótesis futura, no un ingreso ni una funcionalidad existente.

**¿Cómo gana dinero?** No se ha acreditado generación de ingresos. Antes de plantear cobros habría que validarlos con el equipo y estudiar las condiciones pertinentes.

**¿El mapa muestra dónde está mi mascota?** No. Muestra lugares externos y puede usar la ubicación del navegador con permiso. No hay rastreo GPS real de mascotas.

**¿Qué protege la información?** La API aplica autenticación, roles y propiedad, y la ficha pública limita los datos según consentimiento. Hay pruebas históricas y automáticas, pero no se debe afirmar seguridad absoluta ni auditoría integral.

**¿El QR es igual al microchip institucional?** No. El QR es una ficha de la aplicación con divulgación controlada; no hay integración acreditada con el programa institucional de microchip.

**¿Por qué una PWA?** Permite acceso web adaptable y opciones de instalación sin afirmar que sea una aplicación nativa. La página offline no significa que todas las funciones trabajen desconectadas.

**¿La cita queda confirmada al solicitarla?** No. La solicitud y la confirmación son estados distintos; el proveedor debe gestionarla según el flujo.

**¿Envían mensajes automáticamente?** La entrega real de correo no está acreditada para la presentación. Los avisos automáticos por WhatsApp están fuera del alcance, aunque haya enlaces de contacto de proveedores.

**¿Qué demuestran las pruebas de Actions?** Que en la ejecución y commit indicados pasaron los pasos automatizados de pruebas, tipos y compilación en dos sistemas. No prueban por sí solos todo el entorno desplegado ni aceptación por usuarios.

**¿Ya es un producto de producción?** Lo sustentable es presentarlo como prototipo académico en staging. Faltan validaciones integrales y decisiones operativas antes de afirmar producción.

**¿Cumple todos los requisitos del instructor?** Todavía no podemos asegurarlo: necesitamos el estándar completo, la asignación original, la matriz completada y las pruebas actuales. El instructor emite el concepto.

## 13. Revisión del equipo y lista de cierre

Reunión propuesta de 60–90 minutos:

1. Thomas presenta el problema y la relación necesidad–función–evidencia; el equipo valida las afirmaciones territoriales.
2. Liney y Durman ensayan los recorridos; Steven confirma qué datos y entorno son seguros para QA.
3. Cada integrante revisa la explicación de su componente y los límites técnicos.
4. El equipo decide para cada requisito: «demostrado con evidencia», «implementado pero requiere prueba», «pendiente» o «fuera de alcance sujeto a validación». Registrar fecha, responsable y soporte.
5. Contrastar el documento final, manuales, presentación, matriz XLSX y esta guía; corregir contradicciones sin borrar evidencia histórica.
6. Priorizar y corregir los bloqueantes; repetir pruebas y documentar el resultado. Un pendiente obligatorio crítico comprobado no se resuelve simplemente anotándolo: debe corregirse según el plan.

**Antes de entregar:** obtener EST-TEC-01 y asignación original; completar DOC-02, PROD-05 y la matriz XLSX DOC-08; validar decisiones ARQ-05/06; registrar versión PROD-03; ejecutar y evidenciar PROD-01/TST-04; completar DOC-09; confirmar responsables y preparar el material para el instructor.

## 14. Guion breve de exposición

«PetPulse surge de la dificultad observada por nuestro equipo para conocer y localizar servicios para mascotas en sectores de Bello y Medellín. La solución propone una web para conectar tutores y proveedores: un directorio presenta perfiles aprobados, el proveedor configura servicios y horarios y el tutor puede solicitar una cita. También hay perfiles de mascotas y una ficha compartida con consentimiento.

La interfaz web se comunica con una API que valida identidad, roles y reglas; los datos se gestionan en PostgreSQL y las fotos utilizan almacenamiento privado. Mostraremos un recorrido en staging con datos de prueba y relacionaremos cada paso con la matriz y su evidencia.

El mapa usa lugares externos y no rastrea mascotas. La demo es simulada. Las notificaciones por correo, el historial de salud y la recuperación integral siguen pendientes o requieren validación. Presentamos esos riesgos y la versión utilizada sin afirmar aprobación o producción».

## 15. Fuentes y limitaciones

1. **Plan de nueva sustentación:** texto compartido por el usuario; el estándar completo EST-TEC-01 y el documento original de asignación están pendientes.
2. **Archivos del equipo:** ZIP `drive-download-20261206T172916Z-1-001.zip`, con `Documento final.docx`, manual técnico, manual de usuario y presentación mejorada. El documento final contiene el catálogo de 21 RF y evidencia con distintos cortes de noviembre de 2026.
3. **Repositorio y calidad:** https://github.com/Pet-Puls/Pet-Pulse/tree/ee34accb342815f62a2f864519e5cecd8e0da1f4 y https://github.com/Pet-Puls/Pet-Pulse/blob/ee34accb342815f62a2f864519e5cecd8e0da1f4/docs/engineering/CALIDAD-REQUISITOS-Y-ROADMAP.md
4. **CI revisada:** https://github.com/Pet-Puls/Pet-Pulse/actions/runs/47678722609
5. **Pendientes del repositorio:** https://github.com/Pet-Puls/Pet-Pulse/issues/11 ; https://github.com/Pet-Puls/Pet-Pulse/issues/14 ; https://github.com/Pet-Puls/Pet-Pulse/issues/16 ; https://github.com/Pet-Puls/Pet-Pulse/issues/17 ; https://github.com/Pet-Puls/Pet-Pulse/issues/18
6. **Conteos administrativos en código:** https://github.com/Pet-Puls/Pet-Pulse/blob/ee34accb342815f62a2f864519e5cecd8e0da1f4/artifacts/api-server/src/routes/admin.ts
7. **Contexto territorial comunicado por el equipo:** observaciones y conversaciones en San Martín, El Mirador y Madera de Bello y Tricentenario de Medellín; sin fechas, muestra o registros proporcionados.
8. **Contexto externo, no validación de demanda de PetPulse:** Alcaldía de Medellín, plataforma de registro de animales de compañía, 21 de octubre de 2026: https://www.medellin.gov.co/es/sala-de-prensa/noticias/el-distrito-de-medellin-cuenta-con-una-plataforma-renovada-para-registrar-animales-de-compania-y-de-manejo-especial/ ; programa de microchip: https://www.medellin.gov.co/es/secretaria-medio-ambiente/proteccion-y-bienestar-animal/animales-de-compania/microchip/ ; Actualidad, unidad de atención animal en Bello, 4 de diciembre de 2025: https://actualidad.com.co/politica/blog/2025/12/04/bello-lanza-unidad-de-atencion-animal/

**Control:** actualizar fechas, versión, resultados, responsables y enlaces después de cada ensayo; conservar la diferencia entre información aportada por el equipo, código observado, prueba histórica y resultado actual.
