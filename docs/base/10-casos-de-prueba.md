# Diseño y documentación de casos de prueba

> **Capítulo CTFL:** 1.4.3 (productos de prueba), 1.4.4 (trazabilidad), 4 (diseño de pruebas) y 5.1.5 (priorización de casos)
> **Fuentes:** Talento Tech Clase 4 (completa) · IFTS 29 Semana 2 (sección 8.2: definición de los casos de prueba) · IFTS 29 Semana 3 (sección 4.4: casos de prueba de caja blanca) · Programa de estudio CTFL v4.0 (ES) / v4.0.1
> **Convenciones:** ver [Índice y guía](00-indice-y-guia.md). 📌 = ampliación · 🔄 = actualización · ⚠️ = fuera del CTFL

---

## Objetivos de aprendizaje de esta unidad

**De las cursadas**

- Escribir casos de prueba claros, concisos y ejecutables a partir de los criterios de aceptación, garantizando una cobertura metódica y trazable. *(TT C4)*
- Comprender la estructura profesional de un caso de prueba, la prioridad y la severidad, y la organización en *test sets*. *(TT C4)*
- Especificar casos de prueba con nombre, precondiciones, pasos y resultados esperados. *(IFTS S2)*

**Del CTFL v4.0.1 relacionados**

| Código | Nivel | Objetivo |
|---|---|---|
| FL-1.4.3 | K2 | Diferenciar los productos de prueba que dan soporte a las actividades de prueba |
| FL-1.4.4 | K2 | Explicar el valor de mantener la trazabilidad |
| FL-5.1.5 | **K3** | Usar técnicas de priorización de casos de prueba |

---

## 1. Introducción: la checklist del piloto

Imaginá a un piloto de avión preparándose para despegar. No se sube a la cabina, mira alrededor y dice "parece que todo está bien". Saca una **lista de verificación** y, con su copiloto, revisa sistemáticamente docenas de puntos clave: los alerones, la presión de la cabina, el combustible, los sistemas de navegación. Cada punto se verifica en un **orden estricto y preestablecido**.

¿Por qué tanta rigidez? Porque este método **garantiza la consistencia**, **asegura la cobertura** (que no se olvide nada) y **protege la seguridad** de los pasajeros. Reduce al mínimo el error humano por distracción.

Un **caso de prueba** (*test case*) es, ni más ni menos, nuestra lista de verificación para una funcionalidad. No "jugamos" con la aplicación al azar para ver si en algún momento se rompe: ejecutamos pasos **precisos, lógicos y documentados** para verificar un comportamiento específico. Es el instrumento que eleva la prueba de una actividad improvisada a una **disciplina de ingeniería**.

📚 *TT C4*

---

## 2. ¿Qué es un caso de prueba y por qué es indispensable?

Un **caso de prueba** es un documento que especifica un conjunto de **pasos**, con sus **precondiciones** y **resultados esperados**, diseñado para **verificar un requisito o funcionalidad** en particular. Responde a la pregunta práctica:

> *"¿Cómo vamos a confirmar que este criterio de aceptación se cumple en la realidad?"*

Aunque existen técnicas más libres (como la prueba exploratoria, ver [Basadas en la experiencia](09-tecnicas-basadas-en-experiencia.md)), los casos formales son **indispensables** en los equipos profesionales:

- **Repetibilidad:** cualquier miembro del equipo (vos, un colega o alguien que recién ingresa) puede tomar el caso, ejecutarlo paso a paso y obtener siempre el mismo resultado verificable.
- **Cobertura y trazabilidad:** asegura que cada criterio de aceptación tenga **al menos una prueba**. Permite medir qué porcentaje de los requisitos ya se probó (**cobertura**) y trazar una línea directa entre un resultado de prueba y la necesidad original del cliente (**trazabilidad**).
- **Eficiencia y orden:** un guion bien redactado se ejecuta rápido y elimina las dudas sobre qué datos ingresar o qué flujo seguir.
- **Conocimiento documentado:** los casos se transforman en **documentación viva** del sistema. Si un desarrollador nuevo duda sobre cómo debería comportarse una pantalla, puede leer los casos para entenderlo.

