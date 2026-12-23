# Técnicas de prueba basadas en la experiencia

> **Capítulo CTFL:** 4.4 — Técnicas de prueba basadas en la experiencia (FL-4.4.1 a FL-4.4.3)
> **Fuentes:** IFTS 29 Semana 2 (sección 11: adivinación de defectos) · Talento Tech Clase 4 y Clase 16 (menciones a la prueba exploratoria) · Programa de estudio CTFL v4.0 (ES) / v4.0.1
> **Convenciones:** ver [Índice y guía](00-indice-y-guia.md). 📌 = ampliación · 🔄 = actualización · ⚠️ = fuera del CTFL
>
> **Nota:** las cursadas tratan este tema de forma breve (IFTS solo desarrolla la adivinación de defectos; Talento Tech menciona la prueba exploratoria como técnica "más libre" y como tarea donde el humano sigue siendo insustituible frente a la automatización). La mayor parte de este archivo es **ampliación** para cubrir el capítulo 4.4 del CTFL.

---

## Objetivos de aprendizaje de esta unidad

**De las cursadas**

- Conocer la técnica de adivinación de defectos y aplicarla para complementar las técnicas formales. *(IFTS S2)*

**Del CTFL v4.0.1 cubiertos aquí**

| Código | Nivel | Objetivo |
|---|---|---|
| FL-4.4.1 | K2 | Explicar la predicción de errores |
| FL-4.4.2 | K2 | Explicar la prueba exploratoria |
| FL-4.4.3 | K2 | Explicar la prueba basada en listas de comprobación |

---

## 1. ¿Qué son las técnicas basadas en la experiencia?

> 📌 **Ampliación.** Son técnicas que aprovechan el **conocimiento y la experiencia** de los probadores: sobre el uso del software y su entorno, sobre los tipos de defectos más probables, y sobre fallas de productos o versiones anteriores. El CTFL incluye tres:
>
> | Técnica | Idea central |
> |---|---|
> | **Predicción de errores** | Anticipar qué errores, defectos y fallos son probables y diseñar pruebas para provocarlos |
> | **Prueba exploratoria** | Diseñar, ejecutar y evaluar **en simultáneo**, aprendiendo del objeto de prueba mientras se lo prueba |
> | **Prueba basada en listas de comprobación** | Diseñar, implementar y ejecutar pruebas que cubran las condiciones de una lista |
>
> **Por qué son importantes:** detectan defectos que las técnicas sistemáticas (caja negra y blanca) pueden pasar por alto, porque esas técnicas se limitan a lo que está en la especificación o en el código. Son **complementarias**, no un reemplazo.
>
> **Limitación:** su cobertura es **difícil de medir** y su eficacia **depende mucho de la habilidad** del probador.

---

## 2. Predicción de errores (adivinación de defectos)

> Términos: **predicción de errores** (CTFL) · **adivinación de defectos**, **adivinación de errores** (material IFTS) · *error guessing*.

### 2.1 El "talento natural" que es en realidad una técnica

A veces parece que una persona está **naturalmente dotada** para probar software: sin usar ninguna metodología en particular, encuentra errores. Una explicación es que esa persona está usando, **de manera inconsciente**, una técnica llamada **adivinación de defectos**.

Dado un programa, las personas pueden **conjeturar ciertos tipos de errores probables** y diseñar casos para encontrarlos. Estas conjeturas surgen de la **intuición** o, más a menudo, de la **experiencia**.

Es difícil dar un procedimiento, porque es mayormente intuitiva y *ad hoc*. **La idea básica es enumerar todos los errores posibles o las situaciones propensas a errores, y luego escribir casos de prueba basados en esa lista.**

**Ejemplos de situaciones propensas a errores** *(IFTS S2)*:

- **El valor 0** en las entradas suele provocar errores. Conviene escribir casos donde ciertas entradas valgan 0 y ciertas salidas den 0.
- **Listas vacías o de un solo elemento:** cuando una entrada o salida es una lista (por ejemplo, la lista donde se busca), muchos errores aparecen cuando está **vacía** o tiene **un solo elemento**.
- **Suposiciones del desarrollador:** identificar casos asociados a lo que los desarrolladores podrían **asumir** al leer la especificación, especialmente **factores u omisiones**, ya sea por error o porque quien la escribió los consideró "obvios".

