# Pruebas estáticas: revisiones, inspecciones y análisis estático

> **Capítulo CTFL:** 3 — Prueba estática (FL-3.1.1 a FL-3.2.5)
> **Fuentes:** IFTS 29 Semana 5 (completa) · IFTS 29 Semana 1 (sección 7, enfoque estático) · Programa de estudio CTFL v4.0 (ES) / v4.0.1 · ISO/IEC 20246:2017
> **Convenciones:** ver [Índice y guía](00-indice-y-guia.md). 📌 = ampliación · 🔄 = actualización · ⚠️ = fuera del CTFL

---

## Objetivos de aprendizaje de esta unidad

**De las cursadas** *(IFTS S5)*

- Comprender el propósito de las pruebas estáticas y por qué detectan errores temprano, reduciendo el costo de corregirlos.
- Aplicar el método de inspección de código: conformación del equipo, roles, sesiones y actitud constructiva.
- Usar un checklist de errores (Myers) para revisar código por categorías.
- Aplicar el método de *walkthrough* y diferenciarlo de la inspección.
- Reconocer las pruebas de escritorio y la evaluación entre pares (lectura de código) y sus límites.

**Del CTFL v4.0.1 cubiertos aquí**

| Código | Nivel | Objetivo |
|---|---|---|
| FL-3.1.1 | K1 | Reconocer los tipos de productos que pueden examinarse con las distintas técnicas de prueba estática |
| FL-3.1.2 | K2 | Explicar el valor de la prueba estática |
| FL-3.1.3 | K2 | Comparar y contrastar la prueba estática y la dinámica |
| FL-3.2.1 | K1 | Identificar los beneficios de la retroalimentación temprana y frecuente de los implicados |
| FL-3.2.2 | K2 | Resumir las actividades del proceso de revisión |
| FL-3.2.3 | K1 | Recordar qué responsabilidades se asignan a los roles principales en una revisión |
| FL-3.2.4 | K2 | Comparar y contrastar los diferentes tipos de revisión |
| FL-3.2.5 | K1 | Recordar los factores que contribuyen al éxito de una revisión |

---

## 1. Introducción: el enfoque estático