📚 *TT C4*

> 📌 **Ampliación — términos del CTFL.** El programa distingue varios productos relacionados:
>
> | Producto | Qué es | Actividad donde se crea |
> |---|---|---|
> | **Condición de prueba** | Un aspecto que se puede probar: "el descuento se aplica a mayores de 65" | Análisis |
> | **Caso de prueba** | Precondiciones, entradas, acciones, resultados esperados y postcondiciones que ejercitan una o más condiciones | Diseño |
> | **Procedimiento de prueba** | Una **secuencia** de casos en orden de ejecución, con las acciones de preparación y cierre necesarias | Implementación |
> | **Guion de prueba** (*test script*) | Un procedimiento automatizado | Implementación |
> | **Juego de prueba** (*test suite*) | Un conjunto de procedimientos o guiones que se ejecutan juntos (el *test set* de TT, sección 6) | Implementación |
> | **Registro de prueba** (*test log*) | El registro de lo que se ejecutó y su resultado | Ejecución |
>
> Un caso puede ser **de alto nivel** (lógico, sin datos concretos: "registrar un usuario con email válido") o **de bajo nivel** (concreto, con datos exactos: "registrar `ana@ejemplo.com` con contraseña `Segura#2026`"). Los de alto nivel son más flexibles y se adaptan a los cambios; los de bajo nivel son repetibles y no dejan nada a la interpretación. Talento Tech e IFTS piden casos de **bajo nivel**.

---

## 3. La estructura profesional de un caso de prueba

### 3.1 Los campos

Un caso de prueba robusto tiene varios **campos obligatorios**:

| Campo | Descripción | Ejemplo |
|---|---|---|
| **ID del caso de prueba** (*test case ID*) | Identificador **único que nunca cambia**: el "DNI" de la prueba. **TC** significa *test case*, luego el módulo y un número secuencial | `TC-LOGIN-001` |
| **Título** (o resumen) | Descripción **corta, clara y específica** de lo que se valida. Debe entenderse el objetivo de un vistazo, sin leer los pasos | *Verificar el inicio de sesión exitoso ingresando credenciales válidas de un usuario estándar* |
| **Prioridad** | Urgencia o importancia para el negocio (sección 4) | Alta |
| **Precondiciones** | El **estado exacto** del sistema y del entorno **antes** del primer paso. Fundamental para que la prueba se repita en las mismas condiciones | 1. El usuario `standard_user` existe y está activo. 2. No hay sesión iniciada. 3. El usuario está en la pantalla de login |
| **Pasos de ejecución** (*steps*) | Secuencia **ordenada y numerada** de acciones. Cada paso es **una acción simple**, en modo imperativo o infinitivo, **sin ambigüedad** | 1. Introducir `standard_user` en el campo "Email". 2. Introducir `clave_secreta123` en "Contraseña". 3. Hacer clic en "Iniciar sesión" |
| **Resultado esperado** (*expected result*) | La consecuencia **observable, medible y verificable** si la funcionalidad anda bien. **No puede ser subjetivo** | 1. Redirige a la pantalla de perfil. 2. La URL cambia a `/perfil`. 3. Se muestra "Hola, Standard User" |

**Campos de ejecución** (se completan al probar):

| Campo | Descripción |
|---|---|
| **Estado** (*status*) | Resultado de la corrida: **Sin ejecutar**, **PASSED** (pasó), **FAILED** (falló) o **BLOCKED** (bloqueado por otra falla que impide avanzar) |
| **Resultado real** (*actual result*) | Se completa **solo si la prueba falla**: qué pasó realmente en la pantalla, con total precisión, para contrastarlo con el esperado. Ej.: *"El sistema no redirigió al usuario, se quedó en la misma página de login y mostró un cartel de error genérico en rojo"* |