📚 *IFTS S2*

### 2.2 Aplicación: el programa MTEST

El material IFTS aplica la técnica al programa **MTEST**, un ejemplo clásico del libro de Myers.

> **Contexto:** MTEST **corrige exámenes de opción múltiple** a partir de un archivo de texto con un título, los registros de respuestas correctas (terminados en "2", con la cantidad de preguntas) y los registros de respuestas de cada estudiante (terminados en "3", con su legajo); produce informes ordenados por legajo y por nota, estadísticas (media, mediana y desviación estándar) y el porcentaje de aciertos por pregunta. La especificación completa y los **39 casos de valores límite** de la cátedra están en [Caja negra](07-tecnicas-caja-negra.md), sección 3.7.

Preguntas de adivinación de defectos que **no surgieron** con el análisis de valores límite:

1. ¿El programa acepta una **respuesta en blanco** de un estudiante?
2. ¿Qué pasa si hay un registro de tipo **"2"** (preguntas) **mezclado** entre los registros de tipo **"3"** (estudiantes)?
3. ¿Qué pasa si **dos estudiantes tienen el mismo legajo**?
4. La **mediana** se calcula distinto según si hay una cantidad **par o impar** de valores: probar ambos casos para verificar el cálculo.
5. ¿Qué pasa si el campo **"número de preguntas" está vacío**?
6. ¿Qué pasa si en el campo **"tipo"** (que debería ser 2 o 3) aparece **otro número**?

📚 *IFTS S2*

> 📌 **Qué enseñan estas preguntas:** cada una apunta a una **categoría típica** de defecto: valores vacíos (1, 5), datos fuera de orden (2), duplicados (3), reglas de cálculo con casos especiales (4) y valores fuera del dominio (6). Esa clasificación es la base de las listas de la sección 2.3.

### 2.3 La predicción de errores según el CTFL (FL-4.4.1)

> 📌 **Ampliación.** La predicción de errores se basa en el conocimiento del probador sobre:
> - **cómo funcionó la aplicación** en el pasado;
> - **los tipos de errores** que suelen cometer los desarrolladores y los tipos de defectos que resultan de ellos;
> - **los tipos de fallos** ocurridos en otras aplicaciones similares.
>
> Los errores, defectos y fallos pueden relacionarse con: **entradas** (una entrada válida no aceptada, parámetros erróneos o faltantes), **salidas** (formato o resultado incorrectos), **lógica** (casos faltantes, operador equivocado), **cálculos** (operando o cálculo incorrecto), **interfaces** (parámetros que no coinciden, tipos incompatibles) y **datos** (inicialización incorrecta, tipo de dato equivocado).
>
> **Ataques a defectos** (*fault attacks*): una forma metódica de aplicar la técnica. El probador **crea o consigue una lista** de posibles errores, defectos y fallos, y **diseña pruebas** para identificar los defectos asociados, exponerlos o provocar los fallos. Las listas pueden construirse con la experiencia propia, datos de defectos y fallos anteriores, o el conocimiento general de **por qué falla el software**.

### 2.4 Lista de partida para ataques a defectos

