# Técnicas de prueba de caja negra

> **Capítulo CTFL:** 4.1 — Visión general de las técnicas de prueba · 4.2 — Técnicas de prueba de caja negra (FL-4.1.1, FL-4.2.1 a FL-4.2.4)
> **Fuentes:** Talento Tech Clase 6 y Clase 7 (completas) · IFTS 29 Semana 2 (secciones 1, 2, 7 a 10 y 12) · Programa de estudio CTFL v4.0 (ES) / v4.0.1
> **Convenciones:** ver [Índice y guía](00-indice-y-guia.md). 📌 = ampliación · 🔄 = actualización · ⚠️ = fuera del CTFL

---

## Objetivos de aprendizaje de esta unidad

**De las cursadas**

- Aplicar las dos técnicas fundamentales de caja negra, particionamiento de equivalencia (EP) y análisis de valores límite (BVA), para diseñar un conjunto de pruebas eficiente, potente y justificable. *(TT C6)*
- Utilizar tablas de decisión y el modelo de transición de estados para diseñar pruebas que cubran lógicas de negocio y flujos de usuario complejos. *(TT C7)*
- Comprender la estrategia de caja negra, por qué la prueba exhaustiva es imposible, y aplicar los métodos de clases de equivalencia, valores límite, grafos causa-efecto y la combinación de métodos. *(IFTS S2)*

**Del CTFL v4.0.1 cubiertos aquí**

| Código | Nivel | Objetivo |
|---|---|---|
| FL-4.1.1 | K2 | Distinguir las técnicas de caja negra, de caja blanca y basadas en la experiencia |
| FL-4.2.1 | **K3** | Usar la partición de equivalencia para derivar casos de prueba |
| FL-4.2.2 | **K3** | Usar el análisis de valores frontera para derivar casos de prueba |
| FL-4.2.3 | **K3** | Usar la prueba de tabla de decisión para derivar casos de prueba |
| FL-4.2.4 | **K3** | Usar la prueba de transición de estado para derivar casos de prueba |

> Las cuatro técnicas de este archivo son **K3 (aplicar)**: en el examen CTFL vas a tener que **calcular** particiones, valores frontera, reglas de tablas y transiciones. Practicá con los ejercicios del final.

---

## 1. De la fuerza bruta a la estrategia quirúrgica

### 1.1 La estrategia de caja negra

La estrategia de **caja negra** ve al programa como una caja cerrada: el comportamiento interno y la estructura **no importan**. Se concentra en encontrar **las circunstancias en las que el software no se comporta según su especificación**. Los datos de entrada de los casos de prueba se derivan **únicamente de la especificación de requisitos**, sin la ventaja de conocer la estructura interna del programa.