> 🔄 **Nota de edición.** En la tabla de ejemplo del material de TT, el caso `TC-LOGIN-001` figura con **Estado: PASSED** y a la vez con un **Resultado real** que describe un fallo ("permaneció en la página de login y mostró un error genérico"). Es una inconsistencia: con ese resultado real, el estado debería ser **FAILED** (y se reportaría un defecto). Según la propia regla del material, si el caso pasa, el resultado real se deja vacío.
>
> 🔄 **Severidad en el caso de prueba.** La tabla de TT incluye un campo **Severidad: Crítica**. En la práctica, la **prioridad** sí es un atributo habitual del caso de prueba (qué tan importante es ejecutarlo), pero la **severidad** es un atributo del **defecto** (qué tan grave es el impacto del fallo encontrado). Algunas herramientas permiten registrar en el caso la "criticidad" de la funcionalidad cubierta, que se usa para priorizar. Ver la diferencia completa en [Gestión de defectos](12-gestion-de-defectos.md).

### 3.2 Bien y mal escrito

**Título**
- ❌ *Prueba de login.* (¿Qué se prueba? ¿El éxito, el fallo, un campo vacío?)
- ✅ *Verificar el inicio de sesión exitoso ingresando credenciales válidas de un usuario estándar.*

**Precondiciones**
- ✅ *1. El usuario `standard_user` existe en la base de datos y su estado es "activo". 2. El probador no inició ninguna sesión previa en el navegador (está como usuario anónimo). 3. El probador está en la pantalla de inicio de sesión (URL: `https://www.ejemplo.com/login`).*

**Pasos**
- ❌ *1. Completá el formulario y tocá el botón de entrar.* (Demasiado vago: no dice qué datos usar ni en qué campos).
- ✅ *1. Introducir el texto `standard_user` en el campo "Email". 2. Introducir el texto `clave_secreta123` en el campo "Contraseña". 3. Hacer clic en el botón "Iniciar sesión".*

**Resultado esperado**
- ❌ *El usuario entra a la cuenta correctamente.* (¿Qué significa "correctamente"? ¿Qué pasa en la pantalla?)
- ✅ *1. El sistema redirige al usuario a la pantalla principal de su perfil. 2. La URL del navegador cambia exactamente a `https://www.ejemplo.com/perfil`. 3. El mensaje de bienvenida "Hola, Standard User" se muestra en el encabezado.*

📚 *TT C4*

### 3.3 La especificación según el material IFTS

IFTS define los mismos elementos al especificar casos derivados de técnicas de caja negra:

- **Nombre único:** identifica el caso y es representativo. Ej.: *"Compra de artículos exitosa utilizando tarjeta de crédito sin observaciones"*.
- **Precondiciones:** el contexto necesario, generalmente derivado de la especificación de requisitos. Comunes: la **fecha** en que se ejecuta la prueba, **artículos precargados** con toda su información (nombre, precio, modelo), **usuario existente y logueado** con permisos específicos, **seleccionables** cargados.
- **Pasos:** el paso a paso, incluyendo el **orden** y la **información exacta** a usar. En programas simples puede haber un solo paso, pero cualquiera debe poder **replicarlo en cualquier momento**.
- **Resultados esperados:** se derivan de las **clases de equivalencia de salida**: el envío de un email, un mensaje particular, el resultado de un cálculo.

Además, IFTS pide que los casos sean **agnósticos a la tecnología**: describen qué esperamos del software (por ejemplo, "seleccionar la provincia Córdoba"), no cómo está implementado (un *combobox* o un autocompletado).

**Casos de prueba de caja blanca.** Como se centran en el **código**, no tienen una serie de pasos: se dan **valores directamente a las variables**. Formato:

| Número de caso | Precondiciones | Caso de prueba (valores) | Resultado esperado (si lo hubiera) |
|---|---|---|---|

Ejemplo completo en [Caja blanca](08-tecnicas-caja-blanca.md), sección 5.5.

📚 *IFTS S2 · IFTS S3*

