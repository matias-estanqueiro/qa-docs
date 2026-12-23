# Gestión de las actividades de prueba

> **Capítulo CTFL:** 5 — Gestión de las actividades de prueba (FL-5.1.1 a FL-5.4.1; la gestión de defectos, 5.5, está en [Gestión de defectos](12-gestion-de-defectos.md))
> **Fuentes:** Talento Tech Clase 8 (criterios de calidad, DoD, pre-entrega), Clase 10 (preguntas para reflexionar), Clase 11 (cobertura, riesgo, *shift-left*) y Clase 12 (métricas, KPIs, informe de cierre) · Programa de estudio CTFL v4.0 (ES) / v4.0.1
> **Convenciones:** ver [Índice y guía](00-indice-y-guia.md). 📌 = ampliación · 🔄 = actualización · ⚠️ = fuera del CTFL

---

## Objetivos de aprendizaje de esta unidad

**De las cursadas**

- Conocer los criterios formales que definen la calidad y la finalización del trabajo: criterios de entrada, criterios de salida y *Definition of Done*. *(TT C8)*
- Aplicar estrategias para medir la efectividad de las pruebas (saber si se probó "lo suficiente") y optimizar tiempo y esfuerzo con la priorización basada en el riesgo. *(TT C11)*
- Medir los resultados de la prueba con KPIs, interpretar la historia que cuentan los números y comunicar el estado de la calidad mediante un informe de cierre. *(TT C12)*

**Del CTFL v4.0.1 cubiertos aquí**

| Código | Nivel | Objetivo |
|---|---|---|
| FL-5.1.1 | K2 | Ejemplificar el propósito y el contenido de un plan de prueba |
| FL-5.1.2 | K1 | Reconocer cómo agrega valor un probador a la planificación de iteraciones y versiones |
| FL-5.1.3 | K2 | Comparar y contrastar criterios de entrada y de salida |
| FL-5.1.4 | **K3** | Usar técnicas de estimación para calcular el esfuerzo de prueba |
| FL-5.1.5 | **K3** | Aplicar la priorización de casos de prueba → ver [Casos de prueba](10-casos-de-prueba.md), sección 4.3 |
| FL-5.1.6 | K1 | Recordar los conceptos de la pirámide de prueba |
| FL-5.1.7 | K2 | Resumir los cuadrantes de prueba y su relación con niveles y tipos de prueba |
| FL-5.2.1 | K1 | Identificar el nivel de riesgo usando probabilidad e impacto |
| FL-5.2.2 | K2 | Distinguir entre riesgos de proyecto y riesgos de producto |
| FL-5.2.3 | K2 | Explicar cómo el análisis de riesgo de producto puede influir en la minuciosidad y el alcance de la prueba |
| FL-5.2.4 | K2 | Explicar qué medidas se pueden tomar en respuesta a los riesgos de producto analizados |
| FL-5.3.1 | K1 | Recordar las métricas usadas para la prueba |
| FL-5.3.2 | K2 | Resumir los propósitos, el contenido y los destinatarios de los informes de prueba |
| FL-5.3.3 | K2 | Ejemplificar cómo comunicar el estado de la prueba |
| FL-5.4.1 | K2 | Resumir cómo la gestión de la configuración da soporte a la prueba |

---

## 1. La planificación de la prueba

### 1.1 El plan de prueba (FL-5.1.1)

> 📌 **Ampliación.** Un **plan de prueba** describe los **objetivos, recursos y procesos** de un proyecto de prueba. Sirve para:
> - documentar los **medios y el calendario** para alcanzar los objetivos de prueba;
> - asegurar que las actividades cumplan los **criterios establecidos**;
> - ser un **medio de comunicación** con los miembros del equipo y otros implicados;
> - demostrar que la prueba **cumple la política y la estrategia** de prueba de la organización (o explicar por qué se desvía).
>
> La planificación obliga a pensar en desafíos futuros: riesgos, calendario, personas, herramientas, costos, esfuerzo. Además, el proceso de preparar el plan es valioso en sí mismo, aunque el documento sea liviano.
>
> **Contenido típico** (basado en ISO/IEC/IEEE 29119-3):
>
> | Sección | Qué incluye |
> |---|---|
> | Contexto | Alcance, objetivos, restricciones, base de prueba |
> | Supuestos y restricciones | Lo que se da por cierto y los límites del proyecto |
> | Implicados | Roles, responsabilidades, relevancia para la prueba, necesidades de formación |
> | Comunicación | Formas y frecuencia de comunicación, plantillas de documentos |
> | Registro de riesgos | Riesgos de producto y de proyecto (sección 4) |
> | Enfoque de prueba | Niveles, tipos, técnicas, entregables, **criterios de entrada y salida**, independencia, métricas, requisitos de datos y de entorno, desviaciones de la política organizativa |
> | Presupuesto y calendario | Estimaciones (sección 2.3), hitos, dependencias |
>
> **En ágil**, el plan suele ser liviano: una página en la wiki del equipo, o directamente la estrategia de prueba de la versión más la planificación de cada iteración. El material de Talento Tech lo aborda en la pre-entrega (sección 8): alcance, qué queda afuera, entorno, técnicas y casos.

### 1.2 El aporte del probador a la planificación de iteraciones y versiones (FL-5.1.2)

> 📌 **Ampliación.**
> - **Planificación de la versión** (*release planning*): mira hacia adelante, hasta el lanzamiento de un producto. Define y redefine el *backlog* del producto y puede incluir refinar historias grandes en otras más chicas. Es la base del enfoque de prueba y del plan de prueba de todas las iteraciones. **El probador** participa escribiendo historias **testeables** y criterios de aceptación, interviene en los análisis de riesgo de proyecto y de calidad, estima el esfuerzo de prueba asociado a las historias, define el enfoque de prueba y planifica la prueba de la versión.
> - **Planificación de la iteración** (*sprint planning*): mira hasta el final de una iteración y se ocupa del *backlog* de la iteración. **El probador** participa en el análisis de riesgo detallado de las historias, determina si son testeables, las divide en tareas (sobre todo de prueba), estima el esfuerzo de prueba de todas las tareas, e identifica y refina los aspectos funcionales y no funcionales del objeto de prueba.

### 1.3 Criterios de calidad: las puertas de entrada y salida

Para evitar el caos y no trabajar de más, el proceso de prueba necesita **reglas de juego clarísimas** que definan cuándo estás habilitado para empezar y cuándo podés decir "ya terminé".

#### Criterios de entrada (*entry criteria*)

**¿Qué son?** Una lista de condiciones técnicas y formales que deben cumplirse **antes** de que QA acepte recibir una versión para probarla.

**Propósito:** funcionan como una **puerta de calidad** o un escudo. Te protegen de perder tiempo probando software roto desde el minuto cero o incompleto.

**Ejemplos:**
- El despliegue en el servidor de QA terminó sin errores.
- La **prueba de humo** (la prueba básica para ver si la app "prende") pasó bien.
- Las historias de usuario están completas y tienen sus criterios de aceptación bien redactados.

#### Criterios de salida (*exit criteria*)

**¿Qué son?** Las condiciones que deben cumplirse para declarar **formalmente** que la fase de pruebas terminó. Responden a la pregunta: *"¿Ya probamos lo suficiente?"*.

**Propósito:** que cerrar la etapa de prueba sea una decisión basada en **datos**, no en una sensación de "me parece que anda bien".

**Ejemplos:**
- El 100% de los casos de prueba planificados se ejecutaron.
- No quedó ningún defecto abierto de severidad "Crítica" o "Bloqueante".
- Todos los defectos menores tienen un plan de acción acordado con el Product Owner (se corrigen en el próximo sprint o se asume el riesgo).

📚 *TT C8*

> 📌 **Ampliación — criterios de entrada y salida según el CTFL (FL-5.1.3).**
> - **Criterios de entrada:** precondiciones para emprender una actividad. Si no se cumplen, la actividad probablemente sea **más difícil, lleve más tiempo, cueste más y sea más riesgosa**. Típicos: disponibilidad de **recursos** (personas, herramientas, entornos, datos de prueba, presupuesto, tiempo), disponibilidad de **productos de prueba** (base de prueba, requisitos testeables, historias, casos), y **nivel de calidad inicial** del objeto de prueba (por ejemplo, que pasen todas las pruebas de humo).
> - **Criterios de salida:** lo que debe lograrse para declarar completada una actividad. Típicos: **medidas de minuciosidad** (nivel de cobertura alcanzado, cantidad de defectos sin resolver, densidad de defectos, cantidad de casos fallidos) y **criterios binarios** de compleción (las pruebas planificadas se ejecutaron, la prueba estática se realizó, todos los defectos encontrados se informaron, todas las pruebas de regresión están automatizadas).
> - **Quedarse sin tiempo o presupuesto** también puede considerarse un criterio de salida válido: los implicados pueden aceptar salir a producción sin más pruebas, **revisando y aceptando el riesgo** de hacerlo.
> - En ágil, los criterios de salida suelen llamarse **Definición de Terminado** (DoD) y los de entrada, **Definición de Preparado** (DoR).

### 1.4 *Definition of Done* (DoD): la definición de "terminado"

**¿Qué es?** Un concepto clave de Scrum. La DoD es un **acuerdo claro y visible para todos** que describe todo lo que tiene que pasar para que una historia de usuario se considere **completamente terminada**.

