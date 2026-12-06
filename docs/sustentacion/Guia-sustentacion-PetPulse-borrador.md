# PetPulse: guía para la nueva sustentación

BORRADOR DE TRABAJO · 6 de diciembre de 2026

Versión de referencia del código: e021553. El plan recibido cita EST-TEC-01 v1.0 como borrador; no acredita aprobación institucional. Esta guía no certifica el cumplimiento ni sustituye la evaluación del instructor.

## 1. Lectura de la observación

El instructor reportó una correspondencia insuficiente entre los criterios de asignación, la idea de negocio y su implementación. El reporte no individualiza incumplimientos técnicos. No podemos afirmar si la causa fue una omisión en la exposición, un problema funcional o ambos sin revisar la presentación entregada, las notas completas y los requisitos originales.

Los pasos son: identificar el requisito original, describir la necesidad, relacionarlo con una función existente, probar el recorrido y conservar evidencia. Si no está implementado o probado, se registra como pendiente y se acuerda su prioridad.

## 2. Problema, propuesta y alcance

Hipótesis de necesidad: las personas tutoras necesitan organizar datos básicos de sus mascotas, facilitar un contacto controlado ante una pérdida y localizar servicios; los proveedores necesitan presentar su oferta y recibir solicitudes. La investigación territorial debe respaldar o corregir esta hipótesis, no presentarse como una estadística ya demostrada.

PetPulse propone una web adaptable con cuentas, perfil de mascota, fotografía privada, QR con divulgación controlada, reportes de pérdida, directorio y coordinación de citas. La versión de demostración utiliza datos locales simulados y es independiente de las cuentas persistentes. La implementación conectada se encuentra en staging; sus flujos requieren verificación en la versión mostrada.

No prometer GPS de mascota, integración con microchip institucional, historial médico operativo ni entrega automática de correo sin pruebas. Una solicitud de cita no es una cita confirmada. La PWA es una web instalable; no equivale a una aplicación nativa.

Propuesta de negocio académica: conectar necesidades de tutores con oferta de proveedores locales. El proyecto no acredita ingresos, demanda, acuerdos comerciales ni rentabilidad. Cualquier modelo futuro es una hipótesis del equipo, no una funcionalidad existente.

## 3. Contexto de Bello y Medellín

Según lo informado por el equipo, el alcance se exploró mediante observación y conversaciones en San Martín (Bello), El Mirador, Madera y Tricentenario. Aún no se han aportado fechas, número de personas, preguntas, registros ni la delimitación de cada sector. No se debe convertir esta aproximación en una muestra representativa o una cifra de demanda.

La Alcaldía de Medellín informó el 21 de octubre de 2026 que su propia plataforma tenía 7.953 registros de animales de compañía. La cifra se refiere a registros de ese sistema, no al total de animales ni a usuarios de PetPulse. El Distrito también dispone de identificación con microchip. En Bello, el medio Actualidad informó el 4 de diciembre de 2025 de una unidad móvil de atención animal; es contexto, no una validación de PetPulse.

Pendiente: recoger, si existen, fichas anonimizadas con fecha, sector, método, número de conversaciones, perfil general, hallazgos y limitaciones. No crear registros retrospectivos como si fueran mediciones originales.

## 4. Usuarios y recorridos a demostrar

- Tutor: iniciar sesión, crear o consultar mascota ficticia, verificar persistencia, QR y consentimiento; comprobar el manejo visible de duplicados.

- Proveedor: consultar perfil y servicios; usar solo un perfil QA autorizado para mostrar disponibilidad y validación de un servicio repetido.

- Administrador: explicar y demostrar la revisión de proveedor solo en cuenta y entorno autorizados.

- Tutor y proveedor: solicitar y gestionar una cita QA; mostrar qué estado se registra y aclarar si no se verificó la entrega de correo.

- Pérdida: crear y cerrar un reporte ficticio con consentimiento; no presentar el mapa o la fecha adelantada como rastreo GPS o prueba de espera natural.

Todo ensayo que cree, modifique, revoque o elimine datos requiere autorización y cuentas de prueba. Preparar una demostración alternativa para fallos de red; no usar la demo simulada como prueba de persistencia real.

## 5. Decisiones de arquitectura para explicar

- React + TypeScript y Vite: interfaz web adaptable y componentes reutilizables para varios roles; compromiso: depende del navegador y necesita pruebas de accesibilidad y móviles.

- Express + validaciones compartidas: centralizar reglas, autorización y respuestas de API; compromiso: la API debe desplegarse y probarse por separado de la web.

- PostgreSQL + Drizzle en Supabase: guardar relaciones y cambios versionados; compromiso: migraciones, respaldo y restauración requieren disciplina y verificación.

- Clerk: delegar autenticación y sesiones en un servicio especializado; compromiso: dependencia externa y configuración separada por ambiente.