> 📌 **Ampliación — campos que suelen agregar las herramientas.** Además de los anteriores, en Jira/Zephyr, Xray, TestRail o similares es común encontrar: **requisito o historia vinculada** (trazabilidad), **componente/módulo**, **tipo** (funcional, regresión, humo, no funcional), **datos de prueba** (separados de los pasos, para reutilizar el caso con distintos datos), **postcondiciones** (estado en que queda el sistema, por ejemplo "el usuario queda logueado"), **autor**, **versión**, **etiquetas** y **automatizado sí/no**. Ver [Jira y Zephyr](13-jira-y-zephyr.md).

### 3.4 Plantilla

```markdown
| Campo               | Valor |
|---------------------|-------|
| ID                  | TC-<MÓDULO>-<NNN> |
| Título              | Verificar <qué> <condición> |
| Historia / AC       | <ID de la historia> / AC-<n> |
| Prioridad           | Alta / Media / Baja |
| Precondiciones      | 1. ... 2. ... |
| Datos de prueba     | ... |
| Pasos               | 1. ... 2. ... 3. ... |
| Resultado esperado  | 1. ... 2. ... |
| Postcondiciones     | ... |
| Estado              | Sin ejecutar / PASSED / FAILED / BLOCKED |
| Resultado real      | (solo si falla) |
| Defecto asociado    | (ID, si falla) |
```

### 3.5 Buenas prácticas de redacción