**Propósito:** crea un **idioma único de calidad** en todo el equipo. Evita la situación frustrante en la que el programador dice "yo ya terminé, el ticket está hecho", cuando vos ni siquiera empezaste a probarlo.

**Ejemplos de una DoD estándar:**
- Código revisado por otro colega (*peer review*).
- Casos de prueba de QA escritos, ejecutados y en verde (aprobados).
- Todos los defectos críticos de esa historia, corregidos.
- El Product Owner dio el OK final en la reunión de revisión.

**Una historia no está "hecha" hasta que cumple cada punto de la DoD.**

📚 *TT C8*

> 🔄 **Precisión (Guía de Scrum 2020).** En Scrum, la DoD es un **compromiso del Incremento** y se aplica a **todo** lo que se entrega, no a cada historia por separado. Lo específico de cada historia son sus **criterios de aceptación**. En la práctica: una historia está terminada cuando cumple **sus criterios de aceptación y la DoD del equipo**. Los ejemplos de la galería (sección 1.6) mezclan ambas cosas: lo que dice "el contador del carrito suma bien" es un criterio de aceptación; lo que dice "pruebas ejecutadas y en verde" es DoD.

### 1.5 *Definition of Ready* (DoR): la definición de "preparado"

> 📌 **Ampliación.** Los objetivos de TT C8 mencionan la DoR, pero la clase no la desarrolla. La **Definición de Preparado** (*Definition of Ready*) es el acuerdo del equipo sobre las condiciones que debe cumplir una historia **para entrar a un sprint**. Es el **criterio de entrada** de la historia al desarrollo. No es un artefacto oficial de la Guía de Scrum, pero es una práctica muy extendida.
>
> **Ejemplos de una DoR:**
> - La historia sigue el formato Como / Quiero / Para y cumple **INVEST** ([Requisitos e historias](06-requisitos-e-historias-de-usuario.md), sección 5).
> - Tiene **criterios de aceptación** acordados y testeables.
> - Está **estimada** por el equipo y entra en un sprint.
> - Las **dependencias** (otra historia, un servicio externo, un diseño) están resueltas o identificadas.
> - Hay **diseños o prototipos** aprobados, si la historia tiene interfaz.
> - Se identificaron los **datos de prueba** y el entorno necesarios.
>
> **El rol del probador:** es uno de los principales "porteros" de la DoR. En el refinamiento, verifica que la historia sea testeable y que los AC no tengan ambigüedades. Es *shift-left* puro.
>
> | | DoR | Criterios de entrada | DoD | Criterios de salida |
> |---|---|---|---|---|
> | Pregunta | ¿La historia está lista para desarrollarse? | ¿Podemos empezar a probar? | ¿La historia está terminada? | ¿Terminamos de probar? |
> | Ámbito | Historia | Actividad o nivel de prueba | Incremento / historia | Actividad o nivel de prueba |
> | Contexto típico | Ágil | Cualquiera | Ágil | Cualquiera |

### 1.6 Galería de ejemplos: criterios de entrada y DoD en acción

**Ejemplo 1 — Funcionalidad "Añadir al carrito de compras"**

*A) Mis criterios de entrada (lo que exijo para EMPEZAR):*
- **Datos:** que ya haya productos de prueba creados en la base de datos de QA con stock disponible (si la tienda está vacía, no puedo probar el carrito).
- **Entorno:** el botón "Añadir al carrito" tiene que estar visible en la pantalla (prueba de humo visual).
- **Bloqueantes:** al tocar el botón, la pantalla no debe devolver un error fatal del servidor (error 500).

*B) Mi aporte a la DoD (lo que exijo para TERMINAR):*
- *"La historia solo se considera 'hecha' si verificamos que el contador del carrito suma bien, que el precio final se recalcula con los impuestos y que no se cuelga al agregar 10 veces el mismo producto."*

**Ejemplo 2 — Funcionalidad "Buscador de productos"**

*A) Mis criterios de entrada:*
- **Entorno:** el servicio interno que busca las palabras clave tiene que estar encendido en el servidor de QA.
- **Datos:** una base con al menos 20 productos con nombres bien distintos, para probar búsquedas exitosas y búsquedas sin resultados.

*B) Mi aporte a la DoD:*
- *"La historia se considera 'hecha' solo si pasaron las pruebas de búsqueda por palabras parciales (por ejemplo, buscar 'zapa' y que traiga 'zapatillas'), caracteres especiales, y si validamos que la pantalla de 'No encontramos resultados' se vea prolija."*

**Tabla resumen: el "machete" mental**

| Concepto | Pregunta que responde | Analogía de cocina |
|---|---|---|
| **Criterios de entrada** | ¿Tengo todo lo necesario para poder trabajar? | ¿Tengo los ingredientes frescos en la mesada, el cuchillo afilado y el gas encendido? Si no, ni siquiera empiezo a cocinar |
| **Definition of Done (DoD)** | ¿El producto cumple el estándar de calidad para entregarlo? | ¿El plato está cocido por dentro, caliente y con una presentación perfecta? Si no, ese plato no sale al comedor |

📚 *TT C8*

---

## 2. Cuánto probar: cobertura y estimación

### 2.1 Introducción: el piloto antes del despegue

Imaginá que sos el piloto de un avión comercial a punto de despegar con 300 pasajeros. Antes de mover la aeronave tenés dos misiones críticas:

- **El checklist completo (cobertura):** cuando la torre pide la confirmación para despegar, no confiás en la memoria ni respondés "creo que todo está en orden". Consultás tu planilla oficial y verificás metódicamente que cada sistema tenga su validación. Ese checklist documentado es tu **cobertura de pruebas**: la métrica objetiva que demuestra qué tan exhaustiva fue tu revisión.
- **Gestión de incidentes (priorización por riesgo):** el tiempo apremia por una tormenta y el panel muestra dos anomalías: una advertencia en el sensor del motor derecho y una luz de lectura quemada en el asiento 4B. Es evidente que no vas a dedicar tiempo al foco del asiento. Atendés primero lo que más impacta en la seguridad del vuelo: es la **priorización basada en el riesgo**, un estándar clave del ISTQB.

Como analistas de calidad, somos los pilotos de nuestra aplicación: no nos basamos en la intuición, sino en un checklist confiable (nuestros casos de prueba) y en administrar el tiempo para asegurar siempre los "motores" del sistema antes de mirar las "luces de lectura".

📚 *TT C11*

### 2.2 Cobertura de prueba: ¿cuánto probamos realmente?

**El concepto:** la **cobertura de prueba** es una métrica, casi siempre en porcentaje, que mide **cuánto de los requisitos** cubren nuestras pruebas. Es la respuesta profesional a la pregunta del cliente: *"¿Qué tan a fondo probaron esto?"*.

**¿Por qué importa?**
- **Proporciona una métrica objetiva:** reemplaza "creo que ya probamos bastante" por "cubrimos el 95% de las historias de usuario críticas".
- **Identifica huecos** (*gaps*): muestra qué partes de la aplicación olvidamos. Si "Recuperar contraseña" no tiene ningún caso, detectamos el hueco antes de que sea tarde.

**El tipo que más nos importa:** hay muchos (los desarrolladores miden la **cobertura de código**, ver [Caja blanca](08-tecnicas-caja-blanca.md)), pero para los probadores funcionales la reina es la **cobertura de requisitos**:

> **Cobertura de requisitos (%)** = (requisitos con al menos una prueba / total de requisitos) × 100

No hace falta calcularla a mano: herramientas como Jira + Zephyr lo hacen automáticamente si vinculás los tickets de forma ordenada (ver [Jira y Zephyr](13-jira-y-zephyr.md)).

**Importante: cobertura no significa ausencia de errores.** Una cobertura del 100% **no garantiza** que el sistema esté libre de defectos: indica **cuánto se probó**, no que las pruebas hayan sido efectivas.

*Ejemplo:* 10 requisitos, los 10 con al menos un caso → cobertura del 100%. Pero quizás nunca se probaron datos inválidos, límites, escenarios negativos ni combinaciones de usuarios. Por eso una cobertura alta debe complementarse con **buen diseño de pruebas** (técnicas de [Caja negra](07-tecnicas-caja-negra.md)).

**Referencia de estándares de cobertura (orientativa):**

| Cobertura | Interpretación |
|---|---|
| < 60% | Riesgo elevado |
| 60 – 80% | Cobertura aceptable |
| 90 – 95% | Buena cobertura |
| > 95% | Cobertura excelente |

**No existe un porcentaje universal obligatorio.** El nivel adecuado depende del riesgo del proyecto.

📚 *TT C11*

> 🔄 **Notas sobre la tabla.** (1) Quedó un hueco entre 80% y 90% en el material; se entiende como "aceptable a buena". (2) Estos umbrales son **referencias del curso**, no valores definidos por el ISTQB: el CTFL no fija porcentajes. En la práctica, los umbrales se acuerdan como **criterios de salida** según el riesgo: para un sistema de salud o financiero puede exigirse el 100% de cobertura de requisitos críticos, y para una web institucional, mucho menos.
>
> 📌 **Otras coberturas útiles:** de **criterios de aceptación** (más fina que la de historias), de **riesgos** (qué porcentaje de riesgos identificados tiene pruebas), de **particiones y fronteras** (técnicas de caja negra), de **código** (sentencia y rama) y de **configuraciones** (navegadores y dispositivos de la matriz).

### 2.3 Estimación del esfuerzo de prueba (FL-5.1.4)