- Supabase Storage privado: resguardar fotos y autorizar su consulta a través de la aplicación; compromiso: revisar permisos y recuperación.

- Vercel y Render: publicar web y API separadas; compromiso: versiones y ramas pueden divergir. En la revisión del 6-dic-2026 la API de staging estaba en e021553 mediante despliegue manual, pero el servicio seguía la rama thomas.

- Leaflet y servicios de lugares: mostrar información geográfica de referencia; compromiso: dependencia externa, disponibilidad y datos no verificados.

Son justificaciones propuestas para validar por el equipo, no evidencia de que se haya comparado formalmente cada alternativa durante el desarrollo.

## 6. Entregables y aceptación

- DOC-02: documento de necesidad, usuarios, alcance vigente e historias contrastadas con el producto; resolver contradicciones.

- PROD-05 y DOC-08: matriz XLSX con cada requisito original, implementación, prueba, resultado y evidencia; registrar aplicabilidad y categoría del estándar cuando se tenga el texto.

- ARQ-05 y ARQ-06: validar el registro de decisiones y sus restricciones, sin agregar tecnologías solo para aparentar complejidad.

- PROD-01 y TST-04: corregir brechas priorizadas y documentar recorridos críticos completos en staging con resultado observable.

- PROD-03: identificar versión web, API, base de datos, URL, fecha y responsables. Un commit de repositorio no demuestra por sí solo todos los despliegues.

- DOC-09: revisar la hoja Riesgos y registrar estado, impacto, responsable, mitigación y fecha. No presentar este borrador como informe final aprobado.

La [matriz de trazabilidad en Markdown](./Matriz-PetPulse-borrador.md) está incompleta deliberadamente: no se dispone todavía del estándar completo ni de los requisitos de asignación. La versión XLSX sigue siendo necesaria para DOC-08 y se conserva por separado. Los IDs CAL-RF corresponden al documento de calidad y no deben confundirse con los RF numerados del documento maestro.

## 7. Guion breve sugerido

1. Necesidad y zonas exploradas: explicar observación y conversaciones, sus límites y las fuentes externas de contexto.

2. Propuesta: identificar tutores, proveedores y administración; mostrar qué problema atiende cada función.

3. Producto y arquitectura: presentar el recorrido de una solicitud de la web a la API, identidad y datos; explicar los compromisos de cada tecnología.

4. Demostración: recorrer funciones del alcance acordado con cuentas QA y diferenciar simulación de persistencia.

5. Evidencias: mostrar la fila correspondiente en la matriz, prueba, versión, resultado y soporte.

6. Cierre: exponer pendientes, riesgos y responsables sin afirmar aprobación o capacidades no verificadas.

## 8. Responsables por rol

| Integrante | Rol informado | Acción propuesta |
| --- | --- | --- |
| Thomas Isaza | Full stack y Scrum Master | Coordinar alcance, trazabilidad, integración y versión. |
| Durman Vanegas | Backend | Sustentar API, reglas, permisos y pruebas de servicio. |
| Steven Tobon | Bases de datos | Sustentar modelo, persistencia, migraciones y riesgos de datos. |
| Liney Ricardo | Frontend | Sustentar interfaz, adaptación móvil, accesibilidad y recorridos. |

La distribución por acción es una propuesta basada en los roles comunicados; el equipo debe confirmarla.

## 9. Fuentes y pendientes de recepción

Plan de acciones: texto comunicado por el usuario. EST-TEC-01 completo y requisitos originales de asignación: pendientes de recibir.

Documento maestro y hoja de calidad: https://github.com/Pet-Puls/Pet-Pulse/blob/e0215539bb925c9ba96a1fcd19fb96dd2bae8b98/docs/PetPulse-Documento-Maestro.md ; https://github.com/Pet-Puls/Pet-Pulse/blob/e0215539bb925c9ba96a1fcd19fb96dd2bae8b98/docs/engineering/CALIDAD-REQUISITOS-Y-ROADMAP.md

Alcaldía de Medellín, plataforma de registro (21-oct-2026): https://www.medellin.gov.co/es/sala-de-prensa/noticias/el-distrito-de-medellin-cuenta-con-una-plataforma-renovada-para-registrar-animales-de-compania-y-de-manejo-especial/

Alcaldía de Medellín, identificación con microchip: https://www.medellin.gov.co/es/secretaria-medio-ambiente/proteccion-y-bienestar-animal/animales-de-compania/microchip/

Actualidad, unidad de atención animal de Bello (4-dic-2025): https://actualidad.com.co/politica/blog/2025/12/04/bello-lanza-unidad-de-atencion-animal/

Presentación previa: PetPulse-Presentacion-mejorada.pptx, suministrada por el usuario. Sus cifras de pruebas son históricas y sus comparaciones deben verificarse antes de repetirlas.

Antes de la entrega: revisar todas las afirmaciones, agregar fecha y evidencia a cada prueba, completar información territorial y obtener el estándar y los requisitos de asignación.