> 📌 **Ampliación — lista práctica (aplicaciones web y móviles).**
>
> | Categoría | Qué intentar |
> |---|---|
> | **Valores vacíos y nulos** | Campos vacíos; solo espacios; listas vacías; archivos de 0 bytes |
> | **Cero y signos** | 0, negativos, −0; cantidades y montos en 0 |
> | **Longitudes extremas** | 1 carácter; el máximo; el máximo + 1; textos de miles de caracteres |
> | **Caracteres especiales** | Tildes y ñ (`Núñez`), apóstrofes (`O'Brien`), comillas, emojis, caracteres de otros alfabetos, espacios al inicio o al final |
> | **Formatos** | Fechas inválidas (31/02), formatos de otra región (MM/DD), decimales con coma o punto |
> | **Duplicados** | Registrar dos veces el mismo email; doble clic en "Pagar" o "Enviar" |
> | **Orden y concurrencia** | Dos pestañas editando lo mismo; dos usuarios reservando el último asiento |
> | **Interrupciones** | Recargar a mitad de un proceso; botón "Atrás" después de pagar; cortar la red; sesión vencida en medio de un formulario |
> | **Navegación directa** | Pegar la URL de un paso intermedio; modificar IDs en la URL (`/pedido/123` → `/pedido/124`) |
> | **Seguridad básica** | `<script>` en campos de texto (XSS); `' OR '1'='1` (inyección SQL); subir un archivo con doble extensión |
> | **Archivos** | Formato no permitido; renombrado (`.exe` → `.pdf`); tamaño en el límite; archivo dañado |
> | **Tiempo** | Fin de mes, año bisiesto, cambio de zona horaria, medianoche |
> | **Entorno** | Otro navegador, modo oscuro, zoom al 200%, pantalla chica, conexión lenta |

---

## 3. Prueba exploratoria

### 3.1 Qué es (FL-4.4.2)