> 📌 **Ampliación.** La **estimación** predice la cantidad de trabajo de prueba necesario para cumplir los objetivos. Hay que dejar claro que **toda estimación se basa en supuestos** y siempre tiene un margen de error. Las estimaciones para tareas chicas suelen ser más precisas que las de tareas grandes, por eso conviene **descomponer** antes de estimar.
>
> El CTFL presenta cuatro técnicas (las dos últimas son **K3**: hay que saber calcularlas):
>
> | Técnica | Tipo | Cómo funciona |
> |---|---|---|
> | **Estimación basada en proporciones** (*ratios*) | Métrica | Se usan proporciones históricas de la organización. Ej.: si en proyectos anteriores la relación desarrollo:prueba fue 3:2, y el desarrollo de este proyecto se estima en 600 persona-días, la prueba se estima en **400** persona-días |
> | **Extrapolación** | Métrica | Se miden datos del proyecto actual (por ejemplo, las primeras iteraciones) y se extrapolan. Ej.: si el esfuerzo de prueba de las últimas tres iteraciones fue 10, 11 y 12 persona-días, el de la próxima se estima en el **promedio: 11** |
> | **Wideband Delphi** | Experto | Expertos estiman **por separado**; si los resultados difieren mucho, los que dieron los valores extremos explican sus razones y se vuelve a estimar, hasta llegar a un consenso. Una variante ágil es el **Planning Poker**, con cartas de valores |
> | **Estimación de tres puntos** | Experto | Se estiman tres valores: **a** (optimista), **m** (más probable) y **b** (pesimista). La estimación es la **media ponderada**: **E = (a + 4m + b) / 6**, y la desviación estándar es **SD = (b − a) / 6** |
>
> **Ejemplo de tres puntos:** a = 6, m = 9, b = 18 persona-horas.
> E = (6 + 4 × 9 + 18) / 6 = (6 + 36 + 18) / 6 = 60 / 6 = **10 persona-horas**.
> SD = (18 − 6) / 6 = **2**. Se informa como **10 ± 2 persona-horas** (es decir, entre 8 y 12).

### 2.4 La pirámide de prueba (FL-5.1.6)