> 📌 **Ampliación.**
> - **Un objetivo por caso.** Si el título necesita "y", probablemente sean dos casos.
> - **Pasos atómicos:** una acción por paso, con el nombre **exacto** del elemento ("el botón 'Iniciar sesión'", no "el botón de entrar").
> - **Resultado esperado verificable** en cada paso relevante, no solo al final, cuando el flujo es largo.
> - **Independencia:** cada caso debería poder ejecutarse sin depender de que otro se haya ejecutado antes (las dependencias van a las precondiciones).
> - **Datos explícitos y reutilizables:** usar datos de prueba identificables (`qa+001@ejemplo.com`) y evitar datos que cambian solos (fechas "de hoy" escritas a mano).
> - **Sin detalles de implementación innecesarios** (selectores CSS, nombres de tablas), salvo en casos de caja gris o automatizados.
> - **Mantenerlos:** cuando cambia la funcionalidad, se actualizan; los casos obsoletos se archivan (ver regresión en [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 6.2).
> - **Revisarlos:** los casos también son productos de trabajo y se pueden revisar (prueba estática, ver [Pruebas estáticas](05-pruebas-estaticas.md)).

---

## 4. Prioridad y severidad

No todos los casos de prueba ni todos los defectos tienen la misma importancia. Por eso en los equipos de QA se usan dos conceptos fundamentales.

### 4.1 Prioridad

La **prioridad** indica la **urgencia** con la que una funcionalidad o un defecto debe atenderse, **desde el punto de vista del negocio**.

| Nivel | Descripción |
|---|---|
| **Alta** | Debe resolverse lo antes posible porque afecta funciones críticas del sistema |
| **Media** | Puede corregirse en una próxima versión sin afectar gravemente al negocio |
| **Baja** | La corrección puede posponerse porque su impacto es menor |

| Prioridad | Situación |
|---|---|
| Alta | El usuario no puede iniciar sesión |
| Alta | La recuperación de contraseña no funciona |
| Baja | Un botón tiene un color incorrecto |
| Baja | Un mensaje contiene un error ortográfico |

### 4.2 Severidad

La **severidad** representa el **grado de impacto técnico o funcional** que tiene un defecto sobre la aplicación.

| Nivel | Descripción |
|---|---|
| **Crítica** | El sistema deja de funcionar o una funcionalidad principal es inutilizable |
| **Alta** | Una funcionalidad importante presenta errores, pero existen alternativas |
| **Media** | El defecto afecta parcialmente el funcionamiento |
| **Baja** | El problema es visual o tiene poco impacto en la operación |

| Severidad | Situación |
|---|---|
| Crítica | La aplicación se cierra inesperadamente |
| Crítica | No se pueden realizar pagos |
| Alta | El filtro de búsqueda no devuelve todos los resultados |
| Baja | Un texto aparece cortado |
| Baja | Un logo está desalineado |

📚 *TT C4* · Desarrollo completo (escalas de IFTS, combinaciones y casos límite como "severidad baja y prioridad alta") en [Gestión de defectos](12-gestion-de-defectos.md).

### 4.3 Priorización de casos de prueba (FL-5.1.5)

> 📌 **Ampliación.** Cuando no hay tiempo para ejecutar todo (casi siempre), hay que decidir **el orden**. El CTFL describe tres estrategias:
>
> | Estrategia | Criterio | Ejemplo |
> |---|---|---|
> | **Basada en el riesgo** | Primero los casos que cubren los **riesgos más altos** (probabilidad × impacto) | Pagos antes que el cambio de foto de perfil |
> | **Basada en la cobertura** | Primero los casos que logran **mayor cobertura** (por ejemplo, de sentencias o de requisitos). Variante: **cobertura adicional**, que elige primero el caso de mayor cobertura y luego, en cada paso, el que más cobertura **nueva** agrega | El flujo de compra completo antes que la validación de un campo aislado |
> | **Basada en los requisitos** | Primero los casos de los **requisitos más prioritarios** para los implicados | Las historias marcadas como "imprescindibles" por el PO |
>
> **Restricción importante:** si un caso de alta prioridad **depende** de uno de prioridad más baja (por ejemplo, para pagar hay que crear antes un carrito), el de menor prioridad **se ejecuta primero**. También influyen la disponibilidad de recursos (un entorno, un dispositivo) y la eficiencia (ejecutar juntos los casos que comparten preparación).
>
> **Ejemplo de ejercicio tipo examen (K3).** Casos con prioridad (1 = más alta) y dependencias:
>
> | Caso | Prioridad | Depende de |
> |---|---|---|
> | TC1 Crear cuenta | 3 | — |
> | TC2 Iniciar sesión | 2 | TC1 |
> | TC3 Pagar | 1 | TC2 |
> | TC4 Cambiar foto | 4 | TC2 |
>
> Orden de ejecución: **TC1 → TC2 → TC3 → TC4**. TC3 es el más prioritario, pero necesita TC2, que a su vez necesita TC1. Una vez ejecutado TC3, queda TC4.

Ver gestión del riesgo en [Gestión de pruebas](11-gestion-de-pruebas.md).

---

## 5. De los criterios de aceptación al caso de prueba

Acá ocurre la conexión lógica entre el **análisis de requisitos** ([Requisitos e historias](06-requisitos-e-historias-de-usuario.md)) y el **diseño de la prueba**. El proceso es directo y estructurado.

> 📌 **La regla de oro:** por cada criterio de aceptación (AC), creá **como mínimo un caso de prueba**. Si el criterio tiene mucha lógica de negocio o es complejo, va a requerir **varios casos** para cubrir todos los escenarios (caminos felices, alternativos y de error).

**Ejemplo de traducción paso a paso.**

**Historia de usuario:** "Como comprador del e-commerce, quiero añadir un producto al carrito para poder comprarlo más tarde."

**Criterio de aceptación (AC-1):**
- **Dado** que estoy en la página de catálogo y mi carrito está completamente vacío,
- **Cuando** hago clic en el botón "Añadir al carrito" de un producto específico,
- **Entonces** el contador del ícono del carrito (arriba a la derecha) se incrementa en 1 y el texto del botón del producto pasa a "Eliminar del carrito".

**Caso de prueba formal:**

| Campo | Valor |
|---|---|
| **ID** | TC-CART-001 |
| **Título** | Verificar la actualización del contador del carrito y el cambio de estado del botón al añadir el primer producto |
| **Precondiciones** | 1. El usuario inició sesión y tiene una cuenta activa. 2. Está en la pantalla de catálogo (`/productos.html`). 3. El carrito está en cero (el ícono no muestra ningún número) |
| **Pasos** | 1. Localizar el producto "Mochila técnica talento". 2. Hacer clic en el botón "Añadir al carrito" de ese producto |
| **Resultado esperado** | 1. El número "1" aparece sobre el ícono del carrito en la esquina superior derecha. 2. El texto del botón cambia de "Añadir al carrito" a "Eliminar del carrito" |

Así se traduce una necesidad de negocio en un guion de prueba **exacto y repetible**.

📚 *TT C4*

> 📌 **Ampliación — un AC, varios casos.** El mismo AC-1, aplicando técnicas de [Caja negra](07-tecnicas-caja-negra.md), genera más casos:
>
> | ID | Título | Técnica |
> |---|---|---|
> | TC-CART-001 | Añadir el primer producto con carrito vacío | Camino feliz del AC |
> | TC-CART-002 | Añadir un segundo producto distinto (el contador pasa de 1 a 2) | Transición de estado |
> | TC-CART-003 | Hacer clic en "Eliminar del carrito" (el contador vuelve a 0 y el botón a "Añadir") | Transición inversa |
> | TC-CART-004 | Añadir un producto sin stock (el botón está deshabilitado o muestra "Sin stock") | Partición inválida |
> | TC-CART-005 | Recargar la página después de añadir (el contador se mantiene) | Predicción de errores |
> | TC-CART-006 | Añadir sin sesión iniciada (¿se permite? ¿se conserva al iniciar sesión?) | Pregunta para el PO |
>
> Y la **trazabilidad** queda así:
>
> | Historia | AC | Casos | Estado |
> |---|---|---|---|
> | HU-CART | AC-1 | TC-CART-001 a 005 | 4 PASSED · 1 FAILED (defecto QA-310) |
> | HU-CART | (sin AC) | TC-CART-006 | Bloqueado por definición |

---

## 6. *Test sets*: organizar las listas de verificación

A medida que el proyecto crece, es normal acumular **cientos o miles** de casos. Ejecutarlos todos cada vez que un programador hace un cambio pequeño sería una pérdida de tiempo. Por eso los casos se agrupan en **test sets** (conjuntos de pruebas).

**La analogía de la música:**

- Un **caso de prueba** individual es una **canción**.
- Un **test set** es una **playlist**.

No escuchás toda la biblioteca de tu celular mezclada: armás playlists para cada momento ("Para entrenar", "Para relajarse", "Clásicos del rock"). En la prueba creamos test sets para distintos propósitos y momentos del ciclo:

1. **Test set por funcionalidad.** La agrupación más básica: todas las pruebas de una misma característica.
   *Ejemplo:* la playlist "Módulo de Login" (TC-LOGIN-001, TC-LOGIN-002, TC-LOGIN-003...).
2. **Test set de regresión** (*regression suite*). La playlist **más grande e importante**: una selección de las pruebas **más críticas** de todo el sistema. Se ejecuta cada vez que hay un cambio en el código, para asegurar que lo nuevo no haya **roto ("hecho retroceder")** cosas esenciales que antes andaban (ver [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 6.2).
3. **Test set de humo** (*smoke test*). Una playlist **súper corta** (generalmente entre **5 y 10 casos** fundamentales) que verifica que las funciones vitales "enciendan". Responde rápido: *"¿La aplicación está lo suficientemente estable para que QA empiece a probarla a fondo?"*. Se corre apenas desarrollo entrega una versión en el entorno de pruebas; **si falla, se rechaza la entrega de inmediato** y no se pierde tiempo.

📚 *TT C4*

> 📌 **Ampliación — otros conjuntos habituales.**
> - **Sanity** (prueba de cordura): conjunto acotado y profundo sobre el **área recién cambiada o corregida**, después de pasar el humo. En la industria los términos *smoke* y *sanity* a veces se usan como sinónimos; lo importante es acordar qué significa cada uno en el equipo.
> - **Por sprint o por versión:** los casos de las historias del sprint actual.
> - **Por tipo o plataforma:** "Compatibilidad Safari iOS", "Accesibilidad", "API".
> - **Por prioridad:** "P1 críticos" para cuando el tiempo es escaso.
> - En herramientas como Zephyr, los conjuntos se organizan como **ciclos de prueba** (*test cycles*) o **planes de prueba**, que agrupan casos para una ejecución concreta (ver [Jira y Zephyr](13-jira-y-zephyr.md)).

---

## 7. Preguntas para reflexionar (con respuestas sugeridas)

**1. Si descubrís que un botón tiene un tono de azul distinto al del diseño original, ¿su prioridad de negocio y su severidad técnica deberían ser altas o bajas?** *(TT C4)*

> En general, **ambas bajas**: no afecta el funcionamiento (severidad baja) y puede esperar (prioridad baja). **Excepción:** si es el botón principal de una campaña de marca o el color incumple una norma de accesibilidad (contraste), la **prioridad** podría subir aunque la severidad siga siendo baja. Ver casos límite en [Gestión de defectos](12-gestion-de-defectos.md).

**2. ¿En qué campo detallás el estado exacto del sistema y la pantalla antes del primer clic?** *(TT C4)*

> En las **Precondiciones**.

**3. Cuando desarrollo sube una versión nueva, ¿qué conjunto rápido de pruebas ejecutás para verificar que el sistema "enciende" y es estable antes de probar a fondo?** *(TT C4)*

> El **test set de humo** (*smoke test*).

---

## 8. Ejercicio práctico: el primer caso de prueba formal del registro

> **Origen:** TT Clase 4. Se conserva el enunciado técnico.

**Objetivo:** aplicar la estructura profesional de un caso de prueba para documentar de forma precisa e inequívoca la validación de un criterio de aceptación.

**Criterio de aceptación base:**

> **Dado** que el postulante está en el formulario de registro y completó sus datos obligatorios con información válida, **cuando** hace clic en el botón "Registrarse", **entonces** el sistema crea la cuenta con éxito y lo redirige automáticamente a la pantalla de inicio de sesión (`login.html`).

(La especificación completa de los campos está en la ficha de TL-01, [Requisitos e historias](06-requisitos-e-historias-de-usuario.md), sección 12.1.)

**Tarea:** escribí el caso de prueba formal del **camino feliz** con:

- **ID** (con el prefijo correcto para el módulo de registro).
- **Título** (breve, imperativo y específico).
- **Precondiciones** (¿en qué pantalla está el probador? ¿qué pasa con el email que va a inventar?).
- **Pasos de ejecución** (secuencia numerada; acciones como "Ingresar el texto...", "Hacer clic en...").
- **Resultado esperado** (cambios medibles y visibles en pantalla, URL final y mensajes).

**Se espera** que cada paso sea una acción única y clara, que el resultado esperado sea específico y objetivo (sin "anda todo bien"), y que alguien que nunca vio la plataforma pueda ejecutar la prueba completa.

### Resolución modelo

| Campo | Valor |
|---|---|
| **ID** | TC-REG-001 |
| **Título** | Verificar el registro exitoso de un postulante nuevo con datos obligatorios válidos y la redirección a la pantalla de ingreso |
| **Historia / AC** | TL-01 / AC-1 (registro exitoso) |
| **Prioridad** | Alta |
| **Precondiciones** | 1. El portal de pruebas está disponible en `https://talento-lab-test-web.netlify.app`. 2. El probador no tiene una sesión iniciada en el navegador. 3. El email `qa.registro+001@ejemplo.com` **no** está registrado (si ya existe, usar el siguiente número libre: `+002`, `+003`...). 4. El archivo `cv_valido.pdf` (PDF de 2 MB) está disponible en el equipo. 5. El probador está en el formulario de registro (`/register`) |
| **Datos de prueba** | Nombre: `Ana` · Apellido: `Pérez` · Email: `qa.registro+001@ejemplo.com` · Contraseña: `Segura2026` · CV: `cv_valido.pdf` (2 MB) · Términos: marcada |
| **Pasos** | 1. Ingresar el texto `Ana` en el campo "Nombre". 2. Ingresar el texto `Pérez` en el campo "Apellido". 3. Ingresar el texto `qa.registro+001@ejemplo.com` en el campo "Email". 4. Ingresar el texto `Segura2026` en el campo "Contraseña". 5. Adjuntar el archivo `cv_valido.pdf` en el campo del CV. 6. Marcar la casilla de aceptación de los términos y condiciones. 7. Hacer clic en el botón "Registrarse" |
| **Resultado esperado** | 1. Después del paso 4, el borde del campo "Contraseña" indica que es válida y no se muestra ningún mensaje de ayuda. 2. Después del paso 5, el archivo queda cargado sin mensajes de error. 3. Después del paso 7, el navegador redirige automáticamente a la pantalla de inicio de sesión (`login.html`). 4. No se muestra ningún mensaje de error |
| **Postcondiciones** | Existe una cuenta activa para `qa.registro+001@ejemplo.com`; el email queda marcado como "usado" en la planilla de datos de prueba |

**Decisiones explicadas:**

- **Prefijo `TC-REG`:** identifica el módulo de registro; `001` porque es el primer caso.
- **Email con `+001`:** muchos servicios de correo ignoran lo que va después del `+`, así que todos llegan a la misma casilla de prueba, pero para el sistema son emails distintos. Así la precondición "el email no está registrado" se cumple fácilmente en cada ejecución.
- **Todos los campos obligatorios** de la especificación (nombre, apellido, email, contraseña, CV y términos) tienen un dato explícito: si faltara uno, un fallo no diría si lo causó el dato omitido o el sistema. Y cada campo se nombra **exactamente como aparece en pantalla**.
- **Contraseña `Segura2026`:** 10 caracteres, con mayúscula, minúscula y número; es decir, en el centro de la partición válida, lejos de las fronteras (las fronteras se prueban en otros casos).
- **Resultado esperado con 4 verificaciones observables:** estado del campo, archivo cargado, URL exacta y ausencia de errores. Ninguna es subjetiva. (Si el diseño aprobado incluyera un mensaje de confirmación, se agregaría con su texto literal.)
- **Sin validar en la base de datos:** es un caso de caja negra. Si se quisiera verificar que la contraseña se guarda cifrada, sería otro caso (caja gris).

---

## 9. Resumen

- Un **caso de prueba** es la checklist del piloto: pasos precisos, precondiciones y resultados esperados para verificar un requisito. Da **repetibilidad, cobertura, trazabilidad, eficiencia** y **conocimiento documentado**.
- **Campos:** ID único, título específico, prioridad, precondiciones, pasos atómicos con datos exactos, resultado esperado observable; al ejecutar, estado (PASSED, FAILED, BLOCKED) y resultado real (solo si falla).
- **Prioridad** (urgencia de negocio) ≠ **severidad** (impacto técnico, atributo del defecto).
- **Regla de oro:** al menos un caso por criterio de aceptación; varios si es complejo.
- **Test sets:** por funcionalidad, **regresión** (críticos, en cada cambio) y **humo** (5 a 10 casos vitales; si falla, se rechaza la entrega).
- **Priorización (CTFL, K3):** por riesgo, por cobertura o por requisitos, respetando dependencias.

---

📚 **Fuentes de este archivo:** Talento Tech — Clase 4 (completa: checklist del piloto, qué es un caso, estructura, prioridad y severidad, de los AC al caso, test sets, preguntas, ejercicio) · IFTS 29 — Semana 2 (sección 8.2 Definición de casos de prueba) · IFTS 29 — Semana 3 (sección 4.4 Casos de prueba de caja blanca) · ISTQB CTFL v4.0 Programa de Estudio (ES) / v4.0.1, secciones 1.4.3, 1.4.4 y 5.1.5