> 📌 **Ampliación.** En la **prueba exploratoria** (*exploratory testing*), las pruebas se **diseñan, ejecutan y evalúan simultáneamente** mientras el probador **aprende** sobre el objeto de prueba. Sirve para:
> - aprender más sobre el objeto de prueba;
> - explorarlo más a fondo con pruebas focalizadas;
> - crear pruebas para áreas **no probadas**.
>
> **No es improvisar.** El principio 7 de Myers advertía contra los "casos de prueba improvisados" sin registro (ver [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 11). La prueba exploratoria profesional tiene **estructura**:
>
> - **Prueba exploratoria basada en sesiones** (*session-based*): el trabajo se organiza en **sesiones de tiempo acotado** (por lo general entre 60 y 120 minutos).
> - Cada sesión tiene un **contrato de prueba** (*test charter*) con los **objetivos** de la sesión.
> - Al terminar, hay una **conversación de cierre** (*debriefing*) entre el probador y los implicados interesados en los resultados.
> - Se registran **notas de sesión**: qué se probó, qué se encontró, qué preguntas surgieron, qué quedó pendiente.
> - Se pueden medir: tiempo dedicado a configurar, a probar y a investigar problemas; cantidad de defectos; cobertura de las áreas del contrato.
>
> **Cuándo es más útil:**
> - hay **pocas especificaciones** o son inadecuadas;
> - hay **mucha presión de tiempo**;
> - para **complementar** técnicas formales;
> - para **conocer** rápidamente un sistema nuevo;
> - en contextos **ágiles**, para dar retroalimentación rápida en cada incremento.
>
> **Es más eficaz cuando el probador tiene experiencia, conocimiento del dominio y habilidades** como curiosidad, creatividad y pensamiento analítico (ver [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 13). Puede **incorporar otras técnicas** durante la sesión (por ejemplo, partición de equivalencia sobre un campo que resultó interesante).

### 3.2 El contrato de prueba (*charter*)

> 📌 **Ampliación.** Un formato muy difundido (Elisabeth Hendrickson, *Explore It!*) es:
>
> > **Explorar** &lt;área u objetivo>
> > **con** &lt;recursos, herramientas, datos, técnicas>
> > **para descubrir** &lt;tipo de información o riesgo>
>
> Ejemplos:
> - *Explorar el carrito de compras con productos de stock limitado y dos pestañas abiertas para descubrir problemas de concurrencia en el stock.*
> - *Explorar el formulario de registro con datos de nombres internacionales para descubrir problemas de codificación y validación.*
> - *Explorar la app móvil con conexión intermitente (modo avión durante el pago) para descubrir pérdidas de datos o cobros duplicados.*

### 3.3 Heurísticas para explorar ⚠️

> 📌 **Ampliación (industria, fuera del CTFL).**
> - **Recorridos** (*tours*, James Whittaker): recorrer el sistema con un enfoque, como un turista: el *tour* del "dinero" (las funciones por las que pagan los clientes), el de los "puntos de referencia" (saltar entre funciones principales en distinto orden), el de "fin de semana en el barrio malo" (las zonas con más defectos históricos), el "del saboteador" (cortar recursos: red, disco, permisos).
> - **SFDIPOT** (James Bach), para pensar qué explorar: **S**tructure (estructura), **F**unction (función), **D**ata (datos), **I**nterfaces, **P**latform (plataforma), **O**perations (cómo se usa) y **T**ime (tiempo).
> - **Variar lo obvio:** si el camino feliz es A → B → C, probar A → C, B → A, C → B → A, A → A.
> - **Seguir las anomalías:** si algo "se ve raro" (un parpadeo, un mensaje distinto), investigar en esa dirección: los defectos se agrupan (principio 4).

### 3.4 Plantilla de notas de sesión

> 📌 **Ampliación.**
>
> ```text
> CONTRATO: Explorar ... con ... para descubrir ...
> PROBADOR: ...            FECHA: ...         DURACIÓN: 60 min
> ENTORNO: QA · build 2.5.1-342 · Chrome 13x · Windows 11
>
> DISTRIBUCIÓN DEL TIEMPO: configuración 10% · prueba 70% · investigación de defectos 20%
>
> QUÉ PROBÉ (notas cronológicas):
>  - ...
> DEFECTOS ENCONTRADOS: (ID del ticket y título)
>  - ...
> PREGUNTAS / DUDAS PARA EL EQUIPO:
>  - ...
> RIESGOS O ÁREAS PARA UNA PRÓXIMA SESIÓN:
>  - ...
> ```

### 3.5 Lo que dicen las cursadas

- Talento Tech presenta los **casos de prueba formales** como indispensables y anticipa que existen técnicas "más libres" como la prueba exploratoria *(TT C4)*.
- Al hablar de automatización, señala que lo que **queda para el humano** son, entre otras, **las pruebas exploratorias y las de usabilidad** *(TT C16)*, y menciona la prueba exploratoria y funcional entre las habilidades a desarrollar.
- IFTS observa, al hablar de reportes, que algunos defectos difíciles de reproducir **aparecen más en instancias de pruebas exploratorias** que con casos de prueba *(IFTS S4)*; ver [Gestión de defectos](12-gestion-de-defectos.md).

📚 *TT C4 · TT C16 · IFTS S4*

---

## 4. Prueba basada en listas de comprobación (FL-4.4.3)

> 📌 **Ampliación.** En la **prueba basada en listas de comprobación** (*checklist-based testing*), el probador diseña, implementa y ejecuta pruebas para cubrir las **condiciones de prueba de una lista**.
>
> - Las listas pueden basarse en la **experiencia**, en el conocimiento de **qué es importante para el usuario** o en entender **por qué y cómo falla el software**.
> - **No deben incluir** ítems que se verifiquen **automáticamente**, ítems que funcionen mejor como **criterios de entrada o salida**, ni ítems **demasiado generales**.
> - Los ítems suelen formularse como **preguntas**, y cada uno debe poder verificarse **por separado y directamente**.
> - Pueden referirse a requisitos, propiedades de la interfaz, características de calidad u otras condiciones.
> - **Hay que actualizarlas** según el análisis de defectos: con el tiempo, los desarrolladores aprenden a evitar los errores de la lista y esta **pierde eficacia** (principio 5: las pruebas se desgastan). También hay que agregar ítems para defectos de alta severidad descubiertos recientemente.
> - **Sin casos detallados**, la lista aporta guía y consistencia. Si es de alto nivel, habrá **variabilidad** en la ejecución: mayor cobertura posible, pero menor repetibilidad.
>
> **Relación con las cursadas:** el **checklist de errores de Myers** que usa IFTS para las inspecciones ([Pruebas estáticas](05-pruebas-estaticas.md), sección 5) es una lista de comprobación aplicada a **prueba estática**. También es muy común usar listas en prueba dinámica, por ejemplo para **accesibilidad**, **formularios** o **compatibilidad**.
>
> **Ejemplo — lista para cualquier formulario web:**
>
> - [ ] ¿Cada campo obligatorio muestra un error claro si se deja vacío?
> - [ ] ¿Los mensajes de error aparecen junto al campo correspondiente?
> - [ ] ¿Se conservan los datos cargados si el envío falla?
> - [ ] ¿Se puede completar y enviar solo con el teclado (Tab, Enter)?
> - [ ] ¿Cada campo tiene una etiqueta visible y asociada (lectores de pantalla)?
> - [ ] ¿El botón de envío evita el doble envío (se deshabilita o muestra "procesando")?
> - [ ] ¿Las validaciones del navegador se repiten en el servidor?
> - [ ] ¿Se respetan los límites de longitud en la interfaz y en el servidor?
> - [ ] ¿Funciona con autocompletar del navegador y con "pegar"?
> - [ ] ¿Se ve correctamente en celular (teclado numérico para campos numéricos, sin desbordes)?

---

## 5. ¿Cuándo usar cada técnica?

> 📌 **Ampliación.**
>
> | Situación | Técnica sugerida |
> |---|---|
> | Requisitos claros con reglas precisas | Caja negra sistemática (EP, BVA, tablas, estados) |
> | Requisitos pobres o inexistentes, poco tiempo | **Exploratoria** basada en sesiones |
> | Sistema conocido, con historial de defectos | **Predicción de errores** / ataques a defectos |
> | Necesidad de consistencia entre probadores o regulaciones | **Listas de comprobación** |
> | Nueva funcionalidad en un *sprint* | Casos derivados de los AC **+** una sesión exploratoria corta |
> | Regresión | Casos formales (idealmente automatizados) **+** exploración de las áreas cambiadas |
>
> La estrategia de IFTS lo resume ([Caja negra](07-tecnicas-caja-negra.md), sección 7): valores frontera + clases de equivalencia + **predicción de errores para agregar casos de sentido común** + caja blanca.

---

## 6. Ejercicio práctico: sesión exploratoria sobre la carga de CV

> **Origen:** 📌 ejercicio agregado.

**Contexto:** la plataforma de empleo permite que un postulante cargue su CV desde "Mi perfil". La historia dice: *"Como postulante, quiero subir mi CV en PDF (máximo 5 MB) para que las empresas puedan verlo"*. No hay más especificación.

**Consignas:**

1. Escribí un **contrato de prueba** (*charter*) para una sesión de 60 minutos.
2. Armá una lista de **al menos 8 ataques** (predicción de errores) para la sesión.
3. Redactá un ejemplo de **notas de sesión** con al menos un defecto y dos preguntas para el equipo.

### Resolución modelo

**1. Contrato**

> **Explorar** la carga de CV desde "Mi perfil"
> **con** archivos de distintos formatos, tamaños y nombres, y con interrupciones de red
> **para descubrir** problemas de validación, almacenamiento y visualización del CV.

**2. Ataques (predicción de errores)**

| # | Ataque | Qué podría fallar |
|---|---|---|
| 1 | PDF de 0 bytes | Se acepta un archivo vacío |
| 2 | PDF de exactamente 5,00 MB y de 5,01 MB | Frontera mal implementada (MB = 1.000.000 vs. 1.048.576 bytes) |
| 3 | Archivo `cv.docx` y `cv.exe` renombrado a `cv.pdf` | Se valida solo la extensión, no el contenido |
| 4 | Nombre con tildes, ñ y espacios: `CV Núñez Peña.pdf` | Problemas de codificación al guardar o descargar |
| 5 | Nombre muy largo (250 caracteres) | Error del servidor o truncamiento |
| 6 | PDF protegido con contraseña o dañado | La vista previa rompe la página |
| 7 | Subir un CV nuevo cuando ya existe uno | ¿Reemplaza? ¿Duplica? ¿Las empresas ven el viejo? |
| 8 | Cortar la red durante la carga | Archivo a medias guardado como válido; sin mensaje de error |
| 9 | Doble clic en "Subir" | Se guardan dos copias |
| 10 | Copiar la URL del CV y abrirla sin sesión | El CV es accesible públicamente (privacidad) |

**3. Notas de sesión (ejemplo)**

```text
CONTRATO: Explorar la carga de CV desde "Mi perfil" con archivos de distintos
formatos, tamaños y nombres, y con interrupciones de red, para descubrir problemas
de validación, almacenamiento y visualización.
PROBADOR: QA Trainee  FECHA: 23/11/2026     DURACIÓN: 60 min
ENTORNO: QA · build 1.8.0-112 · Chrome 13x · Windows 11

DISTRIBUCIÓN DEL TIEMPO: configuración 10% · prueba 65% · investigación 25%

QUÉ PROBÉ:
 - PDF válido de 1 MB: OK, se ve en la vista previa.
 - PDF de 5,00 MB (5.242.880 bytes): rechazado con "supera 5 MB". Ver defecto 1.
 - PDF de 4,9 MB: OK.
 - cv.exe renombrado a .pdf: rechazado ("formato inválido"). OK.
 - "CV Núñez Peña.pdf": se sube, pero al descargar el nombre llega como "CV N__ez Pe_a.pdf".
 - Corte de red al 50%: aparece "subida completa" y el perfil muestra un PDF que no abre. Ver defecto 2.
 - URL del CV sin sesión: devuelve 403. OK.

DEFECTOS:
 - QA-231 El límite de 5 MB rechaza un archivo de exactamente 5 MB (5.242.880 bytes).
 - QA-232 Si se corta la conexión durante la carga, se informa éxito y queda un PDF dañado.
 - QA-233 Los nombres de archivo con tildes y ñ se descargan con caracteres reemplazados.

PREGUNTAS PARA EL EQUIPO:
 - ¿5 MB son 5.000.000 o 5.242.880 bytes? La historia no lo dice (afecta a QA-231).
 - Al subir un segundo CV, se reemplaza el anterior sin aviso. ¿Es lo esperado?
   ¿Las empresas que ya descargaron el anterior deberían enterarse?

PENDIENTE PARA OTRA SESIÓN:
 - Probar en la app móvil (selector de archivos de Android/iOS).
 - Probar con PDF protegido con contraseña y PDF dañado.
```

**Por qué es un buen resultado:** la sesión tuvo un objetivo claro, combinó predicción de errores con valores frontera (5 MB), dejó **evidencia trazable** (defectos con ID), detectó **ambigüedades de la especificación** y dejó un plan para continuar. Los defectos se reportan con la estructura de [Gestión de defectos](12-gestion-de-defectos.md).

---

## 7. Resumen

- Las técnicas basadas en la experiencia aprovechan el conocimiento del probador y **complementan** a las sistemáticas. Su cobertura es difícil de medir y dependen de la habilidad.
- **Predicción de errores** (adivinación de defectos): enumerar errores probables (ceros, vacíos, listas de un elemento, suposiciones, duplicados, datos fuera de orden) y diseñar pruebas para cada uno. Los **ataques a defectos** la vuelven metódica.
- **Prueba exploratoria:** diseñar, ejecutar y evaluar a la vez, aprendiendo. Con **sesiones** de tiempo acotado, **contrato** (*charter*), **notas** y **cierre**. Útil con poca especificación o poco tiempo.
- **Listas de comprobación:** condiciones a cubrir formuladas como preguntas; hay que mantenerlas actualizadas porque se desgastan.

---

📚 **Fuentes de este archivo:** IFTS 29 — Semana 2 (sección 11 Adivinación de defectos, preguntas sobre MTEST) · Talento Tech — Clase 4 (mención a la prueba exploratoria) y Clase 16 (lo que queda para el humano) · IFTS 29 — Semana 4 (defectos que aparecen en pruebas exploratorias) · ISTQB CTFL v4.0 Programa de Estudio (ES) / v4.0.1, sección 4.4 · G. Myers, *The Art of Software Testing* · E. Hendrickson, *Explore It!* (2013) · J. Whittaker, *Exploratory Software Testing* (2009)