> 📌 **Ampliación.** Ya presentada en [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 5. En el contexto de la gestión, el CTFL destaca que la pirámide **ayuda a planificar la automatización**: las capas representan grupos de pruebas; cuanto más arriba, **menos granulares, menos aisladas, más lentas y más caras**. Las de abajo son pequeñas, aisladas y rápidas: conviene tener **muchas**. Las de arriba cubren flujos completos de punta a punta: conviene tener **pocas**. La cantidad y los nombres de las capas varían según el modelo (por ejemplo, *unidad – servicio – interfaz*, o *componente – integración – punta a punta*).

### 2.5 Los cuadrantes de prueba (FL-5.1.7)

> 📌 **Ampliación.** Los **cuadrantes de prueba** (Brian Marick, popularizados por Lisa Crispin y Janet Gregory en *Agile Testing*) agrupan los niveles y tipos de prueba según dos ejes: **orientadas al negocio vs. a la tecnología**, y **apoyan al equipo vs. critican el producto**. Ayudan a asegurar que se consideren **todos los tipos de prueba** y a comunicarlo a los implicados.
>
> | | **Apoyan al equipo** (guían el desarrollo) | **Critican el producto** (miden y evalúan) |
> |---|---|---|
> | **Orientadas al negocio** | **Q2** — Pruebas funcionales, ejemplos, pruebas de historias de usuario, prototipos de experiencia de usuario, simulaciones, prueba de API. *Manuales o automatizadas.* Verifican los criterios de aceptación | **Q3** — Prueba exploratoria, prueba de usabilidad, prueba de aceptación del usuario (UAT), alfa y beta. *Orientadas al usuario, suelen ser manuales* |
> | **Orientadas a la tecnología** | **Q1** — Pruebas de componente y de integración de componentes. *Automatizadas e incluidas en CI* | **Q4** — Pruebas de humo y **no funcionales** (excepto usabilidad): rendimiento, carga, estrés, escalabilidad, seguridad, fiabilidad. *A menudo automatizadas* |
>
> **Uso práctico:** al planificar la prueba de una versión, revisar los cuatro cuadrantes evita el clásico "solo probamos funcional (Q2)" y olvidamos rendimiento (Q4) o la exploración con usuarios (Q3).

---

## 3. Priorización y prueba basada en el riesgo

### 3.1 El problema real

El tiempo en la industria **siempre** es limitado. Es muy normal tener 1.000 casos de prueba armados y que te avisen que el lanzamiento es mañana y solo hay tiempo para ejecutar 300. ¿Cuáles elegís? Elegir "a dedo" es una receta para el fracaso.

**La solución inteligente: el riesgo.** Según el ISTQB, probar basándonos en el riesgo nos permite enfocar la energía en las áreas que **harían más daño si fallan**. Para calcular un riesgo se cruzan dos factores:

- **Probabilidad:** ¿qué tan probable es que el programador se haya equivocado acá? Aumenta si la función es muy compleja y nueva; disminuye si es código viejo que anda bien hace años.
- **Impacto:** si falla en producción, ¿cuál sería el daño para el negocio? Alto: la gente no puede pagar. Bajo: un botón secundario tiene un color un poco más claro.

**La matriz en la vida real (e-commerce):**

- **El carrito de compras:** impacto **crítico** (si falla, no hay ventas); probabilidad **media** (los programadores lo tocan seguido). Riesgo general **ALTO → Prioridad 1**. Se prueba siempre; no se negocia.
- **El link a Facebook en el pie de página:** impacto **bajo** (si no anda, algún cliente no podrá seguirnos, nada grave); probabilidad **baja** (casi nadie modifica ese código). Riesgo **BAJO → Prioridad 3**. Se prueba solo si sobra tiempo el viernes a la tarde.

**Matriz de riesgo**

| Impacto | Probabilidad | Riesgo |
|---|---|---|
| Alto | Alto | **Crítico** |
| Alto | Medio | **Alto** |
| Alto | Bajo | Medio |
| Medio | Medio | Medio |
| Bajo | Bajo | Bajo |

Un probador profesional **no ejecuta casos al azar**: usa la matriz de riesgo para concentrar el esfuerzo en las funcionalidades cuya falla tendría mayores consecuencias para el negocio y los usuarios.

📚 *TT C11*

> 📌 **Matriz completa (3 × 3).** La tabla del material muestra 5 de las 9 combinaciones. Una forma habitual de completarla es cuantificar (Bajo = 1, Medio = 2, Alto = 3) y multiplicar **riesgo = probabilidad × impacto**:
>
> | Probabilidad \ Impacto | Bajo (1) | Medio (2) | Alto (3) |
> |---|---|---|---|
> | **Alta (3)** | 3 · Medio | 6 · Alto | 9 · **Crítico** |
> | **Media (2)** | 2 · Bajo | 4 · Medio | 6 · Alto |
> | **Baja (1)** | 1 · Bajo | 2 · Bajo | 3 · Medio |
>
> Observá que el material clasifica "impacto alto / probabilidad baja" como **Medio** (3), y esta matriz también. Los cortes (qué número es "alto") los define cada organización.

### 3.2 La gestión del riesgo según el CTFL (FL-5.2.1 a FL-5.2.4)

> 📌 **Ampliación.**
>
> **Definición y nivel de riesgo (FL-5.2.1).** Un **riesgo** es un evento, peligro, amenaza o situación potencial cuya ocurrencia causa un efecto adverso. Se caracteriza por:
> - **probabilidad** del riesgo (*risk likelihood*): la probabilidad de que ocurra (mayor a 0 y menor a 1);
> - **impacto** del riesgo (*risk impact*): las consecuencias o el daño si ocurre.
>
> Ambos factores determinan el **nivel de riesgo**. Cuanto mayor es el nivel, más importante es tratarlo.
>
> **Riesgos de proyecto vs. riesgos de producto (FL-5.2.2).**
>
> | Riesgos de **proyecto** | Riesgos de **producto** (riesgos de calidad) |
> |---|---|
> | Se relacionan con la **gestión y el control** del proyecto. Pueden afectar el **calendario, el presupuesto o el alcance**, y por lo tanto la capacidad de lograr los objetivos | Se relacionan con las **características de calidad** del producto. Si ocurren, el producto falla |
> | **Organizativos:** demoras en entregas, estimaciones inexactas, recortes de costos | Funcionalidad faltante o incorrecta |
> | **De personas:** habilidades insuficientes, conflictos, problemas de comunicación, falta de personal | Cálculos incorrectos, errores de tiempo de ejecución |
> | **Técnicos:** *scope creep* (el alcance crece sin control), soporte deficiente de herramientas | Arquitectura deficiente, algoritmos ineficientes, tiempos de respuesta inadecuados |
> | **De proveedores:** un tercero no entrega, una empresa proveedora quiebra | Mala experiencia de usuario, vulnerabilidades de seguridad |
>
> **Consecuencias de los riesgos de producto:** insatisfacción del usuario, pérdida de ingresos, confianza y reputación, daños a terceros, costos de mantenimiento altos, sobrecarga del soporte, penalidades legales y, en casos extremos, daño físico, lesiones o incluso la muerte.
>
> **Análisis del riesgo de producto (FL-5.2.3).** Tiene dos pasos:
> 1. **Identificación del riesgo:** generar una lista completa de riesgos, con técnicas como lluvia de ideas, talleres, entrevistas o diagramas causa-efecto.
> 2. **Evaluación del riesgo:** categorizar los riesgos, determinar probabilidad, impacto y nivel, priorizarlos y proponer formas de tratarlos. Puede ser **cuantitativa** (riesgo = probabilidad × impacto, con números) o **cualitativa** (con una matriz como la de la sección 3.1).
>
> El análisis influye en la **minuciosidad y el alcance** de la prueba: determina el alcance, los niveles y tipos de prueba, las técnicas y la cobertura a lograr, el esfuerzo estimado para cada tarea, la **priorización** para encontrar los defectos críticos lo antes posible, y si conviene aplicar otras actividades además de la prueba para reducir el riesgo.
>
> **Control del riesgo de producto (FL-5.2.4).** Incluye:
> - **Mitigación del riesgo:** implementar las acciones propuestas para reducir el nivel de riesgo. Con la prueba se puede: elegir probadores con la experiencia adecuada, aplicar un nivel de independencia adecuado, hacer revisiones y análisis estático, aplicar las técnicas y niveles de cobertura adecuados, aplicar tipos de prueba que apunten a las características de calidad afectadas, y hacer pruebas dinámicas, incluida la regresión.
> - **Monitorización del riesgo:** verificar que las acciones de mitigación sean efectivas, obtener información para mejorar la evaluación e identificar riesgos emergentes.
> - **Otras respuestas** al riesgo analizado: **aceptarlo**, **transferirlo** (por ejemplo, a un seguro o a un proveedor) o tener un **plan de contingencia**.

### 3.3 Evitar ser el "cuello de botella" en Scrum

Un error clásico: los programadores se toman toda la semana para escribir código, te lo entregan el último día a las 17:00 y esperan que hagas toda la magia de probarlo antes de irte. Eso es estresante y genera un **cuello de botella**: todo se traba en QA.

**La estrategia salvadora: el *shift-left* (probar temprano).** QA no espera al final de la línea de montaje: participa desde el **día uno**, leyendo requisitos, haciendo preguntas difíciles en las reuniones y armando los casos **en paralelo** al desarrollo.

Es como cocinar un estofado: no esperás a servirlo a todos los invitados para darte cuenta de que le faltó sal (eso sería probar al final). Vas probando la salsa con una cucharita de madera **mientras se cocina**. Así, cuando llega a la mesa, sabés que está perfecto. En software, colaborar continuamente y probar pequeños incrementos te salva la vida.

📚 *TT C11* · Desarrollo completo del *shift-left* en [Ciclo de vida](03-testing-en-el-ciclo-de-vida.md), sección 8

---

## 4. Monitorización, control, métricas e informes

### 4.1 Introducción: el tablero de instrumentos

Un piloto de avión no toma decisiones mirando por la ventanilla para adivinar la altitud, ni se guía por "lo que siente" que le queda de combustible: se basa en el **panel de instrumentos** (radares, altímetros, medidores precisos).

Como probadores profesionales (siguiendo las buenas prácticas del ISTQB) debemos dar ese mismo salto de madurez: **erradicar** frases como "me parece que la aplicación anda bien" o "siento que ya probamos bastante", y convertirnos en quienes interpretan el panel de instrumentos del proyecto.

Las **métricas** son esos datos concretos que permiten diagnosticar la salud del código, predecir problemas y comunicar el veredicto con autoridad técnica. Un reporte de calidad **nunca es una opinión personal**: es el análisis riguroso que se entrega a los directores para la decisión más importante: **¿lanzamos o necesitamos frenar y seguir estabilizando?**

📚 *TT C12*

### 4.2 Monitorización y control (CTFL)

> 📌 **Ampliación.**
> - La **monitorización** de la prueba recopila información para evaluar el **avance** y medir si se cumplen los criterios de salida o las tareas asociadas (por ejemplo, cumplir los riesgos de producto, requisitos o criterios de aceptación).
> - El **control** de la prueba usa esa información para dar **directivas de control** que hagan la prueba más eficaz y eficiente. Ejemplos: **repriorizar** las pruebas cuando un riesgo identificado se vuelve un problema; **reevaluar** si un objeto de prueba cumple los criterios de entrada o salida después de un cambio; **ajustar el calendario** por una demora en la entrega de un entorno; **agregar recursos** cuando hagan falta.
> - La **compleción** de la prueba recopila datos de las actividades finalizadas para consolidar experiencias, productos de prueba y cualquier otra información relevante (ver [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 12.2).

### 4.3 La pirámide de las métricas de QA ⚠️

No todas las métricas valen lo mismo. Se pueden organizar en una **pirámide de valor**, de lo más básico (fácil de recolectar) a lo más estratégico (lo que le importa a la gerencia):

```mermaid
flowchart BT
    N1["<b>Nivel 1 — Actividad</b><br/>¿Qué hicimos?<br/>casos ejecutados · bugs reportados · horas"] --> N2["<b>Nivel 2 — Análisis / KPIs</b><br/>¿Qué tan bien lo hicimos?<br/>tasa de aprobación · densidad de defectos"] --> N3["<b>Nivel 3 — Impacto de negocio</b><br/>¿Qué impacto tuvimos?<br/>defectos en producción · costo de la calidad"]
```

- **Nivel 1 (la base) — Métricas de actividad: ¿qué hicimos?** El recuento puro del trabajo diario. Son la base, pero por sí solas no dicen si el software es bueno o malo.
  - *Ejemplos:* cantidad de casos ejecutados, de bugs reportados en la semana, horas dedicadas a probar.
  - *Advertencia:* quedarse en este nivel es un error común. Decir en una reunión "ejecuté 500 pruebas esta semana" no aporta valor real. La gerencia se preguntará: ¿pasaron? ¿estábamos probando lo correcto o perdimos tiempo en detalles?
- **Nivel 2 (el medio) — Métricas de análisis / KPIs: ¿qué tan bien lo hicimos?** Los datos sueltos se convierten en inteligencia: se cruzan números para obtener porcentajes que cuentan una historia. Son los **KPIs** (*Key Performance Indicators*, indicadores clave de rendimiento).
  - *Ejemplos:* tasa de aprobación de pruebas, densidad de defectos.
- **Nivel 3 (la cima) — Métricas de impacto de negocio: ¿qué impacto tuvimos?** Conectan la calidad del software con los objetivos financieros y estratégicos. Son más complejas de calcular, pero demuestran el verdadero valor de QA.
  - *Ejemplos:* **reducción de defectos en producción** (¿llegaron menos reportes de fallas de clientes este mes?); **costo de la calidad** (¿cuánto le ahorramos a la empresa al encontrar un bug crítico en el entorno de pruebas antes del lanzamiento?).

📚 *TT C12*

> ⚠️ La "pirámide de métricas" es un modelo didáctico del curso, no un concepto del CTFL. Es útil para recordar que **las métricas de actividad solas no sirven para decidir**.

### 4.4 Los KPIs de QA desglosados

**A) Porcentaje de aprobación de casos de prueba (*test case pass rate*)**

- **Pregunta:** ¿qué tan estable y robusta está la versión que nos entregaron hoy?
- **Fórmula:** (cantidad de pruebas PASSED / cantidad total de pruebas **ejecutadas**) × 100.
- **Interpretación:** es el indicador de salud principal. Un 95% suele reflejar mucha estabilidad; un 60% indica que la versión está demasiado inestable y requiere revisión urgente de desarrollo.

| Resultado | Interpretación |
|---|---|
| > 95% | Excelente |
| 90 – 95% | Bueno |
| 80 – 90% | Aceptable |
| < 80% | Riesgo elevado |

- **Consejo profesional:** **el contexto es fundamental**. Un 99% de aprobación puede sonar excelente, pero si ese 1% fallido es "el botón de transferencia bancaria no funciona", el 99% pierde relevancia y el producto **no puede salir al mercado**.

**B) Densidad de defectos (*defect density*)**

- **Pregunta:** de todas las partes de la aplicación, ¿cuáles son los módulos más frágiles?
- **Fórmula:** total de defectos encontrados / unidad de tamaño (por ejemplo, por módulo).
- **Interpretación:** una radiografía para predecir problemas. Si "Facturación" históricamente tiene una densidad de 10 bugs en cada actualización y "Perfil de usuario" apenas 1 por año, ya sabemos dónde enfocar la **regresión** del próximo ciclo (principio 4: los defectos se agrupan).

**C) Distribución de defectos por severidad**

- **Pregunta:** ¿cuál es la gravedad real de los problemas que siguen abiertos?
- **Formato:** tabla o gráfico de barras al final del ciclo. Ej.: Críticos: 1 / Altos: 5 / Medios: 23 / Bajos: 15.
- **Interpretación:** es la métrica **decisiva** en la reunión de lanzamiento (*Go/No-Go*). Un solo defecto crítico abierto (por ejemplo, "caída total del servidor de base de datos") es un impedimento técnico absoluto que justifica **detener** un despliegue.

**D) Fuga de defectos (*defect leakage*)**

- **Pregunta:** ¿cuántos defectos se escaparon a producción?
- **Fórmula:** (defectos encontrados en producción / defectos totales encontrados) × 100.
- **Interpretación:** cuanto menor el porcentaje, mayor la capacidad de QA para detectar problemas antes de que lleguen a los usuarios.

📚 *TT C12*