En [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 9 vimos los enfoques que ayudan con la verificación y la validación. Recordemos la definición:

Con el **enfoque estático** buscamos errores o defectos **sin necesidad de ejecutar el sistema**, y se aplica en **todas las etapas** del desarrollo. Consiste en:

- realizar un **análisis**;
- **comprobar las representaciones del sistema** con el documento de requisitos, los diagramas de diseño y el código fuente;
- **usar herramientas** para el análisis.

Los métodos del enfoque estático permiten **encontrar errores temprano**, disminuyendo el costo de corregirlos y aumentando la probabilidad de corregirlos bien.

> 🔄 **Correcciones al material.**
> 1. IFTS S5 dice que las técnicas del enfoque estático son "refactoring, mocking, stubbing". Es una confusión: la **refactorización** es una práctica de desarrollo (mejorar el código sin cambiar su comportamiento) y los **mocks y stubs** son dobles de prueba que se usan en **pruebas dinámicas** (se ejecuta el código). Se tratan en [Pruebas unitarias](17-pruebas-unitarias-y-dobles.md). Las técnicas estáticas son las **revisiones** (inspección, *walkthrough*, revisión técnica, revisión informal, prueba de escritorio) y el **análisis estático** con herramientas.
> 2. El material dice que las estrategias de caja negra y caja blanca y las técnicas estáticas "son pruebas humanas, no automáticas". La caja negra y la caja blanca son **dinámicas** y pueden ser **manuales o automatizadas**. Las que son "humanas" (no ejecutadas por computadora) son las **revisiones**; el análisis estático, en cambio, lo hace una herramienta.
> 3. Las herramientas que cita (Crucible y el *diff* de GitHub) se actualizaron en [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 9.1: Crucible está discontinuado; hoy se revisa en *pull requests* y se analiza con *linters* y SonarQube/CodeQL (ver la sección 9).

📚 *IFTS S5 · IFTS S1*

---

## 2. Qué se puede revisar y por qué vale la pena

### 2.1 Productos que se pueden examinar (FL-3.1.1)

> 📌 **Ampliación.** **Casi cualquier producto de trabajo** puede examinarse con prueba estática: especificaciones de requisitos, historias de usuario y criterios de aceptación, documentos de arquitectura y diseño, código fuente, planes de prueba, casos de prueba, guiones automatizados, manuales de usuario, contratos, planes de proyecto, calendarios, presupuestos, sitios web y modelos.
>
> - **Revisiones:** sirven para cualquier producto que las personas puedan **leer y entender**.
> - **Análisis estático:** sirve para productos con **estructura formal** que una herramienta pueda procesar: código, modelos, documentos con sintaxis formal (por ejemplo, un archivo de configuración o un esquema).
>
> No son adecuados: productos difíciles de interpretar por personas o que no deberían analizarse con herramientas (por ejemplo, código ejecutable de terceros por razones legales).

Los tres métodos humanos que desarrolla el material IFTS (inspecciones, *walkthroughs* y pruebas de escritorio) están **orientados al código** y pueden usarse en **cualquier etapa** del desarrollo.

### 2.2 El valor de la prueba estática (FL-3.1.2)

Comparación con las pruebas dinámicas (caja negra), según el material:

- **Localización precisa:** cuando se encuentra un error, **se localiza exactamente en el código**. En la caja negra solo recibimos un resultado inesperado (un síntoma).
- **Errores en masa:** estos procesos frecuentemente exponen **muchos errores a la vez**, que luego se corrigen también en conjunto. En las técnicas computarizadas o de caja negra, cada fallo expone un síntoma y los errores se detectan y corrigen de a uno.
- **Eficacia:** los métodos humanos de prueba estática suelen encontrar entre un **30% y un 70%** de los errores de programación o de lógica típicos de los desarrolladores.
- **Limitación:** **no son efectivos** para detectar errores de diseño de alto nivel, como los cometidos en el análisis de requisitos.
- **Crítica frecuente:** que solo encuentran los errores "fáciles", triviales de hallar con métodos automáticos, mientras que los más oscuros y complicados no se encuentran a mano.
- **Complementariedad:** cada tipo de técnica (manual o automatizada) tiene sus "errores favoritos": los métodos manuales son mejores para algunos tipos de errores y los automáticos para otros. **La eficiencia de detección baja si falta alguno de los dos.**
- **Cambios a programas existentes:** son tan o más valiosos al probar **modificaciones** que al probar programas nuevos. Modificar un programa existente es **más propenso a errores** que escribirlo desde cero, así que las modificaciones deben revisarse con más rigor, además de hacer regresión.

📚 *IFTS S5*

> 📌 **Ampliación — el valor según el CTFL.**
> - Detecta defectos **en las fases más tempranas**, incluso antes de que haya código ejecutable (principio 3).
> - Encuentra defectos que la prueba dinámica **no puede** encontrar: código inalcanzable, patrones de diseño mal aplicados, defectos en productos no ejecutables (un requisito ambiguo, un caso de prueba equivocado).
> - Permite evaluar la calidad de los productos de trabajo y **generar confianza** en ellos.
> - Al verificar requisitos con los implicados, asegura que **describan sus necesidades reales**.
> - Mejora la **comunicación** y la comprensión compartida entre los participantes.
> - Aunque las revisiones cuestan, el costo total del proyecto suele ser **mucho menor**, porque se gasta menos en corregir defectos tarde.
> - El análisis estático detecta algunos defectos de código **con menos esfuerzo** que la prueba dinámica, y suele generar menos defectos de código y menos esfuerzo total de desarrollo.

### 2.3 Diferencias entre prueba estática y dinámica (FL-3.1.3)

> 📌 **Ampliación.** Ambas tienen el mismo objetivo general (evaluar la calidad y encontrar defectos lo antes posible) y **se complementan**, porque encuentran tipos distintos de defectos.
>
> | Prueba estática | Prueba dinámica |
> |---|---|
> | Encuentra **defectos directamente** | Provoca **fallos**, a partir de los cuales se buscan los defectos |
> | Puede aplicarse a productos **no ejecutables** | Solo a productos **ejecutables** |
> | Puede encontrar defectos en código que **rara vez se ejecuta** o es difícil de alcanzar dinámicamente | Depende de los casos de prueba diseñados |
> | Sirve para medir características **no dependientes de la ejecución**, como la **mantenibilidad** | Sirve para medir características que **dependen de la ejecución**, como el **rendimiento** |
>
> **Defectos típicos que se encuentran más fácil o más barato con prueba estática:**
> - en **requisitos**: inconsistencias, ambigüedades, contradicciones, omisiones, inexactitudes, duplicaciones;
> - en **diseño**: estructuras de base de datos ineficientes, modularización pobre;
> - **de codificación**: variables con valores indefinidos, variables declaradas y nunca usadas, código inalcanzable, código duplicado, complejidad excesiva;
> - **desviaciones de estándares**: incumplimiento de convenciones de nombres o de estilo;
> - en **especificaciones de interfaz**: número, tipo u orden de parámetros que no coinciden;
> - **vulnerabilidades de seguridad**: desbordamientos de búfer, inyección de código;
> - **huecos o inexactitudes en la cobertura de la base de prueba**: por ejemplo, criterios de aceptación sin pruebas.

---

## 3. Retroalimentación temprana y el proceso de revisión

### 3.1 Beneficios de la retroalimentación temprana y frecuente (FL-3.2.1)

> 📌 **Ampliación.** Involucrar a los implicados **temprano y seguido** permite detectar a tiempo problemas de calidad. Si los implicados casi no participan durante el desarrollo, el producto puede no cumplir su visión original o actual: hay que rehacer trabajo, se incumplen plazos, se culpan unos a otros y hasta puede fracasar el proyecto. La retroalimentación frecuente **evita malentendidos sobre los requisitos** y asegura que los cambios se entiendan e implementen antes. El equipo construye lo que los implicados necesitan y puede concentrarse en las funciones que más valor aportan. En ágil, esto ocurre en el refinamiento, las demos del *sprint review* y la colaboración diaria (ver [Requisitos e historias](06-requisitos-e-historias-de-usuario.md)).

### 3.2 El proceso de revisión (FL-3.2.2)

> 📌 **Ampliación.** La norma **ISO/IEC 20246** define un proceso genérico de revisión. El CTFL lo presenta con estas actividades, que se adaptan según la formalidad:
>
> ```text
> Planificación → Inicio de la revisión → Revisión individual → Comunicación y análisis → Corrección e informe
> ```
>
> | Actividad | Qué se hace |
> |---|---|
> | **Planificación** | Definir el alcance: propósito, producto a revisar, características de calidad a evaluar, áreas de foco, criterios de salida, información de apoyo (estándares), esfuerzo y plazos |
> | **Inicio de la revisión** | Asegurar que todos estén preparados: acceso al producto, roles y responsabilidades claros, materiales disponibles |
> | **Revisión individual** | Cada revisor evalúa el producto, con una o más técnicas (por ejemplo, revisión basada en lista de comprobación o en escenarios), y registra **anomalías, recomendaciones y preguntas** |
> | **Comunicación y análisis** | Las anomalías se analizan y discuten (a menudo en una reunión): se decide su estado, quién es responsable y qué acciones tomar. También se evalúa la calidad del producto y se decide si se cumplen los criterios de salida |
> | **Corrección e informe** | Se crea un informe de defecto por cada uno (para seguir las acciones correctivas). Al cumplirse los criterios de salida, el producto se acepta y se informan los resultados |
>
> Así, las sesiones de inspección y *walkthrough* que describe el material IFTS (secciones 4 y 6) son implementaciones concretas de este proceso.

### 3.3 Roles en las revisiones (FL-3.2.3)

> 📌 **Ampliación.** Roles principales según el CTFL:
>
> | Rol | Responsabilidad |
> |---|---|
> | **Gerente** (*manager*) | Decide qué revisar y aporta recursos (personal, tiempo) |
> | **Autor** | Crea y corrige el producto revisado |
> | **Moderador / facilitador** | Asegura que las reuniones funcionen bien: mediación, gestión del tiempo, ambiente seguro donde todos puedan opinar |
> | **Escriba / registrador** | Recopila las anomalías de los revisores y registra la información de la revisión (decisiones, anomalías nuevas encontradas en la reunión) |
> | **Revisor** | Revisa el producto. Puede ser alguien del proyecto, un experto en la materia o cualquier implicado |
> | **Líder de la revisión** | Responsabilidad general sobre la revisión: decide quién participa y organiza cuándo y dónde |
>
> Según el tipo de revisión, una persona puede cumplir varios roles.

---

## 4. Método 1: Inspecciones de código

Una **inspección de código** es un conjunto de procedimientos y técnicas de **detección de errores** para realizar **en grupo**. La mayoría de las discusiones sobre esta técnica se enfocan en procedimientos, formularios y otras formalidades; acá nos enfocamos en la **detección de errores**, luego de una breve introducción al procedimiento.

Es un **método formal**: tiene varias formalidades y su resultado es un **documento con todos los errores encontrados**.

### 4.1 Lo que comparten inspecciones y *walkthroughs*

- Ambos métodos involucran un **equipo de personas leyendo o inspeccionando visualmente** un programa.
- Los participantes deben hacer **trabajo previo** a la reunión.
- El punto culminante es un **"encuentro de mentes"** en una reunión con todos los involucrados.
- El objetivo de la reunión es **encontrar errores, no encontrar las soluciones**: sirven para **probar, no para depurar**.
- Son ampliamente usados, en línea con los principios de prueba de la semana 1.
- Revisa un grupo de **3 a 4 desarrolladores** (número óptimo).
- **Solo uno de los participantes es el autor** del programa: la mayoría no estuvo involucrada en su desarrollo (principio 2 de Myers).
- Son una **mejora sobre las pruebas de escritorio**, donde un programador lee su propio código antes de probarlo.

### 4.2 Conformación del equipo de inspección

Un equipo de inspección suele tener **4 personas** con roles y tareas específicas:

| Miembro | Perfil | Tareas |
|---|---|---|
| **1. Moderador/a** | Equivalente al ingeniero de control de calidad. Programador competente, pero **no es el autor** ni conoce los detalles del programa | Distribuir los materiales · planificar la fecha · liderar la sesión · registrar todos los errores · asegurarse de que se corrijan |
| **2. Programador/a** | Quien escribió el código a inspeccionar | Preparar el código · explicarlo · tomar notas |
| **3. Diseñador/a del programa** (si es otra persona) | Garantiza que el código respete el **diseño original** | Revisar el diseño original · comprobar la consistencia del diseño · colaborar en mejoras de diseño |
| **4. Especialista en pruebas** | Experto en testing, familiarizado con los **errores de programación más comunes** | Identificar errores comunes · revisar informes de pruebas · realizar pruebas adicionales · evaluar la estructura del código · comprobar la documentación · generar informes claros |

### 4.3 Sesiones de una reunión de inspección

**Planificación (antes):** varios días antes, el moderador **distribuye** el listado del programa y las especificaciones de diseño. Cada miembro debe revisar y comprender el material antes del encuentro.

**Durante la sesión:** el moderador guía la reunión, manteniéndola **enfocada en la búsqueda de errores y no en su corrección**. Los errores se corrigen después, a cargo del programador.

1. **Narración del programa:** el programador presenta el código y explica su lógica **sentencia por sentencia**. Los participantes plantean preguntas y dudas durante la narración para identificar posibles errores en tiempo real. **A menudo, el propio programador encuentra la mayoría de los errores** durante esta etapa, al explicar su código en voz alta.
2. **Revisión con un checklist:** el programa se analiza con una lista de errores comunes de programación (ver la sección 5).

**Después de la sesión:** el programador recibe la **lista de errores** detectados. Si hay muchos errores o correcciones complejas, puede programarse **otra inspección** para verificar las correcciones. La lista se analiza y **categoriza según el checklist**, lo que ayuda a refinar futuras inspecciones.

**Duración y ritmo:**
- Requiere un ambiente **sin interrupciones**.
- La duración óptima es de **90 a 120 minutos**, porque es mentalmente exigente; las sesiones más largas rinden menos por la fatiga.
- La velocidad de revisión es de aproximadamente **150 líneas (sentencias) por hora**.
- Para programas extensos se hacen **varias sesiones**, cada una sobre módulos relacionados entre sí.

### 4.4 Actitud constructiva en las reuniones

Para que la inspección sea efectiva, el equipo debe adoptar la **actitud apropiada**:

- **Actitud defensiva:** si el desarrollador ve la inspección como un **ataque personal** y se pone a la defensiva, el proceso no será efectivo.
- **Actitud proactiva:** el equipo tiene presente que el objetivo es **encontrar errores en el código para mejorar su calidad**.

Por eso muchos sugieren que los resultados de la inspección sean **confidenciales** y se compartan solo entre los participantes. Si los jefes de proyecto u organizaciones los usan para otra cosa (por ejemplo, para concluir que un desarrollador es incompetente), el proceso pierde su objetivo y nadie querrá participar.

### 4.5 Beneficios secundarios: fortalecer al equipo

Además de encontrar errores, la inspección tiene beneficios secundarios:

- El programador recibe **retroalimentación** sobre su estilo de programación, la elección de algoritmos y sus técnicas. Los demás participantes **aprenden** al ver los algoritmos y errores de otros.
- Permite **identificar temprano las secciones más propensas a errores**, para concentrar en ellas el análisis con otros métodos (principio 9 de Myers; principio 4 del ISTQB: los defectos se agrupan).
- **Refuerza el trabajo en equipo** en el proyecto inspeccionado y en todos los proyectos de los participantes; las relaciones evolucionan sin rivalidades y se fomenta la cooperación para un desarrollo más eficiente y confiable.

📚 *IFTS S5*

---

## 5. Checklist de errores para las inspecciones (Myers)

Una parte importante de la inspección es usar un **checklist** para examinar el programa en busca de errores comunes.

### 5.1 Un checklist mal enfocado

Algunos checklists incluyen elementos que **no apuntan a detectar errores**, sino a cuestiones de estilo. Por ejemplo:

- ¿Los comentarios son precisos y significativos?
- ¿Los bloques de código están alineados adecuadamente?
- ¿El código cumple con los requisitos y especificaciones de diseño?
- ¿Las variables tienen nombres descriptivos?
- ¿Se siguen las convenciones de estilo de codificación?

Estos elementos abordan estilo y buenas prácticas, pero no identifican errores específicos. **Un checklist efectivo debe centrarse** en la verificación de límites, la validación de entradas, el manejo de excepciones y otros problemas que causan errores.

> 📌 **Matiz.** Las convenciones de estilo siguen siendo valiosas para la **mantenibilidad**, pero hoy se verifican **automáticamente** con *linters* y formateadores (ESLint, Prettier) en lugar de gastar tiempo humano de la inspección en ellas.

El checklist que sigue está dividido en **8 categorías** y fue compilado por **Glenford Myers** (*The Art of Software Testing*) a lo largo de años de estudio de errores de software. Es mayormente **independiente del lenguaje**.

### 5.2 Errores de referencia de variables o datos

1. **¿Se referencia una variable sin inicializar o sin valor asignado?** Es el error de programación **más frecuente**. Para cada referencia a un dato (variable, elemento de array, campo), hay que intentar "probar" informalmente que tiene un valor asignado en ese punto.
   *Ejemplo:* si tenemos el vector de estudiantes `e` y lo usamos para mostrar su información, `e` debe tener al menos un estudiante cuando se ejecute `e.show()`.
2. **¿Cada índice de array está dentro de los límites de su dimensión?** Con un array de 5 posiciones, nunca se debe usar la posición 6. Y en un vector unidimensional no debemos acceder a `[5][6]` como si fuera una matriz.
3. **¿Todos los índices de array son enteros?** No es un error en todos los lenguajes, pero es una práctica peligrosa: no debería llamarse a la posición `[3.5]`.
4. **¿La memoria referenciada por un puntero o referencia sigue asignada al usarla?** Es el problema de la **referencia colgada** (*dangling reference*): ocurre cuando la vida del puntero es mayor que la de la memoria referenciada. Por ejemplo, un puntero a una variable local de un procedimiento se asigna a una variable global; el procedimiento termina (liberando la variable local) y luego se usa el puntero.
5. **¿El valor de una variable tiene un tipo distinto al que espera el compilador?**
6. **Con punteros o referencias, ¿la posición de memoria tiene los atributos que el compilador espera?**
7. **Si una estructura se referencia en varios procedimientos o subrutinas, ¿está definida igual en todos?**
8. **En lenguajes orientados a objetos, ¿se cumplen todos los requisitos de la herencia en la clase hija?**

### 5.3 Errores de declaración de datos

1. **¿Todas las variables se declararon explícitamente?** No hacerlo no siempre es un error, pero es fuente de problemas. Por ejemplo, si una subrutina recibe un array como parámetro sin declararlo como tal, una referencia podría interpretarse como una llamada a función. Además, si una variable no se declara en un procedimiento o bloque, puede asumirse que es compartida con el resto del programa.
2. **Si los atributos de una clase no están explícitamente declarados, ¿se entienden los valores por defecto?** En Java, por ejemplo, los valores por defecto suelen sorprender.
3. **Cuando una variable se inicializa en su declaración, ¿está bien inicializada?** La inicialización de arrays y *strings* es propensa a errores en muchos lenguajes.
4. **¿Cada variable tiene la longitud y el tipo correctos?**
5. **¿La inicialización es consistente con el tipo de memoria?** Por ejemplo, en Fortran, si una variable de una subrutina debe reinicializarse en cada llamada, debe inicializarse con una asignación y no con la sentencia `DATA`.
6. **¿Hay variables con nombres parecidos (por ejemplo, `ruta` y `rutas`)?** No es necesariamente un error, pero es una advertencia: se confunden fácilmente y conviene revisarlas dos veces. También pueden reportarse como mala práctica o mejora.

### 5.4 Errores de cálculo

1. **¿Hay cálculos con variables de tipos inconsistentes?** Por ejemplo, sumar un valor numérico con uno no numérico.
2. **¿Hay cálculos mixtos?** Por ejemplo, mezclar coma flotante y enteros. No siempre es un error, pero hay que verificar las reglas de conversión. Ejemplo del error de redondeo con enteros:

```javascript
// En JavaScript todos los números son de coma flotante, así que 1/2 da 0.5.
// Para reproducir el comportamiento de la división entera hay que truncar:
const x = 1;
const y = 2;
const z = Math.trunc(x / y);
console.log(`z = ${z}`); // z = 0
```

<details>
<summary>Ver versión original del material (Java)</summary>

```java
int x = 1;
int y = 2;
int z = 0;
z = x/y;
System.out.println ("z = " + z);
// OUTPUT
// z = 0
```
</details>

3. **¿Hay cálculos con variables del mismo tipo pero de distinta longitud?** Por ejemplo, entre arrays o entre números con distinta cantidad de decimales.
4. **¿La variable destino de una asignación es de un tipo más chico que la expresión?** En Java, `int` usa menos bytes que `long`: guardar el resultado de una operación `long` en un `int` puede desbordarse si el número es grande.
5. **¿Puede haber desbordamiento (*overflow*)?** El resultado puede parecer válido pero ser demasiado grande o chico para el tipo. Un `int` de Java llega hasta 2.147.483.647; sumarle 1 no da 2.147.483.648, sino −2.147.483.648.
6. **¿Puede el divisor de una división ser cero?** Una división por cero lanza una excepción que provoca una falla grave; hay que reportar estos casos para que se controlen y validen.
7. **¿Puede una variable salirse de un rango significativo?** Por ejemplo, una probabilidad siempre debe estar entre 0 y 1.
8. **En expresiones con varios operadores, ¿son correctas las suposiciones sobre el orden de evaluación y la precedencia?**
9. **¿Hay usos inválidos de aritmética entera, sobre todo divisiones?** Si `i` es entero, `2*i/2 == i` depende de si `i` es par o impar y de si se evalúa primero la multiplicación o la división.

> 📌 **Equivalencias en JavaScript.** JavaScript no tiene `int` ni `long`: usa `number` (coma flotante de 64 bits) y `BigInt`. Los errores típicos cambian de forma pero no de fondo:
> - **Precisión decimal:** `0.1 + 0.2 === 0.3` es `false` (da `0.30000000000000004`). Para dinero se trabaja en centavos enteros o con librerías decimales.
> - **Enteros seguros:** por encima de `Number.MAX_SAFE_INTEGER` (2⁵³ − 1) se pierde precisión.
> - **División por cero:** no lanza excepción, devuelve `Infinity` o `NaN`, que se propagan silenciosamente por los cálculos. Es igual de grave y más difícil de notar.
> - **Coerción de tipos:** `'5' + 1` da `'51'` (concatena) y `'5' - 1` da `4`.

### 5.5 Errores de comparación

1. **¿Hay comparaciones entre tipos distintos?** Por ejemplo, un *string* con una fecha o un número.
2. **¿Hay comparaciones mixtas o entre variables de distinta longitud?** Hay que asegurarse de entender las reglas de conversión.
3. **¿Son correctos los operadores de comparación?** Es muy común confundir "mayor que", "menor que", "al menos", "como máximo", "distinto de", "menor o igual", sobre todo con **fechas**.
4. **¿Cada expresión booleana expresa lo que debe?** Son frecuentes los errores con `and` y `or`.
5. **¿Los operandos de un operador booleano son booleanos?** Ejemplos típicos:

| Intención | Incorrecto | Correcto |
|---|---|---|
| `i` está entre 2 y 10 | `2 < i < 10` | `(2 < i) && (i < 10)` |
| `i` es mayor que `x` o que `y` | `i > x \|\| y` | `(i > x) \|\| (i > y)` |
| tres números iguales | `A == B == C` | `(A == B) && (A == C)` |
| `x > y > z` | `x > y > z` | `(x > y) && (y > z)` |

> 📌 En JavaScript, `2 < i < 10` **no da error**: se evalúa como `(2 < i) < 10`, es decir `true < 10` o `false < 10`, que siempre es `true`. Es un defecto silencioso ideal para encontrar en una inspección o con un *linter*.

6. **Con varios operadores booleanos, ¿son correctas las suposiciones sobre precedencia?** En `if ((a == 2) && (b == 2) || (c == 3))`, ¿queda claro sin dudas qué se evalúa primero, `&&` o `||`?
7. **¿La forma en que se evalúan las expresiones booleanas afecta al programa?** `if (x == 0 && (x / y) > z)` puede ser aceptable con evaluación en cortocircuito (si la primera condición es falsa, no se evalúa la segunda), pero causar una división por cero en lenguajes o compiladores que evalúan todo.

### 5.6 Errores de control de flujo

1. **En una rama con muchos caminos (`GOTO` computado, `switch`), ¿puede el índice exceder las opciones?** Con `GOTO (200,300,400), i`, ¿`i` siempre vale 1, 2 o 3?
2. **¿Todos los ciclos terminan en algún momento, o puede haber un bucle infinito?**
3. **¿El programa, módulo o subrutina termina en algún momento?** Un programa puede no necesitarlo, pero toda subrutina debe tener un final alcanzable.
4. **¿Es posible que, por las condiciones de entrada, un ciclo nunca se ejecute?** ¿Es correcto que eso pase?

```javascript
for (let i = x; i <= z; i++) { /* ... */ }  // ¿qué pasa si x > z?
while (noEncontrado) { /* ... */ }          // ¿qué pasa si noEncontrado empieza en false?
```

5. **En un ciclo controlado por iteraciones y por una condición (por ejemplo, una búsqueda), ¿qué pasa si no se obtiene el resultado esperado?** En `DO i=1 TO TABLESIZE WHILE (NOTFOUND)`, ¿qué ocurre si `NOTFOUND` nunca se vuelve falsa? ¿Hay otra condición de corte?
6. **¿Hay errores por una iteración de más o de menos (*off-by-one*)?** Muy común en lenguajes que cuentan desde cero. Este ciclo pretende iterar 10 veces pero itera 11:

```javascript
for (let i = 0; i <= 10; i++) { console.log(i); } // 11 iteraciones (0..10)
for (let i = 0; i < 10; i++)  { console.log(i); } // 10 iteraciones (0..9) ✔
```

<details>
<summary>Ver versión original del material (Java)</summary>

```java
for (int i = 0 ; i <= 10 ; i++) {   // erróneo: 11 iteraciones
    System.out.println(i);
}
for (int i = 0 ; i < 10 ; i++) {    // correcto: 10 iteraciones
    System.out.println(i);
}
```
</details>

7. **¿Cada corchete o llave abierta tiene su cierre?**
8. **¿Hay decisiones no exhaustivas?** Si se esperan los valores 1, 2 o 3, ¿el código asume que es 3 si no es 1 ni 2? ¿Es válida esa suposición?

### 5.7 Errores de interfaces

1. ¿El **número de parámetros** que recibe un módulo coincide con el que se envía en cada llamada? ¿El **orden** es correcto?
2. ¿El **tipo y tamaño** de cada parámetro recibido coincide con el argumento correspondiente?
3. ¿Coinciden las **unidades de medida**? Por ejemplo, una función que espera metros y recibe kilómetros, o grados y recibe radianes.
4. ¿El número de parámetros que **este módulo envía** a otro coincide con lo que el otro espera?
5. ¿El tipo y tamaño de cada parámetro enviado coincide con el esperado?
6. Al invocar **funciones propias del lenguaje**, ¿son correctos el número, tipo y orden de los parámetros?
7. Si un módulo tiene **varios puntos de entrada**, ¿se referencia algún parámetro que no pertenece al punto de entrada actual? Ejemplo en PL/I:

```text
A: PROCEDURE (W, X);
   W = X + 1;
   RETURN;
B: ENTRY (Y, Z);
   Y = X + Z;    /* X no es un parámetro del punto de entrada B */
END;
```

8. ¿Una subrutina **modifica un parámetro** que debería ser solo de entrada?
9. Si hay **variables globales**, ¿tienen la misma definición en todos los módulos que las usan?
10. ¿Se envían **constantes** como parámetros (que la subrutina podría intentar modificar)?

> 📌 En JavaScript, los errores de interfaz son especialmente traicioneros: una función llamada con menos argumentos recibe `undefined` sin error, y con más los ignora. **TypeScript** y **JSDoc** con verificación de tipos detectan muchos de estos errores de forma estática.

### 5.8 Errores de entrada/salida

1. Si se declara explícitamente un archivo, ¿sus atributos son correctos?
2. ¿Son correctos los atributos de la sentencia de apertura del archivo?
3. ¿La especificación de formato de los requisitos coincide con la sentencia de entrada/salida del código?
4. ¿Hay memoria suficiente para el archivo que se quiere leer? ¿Se abrieron archivos antes que este?
5. ¿Se cierran todos los archivos abiertos al terminar de usarlos?
6. ¿Se detectan y manejan bien las condiciones de **fin de archivo**?
7. ¿Se manejan correctamente los errores y excepciones de entrada/salida?
8. ¿Hay errores **ortográficos o gramaticales** en el texto que muestra o imprime el programa?
9. ¿Se manejan bien los errores del tipo **"archivo no encontrado"**?

### 5.9 Otros errores

1. Si el compilador genera una **referencia cruzada de identificadores**, revisar si hay variables que nunca se referencian o se referencian una sola vez.
2. Si genera un **listado de atributos**, verificar que no haya atributos por defecto inesperados.
3. Si el programa compila pero hay mensajes de **advertencia** (*warning*) o **informativos**, revisarlos con cuidado. Las advertencias indican que el compilador sospecha algo de calidad dudosa; los informativos pueden listar variables no declaradas, no usadas o construcciones que impiden la optimización.
4. ¿Es el programa **suficientemente robusto**? ¿Valida toda entrada?
5. ¿**Falta alguna función** del programa?

> 📌 **Hoy, los puntos 1 a 3 los cubre el análisis estático automático** (ver la sección 9): ESLint marca variables no usadas o no definidas, comparaciones sospechosas y código inalcanzable; TypeScript detecta tipos incompatibles y parámetros faltantes. El equipo de inspección puede dedicar su tiempo a lo que la herramienta no ve: lógica de negocio, casos de borde, robustez y funciones faltantes.

📚 *IFTS S5*

---

## 6. Método 2: *Walkthroughs* (recorridos)

El *walkthrough* (en el programa en español, **revisión guiada**; en la industria, **recorrido** o **revisión paso a paso**) es el segundo método de prueba estática humana orientado al código. Tiene mucho en común con la inspección, pero los procedimientos son ligeramente diferentes y usa otra técnica de detección de errores.

- Consiste en una reunión **ininterrumpida de una a dos horas**.
- El equipo tiene entre **3 y 5 personas**, cada una con su rol:
  - **Moderador/a:** rol similar al de la inspección.
  - **Secretario/a:** anota todos los errores encontrados.
  - **Tester:** examina y analiza el código para identificar errores.
- Por supuesto, el **programador** es uno de los participantes. Sugerencias para completar el equipo:
  - un programador altamente experimentado;
  - un experto en el lenguaje de desarrollo;
  - un programador nuevo, que aporte una mirada fresca e imparcial;
  - la persona que eventualmente tendrá que mantener o arreglar el programa;
  - alguien de otro proyecto;
  - alguien del mismo equipo de desarrollo que el programador.

### 6.1 Sesiones de un *walkthrough*

**Planificación:** los participantes reciben el material **varios días antes**, para leer y releer el programa.

**Durante la sesión:** en lugar de limitarse a leer el programa o seguir un checklist, los participantes **"actúan como computadoras"**:

- El tester llega con un conjunto de **casos de prueba en papel**, con entradas representativas y salidas esperadas.
- Cada caso se **ejecuta mentalmente**: los participantes siguen el flujo de la lógica en sus mentes.
- Llevan el **estado del programa** (valores de las variables) en papel o pizarrón.

**Características de esos casos de prueba:**
- **Simples**, para que todos puedan seguir el proceso mental.
- **Pocos**, porque las personas ejecutan programas muchísimo más lento que las máquinas.
- Son **puntos de partida para cuestionar** la lógica del programa y las suposiciones del programador.

En la mayoría de los *walkthroughs*, se descubren **más errores a través del cuestionamiento al programador** que a través de la ejecución mental de los casos.

**Después:** como en las inspecciones, debe haber un **seguimiento** para garantizar que los errores se aborden.

### 6.2 Actitudes en las sesiones

Al igual que en las inspecciones, la actitud es crítica. **Los comentarios deben dirigirse al programa, no al programador.** Los errores no se consideran debilidades de quien los cometió, sino algo **inherente a la dificultad de programar**. Hay que ser **duros con el error y suaves con la persona**.

Los *walkthroughs* tienen beneficios secundarios muy similares a los de las inspecciones:

- identificación de secciones propensas a errores;
- educación sobre errores;
- educación en técnicas de programación;
- educación en estilo de programación.

### 6.3 Caso para analizar: una reunión en tensión

> En una reunión de *walkthrough*, el ambiente estaba cargado de tensión y desconfianza. Los participantes, en lugar de colaborar para mejorar el código, parecían competir por señalar defectos. El programador, visiblemente molesto, se ponía a la defensiva ante cada comentario: en lugar de escuchar, se esforzaba por justificar cada decisión, como si cada problema señalado fuera un ataque personal. El tester parecía disfrutar destacando los errores y, en lugar de aportar de forma constructiva, se limitaba a señalar defectos con tono crítico. A medida que avanzaba la reunión, la tensión crecía y los participantes se enfrascaban en discusiones infructuosas. La falta de una actitud positiva socavaba el propósito del *walkthrough*: identificar y abordar los problemas de forma colaborativa.

**Preguntas de análisis (con respuestas sugeridas):**

1. **¿Cuáles fueron los principales problemas de actitud?**
   > La defensividad del programador (vivía la revisión como un ataque), el tono crítico y casi competitivo del tester (señalar para "ganar", no para mejorar) y la ausencia de un moderador que encauzara la reunión.
2. **¿Cómo influyeron en la dinámica y en el objetivo?**
   > La energía se fue en justificar y discutir, no en entender el código. Probablemente se encontraron menos errores, y los encontrados no quedaron registrados ni acordados.
3. **¿Qué efectos tuvieron en la colaboración?**
   > Se rompió la confianza: el programador va a ocultar o minimizar problemas en futuras revisiones y el resto evitará participar. Es el riesgo de "aislamiento" que describe el CTFL al hablar de independencia.
4. **¿Se abordaron eficazmente los problemas del código?**
   > No: no hubo análisis conjunto ni acuerdo sobre qué corregir.
5. **¿Cómo transformarlas en una reunión constructiva?**
   > Recordar al inicio el objetivo (encontrar defectos en el producto, no evaluar personas); que el moderador gestione los turnos y corte las discusiones de solución ("lo anotamos y lo vemos después"); formular hallazgos como preguntas o hechos observables ("con `x = 0`, esta línea divide por cero") en lugar de juicios ("esto está mal hecho"); separar la reunión de cualquier evaluación de desempeño; y reconocer también lo que está bien.

**Para transformar la reunión en una experiencia positiva:**

- **¿Cómo fomentar colaboración y apoyo mutuo?** Acordar reglas al inicio, rotar roles, celebrar los hallazgos como logros del equipo.
- **¿Cómo dar y recibir retroalimentación constructiva?** Hablar del código y su comportamiento, con ejemplos concretos; quien recibe pregunta para entender en lugar de justificarse.
- **¿Cómo enfocarse en mejoras y no solo en errores?** Registrar cada hallazgo con su impacto y dejar las soluciones para después de la reunión, a cargo del autor.
- **¿Qué técnicas de comunicación ayudan?** Preguntas abiertas ("¿qué pasa si la lista viene vacía?"), lenguaje neutral, escucha activa, parafrasear para confirmar.
- **¿Cuál es el rol del moderador?** Mantener el foco, el tiempo y el tono; intervenir ante ataques o defensas; asegurar que todos participen.

### 6.4 Caso para analizar: una reunión constructiva

> En otra reunión de *walkthrough*, los participantes llegaron con una actitud positiva. El programador presentó su código con disposición a aprender, sin ponerse a la defensiva. El tester y el resto abordaron la revisión con respeto y apertura, buscando áreas de mejora en lugar de señalar errores de forma negativa. Se centraron en comprender la lógica y el diseño. El tester presentó casos de prueba simples y representativos que ayudaron a ilustrar el funcionamiento del código, y surgieron discusiones constructivas sobre mejoras y alternativas. Las críticas se dirigieron al programa y sus aspectos técnicos, no al programador. Al final se identificaron áreas de mejora y el equipo se fue con una sensación de logro y un plan claro de modificaciones.

**Preguntas de análisis (con respuestas sugeridas):**

1. **¿Cómo era la actitud general?** Positiva, abierta, con disposición a aprender del lado del autor y respeto del lado de los revisores.
2. **¿Cuál fue el foco de la revisión?** Comprender la lógica y el diseño del programa.
3. **¿Qué tipo de preguntas y comentarios hubo?** Técnicos, sobre el programa, orientados a entender y mejorar.
4. **¿Cómo se usaron los casos de prueba del tester?** Como herramienta para recorrer e ilustrar el funcionamiento ("jugar a la computadora") y disparar preguntas.
5. **¿Cómo se manejaron las discusiones sobre mejoras?** De forma constructiva, explorando alternativas sin imponerlas.
6. **¿Cuál fue el resultado?** Áreas de mejora identificadas, un plan claro y un equipo con sensación de logro.

> El material propone además el ejercicio inverso (pensar cómo convertir esta reunión en una negativa). Sirve para identificar los **antipatrones**: comentarios personales ("¿quién escribió esto?"), sarcasmo, competir por cantidad de hallazgos, discutir soluciones durante la reunión, usar los resultados para evaluar desempeño, y cerrar sin plan ni reconocimiento.

📚 *IFTS S5*

---

## 7. Inspección vs. *walkthrough*

| Aspecto | *Walkthrough* | Inspección de código |
|---|---|---|
| **Proceso** | Más informal; se centra en **entender y discutir** el funcionamiento del programa. Se "leen" o "recorren" partes del código | Más **formal y estructurado**, con roles definidos, pasos específicos y foco en la **detección de errores** |
| **Participantes** | Menos formales; el programador está presente para explicar. Actitud más colaborativa | Equipo con moderador, autor, revisor principal y otros revisores, bajo la guía del moderador |
| **Objetivo principal** | Entender el código, revisar diseño y lógica, promover la colaboración | Detectar errores, defectos y problemas; identificar mejoras y correcciones |
| **Técnica de revisión** | "Jugar a ser computadoras": ejecutar mentalmente casos de prueba y seguir el flujo | Seguir un **checklist de errores** con una metodología detallada |
| **Comentarios** | Más informales: preguntas, sugerencias, discusiones de diseño | Centrados en errores y defectos específicos; retroalimentación estructurada |
| **Documentación** | Menos énfasis en documentación detallada | Documentación detallada (checklist, registro de defectos) |

Ambas son técnicas de revisión de código, pero difieren en **formalidad, estructura, objetivos y enfoque**. La elección depende de los objetivos de la revisión y de la cultura de la organización.

📚 *IFTS S5*

### 7.1 Los tipos de revisión según el CTFL (FL-3.2.4)

> 📌 **Ampliación.** El CTFL ordena los tipos de revisión de **menos a más formal**:
>
> | Tipo | Formalidad | Objetivo principal | Características |
> |---|---|---|---|
> | **Revisión informal** | Muy baja | Detectar anomalías | No sigue un proceso definido ni requiere un resultado documentado formal. Ejemplos: pedirle a un colega que mire un cambio, la programación en pareja |
> | **Revisión guiada** (*walkthrough*) | Baja–media | Evaluar la calidad, generar confianza, **educar** a los revisores, lograr consenso, generar ideas nuevas, motivar a los autores a mejorar, **detectar anomalías** | **La dirige el autor.** Los revisores pueden prepararse antes o no |
> | **Revisión técnica** | Media | Lograr **consenso** y tomar **decisiones sobre un problema técnico**; también detectar anomalías, evaluar calidad, generar confianza | La hacen revisores técnicamente calificados, **dirigidos por un moderador** |
> | **Inspección** | **La más formal** | **Encontrar el máximo número de anomalías**; también evaluar calidad, generar confianza y motivar | Sigue el proceso genérico completo. Se **recopilan métricas** para mejorar el proceso de desarrollo y de inspección. **El autor no puede ser líder ni escriba** |
>
> Comparación con el material IFTS: coincide en que la inspección es la más formal y se centra en detectar errores con checklist y métricas. Una diferencia: en el CTFL el *walkthrough* lo **dirige el autor**, mientras que IFTS asigna un moderador. En la práctica ambas variantes existen.

### 7.2 Factores de éxito de una revisión (FL-3.2.5)

> 📌 **Ampliación.** Según el CTFL, una revisión tiene más probabilidades de éxito cuando:
> - se definen **objetivos claros** y **criterios de salida medibles**; la evaluación de los participantes **nunca** es un objetivo;
> - se elige el **tipo de revisión adecuado** para los objetivos, el producto, los participantes y el contexto;
> - se revisan **porciones pequeñas**, para que los revisores no pierdan la concentración;
> - se da **retroalimentación** a los implicados y autores, para que mejoren el producto y sus prácticas;
> - se da **tiempo suficiente** para prepararse;
> - hay **apoyo de la dirección**;
> - las revisiones forman parte de la **cultura** de la organización, para promover el aprendizaje y la mejora;
> - los participantes reciben **formación** adecuada;
> - se **facilitan bien** las reuniones.
>
> Coincide con lo que enfatiza IFTS: actitud constructiva, confidencialidad (no usar los resultados para evaluar personas), sesiones de duración limitada y ritmo de unas 150 líneas por hora.

---

## 8. Métodos individuales

### 8.1 Método 3: Pruebas de escritorio (*desk checking*)

La **prueba de escritorio** coincide con la inspección y el *walkthrough* en buscar errores, pero la hace **una sola persona**. Es una de las prácticas **más antiguas** de análisis de código.

**Procedimiento:** una persona lee el programa y lo revisa individualmente, usando una **lista de posibles errores** y haciendo **pruebas mentales** (seguir el código con datos de ejemplo, anotando el valor de las variables en una tabla).

| Ventajas | Desventajas |
|---|---|
| Da mejores resultados cuando la hace **alguien distinto del autor**. Por ejemplo, dos programadores intercambian programas y prueban el código del otro | Para la mayoría de las personas es **poco productiva** |
| | Es un proceso **completamente indisciplinado** |
| | Va contra el **principio 2 de Myers** (quien escribe el código no debería probarlo) |
| | **Cuatro pares de ojos ven más que uno**: se pierden puntos de vista potencialmente importantes |

En resumen, las pruebas de escritorio son **mejores que no hacer nada**, pero **mucho menos efectivas** que la inspección o el *walkthrough*.

> 📌 **Ejemplo de prueba de escritorio** (tabla de seguimiento o "traza"). Revisamos esta función que debería devolver el promedio de una lista de notas:
>
> ```javascript
> function promedio(notas) {
>   let suma = 0;
>   for (let i = 1; i < notas.length; i++) {
>     suma += notas[i];
>   }
>   return suma / notas.length;
> }
> ```
>
> Con `notas = [8, 6, 10]` (resultado esperado: 8):
>
> | Paso | `i` | `notas[i]` | `suma` |
> |---|---|---|---|
> | inicio | — | — | 0 |
> | 1 | 1 | 6 | 6 |
> | 2 | 2 | 10 | 16 |
> | fin | 3 | (sale del ciclo) | 16 → devuelve 16 / 3 = **5,33** |
>
> La traza revela **dos defectos**: el ciclo empieza en `i = 1` y se saltea la primera nota (*off-by-one*, sección 5.6), y con una lista vacía divide por cero y devuelve `NaN` (sección 5.4). Se encontraron **sin ejecutar** el programa.

### 8.2 Lectura de código: evaluación entre pares ⚠️

Este último proceso de revisión manual **no está orientado exactamente a encontrar errores**, pero se relaciona con la lectura de código y sirve para medir qué tan bueno es nuestro código. Su propósito es que los programadores **autoevalúen sus habilidades** de programación.

Evalúa de forma **anónima** los programas en términos de: **calidad, mantenibilidad, extensibilidad, usabilidad y claridad**.

Participan un **administrador del proceso**, **desarrolladores** y **revisores**, y se usa un **formulario** de calificación.

| Etapa | Qué ocurre |
|---|---|
| **1. Selección de participantes y programas** | El administrador elige entre **6 y 20 participantes** (mínimo 6 para garantizar el anonimato), con habilidades y antecedentes similares (por ejemplo, todos desarrolladores Python). Cada uno elige **2 programas** propios: su **mejor** trabajo y el que considera de **menor calidad** |
| **2. Distribución** | El administrador reparte los programas **al azar**. Cada revisor recibe **4 programas**: 2 "mejores" y 2 "peores", sin saber cuál es cuál |
| **3. Revisión con el formulario** | Cada revisor dedica **30 minutos** a cada programa y completa el formulario |
| **4. Calificación** | Cada revisor califica la calidad relativa de los cuatro. El formulario pide responder, en una escala del 1 ("definitivamente sí") al 10 ("definitivamente no"), preguntas como: ¿El programa fue fácil de comprender? ¿El diseño de alto nivel era visible y razonable? ¿Y el de bajo nivel? ¿Sería fácil modificarlo? ¿Estarías orgulloso de haberlo escrito? También pide comentarios y sugerencias |
| **5. Recepción de la evaluación** | Cada participante recibe la evaluación anónima de sus 2 programas, un **resumen estadístico** de cómo quedaron respecto de todos, y un análisis de cómo sus propias calificaciones se comparan con las de otros revisores del mismo programa |

📚 *IFTS S5*

> 📌 **En la práctica actual**, la revisión de código entre pares se hace sobre todo en ***pull requests*** (revisión informal o técnica, según el equipo), con reglas como "al menos una aprobación antes de integrar". La evaluación anónima de Myers es poco común en la industria, pero su idea de fondo, aprender leyendo y siendo leído, sigue vigente.

---

## 9. Análisis estático con herramientas

> 📌 **Ampliación.** El **análisis estático** es la evaluación de un producto (normalmente código) **con una herramienta, sin ejecutarlo**. Es parte de la prueba estática y es el complemento natural de las revisiones humanas.
>
> **Qué detecta:**
> - Variables no definidas, no usadas o usadas antes de asignarse.
> - Código inalcanzable o duplicado.
> - Comparaciones sospechosas (`2 < i < 10`, `==` en lugar de `===` en JavaScript).
> - Incumplimiento de estándares de codificación.
> - **Complejidad** excesiva (complejidad ciclomática, ver [Caja blanca](08-tecnicas-caja-blanca.md), sección 3).
> - **Vulnerabilidades de seguridad** (inyección SQL, XSS, secretos en el código) y dependencias con fallas conocidas.
> - **Errores de tipos**, con lenguajes o herramientas tipadas (TypeScript).
>
> **Herramientas habituales en 2026:**
>
> | Herramienta | Qué hace |
> |---|---|
> | **ESLint** | *Linter* de JavaScript/TypeScript con reglas configurables |
> | **TypeScript** (`tsc --noEmit`) | Verificación estática de tipos |
> | **Prettier** | Formato automático (evita discutir estilo en las revisiones) |
> | **SonarQube / SonarQube Cloud** | Calidad y seguridad del código, deuda técnica, duplicación, cobertura |
> | **GitHub CodeQL**, **Semgrep** | Análisis de seguridad por patrones |
> | **Dependabot**, **npm audit** | Vulnerabilidades conocidas en dependencias |
>
> Se integran en el editor (aviso inmediato) y en el *pipeline* de **integración continua**, donde pueden **bloquear** una integración si no se cumplen los umbrales de calidad (*quality gates*). Es una aplicación directa del *shift-left* (ver [Ciclo de vida](03-testing-en-el-ciclo-de-vida.md), sección 8).
>
> **Ejemplo con ESLint:**
>
> ```javascript
> // eslint.config.js (formato de configuración "flat", vigente desde ESLint 9)
> import js from '@eslint/js';
>
> export default [
>   js.configs.recommended,
>   {
>     rules: {
>       eqeqeq: 'error',                // exige === y !==
>       'no-unused-vars': 'error',      // variables declaradas y no usadas
>       'no-unreachable': 'error',      // código después de return/throw
>       complexity: ['warn', 10],       // complejidad ciclomática máxima por función
>     },
>   },
> ];
> ```
>
> Se ejecuta con `npx eslint .`.

---

## 10. Ejercicio práctico: inspección con checklist

> **Origen:** 📌 ejercicio agregado (el material IFTS describe el checklist pero no trae un ejercicio resuelto).

**Consigna:** inspeccioná la siguiente función usando el checklist de Myers (sección 5). Para cada defecto, indicá la **línea**, la **categoría** del checklist y **por qué es un defecto**. No propongas la corrección (en una inspección se buscan errores, no soluciones).

**Especificación:** `calcularDescuento(cliente, montoCompra)` devuelve el monto del descuento. Los clientes con 100 puntos **o más** obtienen un 10%; los clientes de categoría `"oro"` obtienen un 15% (no acumulable: se aplica el mayor). Si el monto es 0 o negativo, el descuento es 0. Además, registra en un historial el porcentaje aplicado por cliente.

```javascript
1  const historial = [];
2  function calcularDescuento(cliente, montoCompra) {
3    let porcentaje;
4    if (montoCompra < 0) return 0;
5    if (cliente.puntos > 100) porcentaje = 0.10;
6    if (cliente.categoria = 'oro') porcentaje = 0.15;
7    const promedioHistorico = historial.reduce((a, b) => a + b, 0) / historial.length;
8    historial.push(porcentaje);
9    return montoCompra * porcentaje;
10 }
```

### Resolución modelo

| Línea | Categoría (Myers) | Defecto |
|---|---|---|
| 3 y 9 | Referencia de datos (variable sin inicializar) | Si el cliente tiene menos de 100 puntos y no es "oro", `porcentaje` queda `undefined` y la línea 9 devuelve `NaN` en lugar de 0. |
| 4 | Comparación (operador incorrecto) | La especificación dice "0 o negativo → descuento 0". Con `< 0`, el monto 0 pasa al cálculo. Debería ser `<= 0`. |
| 5 | Comparación (operador incorrecto) | "100 puntos **o más**" requiere `>=`. Con `> 100`, un cliente con exactamente 100 puntos no recibe descuento (defecto de frontera). |
| 6 | Comparación (operando no booleano) | Usa `=` (asignación) en lugar de `===`. La condición siempre es verdadera y **además modifica** el objeto `cliente`, convirtiendo a todos en "oro". |
| 5–6 | Control de flujo / lógica | "Se aplica el mayor": funciona por casualidad del orden (0,15 pisa a 0,10), pero no se expresa la regla; si mañana cambian los porcentajes, se rompe. Merece una pregunta al autor. |
| 7 | Cálculo (división por cero) | En la primera llamada, `historial.length` es 0 y `promedioHistorico` vale `NaN`. |
| 7 | Otros (variable no usada) | `promedioHistorico` se calcula y nunca se usa. Puede indicar una función faltante o código muerto. |
| 8 | Interfaces / datos globales | Se guarda el porcentaje sin identificar al cliente, aunque la especificación pide un historial **por cliente**. Además, el historial es una variable global compartida. |
| 2 | Otros (robustez) | No se valida que `cliente` exista ni que `montoCompra` sea numérico. |

**Qué habría detectado una herramienta:** ESLint marcaría la línea 6 (`no-cond-assign`) y la línea 7 (`no-unused-vars`). Los defectos de las líneas 3–5, 8 y la división por cero de la línea 7 requieren **comprender la especificación**: son trabajo para la revisión humana. Es un buen ejemplo de por qué **los métodos manuales y automáticos son complementarios**.

---

## 11. Resumen

- La **prueba estática** encuentra **defectos sin ejecutar**, en cualquier producto de trabajo legible (revisiones) o con estructura formal (análisis estático). Es temprana, barata y complementaria de la dinámica.
- **Inspección:** la revisión más formal, con moderador, autor, diseñador y especialista en pruebas; narración del código y **checklist**; 90–120 minutos, unas 150 líneas por hora; resultado documentado.
- **Checklist de Myers:** 8 categorías (referencia de datos, declaración, cálculo, comparación, control de flujo, interfaces, entrada/salida, otros).
- ***Walkthrough*:** más informal; los participantes **"juegan a la computadora"** con casos de prueba simples y cuestionan al autor.
- **Prueba de escritorio:** individual; mejor que nada, pero menos efectiva.
- **Evaluación entre pares:** autoevaluación anónima de calidad y claridad.
- **CTFL:** proceso de revisión (planificación, inicio, revisión individual, comunicación y análisis, corrección e informe), roles (gerente, autor, moderador, escriba, revisor, líder) y tipos (informal, guiada, técnica, inspección).
- **Actitud:** duros con el error, suaves con la persona. Los resultados no se usan para evaluar personas.
- **Herramientas actuales:** revisión en *pull requests*, ESLint, TypeScript, SonarQube, CodeQL, integradas en CI.

---

📚 **Fuentes de este archivo:** IFTS 29 — Semana 5 (completa: introducción, métodos estáticos, inspecciones, checklist de Myers, *walkthroughs*, relatos, diferencias, pruebas de escritorio, evaluación entre pares) · IFTS 29 — Semana 1 (sección 7) · ISTQB CTFL v4.0 Programa de Estudio (ES) / v4.0.1, capítulo 3 · ISO/IEC 20246:2017 · Documentación de ESLint (configuración *flat*)