📚 *IFTS S2* · Ver también [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 4.1

### 1.2 La prueba exhaustiva de entradas es imposible

Si quisiéramos encontrar **absolutamente todos** los errores con caja negra, tendríamos que probar con **todas las entradas posibles**, no solo las válidas.

- **Caso 1 — Un valor numérico.** Un campo numérico debería probarse con todos los valores desde 0 hasta el número más grande del lenguaje, y además con todos los inválidos: todas las letras, combinaciones de letras y de letras y números. Para un solo campo, la cantidad de casos es **casi infinita**. Y ningún programa tiene un solo campo, sino combinaciones de entradas.
- **Caso 2 — Un compilador de C++.** Habría que crear casos que representen todos los programas C++ válidos (casi infinitos) y además todos los inválidos (definitivamente infinitos), para comprobar que el compilador **no haga lo que no debe**: compilar un programa sintácticamente incorrecto (principio 6 de Myers).
- **Caso 3 — Software transaccional.** En un sistema de reservas de vuelos, las transacciones no solo dependen de las entradas actuales sino de **lo que ocurrió antes**: si un asiento ya está reservado, no puede volver a reservarse. Habría que probar todas las **secuencias** posibles de transacciones.

Conclusión: **la prueba exhaustiva es imposible** (principio 2 del ISTQB). De ahí dos implicaciones:

1. No podemos probar un software para **garantizar** que esté libre de errores (principio 1).
2. Una consideración fundamental al probar es la **económica**.

El objetivo debe ser **maximizar la cantidad de errores encontrados con una cantidad finita de casos de prueba**. Parte de esto implica hacer suposiciones razonables: en el campo que acepta un número del 1 al 10, asumir que 1, 2 y 3 tendrán el mismo resultado.

📚 *IFTS S2*

### 1.3 El ejemplo del formulario

Si tuviéramos que probar un formulario que pide la edad (de 1 a 120 años) combinada con 5 opciones de nacionalidad y 2 géneros, ya tendríamos **1.200 combinaciones** (120 × 5 × 2), sin contar los datos inválidos (como poner letras en la edad). Probar por **fuerza bruta** no es profesional: es ineficiente y, paradójicamente, te hace perder el foco de los errores importantes.

Un probador profesional **no es quien prueba más, sino quien prueba mejor**. Las técnicas de diseño de pruebas permiten pasar de la fuerza bruta a una **estrategia quirúrgica**: seleccionar un número pequeño y calculado de casos con la **mayor probabilidad de encontrar defectos**.

📚 *TT C6*

### 1.4 ¿Por qué funcionan estas técnicas?

No son trucos sacados de la galera: son **heurísticas** basadas en décadas de observación empírica. Funcionan porque **los errores humanos al programar no se distribuyen al azar**, sino que siguen **patrones predecibles**.

- **¿Por qué funciona la partición de equivalencia?** Porque los desarrolladores suelen escribir **un único bloque de código** para manejar un rango completo de valores. La lógica para aplicar un "descuento joven" de 18 a 25 años es la misma para 19 que para 24. Si funciona para una edad del rango, es muy probable que funcione para todas. **Probamos la lógica del código, no cada valor individual.**
- **¿Por qué funciona el análisis de valores frontera?** Porque los errores se concentran en los **bordes** de la lógica. Los desarrolladores cometen el clásico error **por uno** (*off-by-one*) con los operadores de comparación: escriben `edad < 18` cuando el requisito decía `edad <= 18`. Ese defecto **nunca** aparece probando con 15 o 25 años: solo con el valor exacto de la frontera, **18**.

Con estas técnicas no probamos a ciegas: apuntamos el láser a las zonas donde los defectos aman esconderse.

📚 *TT C6*

### 1.5 Categorías de técnicas (FL-4.1.1)

> 📌 **Ampliación.** El CTFL agrupa las técnicas de diseño en tres categorías:
>
> | Categoría | Se basa en | Ejemplos (CTFL) | Archivo |
> |---|---|---|---|
> | **Caja negra** (basadas en la especificación) | El **comportamiento especificado** del objeto de prueba, sin mirar su estructura interna. Los casos siguen sirviendo aunque cambie la implementación, mientras no cambie el comportamiento | Partición de equivalencia, análisis de valores frontera, tablas de decisión, transición de estado | Este archivo |
> | **Caja blanca** (basadas en la estructura) | La **estructura interna** y el procesamiento del objeto de prueba. Los casos dependen del diseño del software, por lo que solo pueden crearse después del diseño o la implementación | Prueba de sentencia, prueba de rama | [Caja blanca](08-tecnicas-caja-blanca.md) |
> | **Basadas en la experiencia** | El **conocimiento y la experiencia** de los probadores | Predicción de errores, prueba exploratoria, prueba basada en listas de comprobación | [Basadas en la experiencia](09-tecnicas-basadas-en-experiencia.md) |
>
> Todas ayudan a definir **condiciones de prueba**, **elementos de cobertura** (lo que se cuenta para medir la cobertura) y **datos de prueba**. Ninguna por sí sola es suficiente: se combinan (sección 7).

---

## 2. Partición de equivalencia (EP)

> Términos: **partición de equivalencia** (programa CTFL en español) · **particionamiento de equivalencia**, **clases de equivalencia** (industria y material IFTS) · *equivalence partitioning* (EP).

### 2.1 Probar uno para validar a todos

La EP consiste en **dividir el universo infinito de datos posibles en un número finito de particiones** (clases). Cada partición contiene datos que el sistema debería **procesar exactamente de la misma manera**. Al probar un único valor representativo de cada partición se obtiene una altísima cobertura lógica con un esfuerzo mínimo.

**Ejemplo — las entradas del cine:**

1. Tarifa de menores (hasta 12 años).
2. Tarifa general (13 a 64 años).
3. Tarifa de jubilados (65 en adelante).

Si la caja cobra bien la tarifa general a un cliente de 25 años, es casi seguro que se la cobrará bien a alguien de 40. No hace falta probar con 13, luego 14, luego 15: todos pertenecen a la misma partición.

📚 *TT C6*

### 2.2 El fundamento: dos propiedades de un buen caso de prueba

Un buen caso de prueba es uno con **alta probabilidad de encontrar un defecto**. Como la prueba exhaustiva es imposible, estamos limitados a un subconjunto pequeño de entradas: queremos elegir **el subconjunto correcto**. Un caso de prueba bien confeccionado tiene **dos propiedades**:

1. **Reduce en más de uno** la cantidad de casos que hay que confeccionar para lograr una cantidad "razonable" de pruebas. Implica que cada caso debe abarcar **tantas entradas diferentes como sea posible**, para minimizar el total.
2. **Cubre un gran conjunto de otros casos posibles**: nos dice algo sobre la presencia o ausencia de errores **más allá** de los valores específicos usados. Implica **partir el dominio** del programa en un número finito de **clases de equivalencia**, de modo que podamos suponer (aunque nunca con certeza absoluta) que probar un valor representativo de una clase equivale a probar cualquier otro de esa clase.

En consecuencia:

- si un caso de una clase **detecta** un error, todos los demás casos de esa clase deberían detectar **el mismo** error;
- si un caso **no detecta** un error, se espera que ningún otro caso de esa clase lo detecte.

Las dos consideraciones forman el método: **la segunda** se usa para definir el conjunto de **condiciones a probar** (las clases); **la primera**, para confeccionar el **conjunto mínimo de casos** que cubren esas condiciones.

**Ejemplo de una clase de equivalencia:** en el programa que valida un número del 1 al 10, una clase sería "cualquier número entero mayor o igual a 1 y menor o igual a 10". Si probar el número 2 no revela errores, es poco probable que probar el 5 los revele: **nuestro tiempo vale más invertido en otras clases**.

Este método es ampliamente superior a elegir casos al azar, pero tiene un problema: **no necesariamente prueba los escenarios con mayor rendimiento de errores** (los bordes). Por eso se complementa con el análisis de valores frontera (sección 3).

📚 *IFTS S2*

### 2.3 Paso 1: identificar las particiones

Las clases se identifican tomando cada **condición de entrada** (normalmente una oración o frase de la especificación) y **partiéndola en dos o más grupos**. Hay dos tipos:

- **Particiones válidas:** entradas que el programa debería **aceptar**. En el validador: "cualquier número entero entre 1 y 10".
- **Particiones inválidas:** entradas que provocan cualquier otro estado de la condición, es decir, **valores incorrectos o erróneos**. En el validador: "números enteros menores a 1". Atención: **suele haber muchas más particiones inválidas que válidas.**

Este paso aplica el **principio 5 de Myers** (probar también las condiciones inválidas e inesperadas). Las clases se registran en una tabla:

| Condición externa | Clases de equivalencia válidas | Clases de equivalencia inválidas |
|---|---|---|
| ***Clases de entrada*** | | |
| … | (1) … | (2) … · (3) … |
| ***Clases de salida*** | | |
| … | (n) … | (m) … |

**Proceso según Talento Tech:**

1. **Identificá las condiciones de entrada:** leé el requisito y localizá todas las "reglas" de los datos ("debe ser un número", "debe estar entre 10 y 50", "no puede estar vacío").
2. **Definí las particiones válidas:** para cada regla, el grupo de datos que el sistema debería aceptar.
3. **Definí las particiones inválidas:** para cada regla, los grupos que el sistema debería **rechazar** mostrando un error.

**Consejos (heurísticas) para identificar las clases** *(IFTS S2)*:

| # | Si la condición de entrada especifica... | Entonces se identifican... | Ejemplo |
|---|---|---|---|
| 1 | Un **rango de valores** | 1 clase válida y **2 inválidas** | Validador 1–10: válida "1 a 10"; inválidas "menores a 1" y "mayores a 10" |
| 2 | Una **cantidad de valores** | 1 clase válida y **al menos 2 inválidas** | Juego para 2 a 4 jugadores: válida "entre 2 y 4 jugadores"; inválidas "menos de 2" y "más de 4" |
| 3 | Un **conjunto de valores** que el programa maneja de forma diferente | **1 clase válida por cada opción** y 1 inválida para cualquier otro valor | Envíos de Mercado Libre: "Envío a domicilio" y "Retiro en sucursal" (válidas, porque cada una muestra opciones distintas); "cualquier otro valor" (inválida) |
| 4 | Algo **obligatorio** ("debe ser...") | 1 clase **válida** para lo que cumple el criterio y 1 **inválida** para lo que no | Contraseña: válida "8 a 16 caracteres con al menos una mayúscula y una minúscula"; inválida "cadena que no cumple el formato" |
| 5 | — | Si hay motivos para creer que el programa **no trata igual** a todos los elementos de una clase, **dividirla** en clases más chicas | — |

> 🔄 **Errata del material.** En el consejo 4, IFTS dice "debe haber una clase **inválida** para cualquier entrada que cumpla ese criterio y una clase inválida para cualquier entrada que no lo cumpla". Es un error de tipeo: la primera es **válida**.

### 2.4 Paso 2: definir los casos de prueba

El proceso es el siguiente *(IFTS S2)*:

1. **Asignar un número único** a cada clase de equivalencia.
2. **Escribir un caso de prueba que cubra la mayor cantidad posible de clases válidas aún no cubiertas.** Repetir hasta cubrir todas las válidas.
3. **Escribir un caso de prueba que cubra una sola clase inválida aún no cubierta.** Repetir hasta cubrir todas las inválidas.

**¿Por qué una sola clase inválida por caso?** Porque una entrada errónea puede **enmascarar** otra, según cómo esté escrito el código. Si un caso tiene dos valores inválidos y el sistema muestra un error, no sabemos si validó los dos o solo el primero.

Los casos se escriben **agnósticos a la tecnología**: no importa si una selección es un *combobox* o un autocompletado; nos interesa qué esperamos del software a partir de ciertas entradas, no cómo está implementado.

**Campos de cada caso de prueba** (detalle completo en [Casos de prueba](10-casos-de-prueba.md)):

- **Nombre único:** identifica el caso fácilmente y es representativo. Ejemplo: *"Compra de artículos exitosa utilizando tarjeta de crédito sin observaciones"*.
- **Precondiciones:** el contexto necesario para ejecutar la prueba, derivado de la especificación. Comunes: fecha de ejecución, artículos precargados con toda su información (nombre, precio, modelo), usuario existente y logueado con permisos específicos, seleccionables cargados.
- **Pasos:** paso a paso a ejecutar, en orden y con **los datos exactos**. En programas simples puede haber un solo paso, pero el caso debe poder **replicarlo cualquiera en cualquier momento**: sin datos exactos, no se puede replicar.
- **Resultados esperados:** qué se espera del sistema. **Se derivan de las clases de equivalencia de salida**: el envío de un email, un mensaje particular, el resultado de un cálculo.

📚 *IFTS S2 · TT C6*

### 2.5 Ejemplos

**Ejemplo 1 — Rango numérico** *(TT C6)*: un campo "Cantidad de pasajeros" en la web de una aerolínea acepta **de 1 a 6** personas.

| Partición | Tipo | Valor representativo |
|---|---|---|
| Enteros del 1 al 6 | Válida | 4 |
| Enteros menores a 1 (0, −5) | Inválida | 0 |
| Enteros mayores a 6 (7, 100) | Inválida | 8 |
| Números no enteros (2.5) | Inválida | 3.14 |
| Texto o símbolos ("tres", "#") | Inválida | "cinco" |

**Ejemplo 2 — Longitud de texto** *(TT C6)*: un campo "Nombre de usuario" debe tener **entre 6 y 20 caracteres**.

| Partición | Tipo | Valor representativo |
|---|---|---|
| Textos de 6 a 20 caracteres | Válida | `juan_perez` |
| Textos de menos de 6 caracteres | Inválida | `juan` |
| Textos de más de 20 caracteres | Inválida | `este_nombre_tiene_mas_de_veinte_letras` |
| Campo vacío | Inválida | `""` |

El material afirma que con esos valores "cubriste el 100% de la lógica de ese campo".

> 🔄 **Matiz.** Más preciso: se logra el **100% de cobertura de las particiones identificadas**. Si el campo tiene reglas que no se modelaron (caracteres permitidos, espacios, mayúsculas, unicidad del nombre), hay particiones sin cubrir. La cobertura siempre es **respecto del modelo** que construimos, por eso la calidad del análisis importa tanto.

**Ejemplo 3 — Envío de Mercado Libre** *(IFTS S2)*: las opciones son "Envío a domicilio" y "Retiro en sucursal". Clases válidas: (1) envío a domicilio (pide domicilio y muestra unas opciones), (2) retiro en sucursal (muestra otras opciones). Clase inválida: (3) cualquier otro valor. Como la selección solo admite esos dos valores, cualquier otra cosa es inválida (por ejemplo, un valor manipulado en la petición al servidor).

### 2.6 Ejemplo completo: estadística de consumos de agua

Resolución de la cátedra (anexo "Ejemplos de metodología de equivalencias", ejemplo 2) para la historia de usuario de la empresa potabilizadora de agua ([Requisitos e historias](06-requisitos-e-historias-de-usuario.md), sección 2.2), con las correcciones y el completado necesarios para que sea una resolución modelo.

**Especificación (notas de la historia):** el Responsable de Medición genera reportes estadísticos de consumo por período, zona y localidad (nota 1). La salida muestra los m³ por período, zona y localidad (nota 2). El período no puede ser nulo (nota 3). Localidad y Zona pueden quedar vacías: se consideran todas (nota 4). El reporte se descarga en PDF, XLS o XLSX (nota 5).

**Paso 1 — Condiciones externas y clases de equivalencia** (numeración original)

| Condición externa | Clases válidas | Clases inválidas |
|---|---|---|
| ***Entrada*** | | |
| Período | (1) Período válido: fecha de inicio anterior a la de fin, y ambas anteriores a la fecha del sistema | (2) Fecha de inicio posterior a la de fin · (3) Período futuro · (4) Período no ingresado |
| Zona | (5) Zona existente · (6) No se ingresa (= todas) | (7) Zona inexistente |
| Localidad | (8) Localidad existente · (9) No se ingresa (= todas) | (10) Localidad inexistente |
| Perfil del usuario con sesión | (11) Responsable de Medición | (12) Lecturista · (13) Usuario sin sesión iniciada |
| ***Salida*** | | |
| Reporte estadístico | (14) Reporte de consumos del período · (15) Reporte vacío | (16) Mensaje: inicio posterior al fin · (17) Mensaje: inicio posterior a la fecha actual · (18) Mensaje: no se ingresó el período · (19) Mensaje: la localidad NO existe · (20) Mensaje: la zona NO existe |

La cátedra señala que las únicas clases con **valores límite** son las del período (fechas apenas diferentes) y las del reporte, y que convendría **pedir al cliente más información sobre el reporte** para analizar mejor sus salidas.

**Paso 2 — Casos de prueba de la cátedra** (clases válidas)

| ID | Nombre | Precondiciones | Pasos (resumen) | Resultado esperado | Clases |
|---|---|---|---|---|---|
| 1 | Estadística de consumo para una localidad y una zona | Hay consumos de Capital / Centro en enero de 2017; perfil Responsable de Medición | Elegir "Generar estadística de consumos de agua"; período 01/01/2017–31/01/2017; localidad "Capital"; zona "Centro"; "Generar reporte" | Muestra la estadística de consumos del período para Capital / Centro | 1, 5, 8, 11, 14 |
| 2 | Estadística para TODAS las zonas de una localidad | Hay consumos de Capital en enero de 2017; perfil Responsable de Medición | Período 01/01/2017–31/01/2017; localidad "Capital"; **sin** zona; "Generar reporte" | Muestra la estadística del período para todas las zonas de Capital | 1, 6, 8, 11, 14 |
| 3 | Estadística para TODAS las localidades | Hay consumos en enero de 2017; perfil Responsable de Medición | Período 01/01/2017–31/01/2017; **sin** localidad ni zona; "Generar reporte" | Muestra la estadística del período para todas las localidades | 1, 6, 9, 11, 14 |
| 4 | Estadística para un período SIN consumos | **No** hay consumos en enero de 2017; perfil Responsable de Medición | Período 01/01/2017–31/01/2017; sin localidad; "Generar reporte" | Muestra el reporte estadístico **vacío** | 1, 6, 9, 11, 15 |

> 🔄 **Correcciones respecto del original:**
> 1. **Las clases inválidas no tenían casos.** Los cuatro casos originales cubren solo clases válidas: las clases 2, 3, 4, 7, 10, 12 y 13 (y las salidas 16 a 20) quedaban sin probar. Abajo se completan, **una clase inválida por caso** (sección 2.4).
> 2. **Faltaba la salida de los perfiles inválidos.** Las clases 12 y 13 no tienen una clase de salida asociada. Se agregan **(21) acceso denegado** y **(22) redirección al inicio de sesión**.
> 3. **Frontera ambigua del período.** La clase 1 dice "inicio **menor** a fin" y "ambas **menores** a la fecha del sistema", pero el pseudocódigo de la misma historia (Semana 3, ver [Caja blanca](08-tecnicas-caja-blanca.md), sección 5) valida `inicio <= fin` e `inicio <= fecha actual`. ¿Un período de un solo día (inicio = fin) es válido? ¿Y uno que empieza hoy? Es una **pregunta para el cliente**; mientras tanto se toma como referencia el pseudocódigo (`<=`). Además, el pseudocódigo **no valida la fecha de fin contra la fecha actual**, aunque la clase 1 lo exige: otra discrepancia para consultar.
> 4. **Detalles del caso 1:** en el original, el caso se llama "enero de 2017" pero usa el período 01/01/2017–**02/01/2017** (dos días). Se unificó con los demás (todo enero). En los casos originales, además, la numeración de los resultados esperados no coincide con la de los pasos.
> 5. **Nota 5 sin modelar:** los formatos de descarga (PDF, XLS, XLSX) no tienen clases. Se agregan como ampliación.

**Paso 3 — Casos que completan la cobertura** (una clase inválida por caso)

| ID | Período | Localidad | Zona | Perfil | Clase inválida | Resultado esperado |
|---|---|---|---|---|---|---|
| 5 | **31/01/2017–01/01/2017** | Capital | Centro | Resp. Medición | (2) | (16) "El período no es válido": inicio posterior al fin |
| 6 | **Inicio: mañana** | Capital | Centro | Resp. Medición | (3) | (17) "El período no es válido": inicio posterior a hoy |
| 7 | **(vacío)** | Capital | Centro | Resp. Medición | (4) | (18) Mensaje de período obligatorio |
| 8 | Enero 2017 | Capital | **Villa Belgrano** (inexistente) | Resp. Medición | (7) | (20) "La Zona ingresada NO existe" |
| 9 | Enero 2017 | **Calamuchita** (inexistente) | — | Resp. Medición | (10) | (19) "La Localidad ingresada NO existe" |
| 10 | Enero 2017 | Capital | Centro | **Lecturista** | (12) | (21) Acceso denegado |
| 11 | Enero 2017 | Capital | Centro | **Sin sesión** | (13) | (22) Redirige al inicio de sesión |

> 📌 **Ampliación — formatos de descarga (nota 5).** Clases válidas: (23) PDF, (24) XLS, (25) XLSX. Clase inválida: (26) cualquier otro formato. Se separan las tres válidas por el consejo 3 de la sección 2.3: cada formato genera un archivo distinto y puede fallar por separado. Basta con que los casos 1, 2 y 3 descarguen en PDF, XLS y XLSX respectivamente, más un caso 12 que intente otro formato (por ejemplo, CSV), que no debería ofrecerse.
>
> **Otra pregunta que surge del análisis:** ¿qué pasa con una zona que **existe** pero pertenece a **otra** localidad? La especificación no lo dice: es una pregunta para el Product Owner (otro aporte de la prueba temprana).

**Resultado:** con 11 casos (12 con la ampliación) se cubre el 100 % de las particiones identificadas. Las **pruebas de usuario** de la historia ([Requisitos e historias](06-requisitos-e-historias-de-usuario.md), sección 10) quedan todas cubiertas: período existente para una zona y localidad (caso 1), todas las zonas y localidades (caso 3), período futuro (caso 6), sin sesión de Responsable de Medición (casos 10 y 11), período sin consumos (caso 4) y localidad inexistente (caso 9).

📚 *IFTS S2 · anexo "Ejemplos de metodología de equivalencias"*

### 2.7 Ejemplo clásico: la sentencia DIMENSION (Myers)

El primer ejemplo del anexo de la cátedra viene del libro de Myers, *El arte de probar el software*: probar el **analizador sintáctico** de la sentencia `DIMENSION` de un compilador derivado de Fortran. Es un ejemplo excelente porque tiene **muchas condiciones externas** y obliga a pensar en la sintaxis con cuidado.

**Especificación (simplificada para el ejemplo).** Los corchetes indican elementos opcionales y los puntos suspensivos, que el elemento anterior puede repetirse:

```text
DIMENSION ad[,ad]...      donde ad (descriptor de vector) es:  n(d[,d]...)
                          y d (declaración de dimensión) es:   [lb:]ub
```

- `n` es el **nombre simbólico** del vector: de **1 a 6** letras o dígitos, y el primero **debe ser una letra**.
- Un vector puede tener entre **1 y 7** dimensiones.
- `lb` y `ub` son los límites **inferior** y **superior** de cada dimensión. Cada uno puede ser una **constante** entre **−65534 y 65535** o el nombre de una **variable entera** (no de un vector).
- Si no se especifica `lb`, vale **1**. Si se especifica, puede ser negativo, cero o positivo, y `ub` debe ser **mayor o igual** que `lb`.

**Paso 1 — Clases de equivalencia** (numeración del anexo, con una corrección):

| Condición externa | Clases válidas | Clases inválidas |
|---|---|---|
| Tamaño del nombre del vector | (1) 1 a 6 caracteres | (2) Sin nombre · (3) Más de 6 caracteres |
| Contenido del nombre del vector | (4) Tiene letras · (5) Tiene dígitos | (6) Tiene caracteres especiales |
| El nombre empieza con una letra | (7) Sí | (8) No |
| Cantidad de dimensiones | (9) Entre 1 y 7 | (10) 0 · (11) Más de 7 |
| Límite superior | (12) Constante · (13) Variable entera | (14) Un vector · (15) Otro valor |
| Contenido del nombre de la variable entera | (16) Tiene letras · (17) Tiene dígitos | (18) Tiene caracteres especiales |
| El nombre de la variable empieza con una letra | (19) Sí | (20) No |
| Constante | (21) Entero entre −65534 y 65535 | (22) Menor a −65534 · (23) Mayor a 65535 |
| Límite inferior | (24) No se especifica · (25) Menor que el superior · (26) Igual al superior | **(31)** Mayor que el superior |
| El límite inferior es... | (27) Constante · (28) Variable entera | (29) Un vector · (30) Otro valor |

El anexo también propone una **solución alternativa** más compacta, que **combina condiciones compatibles**: por ejemplo, una sola condición "nombre del vector" con la clase válida "cadena de 1 a 6 caracteres que empieza con una letra y puede contener letras y dígitos" y las inválidas "sin nombre", "más de 6 caracteres", "tiene caracteres especiales" y "no empieza con una letra". Ambas formas son correctas: la alternativa tiene **menos condiciones** (26 clases en lugar de 31) y produce los mismos casos.

**Paso 2 — Casos de prueba (corregidos).** Las clases válidas se combinan en pocos casos; las inválidas van **una por caso**:

| # | Sentencia | Precondición | Clases que cubre |
|---|---|---|---|
| 1 | `DIMENSION A(2)` | — | 1, 4, 7, 9, 12, 21, 24 |
| 2 | `DIMENSION A25(VAR1, VAR2)` | `VAR1` y `VAR2` son variables enteras | 1, 4, 5, 7, 9, 13, 16, 17, 19, 24 |
| 3 | `DIMENSION VEC3(1:6)` | — | 1, 4, 5, 7, 9, 12, 21, 25, 27 |
| 4 | `DIMENSION VEC3(6:6)` | — | 1, 4, 5, 7, 9, 12, 21, 26, 27 |
| 5 | `DIMENSION B(I:J)` | `I` y `J` son variables enteras, con `I < J` | 1, 4, 7, 9, 13, 16, 19, 25, 28 |
| 6 | `DIMENSION` | — | 2 |
| 7 | `DIMENSION ABCDEFG(2)` | — | 3 |
| 8 | `DIMENSION A.1(2)` | — | 6 |
| 9 | `DIMENSION 1A(2)` | — | 8 |
| 10 | `DIMENSION A()` | — | 10 |
| 11 | `DIMENSION A(1,2,3,4,5,6,7,8)` | — | 11 |
| 12 | `DIMENSION A(VEC1)` | `VEC1` es un vector declarado antes | 14 |
| 13 | `DIMENSION A(2.5)` | — | 15 |
| 14 | `DIMENSION A(B.1)` | — | 18 |
| 15 | `DIMENSION A(5C)` | — | 20 |
| 16 | `DIMENSION A(-65535:1)` | — | 22 |
| 17 | `DIMENSION A(65536)` | — | 23 |
| 18 | `DIMENSION A(6:3)` | — | 31 |
| 19 | `DIMENSION A(VEC2:6)` | `VEC2` es un vector declarado antes | 29 |
| 20 | `DIMENSION A(2.5:6)` | — | 30 |

> 🔄 **Correcciones respecto del original** (en el anexo, varios casos no coinciden con la especificación):
> 1. **Se confunde la coma con los dos puntos.** La sintaxis de una dimensión es `[lb:]ub` (con **dos puntos**), y la **coma** separa dimensiones. El anexo usa `VEC3(6, 6)`, `VEC3(6, 10)` y `A1(6,3)` para probar el límite inferior, pero esas sentencias declaran **dos dimensiones** (de límite superior 6 y 6, 6 y 10, o 6 y 3), sin ningún límite inferior. Por eso no cubren las clases 25, 26 ni la de "inferior mayor que el superior". Corregido en los casos 3, 4 y 18.
> 2. **Clases cruzadas.** En el original, el caso con límites iguales se asigna a la clase "menor" y viceversa.
> 3. **Número de clase repetido.** La clase inválida "límite inferior mayor al superior" y la válida "el límite inferior es una constante" tenían ambas el número **27**. La inválida pasa a ser la **(31)**.
> 4. **Casos que no cubren la clase que dicen cubrir.**
>    - `A1(2,15)` se presenta como "más de 7 dimensiones", pero tiene **2**. Se corrige con **8 dimensiones** (caso 11).
>    - `A1 (15,14)` se presenta como "0 dimensiones", pero tiene **2**. El caso correcto es `A()` (caso 10).
>    - `A25(VAR1, VAR2)` se presenta como "límite inferior variable entera" (28), pero no tiene límite inferior: se agrega el caso 5 para la clase 28.
> 5. **Enmascaramiento.** `DIMENSION 1234567` prueba **a la vez** "más de 6 caracteres" (3) y "no empieza con una letra" (8): si el sistema lo rechaza, no se sabe por qué. Se separa en los casos 7 y 9.
> 6. **Casos incompletos.** `DIMENSION 8` y `DIMENSION 1234567` no tienen lista de dimensiones, lo que agrega un segundo motivo de rechazo. Los casos corregidos solo rompen **una** regla cada uno.

> 📌 **Valores frontera para completar el análisis** (sección 3): nombre de **1 y 6** caracteres (válidos) y de **7** (inválido, caso 7); **1 y 7** dimensiones (válidos) y **0 y 8** (inválidos, casos 10 y 11); constantes **−65534 y 65535** (válidas) y **−65535 y 65536** (inválidas, casos 16 y 17); límite inferior **igual** al superior (válido, caso 4) y **una unidad mayor** (inválido, por ejemplo `A(7:6)`). Myers agrega también casos con **varios descriptores** en la misma sentencia (`DIMENSION A(2), B(3)`), una condición que el anexo no modela.

📚 *IFTS S2 · anexo "Ejemplos de metodología de equivalencias" · Myers, G. (2011), cap. 4*

### 2.8 La EP según el CTFL

> 📌 **Ampliación.**
> - Las particiones pueden identificarse para **cualquier elemento** relacionado con el objeto de prueba: entradas, salidas, valores de configuración, valores internos, tiempos y parámetros de interfaz. Pueden ser **continuas o discretas, ordenadas o no, finitas o infinitas**.
> - **Las particiones no deben solaparse** y no deben ser conjuntos vacíos.
> - **Elementos de cobertura:** las particiones. **Cobertura EP** = particiones ejercitadas por al menos un caso / particiones identificadas × 100%.
> - Con **varios conjuntos de particiones** (por ejemplo, varios campos), la forma más simple de cobertura es ***each choice*** (**cada opción**): cada partición de cada conjunto se ejercita al menos una vez, **sin** exigir combinaciones entre conjuntos. Los ejemplos de las secciones 2.6 y 2.7 logran cobertura *each choice*.
> - **Valores representativos:** cualquier valor de la partición sirve, aunque en la práctica conviene uno "típico" del medio.
> - **Advertencia de examen:** las particiones inválidas se prueban **de a una por caso**, por el enmascaramiento de errores.

---

## 3. Análisis de valores frontera (BVA)

> Términos: **análisis de valores frontera** (programa CTFL en español) · **análisis de valores límite** (industria, Talento Tech e IFTS) · *boundary value analysis* (BVA).

### 3.1 Probar en los bordes peligrosos

Según el ISTQB, el BVA es una técnica de caja negra basada en una regla comprobada:

> Los errores casi siempre se esconden en los **bordes** o límites de las condiciones, y no en el medio.

En lugar de elegir valores al azar, concentramos las pruebas **exactamente en los límites permitidos** y en los valores **inmediatamente adyacentes** (un pasito por debajo y uno por encima).

**Ejemplo — el cartel "Altura máxima: 2,00 metros" de un estacionamiento subterráneo.** Si probás con un auto de 1,50 m (en el medio del rango), seguramente pase: ahí no hay riesgo. El peligro está en el borde. Para saber si la barrera funciona, probaríamos un vehículo de exactamente **2,00 m** (límite válido), uno de **1,99 m** (apenas por debajo, debe pasar) y uno de **2,01 m** (apenas por encima, debe ser rechazado).

En lugar de cien casos para un campo numérico del 1 al 100, probar estos **puntos de quiebre** da la máxima cobertura de errores con el mínimo esfuerzo. Es la técnica ideal para edades, montos mínimos de transferencia o topes de caracteres de una contraseña.

📚 *TT C6*

**Definición (IFTS):** las **condiciones límite** son las situaciones que están **directamente en, justo por encima o justo por debajo** de los límites de las clases de equivalencia **de entrada o de salida**. La evidencia muestra que los casos centrados en los límites obtienen mejores resultados que los que no.

El BVA difiere de la partición de equivalencia en **dos aspectos**:

1. En vez de tomar **cualquier** elemento de la clase como representativo, toma los elementos que están **en el borde** de la clase.
2. No solo se concentra en las **entradas**: también deriva casos de las **condiciones de salida**. Por ejemplo, si al finalizar un registro se envía un email, *"Email enviado al usuario registrado dando la bienvenida e informando su nombre de usuario y contraseña"* es una clase válida de salida, y *"Mensaje de error: 'La contraseña debe tener entre 8 y 16 caracteres y contener al menos una mayúscula y una minúscula'"* es una clase inválida de salida.

> 📌 Nota sobre el ejemplo del material: un sistema **no debería enviar la contraseña por email** en texto plano. Es un riesgo de seguridad que un probador con criterio debería reportar.

Es difícil dar una "receta" para el BVA: requiere **creatividad** y especialización en el problema (principio 10 de Myers). Aun así, hay consejos útiles.

📚 *IFTS S2*

### 3.2 Consejos para el análisis de valores frontera *(IFTS S2)*

1. **Rango de valores:** escribir casos para los **límites** del rango y para los valores inválidos **justo afuera**.
   *Ejemplo:* dominio válido entre −1,00 y 1,00 → probar **−1, 1, −1,01 y 1,01**.
2. **Cantidad de valores:** probar la cantidad **mínima y máxima**, y una justo **por debajo** del mínimo y otra justo **por encima** del máximo.
   *Ejemplo:* un software importa archivos de Excel de **1 a 10.000 registros** → probar con un Excel **sin registros**, con **1**, con **10.000** y con **10.001**.
3. **El consejo 1 también se aplica a cada valor de salida.**
   *Ejemplo:* un sistema de sueldos con deducciones impositivas entre **$0,00 y $5.000** → provocar una deducción **negativa**, una de **$0,00**, una de **$5.000** y una **mayor a $5.000**. Es muy importante probar los límites de **salida**: los límites de entrada **no siempre** producen los límites de salida.
4. **El consejo 2 también se aplica a cada condición de salida.**
   *Ejemplo:* un buscador de artículos médicos que muestra **entre 2 y 8** artículos → provocar resultados con **1, 2, 8 y 9** artículos.
5. **Conjuntos ordenados:** si las entradas o salidas son un **conjunto específico y ordenado** (una lista, una tabla), prestar especial atención al **primer y último** elemento. No siempre es posible: en una selección de género entre "Femenino", "Masculino" y "No binario" no hay un primero o último con significado, así que la técnica no aplica.
6. **Condiciones particulares:** longitud de un campo, peso de un archivo o similares → probar las condiciones válidas e inválidas.
   *Ejemplo:* si el sistema soporta imágenes de **hasta 2 GB**, probar con **2 GB** y con **2,01 GB**.
7. **Usar la creatividad y la inteligencia** para encontrar qué otros límites pueden existir.

> 🔄 **Precisión sobre el consejo 1.** En el ejemplo de −1,00 a 1,00, el material elige −1,01 y 1,01 como valores "justo afuera". Para el CTFL, el vecino debe ser el **valor más cercano** según la **precisión** del dato: si el campo acepta dos decimales, los vecinos son **−1,01 y 1,01** (correcto). Si aceptara tres decimales, serían −1,001 y 1,001. Siempre hay que preguntar o averiguar la precisión del dato antes de elegir los vecinos.

**Ejemplo base:** el campo que valida números del 1 al 10 → probar **0, 1, 10 y 11**. Así quedan cubiertos todos los límites.

Es una técnica **extremadamente simple y muy fácil de usar mal**: las condiciones límite son muchas veces **sutiles** y requieren atención y tiempo de análisis. Para especificar los casos se usa el mismo formato que en EP (nombre único, precondiciones, pasos, resultados esperados).

> Los dos ejemplos del anexo de la cátedra sobre valores límite están desarrollados en esta base: el programa **MTEST** en la sección 3.7 y la empresa potabilizadora de agua en la sección 3.6.

### 3.3 BVA de dos y de tres valores

**BVA de dos puntos (dos valores)** — el más común, rápido y eficiente. Para un rango **[A, B]**, se prueban **A y B** (los límites válidos exactos) y los valores inmediatamente **afuera** del rango (**A−1** y **B+1**).
*Ejemplo:* pasajeros de 1 a 6 → **0, 1, 6 y 7**.

**BVA de tres puntos (tres valores)** — más robusto y exhaustivo. Para cada límite se prueba el valor **exacto**, el **inmediatamente inferior** y el **inmediatamente superior**.
*Ejemplo (rango 1–6):*
1. Límite inferior (1): **0, 1 y 2**.
2. Límite superior (6): **5, 6 y 7**.

**Recomendación profesional:** para funcionalidades normales de bajo riesgo, el BVA de 2 puntos suele alcanzar. Para funcionalidades **críticas** (cálculo de tasas de interés, sistemas de salud), conviene invertir en el de **3 puntos** para tener una red de seguridad mayor.

📚 *TT C6*

> 📌 **Ampliación — definición exacta del CTFL v4.0.**
> - El BVA se aplica a **particiones ordenadas**. Los **valores frontera** son el **mínimo y el máximo de cada partición**. Si dos elementos pertenecen a la misma partición, todos los que estén entre ellos también.
> - **BVA de 2 valores:** por cada valor frontera hay **2 elementos de cobertura**: el propio valor frontera y su **vecino más cercano de la partición adyacente**.
> - **BVA de 3 valores:** por cada valor frontera hay **3 elementos de cobertura**: el valor frontera y **sus dos vecinos**. Es más riguroso: detecta defectos que el de 2 valores puede pasar por alto (ver el ejemplo de abajo).
> - **Cobertura BVA** = valores frontera (y vecinos, según el método) ejercitados / total identificados × 100%.
>
> **Cuidado con el cálculo en el examen.** En el rango 1–6 hay **cuatro** valores frontera si se consideran las tres particiones: el **0** (máximo de "menores a 1"), el **1** y el **6** (mínimo y máximo de la válida) y el **7** (mínimo de "mayores a 6").
> - **2 valores:** {0, 1} para la frontera inferior y {6, 7} para la superior → **0, 1, 6, 7** (coincide con TT).
> - **3 valores**, aplicado solo a las fronteras de la partición válida (1 y 6): **0, 1, 2, 5, 6, 7** (coincide con TT).
> - **3 valores**, aplicado a las **cuatro** fronteras: se agregan los vecinos de 0 y de 7, es decir **−1 y 8**, y el conjunto queda **−1, 0, 1, 2, 5, 6, 7, 8**.
>
> Leé con atención qué fronteras pide considerar cada pregunta.
>
> **¿Por qué el de 3 valores es más fuerte?** Tomemos una condición con **una sola frontera**: el requisito es `x <= 6` (dos particiones: `x ≤ 6` y `x > 6`). Si el programador escribe `x == 6` por error, el BVA de 2 valores prueba **6 y 7** y **no lo detecta**: con 6 da verdadero y con 7 da falso, igual que el código correcto. El de 3 valores prueba también el **5**, donde `x == 6` da falso y el correcto da verdadero: el defecto aparece.

### 3.4 Fronteras más allá de los números

La técnica no se limita a rangos numéricos: aplica a **cualquier cosa que tenga una frontera**.

- **Textos:** el límite entre un campo vacío (0 caracteres) y uno con 1 carácter. O entre la longitud máxima permitida (20) y la inmediatamente superior que debe dar error (21).
- **Archivos:** si el CV puede pesar como máximo **5 MB**, probar con **4,99 MB** (válido), **5,00 MB** exactos (válido) y **5,01 MB** (inválido).
- **Fechas:** están llenas de bugs históricos. El último día de un mes (31) y el primero del siguiente (1); el paso del 28 al 29 de febrero **en un año bisiesto**.

📚 *TT C6*

> 📌 **Más fronteras para tu lista:** listas vacías, con 1 elemento y con el máximo (paginación: el ítem 20 y el 21 cuando hay 20 por página); horarios (23:59 / 00:00, cambio de día en zonas horarias distintas); dinero (centavos: $0,01; montos con muchos dígitos); límites técnicos (el máximo entero, el largo máximo de una columna en la base de datos); tiempos (expiración de sesión justo al minuto 30); y cantidades en el carrito (stock disponible exacto, stock + 1).

### 3.5 La estrategia combinada: el flujo de trabajo del probador

Un probador *senior* no elige una técnica u otra: **las usa en conjunto** para esculpir su conjunto final de datos.

**Campo "Cantidad a comprar" (rango permitido: 1 a 6)**

- **Paso 0 — El requisito:** el usuario debe poder agregar entre 1 y 6 ítems de un producto en promoción al carrito.
- **Paso 1 — Aplicar EP (el boceto general):**
  - Partición válida: [1 a 6].
  - Particiones inválidas: menores a 1, mayores a 6, texto/no numéricos.
- **Paso 2 — Aplicar BVA (el zoom en los bordes):** límites de la partición válida, 1 y 6. Con BVA de 3 puntos: **0, 1, 2** (inferior) y **5, 6, 7** (superior).
- **Paso 3 — Valores de otras particiones inválidas:** de "no numéricos", un valor representativo: **"dos"** (escrito con letras).
- **Paso 4 — Consolidar y optimizar:** juntamos 0, 1, 2, 5, 6, 7, "dos" y agregamos un valor **central** de la partición válida como **camino feliz** indiscutible: **4**.
- **Resultado final:** **0, 1, 2, 4, 5, 6, 7 y "dos"**.

Con apenas 8 pruebas calculadas, tenemos una **certeza muy alta** sobre la robustez de ese campo.

📚 *TT C6*

### 3.6 Ejemplo: fronteras en la estadística de consumos de agua

> 📌 **Ampliación.** Continuación del ejemplo de la sección 2.6. El anexo de la cátedra sobre valores límite repite la tabla de clases de equivalencia del caso del agua y señala que los límites están en el **período** y en el **reporte**, pero no llega a definirlos. Esta tabla los completa. Fecha actual supuesta: **15/04/2026**; para las fronteras del período se toma la regla del pseudocódigo (`inicio <= fin` e `inicio <= hoy`, ver la sección 2.6, corrección 3).

| Frontera | Valores a probar | Resultado esperado |
|---|---|---|
| Fecha inicial vs. fecha final | inicio = fin (**10/04 – 10/04**) | Válido: reporte de un solo día |
| | inicio = fin + 1 día (**11/04 – 10/04**) | "el período no es válido" |
| Fecha inicial vs. hoy | inicio = **hoy (15/04)** | Válido |
| | inicio = **mañana (16/04)** | "el período no es válido" |
| Fecha final vs. hoy (no está en la especificación) | fin = **mañana** con inicio válido | **Pregunta al PO:** el pseudocódigo solo valida la fecha inicial contra hoy. ¿Se acepta? |
| Cambio de mes / año | **31/12/2025 – 01/01/2026** | Válido: el reporte separa correctamente los dos años |
| Bisiesto | **29/02/2028** como fecha inicial (2028 es bisiesto) | Válido; y **29/02/2027** debe ser rechazado por el selector de fechas |
| Salida: cantidad de zonas | Localidad con **1 sola zona** y con **cero zonas** | Reporte con 1 fila / reporte sin datos |

Observá cómo el análisis de fronteras **descubrió una ambigüedad** en la especificación (fecha final futura): es un hallazgo de prueba estática obtenido al diseñar casos.

### 3.7 Ejemplo clásico: el programa MTEST (Myers)

Primer ejemplo del anexo de la cátedra sobre valores límite, tomado de Myers. Muestra que el BVA **no es solo "mínimo y máximo de un número"**: hay que leer la especificación buscando **todas** las condiciones, de entrada **y de salida**.

**Especificación.** MTEST corrige automáticamente exámenes de **opción múltiple**. Su entrada es un archivo de texto (`.txt`) con registros de **hasta 80 caracteres**, en tres grupos:

1. **Título:** el primer registro es el título que encabeza cada informe.
2. **Respuestas correctas:** registros con un **"2"** como último carácter. En los **caracteres 1 a 3** del primero va la **cantidad de preguntas** (de `001` a `999`). En los **caracteres 10 a 59** van las respuestas correctas de 50 preguntas: el primer registro tiene las preguntas 1 a 50; el segundo, de la 51 a la 100, y así sucesivamente.
3. **Respuestas de los estudiantes:** registros con un **"3"** como último carácter. El primero de cada estudiante tiene su **legajo** en los caracteres 1 a 9 y sus respuestas a 50 preguntas en los caracteres 10 a 59. Si el examen tiene más de 50 preguntas, el estudiante tiene registros adicionales con `000000000` en los caracteres 1 a 9 (continúan al último legajo leído) y las respuestas siguientes. Se admiten **hasta 200 estudiantes** por archivo.

**Salidas:**

1. Un informe **ordenado por legajo**, con el porcentaje de aciertos y la nota final de cada estudiante.
2. El mismo informe **ordenado por nota**.
3. Un informe con la **media**, la **mediana** y la **desviación estándar** de las notas.
4. Un informe **ordenado por número de pregunta**, con el porcentaje de estudiantes que la respondió bien.

**Análisis de la cátedra.** El primer valor límite es un **archivo vacío**. Luego, el **título**: sin título, el más corto posible y el más largo posible. Para la **cantidad de preguntas**, la clase no es simplemente "1 a 999": como las respuestas se cargan en bloques de 50, hay que probar ese agrupamiento al menos una vez (0, 1, 50, 51 y 999 preguntas). Para los **estudiantes**: 0, 1, 200 y 201. Y también las respuestas marcadas por los estudiantes.

**Casos derivados de las entradas:**

| # | Caso | # | Caso |
|---|---|---|---|
| 1 | Archivo vacío | 11 | Una respuesta correcta **de más** en un registro |
| 2 | Archivo sin título | 12 | Una respuesta correcta **de menos** en un registro |
| 3 | Título de 1 carácter | 13 | Archivo sin estudiantes |
| 4 | Título de 80 caracteres | 14 | Archivo con 1 estudiante |
| 5 | Examen sin preguntas | 15 | Archivo con 200 estudiantes |
| 6 | Examen de 1 pregunta | 16 | Archivo con 201 estudiantes |
| 7 | Examen de 50 preguntas | 17 | Un estudiante con respuestas para 1 pregunta, pero hay 2 preguntas declaradas; es el **primero** del archivo |
| 8 | Examen de 51 preguntas | 18 | Ídem, pero es el **último** del archivo |
| 9 | Examen de 999 preguntas | 19 | Un estudiante con respuestas para 2 preguntas, pero hay 1 pregunta declarada; es el **primero** |
| 10 | Cantidad de preguntas con un valor **no numérico** | 20 | Ídem, pero es el **último** |

**Casos derivados de las salidas:**

| # | Caso | # | Caso |
|---|---|---|---|
| 21 | Todos los estudiantes tienen la misma nota | 31 | La media es la mínima posible (todos obtienen la nota mínima) |
| 22 | Todos tienen notas diferentes | 32 | La desviación estándar es la máxima posible |
| 23 | Algunos, pero no todos, tienen la misma nota (verifica el cálculo de la nota final) | 33 | La desviación estándar es 0 (todos con la misma nota) |
| 24 | Un estudiante obtiene la nota mínima | 34 | Todos responden bien la misma pregunta |
| 25 | Un estudiante obtiene la nota máxima | 35 | Todos responden mal la misma pregunta |
| 26 | Un estudiante tiene el legajo más chico posible (verifica el orden) | 36 | Todos responden bien la **primera** pregunta |
| 27 | Un estudiante tiene el legajo más grande posible | 37 | Todos responden bien la **última** pregunta |
| 28 | Los estudiantes **entran justo** en una sola hoja del informe | 38 | Las preguntas del informe 4 entran justo en una sola hoja |
| 29 | Entran todos **menos uno** en una hoja (el último pasa a la siguiente) | 39 | Entran todas menos una en una hoja |
| 30 | La media es la máxima posible (todos con examen perfecto) | | |

> 🔄 **Correcciones y aclaraciones respecto del original:**
> 1. **Numeración de las preguntas:** el anexo dice que el primer registro de respuestas correctas contiene "las preguntas de la **10** a la 50". Es una confusión con la posición de los caracteres (10 a 59): el primer registro contiene las preguntas **1 a 50**.
> 2. **Escala de notas inconsistente:** la especificación dice que la nota final va **del 1 al 10**, pero los casos 24, 31 y 32 hablan de una nota **0** y de **100** (que corresponden al **porcentaje** de aciertos). Hay que aclarar la escala con el cliente; aquí los casos se redactaron con "nota mínima" y "nota máxima".
> 3. **Desviación estándar máxima:** el anexo la ejemplifica con "un estudiante con 0 y el resto con 100". Con una cantidad fija de notas acotadas, la desviación estándar es máxima cuando **la mitad** de las notas está en el mínimo y **la mitad** en el máximo, no cuando solo uno está en un extremo.
>
> 📌 **Valores frontera que faltan:** título de **81 caracteres** (el registro admite hasta 80) y cantidad de preguntas **1000**, que no entra en un campo de 3 dígitos: ¿qué hace el sistema si lo recibe? Son las vecinas inválidas de los casos 4 y 9.

Las preguntas de **predicción de errores** que la cátedra agrega sobre MTEST (respuestas en blanco, registros mezclados, legajos duplicados, mediana con cantidad par o impar) están en [Basadas en la experiencia](09-tecnicas-basadas-en-experiencia.md), sección 2.2.

📚 *IFTS S2 · anexo "Ejemplos de metodología de análisis de valores límite" · Myers, G. (2011), cap. 4*

---

## 4. Prueba de tabla de decisión

> Términos: **prueba de tabla de decisión** (CTFL) · **tablas de decisión** (industria) · *decision table testing*.

### 4.1 Desenredar lógicas de negocio complejas

En la clase anterior probamos los **datos de entrada**. Es como verificar que a un semáforo le llegue la electricidad correcta (ni poca para que no encienda, ni tanta que se queme). Pero eso no garantiza que funcione bien en la calle: su complejidad real está en su **lógica, sus reglas y su secuencia**.

- **Reglas:** ¿qué pasa si un auto se para en el sensor de la calle lateral? ¿Y si un peatón toca el botón para cruzar?
- **Secuencia:** ¿pasa de verde a amarillo y luego a rojo, ordenadamente? ¿O de verde a rojo de golpe (provocando un choque en cadena)?

EP y BVA son fundamentales para los **datos**, pero insuficientes para esta complejidad. Para verificar el "cerebro" del semáforo (o de la aplicación) necesitamos modelar **combinaciones de reglas** (tablas de decisión) y **secuencias de eventos** (transición de estado).

La **tabla de decisión** es tu mejor aliada cuando el resultado depende de una **combinación de múltiples condiciones al mismo tiempo**: cálculos de precios, elegibilidad para promociones bancarias, validaciones de formularios con muchos campos.

Una tabla de decisión es una forma **tabular, visual y sistemática** de documentar **todas** las combinaciones posibles de condiciones de entrada (los "si pasa esto...") y las acciones o resultados de cada combinación (los "...entonces pasa aquello"). Su superpoder: **nos obliga a considerar combinaciones que nuestra mente podría olvidar**, que es exactamente donde se esconden los defectos.

📚 *TT C7*

### 4.2 Construir una tabla paso a paso

**Escenario:** una aerolínea ofrece descuento en el equipaje facturado.

1. Los pasajeros de **clase business** siempre tienen el equipaje **gratis**.
2. Los de **clase turista** que son miembros del programa **"Viajero frecuente"** también lo tienen gratis.
3. El resto de los pasajeros de clase turista pagan la **tarifa completa**.

**Paso 1 — Identificar condiciones y acciones**

- Condiciones (entradas): **C1:** ¿Clase del pasajero? (Business / Turista) · **C2:** ¿Es viajero frecuente? (Sí / No)
- Acciones (salidas): **A1:** ¿Cobrar equipaje? (Sí / No)

**Paso 2 — Construir la tabla.** Una columna por cada combinación posible (las **reglas**). Con dos condiciones de dos valores cada una hay **2² = 4** combinaciones.

| Condiciones / Reglas | Regla 1 | Regla 2 | Regla 3 | Regla 4 |
|---|---|---|---|---|
| C1: Clase | Business | Business | Turista | Turista |
| C2: Viajero frecuente | Sí | No | Sí | No |
| **Acciones** | | | | |
| A1: Cobrar equipaje | No | No | No | **Sí** |

**Paso 3 — Derivar los casos de prueba.** Cada columna (regla) se transforma en un caso de prueba:

| Caso | Pasos para reproducir | Resultado esperado |
|---|---|---|
| TC1 (Regla 1) | Ingresar con un pasajero de clase business que es viajero frecuente | No se cobra el equipaje |
| TC2 (Regla 2) | Ingresar con un pasajero de clase business que **no** es viajero frecuente | No se cobra el equipaje |
| TC3 (Regla 3) | Ingresar con un pasajero de clase turista que es viajero frecuente | No se cobra el equipaje |
| TC4 (Regla 4) | Ingresar con un pasajero de clase turista que **no** es viajero frecuente | **Se cobra** el equipaje |

Con esta técnica se logra el **100% de cobertura de las reglas de negocio** modeladas, de forma organizada y a prueba de olvidos.

📚 *TT C7*

### 4.3 La tabla de decisión según el CTFL

> 📌 **Ampliación.**
> - **Notación habitual:** condiciones con **V/F** (o S/N, T/F); acciones con **X** (ocurre) o vacío (no ocurre). En **tablas de entrada extendida** las condiciones pueden tener más de dos valores (por ejemplo, rangos o categorías).
> - **Cantidad de reglas:** con *n* condiciones booleanas, **2ⁿ** reglas en la tabla completa.
> - **Reglas no factibles:** se eliminan las combinaciones imposibles (por ejemplo, "edad < 18" y "edad > 65" a la vez).
> - **Tabla reducida (colapsada):** se combinan reglas cuyas acciones son iguales y que difieren en condiciones **irrelevantes**, marcadas con **"–"** (indiferente). Reduce casos, pero **con riesgo**: si el código maneja distinto esas combinaciones, se pierde el defecto.
> - **Elementos de cobertura:** las **columnas con combinaciones factibles**. **Cobertura** = columnas ejercitadas / columnas factibles × 100%.
> - **Fortalezas:** enfoque sistemático para identificar **todas** las combinaciones, que ayuda a encontrar **huecos o contradicciones** en los requisitos.
> - **Limitación:** con muchas condiciones, la cantidad de reglas crece exponencialmente y ejercitarlas todas puede llevar mucho tiempo. Se puede usar una tabla reducida o un enfoque basado en riesgo.
>
> **El ejemplo del equipaje, colapsado:**
>
> | | R1 | R2 | R3 |
> |---|---|---|---|
> | C1: Clase | Business | Turista | Turista |
> | C2: Viajero frecuente | **–** | Sí | No |
> | A1: Cobrar equipaje | | | X |
>
> En business, "viajero frecuente" es indiferente: R1 y R2 de la tabla completa se combinan.

### 4.4 Ejemplo: el préstamo instantáneo

El material de Talento Tech plantea este caso para motivar la técnica: una app financiera aprueba préstamos al instante si se cumplen **las tres** condiciones:

1. El cliente tiene **más de 21 años**.
2. Su ingreso mensual es **superior a $500.000**.
3. **No** está en el Veraz (lista de morosos).

Si cumple las tres, se aprueba; si falla al menos una, se rechaza. Instintivamente probaríamos un caso de éxito y un par de fallos. ¿Cubrimos todas las combinaciones? Una tabla de decisión lo garantiza.

> 📌 **Resolución (ampliación).** Tres condiciones booleanas → 2³ = **8 reglas**:
>
> | | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 |
> |---|---|---|---|---|---|---|---|---|
> | C1: Edad > 21 | V | V | V | V | F | F | F | F |
> | C2: Ingreso > $500.000 | V | V | F | F | V | V | F | F |
> | C3: En el Veraz | F | V | F | V | F | V | F | V |
> | **A1: Aprobar** | **X** | | | | | | | |
> | **A2: Rechazar** | | X | X | X | X | X | X | X |
>
> **Tabla colapsada** (basta que una condición falle para rechazar):
>
> | | R1 | R2 | R3 | R4 |
> |---|---|---|---|---|
> | C1: Edad > 21 | V | F | – | – |
> | C2: Ingreso > $500.000 | V | – | F | – |
> | C3: En el Veraz | F | – | – | V |
> | A1: Aprobar | X | | | |
> | A2: Rechazar | | X | X | X |
>
> Con 4 casos cubrimos cada motivo de rechazo **por separado**, lo que permite verificar que el mensaje al cliente sea el correcto para cada motivo. Si el negocio exige un mensaje distinto por combinación, hay que volver a la tabla completa.
>
> **Combinando con BVA:** las condiciones tienen fronteras. "Más de 21" → probar **21** (rechaza) y **22** (aprueba). "Superior a $500.000" → **$500.000** (rechaza) y **$500.000,01** (aprueba). Un defecto típico sería implementar `>=` en lugar de `>`.

---

## 5. Prueba de transición de estado

> Términos: **prueba de transición de estado** (CTFL) · **modelo de transición de estados**, **máquina de estados** (industria) · *state transition testing*.

### 5.1 Probar el ciclo de vida de los objetos

Esta técnica es esencial cuando el comportamiento del sistema **depende de su estado actual y de la historia de eventos** previos. Se usa para objetos con un **ciclo de vida** interno: una orden de compra, una suscripción a una plataforma de streaming o incluso un ticket de bug en Jira.

Se modela el software (o una parte) como un conjunto de **estados finitos**. Un **evento** (acción del usuario o del sistema) provoca una **transición** de un estado a otro. La prueba consiste en verificar que el sistema realiza **los viajes válidos** correctamente y, más importante aún, **bloquea los inválidos**.

**Ejemplo — una compra en Mercado Libre.** La orden pasa por un ciclo de vida estricto:

```mermaid
stateDiagram-v2
    [*] --> CarritoActivo
    CarritoActivo --> PendienteDePago: Clic en "Pagar"
    PendienteDePago --> PagadaEnPreparacion: Tarjeta aprobada
    PagadaEnPreparacion --> Enviada: Vendedor entrega al correo
    Enviada --> Entregada: Comprador confirma recepción
    Entregada --> [*]
```

No se puede pasar de "Carrito activo" a "Enviada" por arte de magia, sin pagar. La prueba de transición de estado asegura que este flujo se respete **siempre** en el código.

📚 *TT C7*

### 5.2 Aplicar la técnica paso a paso

**Escenario:** el estado de un documento en un sistema de gestión documental de una oficina.

**Paso 1 — Identificar los estados:** Borrador · Pendiente de revisión · Aprobado · Rechazado · Archivado.

**Paso 2 — Identificar los eventos/transiciones:** Guardar cambios · Enviar a revisión · Aprobar · Rechazar · Archivar.

**Paso 3 — Crear el diagrama de estados.** Los estados se dibujan como círculos y las transiciones como flechas etiquetadas con la acción. Esto da claridad visual inmediata sobre por dónde puede viajar el documento y por dónde no.

```mermaid
stateDiagram-v2
    [*] --> Borrador
    Borrador --> Borrador: Guardar cambios
    Borrador --> PendienteDeRevision: Enviar a revisión
    PendienteDeRevision --> Aprobado: Aprobar
    PendienteDeRevision --> Borrador: Rechazar (vuelve al autor)
    Aprobado --> Archivado: Archivar
    Archivado --> [*]
```

> Nota de edición: el material lista "Rechazado" como estado, pero en el caso de prueba de retroceso indica que al rechazar el documento **vuelve a "Borrador"**. El diagrama refleja ese comportamiento. Si "Rechazado" fuera un estado propio, habría que preguntar qué eventos salen de él (¿se puede editar? ¿archivar?). Esa inconsistencia es justamente el tipo de hallazgo que produce modelar estados.

**Paso 4 — Derivar casos de prueba que cubran las transiciones.** Se diseñan pruebas para **cada flecha** del diagrama y también para las **"no flechas"** (lo que no debería poder hacerse).

| Caso | Precondición | Pasos | Resultado esperado |
|---|---|---|---|
| **Transición válida del flujo normal** | Existe un documento en "Borrador" | Hacer clic en "Enviar a revisión" | El estado cambia a "Pendiente de revisión" |
| **Transición válida con retorno** | Existe un documento en "Pendiente de revisión" | El gerente revisor hace clic en "Rechazar" | El documento vuelve a "Borrador" |
| **Transición inválida (intentar romper el flujo)** | Existe un documento en "Borrador" | Intentar hacer clic en "Archivar" (o forzar la URL para archivarlo) | La acción no es posible: el botón está oculto o deshabilitado y el documento permanece en "Borrador" |

📚 *TT C7*

### 5.3 La prueba de transición de estado según el CTFL

> 📌 **Ampliación.**
> - Un **diagrama de transición de estado** muestra los estados posibles y las transiciones válidas. Cada transición se dispara por un **evento** y puede tener una **condición de guarda** (*guard*) y una **acción**: `evento [guarda] / acción`. Por ejemplo: `Aprobar [usuario es gerente] / notificar al autor`.
> - Una **tabla de transición de estado** muestra **todas** las combinaciones estado × evento, incluidas las **inválidas** (celdas vacías o marcadas como "—"). Es más completa que el diagrama porque hace visibles las transiciones no permitidas.
>
> **Tabla del ejemplo del documento:**
>
> | Estado \ Evento | Guardar cambios | Enviar a revisión | Aprobar | Rechazar | Archivar |
> |---|---|---|---|---|---|
> | **Borrador** | Borrador | Pendiente | — | — | — |
> | **Pendiente de revisión** | — | — | Aprobado | Borrador | — |
> | **Aprobado** | — | — | — | — | Archivado |
> | **Archivado** | — | — | — | — | — |
>
> Hay **5 transiciones válidas** y **15 celdas inválidas** (4 estados × 5 eventos = 20 combinaciones).
>
> **Criterios de cobertura:**
>
> | Criterio | Elementos de cobertura | Para el ejemplo |
> |---|---|---|
> | **Todos los estados** | Estados visitados / estados totales | Un solo caso Borrador → Pendiente → Aprobado → Archivado cubre los 4 estados |
> | **Transiciones válidas** (cobertura 0-switch) | Transiciones válidas ejercitadas / transiciones válidas | Hacen falta además "Guardar cambios" y "Rechazar": por ejemplo, un caso Borrador → (guardar) → Borrador → Pendiente → (rechazar) → Borrador → Pendiente → Aprobado → Archivado cubre las 5 |
> | **Todas las transiciones** | Transiciones válidas **e inválidas** ejercitadas o intentadas / total de la tabla | Las 5 válidas + **intentar** cada una de las 15 inválidas |
>
> - La cobertura de **todos los estados** es la más débil: puede lograrse sin ejercitar todas las transiciones. La cobertura de **transiciones válidas** es la más usada. **Todas las transiciones** es la recomendada para software crítico (de misión o de seguridad).
> - Las transiciones **inválidas** conviene probarlas **de a una por caso** (como las particiones inválidas), para evitar el enmascaramiento de defectos.
> - **Lograr el 100% de todos los estados no garantiza** el 100% de transiciones válidas; lograr el 100% de transiciones válidas **sí garantiza** el 100% de todos los estados.

---

## 6. Grafos causa-efecto ⚠️

> ⚠️ **Fuera del CTFL v4.0.** Esta técnica estaba en versiones anteriores del programa de nivel básico y ya no está. Se conserva porque forma parte del material IFTS.

El material describe este método **brevemente**, porque no se espera que un técnico superior en desarrollo de software tenga todas las herramientas necesarias para aplicarlo, y porque **era poco usado en el mercado laboral** (en 2022) por su complejidad. Se presenta para que se conozca y se investigue por cuenta propia.

- Los grafos permiten **seleccionar de forma sistemática** qué condiciones usar en los casos de prueba.
- También ayudan a **evidenciar cuándo la especificación está incompleta o es ambigua**.
- El grafo usa **lógica de circuitos digitales**: requiere conocer lógica y álgebra de Boole, y la notación electrónica de circuitos.

**Cómo funciona:**

1. Se **descompone** el problema en partes extremadamente pequeñas.
2. Se identifican las **causas** y **efectos** de la especificación:
   - una **causa** es una entrada al sistema, que puede corresponder a una condición externa o a una clase de equivalencia;
   - un **efecto** es una condición de salida o una transformación del sistema.
3. Causas y efectos se transforman a **lógica booleana** con el grafo (nodos unidos por relaciones AND, OR, NOT).
4. Se usan **tablas de verdad** (en la práctica, una **tabla de decisión**) para determinar los casos de prueba necesarios.

📚 *IFTS S2*

> 📌 **Relación con lo que sí está en el CTFL.** El grafo causa-efecto es una forma de **llegar a una tabla de decisión** cuando la lógica es compleja: el resultado final es la misma tabla de la sección 4. Si dominás tablas de decisión, ya tenés lo esencial. Hoy, para muchas condiciones combinadas, también se usan técnicas **combinatorias** como la **prueba por pares** (*pairwise testing*), que asegura que cada par de valores de dos parámetros aparezca al menos una vez, con herramientas como PICT (Microsoft). Esta técnica tampoco está en el CTFL v4.0 de nivel básico (está en el nivel avanzado de *Test Analyst*).

---

## 7. La estrategia: combinar métodos

Los métodos de diseño de casos se pueden **combinar en una sola estrategia**. La razón debería ser obvia: **cada método contribuye con casos particularmente útiles, pero ninguno aporta un conjunto suficientemente completo**.

Una estrategia razonable *(IFTS S2)*:

1. **Para cualquier evento, usar análisis de valores frontera**, sobre entradas **y** salidas.
2. **Identificar las clases de equivalencia** válidas e inválidas de entradas y salidas, **complementando** los casos ya encontrados.
3. **Usar la predicción de errores** para agregar casos que surjan del sentido común y no se hayan encontrado aún (ver [Basadas en la experiencia](09-tecnicas-basadas-en-experiencia.md)).
4. **Examinar la lógica del programa con técnicas de caja blanca** (ver [Caja blanca](08-tecnicas-caja-blanca.md)).

Usar esta estrategia **no garantiza** un programa libre de errores, pero representa un **compromiso razonable** en cuanto a cantidad y gravedad de defectos. También representa muchísimo trabajo duro, pero nadie dijo que hacer software fuera fácil.

📚 *IFTS S2*

> 📌 **Cuándo usar cada técnica (guía rápida):**
>
> | Si el requisito tiene... | Técnica principal |
> |---|---|
> | Campos con rangos, longitudes, tipos o listas de opciones | **EP + BVA** |
> | Reglas que combinan varias condiciones ("si A y B pero no C...") | **Tabla de decisión** |
> | Un objeto con ciclo de vida, flujos con pasos, o comportamiento que depende de lo que pasó antes | **Transición de estado** |
> | Poca documentación, poco tiempo o sistemas conocidos con fallas típicas | **Experiencia** (exploratoria, predicción de errores) |
> | Código crítico que hay que cubrir estructuralmente | **Caja blanca** (sentencia, rama) |

---

## 8. Preguntas para reflexionar (con respuestas sugeridas)

### Sobre EP y BVA *(TT C6)*

**1. Pensando en un formulario que pide la edad y sabiendo que el sistema aplica una misma regla a todo un grupo, ¿por qué probar con 19, 20 y 21 años te daría el mismo resultado y solo te haría perder tiempo?**

> Porque los tres pertenecen a la **misma partición de equivalencia** y el código los procesa con la misma lógica. Si 19 funciona, 20 y 21 casi seguro también; y si fallara, fallarían los tres por el mismo defecto. Esos casos no agregan información: el tiempo rinde más probando **otras** particiones (especialmente las inválidas) y las **fronteras** (17/18, por ejemplo).

**2. Si detectás un defecto crítico justo en el monto máximo permitido para transferir, ¿por qué los programadores se equivocan tanto en las fronteras y por qué un usuario común casi nunca lo descubre?**

> Porque traducir "hasta $X" a código obliga a elegir entre `<` y `<=`, y es muy fácil equivocarse (error por uno), sobre todo si el requisito es ambiguo ("hasta", "como máximo", "menos de"). Un usuario común usa valores "redondos" y del medio del rango, así que casi nunca opera **exactamente** en el borde. Pero los pocos que lo hacen (por ejemplo, alguien que transfiere justo el máximo) son clientes con montos altos, lo que vuelve al defecto especialmente costoso.

**3. Tu objetivo pasó de "probar todo a la fuerza" a elegir quirúrgicamente pocos datos clave. ¿Te da más seguridad o incomodidad dejar tantos números sin probar?**

> Es normal sentir incomodidad al principio. La seguridad viene de saber que **cada valor elegido tiene una justificación** y que el conjunto cubre el 100% de las particiones y fronteras del modelo. Probar al azar o "todo lo que se pueda" da una falsa sensación de seguridad: más casos no significa más cobertura. Si un área es crítica, la respuesta no es fuerza bruta sino **más rigor** (BVA de 3 valores, más particiones, tablas de decisión).

### Sobre tablas de decisión y transición de estado *(TT C7)*

**1. Una promoción bancaria exige ser cliente nuevo, comprar un jueves y usar una tarjeta específica. Si solo probás el escenario donde se cumple todo, ¿qué riesgo económico asume la empresa?**

> Hay 2³ = 8 combinaciones y solo se probó una. En las otras 7 el descuento **no** debería aplicarse. Si el código tiene un defecto (por ejemplo, un `||` en lugar de `&&`), el banco podría estar regalando descuentos a clientes que no cumplen, con pérdidas que se multiplican por cada transacción, o al revés, negarlos a quienes sí cumplen y perder clientes y reputación. La tabla de decisión hace visible y verificable cada combinación.

**2. En la app de tu obra social, ¿por qué intentar descargar una receta antes de que el médico la autorice (romper el modelo de estados) es igual o más importante que probar el flujo normal?**

> Porque las **transiciones inválidas** protegen reglas de negocio, legales y de **seguridad**. Si se puede saltar el estado "autorizada", alguien podría obtener medicamentos sin aprobación médica: un riesgo para la salud, legal y de fraude. El flujo normal lo prueba todo el mundo sin querer; las transiciones prohibidas solo las prueba alguien que las busca a propósito, y los atacantes también las buscan.

**3. ¿Cómo cambia tu visión del trabajo de QA saber que se pasa más tiempo analizando reglas de negocio que haciendo clics?**

> Pregunta personal. Una respuesta posible: la prueba es, sobre todo, **trabajo de análisis y diseño**; ejecutar es la parte visible. El valor de un buen probador está en modelar el problema (particiones, reglas, estados), detectar ambigüedades y elegir los casos que más información aportan. Por eso las técnicas de este archivo son **K3** en el CTFL: se espera que sepas aplicarlas.

---

## 9. Ejercicio práctico 1: contraseña de 8 a 16 caracteres (EP + BVA)

> **Origen:** TT Clase 6. Se conserva el enunciado técnico.

**Objetivo:** aplicar EP y BVA para generar un conjunto de datos de prueba eficiente para una regla de seguridad.

**Regla de negocio:** *"La contraseña debe tener un mínimo de 8 caracteres y un máximo de 16 caracteres permitidos"*. Para este ejercicio solo importa la **longitud** (se dejan de lado mayúsculas o números).

**Tarea:**

1. **Identificá las particiones de equivalencia** (al menos una válida y dos inválidas) según la cantidad de caracteres.
2. **Identificá los valores frontera:** los dos bordes de la partición válida.
3. **Creá la lista final de datos de prueba**, combinando ambas técnicas: valores justo en los límites, justo afuera y alguno representativo en el medio de la partición válida.

**Se espera** que demuestres que no hace falta probar todas las longitudes posibles, que la lista sea concisa pero completa, y que **cada valor tenga una justificación**.

### Resolución modelo

**1. Particiones de equivalencia (por longitud)**

| # | Partición | Tipo |
|---|---|---|
| P1 | 0 caracteres (campo vacío) | Inválida |
| P2 | 1 a 7 caracteres (demasiado corta) | Inválida |
| P3 | **8 a 16 caracteres** | **Válida** |
| P4 | 17 o más caracteres (demasiado larga) | Inválida |

> El vacío se separa de "demasiado corta" (consejo 5 de IFTS: el sistema suele tratarlo distinto, con un mensaje de "campo obligatorio" en lugar de "mínimo 8 caracteres").

**2. Valores frontera de la partición válida:** **8** (mínimo) y **16** (máximo).

**3. Lista final (BVA de 3 valores + representativos)**

| Longitud | Ejemplo | Justificación | Resultado esperado |
|---|---|---|---|
| 0 | `""` | Partición P1 (vacío) | Error "La contraseña es obligatoria" |
| 7 | `Abc1234` | Inválido justo por debajo del mínimo (P2) | Error de longitud mínima |
| 8 | `Abc12345` | Frontera inferior exacta (válido) | Se acepta |
| 9 | `Abc123456` | Justo por encima del mínimo (válido; BVA de 3 valores) | Se acepta |
| 12 | `Abc123456789` | Valor representativo del medio de P3 (camino feliz) | Se acepta |
| 15 | `Abc123456789012` | Justo por debajo del máximo (válido; BVA de 3 valores) | Se acepta |
| 16 | `Abc1234567890123` | Frontera superior exacta (válido) | Se acepta |
| 17 | `Abc12345678901234` | Inválido justo por encima del máximo (P4) | Error de longitud máxima, **o** el campo no permite escribir el carácter 17 |

**Opcionales (por predicción de errores):** una contraseña de 100 caracteres (para ver si el servidor la trunca en silencio en lugar de rechazarla), una de 16 caracteres con **emojis** o tildes (algunos sistemas cuentan *bytes* y no caracteres, y una contraseña de 16 caracteres "visibles" puede superar el límite), y espacios al principio o al final (¿se recortan?).

**Por qué es suficiente:** 8 valores cubren el **100% de las 4 particiones** y el **100% de las fronteras** con BVA de 3 valores sobre la partición válida. Probar las 17 longitudes de 0 a 16 no agregaría información.

> **Verificación del lado del servidor:** si el campo HTML tiene `maxlength="16"`, el caso de 17 caracteres desde la interfaz solo prueba el navegador. Hay que repetirlo **contra la API** (por ejemplo, con Postman, ver [APIs y Postman](15-testing-de-apis.md)) para confirmar que el servidor también valida.

---

## 10. Ejercicio práctico 2: el botón "Registrarse" (tabla de decisión)

> **Origen:** TT Clase 7. Se conserva el enunciado técnico.

**Objetivo:** usar una tabla de decisión para modelar y diseñar pruebas de una funcionalidad cuya salida depende de una combinación de condiciones.

**Regla de negocio:** el botón **"Registrarse"** solo se habilita (cambia de color y permite el clic) si el postulante cumple **ambas** condiciones al mismo tiempo:

1. Completó el campo **"Email"**.
2. Marcó la casilla **"Acepto los términos y condiciones"**.

**Tarea:**

1. Identificá las **condiciones** (entradas) y la **acción** (salida).
2. Construí la tabla: condiciones y acción en las filas, una columna por regla. Con dos condiciones Sí/No deberías tener **exactamente cuatro reglas**.
3. Completá todas las combinaciones sin repetir columnas.
4. Definí el resultado esperado de cada regla: "Botón habilitado" o "Botón deshabilitado".

### Resolución modelo

**1. Condiciones y acción**

- **C1:** ¿El campo "Email" está completo? (Sí / No)
- **C2:** ¿La casilla "Acepto los términos y condiciones" está marcada? (Sí / No)
- **A1:** Estado del botón "Registrarse" (Habilitado / Deshabilitado)

**2–4. Tabla de decisión**

| Condiciones / Reglas | R1 | R2 | R3 | R4 |
|---|---|---|---|---|
| C1: Email completo | Sí | Sí | No | No |
| C2: Términos aceptados | Sí | No | Sí | No |
| **A1: Botón "Registrarse"** | **Habilitado** | Deshabilitado | Deshabilitado | Deshabilitado |

**Casos de prueba derivados**

| Caso | Precondición | Pasos | Resultado esperado |
|---|---|---|---|
| CP-R1 | Formulario de registro vacío | 1. Escribir `ana@ejemplo.com` en Email. 2. Marcar la casilla de términos | El botón se habilita (cambia de color y acepta el clic) |
| CP-R2 | Formulario vacío | 1. Escribir `ana@ejemplo.com` en Email. 2. No marcar la casilla | El botón sigue deshabilitado |
| CP-R3 | Formulario vacío | 1. Dejar Email vacío. 2. Marcar la casilla | El botón sigue deshabilitado |
| CP-R4 | Formulario vacío | No completar nada | El botón está deshabilitado desde la carga de la página |

**Más allá de la tabla (lo que un probador profesional agregaría):**

- **Transiciones de estado del botón:** desde R1, **desmarcar** la casilla o **borrar** el email debe volver a deshabilitarlo. Muchos defectos aparecen cuando el botón se habilita y "nunca se vuelve a apagar".
- **¿Qué significa "completo"?** ¿Un espacio en blanco cuenta como completo? ¿Y un email con formato inválido (`ana@`)? La regla no lo dice: es una **pregunta para el Product Owner** (y posiblemente una partición nueva).
- **Validación en el servidor:** un botón deshabilitado se puede habilitar desde las DevTools del navegador. Hay que verificar que el **servidor** rechace un registro sin términos aceptados.

---

## 11. Ejercicio resuelto: TP1 de la cursada (login con intentos y menú de películas)

> **Origen:** Trabajo Práctico N.° 1 de Metodología de Pruebas de Sistemas (IFTS 29). Se presenta la resolución entregada por un estudiante (anonimizada), **corregida** para que sirva como resolución modelo.

### 11.1 Consigna (enunciado técnico)

Desarrollar en **PSeInt** el pseudocódigo de un algoritmo y aplicarle **pruebas de caja negra** (clases de equivalencia y casos de prueba):

- El algoritmo pide **datos de inicio de sesión** (usuario y contraseña), sobre un tema a elección.
- Si son correctos: da la bienvenida y muestra un **menú con 2 opciones**: visualizar listas de datos o salir.
- Al visualizar listas: hay **3 arreglos** previamente cargados con datos del tema (por ejemplo, películas de terror, drama y comedia). Si el usuario elige una categoría, se muestran **solo** los elementos de ese arreglo.
- **El programa debe volver siempre al menú inicial**, para visualizar otro arreglo o terminar.
- Si el usuario o la contraseña son incorrectos (los correctos están guardados de antemano, como si vinieran de una base de datos), muestra un error y **resta un intento** (3 en total). Al tercer error, termina e informa que no se pudo iniciar sesión.

### 11.2 Requisitos e historias de usuario

La resolución primero enumera los **requisitos**: pedir usuario y contraseña; validarlos (correctos → menú; incorrectos → restar un intento, máximo 3); opción "visualizar listas" → mostrar los arreglos; opción "salir" → terminar; intentos agotados → informar que no se pudo iniciar sesión.

Luego los expresa como **historias de usuario con pruebas de usuario** (el formato de la Semana 2, ver [Requisitos e historias](06-requisitos-e-historias-de-usuario.md), sección 10):

| Historia | Pruebas de usuario (resumen) |
|---|---|
| **Ingresar al sistema.** Como usuario registrado, quiero ingresar mi usuario y contraseña para acceder al sistema de películas. *Nota: el sistema informa los datos incorrectos para corregirlos antes de que se bloqueen los intentos.* | Credenciales correctas → ingresa · usuario correcto y contraseña incorrecta → no ingresa · usuario incorrecto y contraseña correcta → no ingresa · ambos vacíos → mensaje de error · datos incorrectos → muestra los intentos restantes · agotar los intentos → bloquea · falla en el segundo intento y acierta en el tercero → ingresa |
| **Visualizar opciones del menú principal.** Como usuario, quiero ver un menú después de iniciar sesión para navegar por las funciones. | Muestra "1. Visualizar listas de películas" y "2. Salir" · opción 1 → muestra las categorías · opción 2 → termina · ~~cualquier otra entrada → el sistema finaliza~~ **→ informa el error y vuelve al menú** |
| **Visualizar categorías de películas.** Como usuario autenticado, quiero elegir una categoría para ver sus películas. | Muestra Terror, Drama y Comedia · categoría válida → muestra su lista · ~~categoría inválida → el sistema finaliza~~ **→ informa el error y vuelve al menú** |
| **Visualizar el listado de películas de [CATEGORÍA].** Como usuario, quiero ver las películas de una categoría para elegir una de mi interés. *(Se replica para las 3 categorías.)* | Muestra las 3 películas de la categoría · sin errores ni cierres inesperados · categoría inexistente (4, negativo) → "La categoría seleccionada no es correcta" · entradas no numéricas → se manejan correctamente |
| **Bloquear el ingreso tras intentos fallidos.** Como administrador, quiero bloquear el acceso después de 3 intentos fallidos para evitar accesos no autorizados. | Tres errores seguidos → no permite más intentos · reiniciar el sistema → se puede volver a intentar |

**Datos de las categorías:** Terror (*El proyecto Blair Witch*, *El exorcista*, *La masacre de Texas*), Drama (*Sueños de fuga*, *La lista de Schindler*, *El padrino*) y Comedia (*Zoolander*, *Kung Fu Sion*, *Borat*).

### 11.3 Clases de equivalencia

| Condición externa | Clases válidas | Clases inválidas |
|---|---|---|
| ***Entrada*** | | |
| Usuario | (1) `admin` | (2) Cualquier otra cadena · 📌 (2a) vacío · (2b) `Admin` (otra mayúscula) · (2c) `admin ` (con espacio) |
| Contraseña | (3) `password123` | (4) Cualquier otra cadena · 📌 (4a) vacía |
| Número de intento | (5) Intento 1, 2 o 3 con credenciales correctas | (6) Cuarto intento (ya bloqueado) |
| Opción del menú | (7) 1 (visualizar) · (8) 2 (salir) | (9) Otro número (0, 3, negativo) · (10) Texto no numérico o vacío |
| Opción de categoría | (11) 1 Terror · (12) 2 Drama · (13) 3 Comedia | (14) Otro número (0, 4, negativo) · (15) Texto no numérico o vacío |
| ***Salida*** | | |
| Inicio de sesión | (16) Bienvenida y menú | (17) "Datos incorrectos. Intentos restantes: N" · (18) "Datos incorrectos. No se pudo loguear. Fin del programa." |
| Listado | (19) Solo las 3 películas de la categoría elegida, y vuelve al menú | (20) "La categoría seleccionada no es correcta", y vuelve al menú |
| Menú | (21) Fin del programa al elegir "Salir" | (22) "La opción seleccionada no es válida", y vuelve al menú |

### 11.4 Casos de prueba

| ID | Nombre | Precondiciones | Pasos | Resultado esperado | Clases |
|---|---|---|---|---|---|
| CP01 | Inicio de sesión exitoso | Programa iniciado; 3 intentos | Usuario `admin`; contraseña `password123` | Bienvenida y menú de opciones | 1, 3, 5, 16 |
| CP02 | Usuario incorrecto | Programa iniciado; 3 intentos | Usuario `wrongUser`; contraseña `password123` | "Datos incorrectos. Intentos restantes: 2" | 2, 17 |
| CP03 | Contraseña incorrecta | Programa iniciado; 3 intentos | Usuario `admin`; contraseña `wrongPassword` | "Datos incorrectos. Intentos restantes: 2" | 4, 17 |
| CP04 | Intentos agotados | Programa iniciado; **ya falló 2 veces** (1 intento restante) | Usuario `wrongUser`; contraseña `wrongPassword` | "Datos incorrectos. No se pudo loguear. Fin del programa." y termina | 2, 18 |
| CP05 | Ver películas de Terror | Sesión iniciada | Opción `1`; categoría `1` | Solo *El proyecto Blair Witch*, *El exorcista* y *La masacre de Texas*; **vuelve al menú** | 7, 11, 19 |
| CP06 | Salir | Sesión iniciada | Opción `2` | Fin del programa | 8, 21 |
| CP07 | Categoría inválida | Sesión iniciada | Opción `1`; categoría `4` | "La categoría seleccionada no es correcta"; **vuelve al menú** | 14, 20 |
| CP08 | Ver películas de Drama y de Comedia | Sesión iniciada | Opción `1`, categoría `2`; luego opción `1`, categoría `3`; luego opción `2` | Las 3 películas de Drama, el menú, las 3 de Comedia, el menú y el fin | 12, 13, 19 |
| CP09 | Opción de menú inválida | Sesión iniciada | Opción `3`; luego opción `2` | "La opción seleccionada no es válida"; vuelve al menú; luego termina | 9, 22 |
| CP10 | Entrada no numérica | Sesión iniciada | Opción `a`; luego opción `1`, categoría `x` | Error de opción, vuelve al menú; error de categoría, vuelve al menú | 10, 15, 20, 22 |
| CP11 | Acierta en el último intento | Programa iniciado; ya falló 2 veces | Usuario `admin`; contraseña `password123` | Bienvenida y menú | 1, 3, 5, 16 |

### 11.5 Valores frontera

| Elemento | Valores válidos | Valores inválidos | Descripción |
|---|---|---|---|
| Intentos de inicio de sesión | Acertar en el **1.°** y en el **3.°** intento | Fallar el **3.°** intento (no hay 4.°) | Hasta 3 intentos; al tercer error termina |
| Opciones del menú | **1** y **2** | **0** y **3** | Fuera de 1–2 es inválido |
| Categorías | **1** y **3** (y 2) | **0** y **4** | Fuera de 1–3 es inválido |

### 11.6 Correcciones respecto de la entrega original

> 🔄 **Lo que se corrigió y por qué:**
> 1. **El programa no volvía al menú.** La consigna pide que **siempre vuelva al menú inicial**, pero el pseudocódigo mostraba la lista (o el error) y terminaba. Es un **defecto** respecto del requisito.
> 2. **Las pruebas se adaptaron a la implementación.** Varias pruebas de usuario esperaban que "el sistema finalice su ejecución" ante una opción o categoría inválida, y una historia lo agregaba como nota ("finalizando su ejecución"). Es un error conceptual importante: **el resultado esperado sale del requisito (la base de prueba), no de lo que hace el código**. Si la prueba se escribe mirando el código, el defecto queda "aprobado". Corregido en la sección 11.2 y en los casos CP07, CP09 y CP10.
> 3. **Clases de salida mal planteadas.** El original tenía clases de salida inválidas como "no mostrar películas o mostrar una categoría incorrecta" o "no finalizar correctamente". Eso no es una **clase de equivalencia**, sino la descripción de un **fallo**. Las clases de salida inválidas son las **respuestas de error que el sistema debe dar** (17, 18, 20, 22).
> 4. **"Intentos restantes" no es una entrada del usuario.** El original la modelaba como entrada con la clase válida "1 ≤ intentos ≤ 3". El usuario no ingresa los intentos: es un **estado interno**. Se modeló como "número de intento" y sus salidas (17 y 18).
> 5. **Casos con datos ambiguos.** CP05 decía "categoría 1, 2 o 3" y CP08 usaba "[CATEGORÍA]" genérica. Un caso de prueba debe tener **datos concretos** para que cualquiera lo ejecute igual. Se separó en casos con datos explícitos (CP05 y CP08).
> 6. **Faltaban casos.** La prueba de usuario "falla en el segundo intento y acierta en el tercero" no tenía caso (es el **valor frontera** más interesante: CP11). Tampoco había casos para la opción de menú inválida ni para entradas no numéricas (CP09 y CP10).
> 7. **Valores frontera de los intentos.** El original proponía 3 y 1 como válidos y 0 como inválido. Lo que conviene probar son los **intentos en los que se acierta o se falla**: acertar en el 3.° (válido) y fallar el 3.° (bloquea).
> 8. **Particiones que surgen de la predicción de errores** (📌): usuario vacío, con otra mayúscula o con espacios (2a–2c), contraseña vacía (4a). En PSeInt, además, `Leer` sobre una variable `Entero` falla si el usuario escribe letras: el pseudocódigo no manejaba esa entrada.

<details>
<summary>Ver versión original de la entrega (pseudocódigo PSeInt)</summary>

```text
Algoritmo TP1_MetodologiaPruebasSistemas
	Definir userCorrecto, passCorrecto Como Cadena;
	Definir userIngresado, passIngresado Como Cadena;
	Definir LoginCorrecto Como Logico;
	Definir intentos, i Como Entero;
	Definir opcionMenu, opcionGenero Como Entero;
	Definir arregloTerror, arregloDrama, arregloComedia Como Cadena;
	userCorrecto = "admin";
	passCorrecto = "password123";
	intentos = 3;

	Dimension arregloTerror[3];
	Dimension arregloDrama[3];
	Dimension arregloComedia[3];

	arregloTerror[0] = "El Proyecto Blair Witch";
	arregloTerror[1] = "El Exorcista";
	arregloTerror[2] = "La Masacre de Texas";

	arregloDrama[0] = "Sueños de Fuga";
	arregloDrama[1] = "La Lista de Schindler";
	arregloDrama[2] = "El padrino";

	arregloComedia[0] = "Zoolander";
	arregloComedia[1] = "Kung Fu Sion";
	arregloComedia[2] = "Borat";

	LoginCorrecto = Falso;

	Mientras intentos > 0 Y LoginCorrecto = Falso Hacer
		Escribir "Ingrese su usuario:";
		Leer userIngresado;
		Escribir "Ingrese su contraseña:";
		Leer passIngresado;
		Si userIngresado <> userCorrecto O passIngresado <> passCorrecto Entonces
			intentos = intentos - 1;
			Escribir "Datos incorrectos. Intentos restantes: ", intentos;
		SiNo
			LoginCorrecto = Verdadero;
		FinSi;
	FinMientras;

	Si intentos = 0 Entonces
		Escribir "No se pudo loguear. Fin del programa.";
	SiNo
		Escribir "Menú de opciones:";
		Escribir "1. Visualizar listas de películas";
		Escribir "2. Salir";
		Leer opcionMenu;

		Si opcionMenu <> 1 Y opcionMenu <> 2 Entonces
			Escribir "La opción seleccionada no es válida. Fin del programa";
		SiNo
			Si opcionMenu = 1 Entonces
				Escribir "Seleccione categoría: 1.Terror 2.Drama 3.Comedia";
				Escribir "1.Terror";
				Escribir "2.Drama";
				Escribir "3.Comedia";
				Leer opcionGenero;
				Segun opcionGenero Hacer
					1:
						Para i = 0 Hasta 2 Hacer;
							Escribir arregloTerror[i];
						FinPara;
					2:
						Para i = 0 Hasta 2 Hacer
							Escribir arregloDrama[i];
						FinPara;
					3:
						Para i = 0 Hasta 2 Hacer
							Escribir arregloComedia[i];
						FinPara;
					De Otro Modo:
						Escribir "La Categoría seleccionada no es correcta. Fin del programa";
				FinSegun;
			FinSi;
		FinSi
	FinSi

FinAlgoritmo
```

> Notas sobre el original: (1) después de mostrar una lista o un error, el algoritmo llega a `FinAlgoritmo`: no hay un bucle que vuelva al menú (corrección 1); (2) el código usa índices desde **0** (`arregloTerror[0]`): en PSeInt, que los arreglos empiecen en 0 o en 1 depende de la configuración del perfil de lenguaje, así que hay que verificar que el perfil usado admita base 0; (3) la condición `intentos = 0` después del bucle funciona, pero es más claro preguntar por `LoginCorrecto`.

</details>

### 11.7 La versión en JavaScript

La versión ejecutable separa la **lógica** (funciones puras, que se prueban con pruebas unitarias) de la **entrada y salida** (inyectada, para probar el flujo completo sin una persona escribiendo). El núcleo, con el bucle que **vuelve siempre al menú**:

```javascript
// src/app.js (extracto)
async function ejecutarPrograma({ leer, escribir }, opcionesLogin) {
  const login = crearControlDeLogin(opcionesLogin);

  // 1. Inicio de sesión: hasta agotar los intentos
  for (;;) {
    const usuario = await leer('Ingrese su usuario: ');
    const contrasena = await leer('Ingrese su contraseña: ');
    const resultado = login.intentar(usuario, contrasena);
    escribir(resultado.mensaje);
    if (resultado.estado === ESTADOS.EXITO) break;
    if (resultado.estado === ESTADOS.BLOQUEADO) return 'BLOQUEADO';
  }

  // 2. Menú: SIEMPRE se vuelve a él, hasta que el usuario elige "Salir"
  for (;;) {
    const { accion, mensaje } = procesarOpcionMenu(await leer(`${TEXTO_MENU}\n> `));
    if (accion === ACCIONES.SALIR) { escribir(mensaje); return 'SALIDA_NORMAL'; }
    if (accion === ACCIONES.INVALIDA) { escribir(mensaje); continue; }

    const resultado = obtenerPeliculas(await leer(`${TEXTO_CATEGORIAS}\n> `));
    escribir(resultado.ok
      ? [`Películas de ${resultado.categoria}:`, ...resultado.peliculas.map((p) => `- ${p}`)].join('\n')
      : resultado.mensaje);
  }
}
```

Y una prueba del flujo completo con entrada simulada (los valores frontera de los intentos):

```javascript
test('tres logins fallidos: bloquea y termina sin mostrar el menú', async () => {
  const { io, salida } = crearIO(['a', 'a', 'b', 'b', 'c', 'c']);

  const fin = await ejecutarPrograma(io);

  expect(fin).toBe('BLOQUEADO');
  expect(salida).toEqual([
    'Datos incorrectos. Intentos restantes: 2',
    'Datos incorrectos. Intentos restantes: 1',
    'Datos incorrectos. No se pudo loguear. Fin del programa.',
  ]);
});
```

Cada caso de la sección 11.4 tiene su prueba automatizada (tabla de correspondencia en el `README.md` del ejemplo). Las 42 pruebas se ejecutaron y **pasan**.

---

## 12. Resumen

- La **caja negra** deriva casos de la especificación. La prueba exhaustiva es imposible: hay que maximizar errores encontrados con pocos casos.
- **EP:** dividir los datos en particiones que el sistema trata igual; probar un valor por partición; **muchas más inválidas que válidas**. Casos: muchas válidas por caso, **una inválida por caso**. Cobertura = particiones ejercitadas / identificadas.
- **BVA:** los defectos viven en los bordes (error por uno). **2 valores**: frontera y vecino de la partición adyacente. **3 valores**: frontera y sus dos vecinos (más riguroso). Aplicar también a **salidas**, textos, archivos y fechas.
- **Tablas de decisión:** todas las combinaciones de condiciones (2ⁿ) con sus acciones; se pueden colapsar con "–". Cobertura = reglas factibles ejercitadas.
- **Transición de estado:** estados, eventos, transiciones válidas e **inválidas**. Cobertura de todos los estados < transiciones válidas (0-switch) < todas las transiciones.
- **Grafos causa-efecto:** fuera del CTFL v4.0; desembocan en una tabla de decisión.
- **Combinar métodos:** BVA + EP + predicción de errores + caja blanca.

---

📚 **Fuentes de este archivo:** Talento Tech — Clase 6 (completa: fuerza bruta vs. estrategia, fundamento, EP, BVA, fronteras no numéricas, estrategia combinada, preguntas, ejercicio) y Clase 7 (completa: semáforo, tablas de decisión, préstamo, equipaje, transición de estados, documento, preguntas, ejercicio) · IFTS 29 — Semana 2 (sección 1 Estrategias, sección 2 Caja negra y prueba exhaustiva de entradas, sección 7 Métodos de caja negra, sección 8 Clases de equivalencia, sección 9 Valores límite, sección 10 Grafos causa-efecto, sección 12 Combinar métodos) · ISTQB CTFL v4.0 Programa de Estudio (ES) / v4.0.1, secciones 4.1 y 4.2