> 🔄 **Precisión.** El material presenta estos KPIs "según el estándar ISTQB". El CTFL **sí** menciona tipos de métricas (ver abajo), pero **no** define estas fórmulas exactas ni los umbrales de las tablas: son prácticas habituales de la industria y del curso.
>
> 📌 **Ampliación — métricas de prueba según el CTFL (FL-5.3.1):**
> - **De avance del proyecto:** compleción de tareas, uso de recursos, esfuerzo de prueba.
> - **De avance de la prueba:** avance de la implementación de casos, del entorno de prueba, cantidad de casos ejecutados/no ejecutados, aprobados/fallidos, tiempo de ejecución.
> - **De calidad del producto:** disponibilidad, tiempo de respuesta, tiempo medio entre fallos.
> - **De defectos:** cantidad y prioridad de defectos encontrados/corregidos, densidad de defectos, **porcentaje de detección de defectos** (DDP).
> - **De riesgo:** nivel de riesgo residual.
> - **De cobertura:** cobertura de requisitos, de código.
> - **De costo:** costo de la prueba, costo organizativo de la calidad.
>
> **DDP vs. fuga.** El **porcentaje de detección de defectos** (*Defect Detection Percentage*) es el complemento de la fuga: DDP = defectos encontrados por la prueba / (defectos encontrados por la prueba + defectos encontrados después, en producción) × 100. Si la fuga es 10%, el DDP es 90%.
>
> **Otras métricas habituales:** tiempo medio de corrección de defectos, tasa de reapertura (defectos que vuelven a abrirse después de "corregidos"), y tendencia de defectos abiertos vs. cerrados por día (gráfico de "convergencia" antes de un lanzamiento).

### 4.5 El informe de cierre de ciclo de prueba

El **informe de cierre del ciclo de pruebas** (*test summary report*; en el CTFL, **informe de compleción de la prueba**) no es un documento burocrático lleno de números sin contexto. Es el informe oficial donde los analistas de calidad **interpretan los datos** para dar a la dirección una **recomendación justificada** sobre la viabilidad del lanzamiento.

**Estructura:**

1. **Resumen ejecutivo.** Pensado para la gerencia que necesita respuestas rápidas: un párrafo conciso con el estado general y la recomendación. *Consejo:* aunque va al principio, **redactalo al final**, cuando hayas analizado todo.
2. **Alcance de las pruebas.**
   - **Qué se probó:** lista clara de las funcionalidades evaluadas.
   - **Qué NO se probó:** fundamental para delimitar responsabilidades. *Ej.: "La pasarela de pagos internacional no se incluyó en este ciclo por indisponibilidad temporal del entorno del proveedor."*
3. **Resumen de ejecución y defectos.** Los datos duros de los KPIs, de forma limpia, idealmente con gráficos exportados de la herramienta de gestión (como Jira):
   - pruebas **planificadas vs. ejecutadas vs. aprobadas** (tasa de aprobación);
   - distribución de defectos **abiertos** por severidad.
4. **Riesgos residuales y mitigaciones.** Acá demostrás capacidad analítica: no te limites a listar problemas, **analizá el riesgo para el negocio**.
   *Ej.: "Hay un defecto de severidad media abierto: el sistema de reportes PDF tarda 8 segundos más de lo esperado. Riesgo operativo: bajo. Mitigación: recomendamos avanzar con el lanzamiento, ya que no bloquea la operación principal, e incluimos una tarea técnica para optimizar los tiempos la próxima semana."*
5. **Recomendación final (veredicto *Go / No-Go*).**
   - **Go (adelante):** el software cumple los estándares requeridos; el riesgo residual es aceptable.
   - **Go condicional:** puede lanzarse siempre que se asuman ciertas condiciones o se apliquen soluciones temporales conocidas por el equipo de soporte.
   - **No-Go (freno):** el nivel de riesgo es inaceptable por defectos críticos o bloqueantes sin resolver; el producto no está en condiciones de publicarse.

📚 *TT C12*

> 📌 **Ampliación — informes de prueba según el CTFL (FL-5.3.2, FL-5.3.3).**
>
> | | **Informe de avance** (*test progress report*) | **Informe de compleción** (*test completion report*) |
> |---|---|---|
> | Cuándo | Periódicamente durante la prueba (diario, semanal, por sprint) | Al cumplirse los criterios de salida o al cerrar un nivel, iteración o proyecto |
> | Para qué | Apoyar el **control** continuo; informar para ajustar calendario, recursos o plan | Resumir una etapa, evaluar la prueba y la calidad, informar decisiones de lanzamiento y lecciones aprendidas |
> | Contenido típico | Período cubierto · avance contra el plan, desviaciones · **impedimentos** y cómo se resuelven · métricas · riesgos nuevos o cambiados · prueba planificada para el próximo período | Resumen · evaluación de la prueba y de la calidad del producto respecto del plan (objetivos, criterios de salida) · desviaciones · impedimentos · métricas · **riesgos residuales** · defectos no resueltos · productos de prueba reutilizables · lecciones aprendidas |
>
> **Destinatarios:** el contenido y el nivel de detalle se adaptan a la audiencia (técnica vs. de negocio). Para el equipo, detalle de defectos y casos; para la gerencia, riesgos y recomendación.
>
> **Formas de comunicar el estado:** comunicación verbal (en la *daily*), **tableros** (*dashboards* de CI/CD, de tareas, gráficos de *burn-down*), canales electrónicos (chat, email), documentación en línea y **informes formales**. Con equipos distribuidos, conviene más formalidad y documentación escrita.

---

## 5. Gestión de la configuración (FL-5.4.1)

> 📌 **Ampliación.** La **gestión de la configuración** (CM, *configuration management*) proporciona disciplina para **identificar, controlar y rastrear** los productos de trabajo (planes, estrategias, condiciones, casos, guiones, resultados, registros, informes) como **elementos de configuración**.
>
> - Para un elemento complejo (por ejemplo, un entorno de prueba), la CM registra los elementos que lo componen, sus relaciones y versiones.
> - Si un elemento se **aprueba para pruebas**, se convierte en una **línea base** (*baseline*) y solo puede cambiar a través de un proceso formal de **control de cambios**.
> - Registra los elementos cambiados y las nuevas líneas base, para poder **volver a una línea anterior** y **reproducir resultados** de prueba anteriores.
>
> **Cómo apoya a la prueba:** todos los elementos de configuración (incluidos los de prueba) se identifican unívocamente, se versionan, se rastrean los cambios y se relacionan entre sí para mantener la **trazabilidad**; todos los documentos y elementos de software identificados se referencian sin ambigüedad en la documentación de prueba.
>
> **En la práctica de 2026:** el código y los **guiones de prueba automatizados** viven en **Git**; los entornos se definen como código (Docker, Terraform); los *builds* tienen número de versión único (ver [Ciclo de vida](03-testing-en-el-ciclo-de-vida.md), sección 11); y los casos manuales se versionan en la herramienta de gestión (Zephyr, Xray, TestRail). Cuando reportás un defecto, el **número de build** y el **entorno** son datos de configuración imprescindibles.

---

## 6. Preguntas para reflexionar (con respuestas sugeridas)

### Sobre criterios y DoD *(TT C8)*

**En la reunión final, un programador afirma que su tarea está "hecha" porque terminó de escribir el código, pero vos todavía no pudiste ejecutar los casos de prueba formales. ¿Cómo usarías la DoD para explicar que la historia aún no está lista?**

> Recordaría que la DoD es un **acuerdo del equipo**, no una opinión individual, y que incluye explícitamente "casos de prueba de QA ejecutados y en verde" (además de la revisión de código y el OK del PO). Escribir el código es **un** paso de la DoD; mientras falten los demás, la historia está "en curso", no "hecha". Es una cuestión de transparencia: si la declaramos terminada, el PO podría incluirla en el incremento con un riesgo desconocido. Propondría priorizar juntos las pruebas para cerrarla cuanto antes. *(Las otras dos preguntas de TT C8 están en [Ciclo de vida](03-testing-en-el-ciclo-de-vida.md), sección 12.)*

### Sobre cobertura, riesgo y *shift-left* *(TT C11; preguntas equivalentes en TT C10)*

**1. Si revisaste que todas las puertas tengan cerradura (100% de cobertura) pero no probaste si las llaves giran, ¿por qué un 100% de cobertura con solo datos válidos no garantiza un sistema libre de errores graves?**

> Porque la cobertura de requisitos mide **que exista** al menos una prueba por requisito, no **qué tan buena** es. Con solo el camino feliz quedan sin probar las particiones inválidas, las fronteras, los escenarios negativos y las combinaciones, que es donde viven la mayoría de los defectos. Por eso la cobertura se complementa con **técnicas de diseño** (EP, BVA, tablas de decisión). *(Es la misma idea que la pregunta de TT C10 sobre la app que colapsa cuando alguien ingresa una letra en la edad: faltó aplicar EP y BVA.)*

**2. En una tienda online, con poco tiempo, ¿qué probás primero según la matriz de riesgo: "Confirmar pago" o el enlace a "Políticas de privacidad"?**

> **"Confirmar pago":** impacto crítico (sin pagos no hay ventas) y probabilidad no despreciable (lógica compleja, integración con terceros). El enlace a políticas tiene impacto bajo y probabilidad baja.

**3. ¿Qué beneficio técnico y operativo se obtiene al involucrar a QA desde la primera reunión de requisitos en lugar de esperar al viernes a la tarde?**

> Se detectan ambigüedades y defectos **en los requisitos**, cuando corregirlos es más barato (principio 3); los casos de prueba se preparan **en paralelo**, así que la ejecución empieza apenas hay un incremento; desarrollo recibe retroalimentación en horas y no en días; y se evita que QA sea el **cuello de botella** al final del sprint. *(La pregunta de TT C10 plantea explicárselo a un desarrollador que te dice "esperá a que termine": la respuesta es la misma, con la analogía de probar la salsa mientras se cocina.)*

**4. (TT C10) En un hospital, con el servidor caído a dos horas del lanzamiento, te piden probar solo lo estrictamente necesario. ¿La matriz de riesgo te da respaldo profesional para decidir qué dejar afuera?**

> Sí. La matriz convierte una decisión angustiante ("¿y si justo falla lo que no probé?") en una decisión **explícita, justificada y compartida**: se prueban primero las funciones de mayor impacto en la seguridad de los pacientes (prescripción, alertas, historia clínica), y lo que queda afuera se documenta como **riesgo residual** aceptado por los responsables. El probador no "decide solo" qué se arriesga: informa para que el negocio decida.

### Sobre métricas e informes *(TT C12)*

**1. Si solo informás que "QA ejecutó 200 casos hoy" (métrica de actividad), ¿por qué no alcanza para decidir el lanzamiento?**

> Porque no dice **cuántos pasaron**, **qué cubren** (¿lo crítico o lo cosmético?), ni **qué defectos quedan abiertos y con qué severidad**. Una decisión de lanzamiento necesita KPIs (tasa de aprobación, defectos por severidad, cobertura de lo crítico) y un análisis de riesgo residual.

**2. ¿Cómo ayuda la densidad de defectos a planificar las pruebas del próximo mes?**

> Señala los **módulos más frágiles**: ahí conviene concentrar regresión, sesiones exploratorias, revisiones de código y, si se puede, automatización. Es aplicar el principio de **agrupación de defectos** con datos en lugar de intuición.

**3. Tu informe muestra un 99% de aprobación, pero el único caso fallido es un defecto crítico que impide procesar pagos. ¿Por qué la recomendación debe ser No-Go?**

> Porque el porcentaje **no pondera la importancia** de cada caso: un defecto crítico en la función central del negocio vuelve inaceptable el riesgo residual, sin importar cuántos casos de menor importancia pasaron. Además, un criterio de salida típico es "ningún defecto crítico abierto". Lo responsable es **No-Go** (o, como mucho, un Go condicional si existiera una alternativa de pago segura y el negocio aceptara el riesgo por escrito).

---

## 7. Ejercicio práctico 1: priorizar bajo presión

> **Origen:** TT Clase 11. Se conserva el enunciado técnico.

**Contexto:** son las 16:30 del viernes. Desarrollo acaba de subir una nueva versión del módulo de registro con ajustes de último momento. No hay tiempo para correr los 30 casos de prueba: hay que aplicar la estrategia basada en riesgo y ejecutar **solo los tres más críticos** para verificar que el sistema esté estable.

**Casos candidatos:**

- **TC-REG-001:** verificar el registro exitoso por el camino feliz (todos los datos válidos).
- **TC-REG-007:** verificar que el sistema frena al usuario y muestra un error si intenta usar un email ya registrado.
- **TC-REG-015:** verificar que el enlace a "Términos y condiciones" se abre en una pestaña nueva.
- **TC-REG-004:** verificar que el sistema permite subir un PDF de CV dentro del límite de peso permitido.
- **TC-REG-021:** verificar que el color del texto del mensaje de error sea rojo oscuro y no rojo claro.

**Tarea:** elegí los tres IDs y justificá la decisión en un párrafo con los conceptos de **impacto y probabilidad** (por qué esos y por qué descartaste los otros dos).

### Resolución modelo

**Casos elegidos:** **TC-REG-001**, **TC-REG-004** y **TC-REG-007**.

**Justificación.** El objetivo del módulo es que un postulante **se registre y suba su CV** para poder postularse: es el flujo que genera valor para el negocio. **TC-REG-001** (registro exitoso) tiene **impacto máximo**: si falla, nadie puede registrarse. Además, los "ajustes de último momento" aumentan la **probabilidad** de que algo se haya roto en el flujo principal. **TC-REG-004** (carga del CV) también tiene **impacto alto**: sin CV, el postulante no sirve a las empresas. La carga de archivos depende de validaciones y almacenamiento, así que la probabilidad de falla es media o alta. **TC-REG-007** (email duplicado) protege la **integridad de los datos**: si falla, se crean cuentas duplicadas, lo que es difícil de revertir y genera problemas de inicio de sesión y de seguridad. Por eso su impacto es alto aunque no sea el camino feliz.

Descarté **TC-REG-015** (el enlace a términos abre en otra pestaña) porque, si falla, el usuario igual puede leer los términos y registrarse: **impacto bajo**, y es código que rara vez cambia (**probabilidad baja**). Descarté **TC-REG-021** (tono de rojo del mensaje) porque es un defecto **cosmético**: el mensaje se ve igual y el usuario entiende el error. **Riesgo bajo.** Ambos quedan para el lunes, documentados como **no ejecutados** en el informe.

---

## 8. Ejercicio práctico 2: el veredicto final del módulo de registro

> **Origen:** TT Clase 12. Se conserva el enunciado técnico. En la cursada, cada estudiante usaba **sus propios** resultados de ejecución; la resolución modelo usa resultados de ejemplo.

**Tarea:** con los resultados del ciclo de pruebas de la historia **TL-01 — Registro de nuevo postulante**, redactá:

1. **Cálculo del KPI clave:** el porcentaje de aprobación (aprobados / ejecutados).
2. **Análisis de riesgo pendiente:** si hay defectos (por ejemplo, con la carga del CV o con la seguridad de la contraseña), un párrafo sobre el riesgo de negocio: si se lanza mañana, ¿qué impacto tendrán sobre los postulantes?
3. **Resumen ejecutivo y recomendación:** el veredicto explícito (**GO**, **NO-GO** o **GO condicional**), fundamentado en el porcentaje de aprobación y el impacto de los defectos.

**Casos del ciclo:**
- TC-01.1: verificar registro exitoso y redirección.
- TC-01.2: verificar validación de formato y unicidad del email.
- TC-01.3: verificar criterios de seguridad de la contraseña.
- TC-01.4: verificar restricciones de carga del CV.
- TC-01.5: verificar prevención de envío con campos vacíos.

### Resolución modelo

**Resultados de ejemplo:**

| Caso | Estado | Defecto |
|---|---|---|
| TC-01.1 | PASSED | — |
| TC-01.2 | PASSED | — |
| TC-01.3 | **FAILED** | BUG-021 (Alta): se aceptan contraseñas de 6 caracteres, aunque el mínimo es 8 |
| TC-01.4 | **FAILED** | BUG-022 (Media): un CV en DOCX de 2 MB se rechaza con "El formato no es válido" |
| TC-01.5 | PASSED | — |

**1. KPI clave**

Tasa de aprobación = 3 PASSED / 5 ejecutados × 100 = **60%**. Según la referencia del curso (sección 4.4), está en la franja de **riesgo elevado** (< 80%).

**2. Análisis de riesgo pendiente**

- **BUG-021 (contraseña mínima de 6 en lugar de 8):** es un defecto de **seguridad**. Si se lanza, los postulantes podrán crear cuentas con contraseñas débiles que contienen datos personales y CV. Corregirlo después obligaría a forzar el cambio de contraseña a todos los usuarios registrados en el ínterin. **Riesgo alto** (impacto alto en datos personales y reputación; la probabilidad de explotación crece con el volumen de usuarios).
- **BUG-022 (CV en DOCX rechazado):** el sistema solo acepta PDF, aunque la especificación admite PDF y DOCX. Afecta a quienes tienen su CV en Word, que pueden **convertirlo a PDF** y reintentar, pero el mensaje los confunde y algunos abandonarán el registro. **Riesgo medio**: hay una alternativa, pero el impacto en la conversión de postulantes es real.

**3. Resumen ejecutivo y recomendación**

> **Resumen ejecutivo — Ciclo 1, TL-01 Registro de postulante (QA, build 1.8.0-112).** Se ejecutaron los 5 casos planificados (100% de ejecución); 3 aprobaron (**60%**). Quedan dos defectos abiertos: uno de severidad **alta** en la validación de la contraseña (acepta 6 caracteres cuando el mínimo es 8) y uno de severidad **media** en la carga del CV (se rechazan los archivos DOCX). El flujo principal (registro, redirección, unicidad del email y campos obligatorios) funciona correctamente.
>
> **Recomendación: NO-GO** para mañana. Aunque el flujo principal funciona, el defecto de contraseña expone datos personales de los postulantes y su corrección posterior tendría un costo alto. Estimamos que la corrección y su confirmación, más una regresión breve del módulo, llevan menos de un día. Con BUG-021 corregido y verificado, recomendaríamos **GO condicional**: lanzar con BUG-022 abierto, informando a soporte que, por ahora, el CV debe subirse en PDF, y planificando su corrección para el próximo sprint.

---

## 9. Consigna integradora (pre-entrega): estrategia de pruebas del módulo de registro

> **Origen:** TT pre-entrega 1 (consigna, plantilla, un trabajo real y la devolución de la cátedra). Se conserva el enunciado técnico, sin la narrativa ni las instrucciones administrativas de entrega. La resolución es el **trabajo real de un estudiante**, anonimizado y **corregido**: incorpora las observaciones de la devolución y las de la revisión de esta base (al final de la sección).

**Contexto:** como QA Trainee de Talento Lab, recibís el requerimiento del nuevo módulo de registro. El documento es **ambiguo e incompleto**: hay que auditarlo, hacer las preguntas correctas a la Product Owner y armar la estrategia de pruebas. (En la cursada, la PO era un simulador con inteligencia artificial que solo revelaba las reglas ocultas ante preguntas **precisas**.)

**Requerimiento original:**

> **TL-01.** Como persona que busca trabajo, quiero registrarme en el portal poniendo mis datos y mi CV para tener mi cuenta lista.
>
> *Criterios de aceptación (borrador):*
> 1. El usuario tiene que llenar el formulario con su nombre, email y contraseña. Tiene que subir su currículum.
> 2. La contraseña tiene que cumplir con los estándares mínimos de seguridad del negocio. El sistema debe mostrar una validación visual del estado de la clave.
> 3. El currículum tiene que subirse en un formato válido y dentro de los límites de peso permitidos por el servidor.
> 4. Si falta un dato requerido al tocar "Registrarse", el sistema muestra un mensaje de validación indicando el campo ausente y no avanza.
> 5. No se pueden registrar dos personas con el mismo correo.
> 6. Si sale todo bien, se guardan los datos y va a la pantalla de inicio de sesión.

**Tarea:** un documento con cuatro puntos:

1. **Refinamiento (prueba estática):** al menos **tres** preguntas a la PO sobre las dudas concretas del documento; la historia reescrita con **INVEST**; y **tres criterios de aceptación nuevos**, claros y medibles, en Gherkin.
2. **Alcance y entorno:** en una oración, qué vas a probar y qué queda afuera; y qué necesitás para probar (sistema operativo, navegador, datos de prueba).
3. **Técnicas de caja negra:** para los campos con reglas restrictivas, las **particiones de equivalencia** (válidas e inválidas) y los **valores frontera** exactos.
4. **Casos de prueba:** al menos **tres** casos formales (ID, título, precondiciones, pasos y resultado esperado), con al menos un **camino feliz** y un **camino alternativo**.

### Resolución (trabajo real, corregido)

**1. Refinamiento**

*1.1 Entrevista con la PO.* El estudiante formuló **seis** preguntas (la consigna pedía tres), cada una anclada en una frase ambigua del borrador:

| # | Duda en el requerimiento | Pregunta (resumida) | Respuesta de la PO |
|---|---|---|---|
| 1 | "Estándares mínimos de seguridad" | ¿Cuáles son esos estándares para la contraseña? | Entre 8 y 16 caracteres, con al menos una mayúscula, una minúscula y un número. |
| 2 | "Validación visual del estado de la clave" | ¿Cómo y cuándo se muestra esa validación? | En tiempo real, mientras el usuario escribe: cambia el borde del campo y se muestran u ocultan mensajes de ayuda. |
| 3 | "Formato válido" y "límites de peso" del CV | ¿Qué formatos y qué peso máximo se aceptan? | PDF y DOCX; el peso debe ser **menor a 5 MB**. |
| 4 | Qué pasa con un CV inválido | ¿Qué debe pasar si el archivo no cumple esas reglas? | Se muestra un mensaje de error específico y el campo queda vacío. |
| 5 | "Dato requerido" sin definir | ¿Cuáles son los datos obligatorios? | Nombre, apellido, email, contraseña, CV y la casilla de aceptación de términos. |
| 6 | Email duplicado | ¿Qué debe pasar si alguien se registra con un email existente? | Se muestra **debajo del campo** el mensaje exacto *"Este email ya está en uso. ¿Deseas iniciar sesión?"*, con un enlace a `login.html`. |

> Las preguntas 4 y 5 descubrieron dos datos que el borrador **ni mencionaba** (el apellido y la casilla de términos). Es el mejor resultado posible de una prueba estática: encontrar lo que **falta**, no solo lo que está mal escrito.

*1.2 Historia refinada (INVEST):*

> **HU-REG-001 — Registro de postulante**
> **Como** persona que busca trabajo, **quiero** registrarme en el portal de Talento Lab completando mis datos personales obligatorios y adjuntando mi CV **para** tener mi cuenta activa y poder postularme a las búsquedas laborales.

*1.3 Criterios de aceptación (Gherkin):*

```gherkin
# language: es
Característica: Registro de postulante

  Antecedentes:
    Dado que soy un usuario no registrado y estoy en el formulario de registro

  Escenario: AC1 - Registro exitoso
    Cuando completo nombre, apellido, un email no registrado y la contraseña "Abcde1234"
    Y adjunto el CV "cv_valido.pdf" de 2 MB
    Y marco la casilla de aceptación de términos
    Y hago clic en "Registrarse"
    Entonces el sistema guarda mis datos
    Y me redirige a la pantalla de inicio de sesión "login.html"

  Esquema del escenario: AC2 - Validación en tiempo real de la contraseña
    Cuando escribo la contraseña "<clave>" en el campo "Contraseña"
    Entonces el borde del campo indica que la contraseña es inválida
    Y veo el mensaje de ayuda de la regla "<regla>"

    Ejemplos:
      | clave             | regla                       |
      | Abcde12           | mínimo 8 caracteres         |
      | Abcdefghijk123456 | máximo 16 caracteres        |
      | abcde1234         | al menos una mayúscula      |
      | ABCDE1234         | al menos una minúscula      |
      | Abcdefghi         | al menos un número          |

  Escenario: AC3 - Email ya registrado
    Dado que el email "juan.perez@test.com" ya está registrado
    Cuando completo todos los campos obligatorios con datos válidos y ese email
    Y hago clic en "Registrarse"
    Entonces no se crea la cuenta
    Y veo debajo del campo email el mensaje "Este email ya está en uso. ¿Deseas iniciar sesión?"
    Y el mensaje incluye un enlace a "login.html"

  Esquema del escenario: AC4 - CV inválido
    Cuando adjunto el archivo "<archivo>"
    Entonces veo un mensaje de error que indica "<motivo>"
    Y el campo del CV queda vacío

    Ejemplos:
      | archivo            | motivo                     |
      | cv_5mb_exactos.pdf | supera el peso permitido   |
      | cv_6mb.docx        | supera el peso permitido   |
      | foto.jpg           | el formato no es válido    |

  Escenario: AC5 - Campo obligatorio vacío
    Cuando completo todos los campos obligatorios excepto "Nombre"
    Y hago clic en "Registrarse"
    Entonces el formulario no se envía
    Y veo un mensaje de validación en el campo "Nombre"
```

**2. Alcance y entorno**

*Alcance:* se prueban, con técnicas de caja negra a nivel de sistema, los flujos funcionales del **formulario de registro de postulantes**; **quedan afuera** las pruebas no funcionales (rendimiento, estrés, seguridad en profundidad), las pruebas de caja blanca y el resto de los módulos del portal.

*Entorno:*

| Elemento | Especificación |
|---|---|
| Servidor | Ambiente de QA exclusivo, con la versión bajo prueba desplegada y aislado de desarrollo y producción. |
| Equipo cliente | PC con al menos 8 GB de RAM y procesador de 4 núcleos; resolución 1920 × 1080. |
| Sistema operativo | Windows 11 (versión 24H2) y macOS 15, con la compilación exacta registrada al iniciar el ciclo. |
| Navegadores | Google Chrome y Mozilla Firefox en su versión **estable vigente**, con el número de versión **exacto** registrado al iniciar el ciclo (en `chrome://version` y `about:support`). |
| Datos de prueba | Emails nuevos para el camino feliz y uno **ya registrado** para el duplicado; contraseñas que cumplen y que violan **cada** regla por separado; CV en PDF y DOCX de 2 MB, y archivos en las fronteras de peso (ver la sección 3); archivos `.jpg` y `.txt`. |

**3. Técnicas de caja negra**

*Particiones de equivalencia:*

| Campo / regla | Válidas | Inválidas |
|---|---|---|
| Contraseña — longitud | 8 a 16 caracteres | vacía · 1 a 7 · 17 o más |
| Contraseña — composición | con mayúscula, minúscula y número | sin mayúscula · sin minúscula · sin número |
| CV — formato | PDF · DOCX | imagen (`.jpg`, `.png`) · texto (`.txt`) · ejecutable (`.exe`) |
| CV — peso | más de 0 y **menos de 5 MB** | **5 MB o más** · archivo vacío (0 bytes)* |

\* El archivo vacío es una **pregunta pendiente** para la PO: un PDF de 0 bytes tiene formato "válido" pero no es un CV.

*Valores frontera:*

| Campo | Valores (2 valores) | Agregado con 3 valores |
|---|---|---|
| Contraseña — longitud | **7** (inválido) · **8** (válido) · **16** (válido) · **17** (inválido) | 9 · 15 |
| CV — peso, con precisión de 0,01 MB | **4,99 MB** (válido) · **5,00 MB** (inválido) | 5,01 MB (inválido) |
| CV — peso, en bytes (si 1 MB = 1.048.576 bytes) | **5.242.879** (válido) · **5.242.880** (inválido) | 5.242.881 (inválido) |

> Los valores en MB son correctos solo si se define la **precisión**: el navegador mide los archivos en **bytes**, y la frontera real es un número de bytes. Antes de preparar los archivos de prueba, hay que preguntar si "5 MB" son 5.000.000 o 5.242.880 bytes.

**4. Casos de prueba**

| ID | Título | Ruta | Prioridad |
|---|---|---|---|
| TC-REG-001 | Verificar el registro exitoso completando todos los campos obligatorios con datos válidos | Feliz | Alta |
| TC-REG-002 | Verificar que no es posible registrarse con el campo "Nombre" vacío | Alternativa | Alta |
| TC-REG-003 | Verificar el mensaje de error al registrarse con un email ya registrado | Alternativa | Alta |
| TC-REG-004 | Verificar la validación en tiempo real de una contraseña sin mayúscula | Alternativa | Media |
| TC-REG-005 | Verificar el rechazo de un CV de exactamente 5 MB | Alternativa | Alta |
| TC-REG-006 | Verificar el rechazo de un CV con formato no permitido | Alternativa | Media |

| Campo | TC-REG-001 | TC-REG-002 | TC-REG-003 |
|---|---|---|---|
| **Historia** | HU-REG-001 (AC1) | HU-REG-001 (AC5) | HU-REG-001 (AC3) |
| **Precondiciones** | En el formulario de registro, sin sesión iniciada. El email `juan.perez@test.com` **no** existe en el sistema. | En el formulario de registro, sin sesión iniciada. | En el formulario de registro, sin sesión iniciada. El email `juan.perez@test.com` **ya** existe (por ejemplo, creado con TC-REG-001). |
| **Pasos** | 1. Ingresar nombre y apellido. 2. Ingresar el email. 3. Ingresar la contraseña. 4. Adjuntar el CV. 5. Marcar la casilla de términos. 6. Clic en "Registrarse". | 1. Dejar "Nombre" vacío. 2. Completar el resto de los campos y marcar la casilla de términos. 3. Clic en "Registrarse". | 1. Completar todos los campos con datos válidos y el email registrado. 2. Marcar la casilla de términos. 3. Clic en "Registrarse". |
| **Datos** | Nombre: Juan · Apellido: Pérez · Email: `juan.perez@test.com` · Contraseña: `Abcde1234` · CV: `cv_valido.pdf` (2 MB) · Términos: marcada | Nombre: *(vacío)* · Apellido: Ramos · Email: `no.ramos@test.com` · Contraseña: `Abcde1234` · CV: `cv_valido.pdf` (2 MB) · Términos: marcada | Nombre: Ana · Apellido: Gómez · Email: `juan.perez@test.com` · Contraseña: `Abcde1234` · CV: `cv_valido.pdf` (2 MB) · Términos: marcada |
| **Resultado esperado** | Se crea la cuenta y el navegador redirige a `login.html`. | El formulario no se envía; el campo "Nombre" muestra un mensaje de validación; no se crea la cuenta. | No se crea la cuenta; debajo del campo email aparece exactamente *"Este email ya está en uso. ¿Deseas iniciar sesión?"*, con un enlace a `login.html`. |

Los otros tres casos siguen el mismo formato. Sus datos clave: TC-REG-004, contraseña `abcde1234` (9 caracteres, sin mayúscula: **una sola** regla violada); TC-REG-005, archivo `cv_5mb_exactos.pdf` de 5,00 MB; TC-REG-006, archivo `foto.jpg`. En los tres, el resultado esperado es el de los escenarios AC2 y AC4.

*Criterios de salida propuestos para el ciclo:* 100 % de los casos planificados ejecutados; ningún defecto crítico ni alto abierto; los medios y bajos, con un plan acordado con la PO.

### La devolución de la cátedra (resumida)

- **Calificación:** refinamiento **"Aprobado destacado"**; alcance y entorno, técnicas de caja negra y casos de prueba, **aprobados**.
- **Puntos fuertes:** las preguntas a la PO, precisas y ancladas en el texto (por ejemplo, la de la validación visual, que reveló el comportamiento en tiempo real), y el AC3, que define el **mensaje literal** esperado: un resultado 100 % medible y automatizable.
- **Oportunidades de mejora:**
  1. **Gherkin:** el AC2 original agrupaba las reglas entre paréntesis dentro del paso *Cuando*. En Gherkin conviene declarar una acción o condición concreta por paso (aquí se resolvió con un **esquema del escenario**, una fila por regla).
  2. **Entorno:** "PC con Windows 10/11 o macOS" y "versiones actualizadas" de los navegadores es demasiado genérico para reproducir un defecto: hay que indicar requisitos mínimos de hardware y **versiones exactas**.
  3. **Valores frontera del CV:** hay que declarar la **precisión** que usa la aplicación (dos decimales, un decimal, bytes) para que cada valor pertenezca, sin dudas, a la partición correcta.
  4. **Datos de prueba incompletos:** en TC-REG-002 no figuraba la casilla de términos. Si no se sabe si estaba marcada, no se sabe si el bloqueo lo causó el nombre vacío o la casilla.

> 🔄 **Revisión de esta base (además de la devolución):**
> 1. **Sobre la observación 3 de la devolución.** La devolución la califica como "error crítico", pero los valores del trabajo **eran coherentes** con la regla de la PO: con "menor a 5 MB" y precisión de 0,01 MB, 4,99 MB es válido y 5,00 MB es inválido. Lo valioso de la observación es la **precisión** (por eso se agregó la tabla en bytes). El error real estaba en otro lugar: la **partición** válida decía "mayor a 0 y **hasta** 5 MB" (5 MB incluido) y la inválida "**supera** los 5 MB": las particiones contradecían la regla de la PO y los propios valores frontera. Se corrigieron a "menos de 5 MB" y "5 MB o más".
> 2. **Contradicción entre fuentes.** La plantilla de Jira de la Clase 10 dice "máximo 5 MB" (5 MB incluido). Se aplicó la regla de la PO (ver [Requisitos e historias](06-requisitos-e-historias-de-usuario.md), sección 12.1).
> 3. **Particiones de la contraseña:** el trabajo solo partía la **longitud**. Las reglas de composición (mayúscula, minúscula, número) son particiones inválidas propias: un sistema puede validar bien la longitud y aceptar `abcde1234`.
> 4. **Una sola regla violada por caso:** el dato original de TC-REG-004, `prueba1`, viola **dos** reglas a la vez (tiene 7 caracteres y no tiene mayúscula). Si el sistema lo rechaza, no se sabe cuál de las dos validaciones funcionó. Se cambió por `abcde1234`, y el esquema AC2 cubre cada regla por separado ([Caja negra](07-tecnicas-caja-negra.md), sección 2: un caso inválido por partición).
> 5. **Caso de CV con 6 MB:** el TC-REG-005 original usaba un archivo de 6 MB, que **no es un valor frontera**: un sistema que aceptara 5,00 MB lo pasaría igual. Se cambió por 5,00 MB exactos.
> 6. **Datos incompletos también en TC-REG-003:** solo indicaba el email. Se completaron todos los campos.
> 7. **Coherencia de nombres y rutas:** el trabajo usaba "Talento IT" (el portal es **Talento Lab**) y esperaba la redirección a `/login`, mientras que la PO había dicho `login.html`. En un resultado esperado, cada detalle debe salir de la especificación.

---

## 10. Resumen

- **Planificación:** el plan de prueba documenta objetivos, enfoque, recursos, calendario, riesgos y criterios. El probador aporta en la planificación de versiones e iteraciones.
- **Criterios de entrada** (¿podemos empezar?) y **de salida** (¿terminamos?); en ágil, **DoR** y **DoD**. Una historia está terminada cuando cumple sus AC y la DoD.
- **Cobertura de requisitos** = requisitos con pruebas / total. Mide cuánto se probó, no qué tan bien.
- **Estimación (K3):** proporciones, extrapolación, Wideband Delphi y **tres puntos: E = (a + 4m + b) / 6**.
- **Riesgo = probabilidad × impacto.** Riesgos de **proyecto** (calendario, personas, proveedores) vs. de **producto** (calidad). Se identifican, evalúan, mitigan y monitorizan; la prueba basada en riesgo prioriza lo que más daño haría si falla.
- **Pirámide** (cuánto automatizar en cada capa) y **cuadrantes** (Q1 tecnología/apoyo, Q2 negocio/apoyo, Q3 negocio/crítica, Q4 tecnología/crítica).
- **Métricas:** de actividad, KPIs (tasa de aprobación, densidad, distribución por severidad, fuga/DDP) y de negocio. Ningún porcentaje reemplaza el análisis de severidad.
- **Informes:** de avance (durante) y de compleción (al cierre) con riesgo residual y veredicto **Go / Go condicional / No-Go**.
- **Gestión de la configuración:** identificar, versionar y rastrear todo, para reproducir resultados.

---

📚 **Fuentes de este archivo:** Talento Tech — Clase 8 (criterios de entrada y salida, DoD, galería, machete, pregunta 3, consigna de pre-entrega), Clase 10 (preguntas para reflexionar sobre cobertura, riesgo y *shift-left*), Clase 11 (completa: piloto, cobertura, estándares, riesgo, matriz, cuello de botella y *shift-left*, preguntas, ejercicio) y Clase 12 (completa: tablero de instrumentos, pirámide de métricas, KPIs, informe de cierre, preguntas, ejercicio) · ISTQB CTFL v4.0 Programa de Estudio (ES) / v4.0.1, capítulo 5 · ISO/IEC/IEEE 29119-3 · Guía de Scrum 2020 · L. Crispin y J. Gregory, *Agile Testing* (2009)
