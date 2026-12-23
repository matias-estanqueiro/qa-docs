# 02 · Fundamentos: calidad, prueba y el rol del probador

> **Capítulo CTFL:** 1 — Fundamentos de la prueba (FL-1.1 a FL-1.5)
> **Fuentes:** Talento Tech Clase 1 y Clase 2 (principios y STLC) · IFTS 29 Semana 1 · Programa de estudio CTFL v4.0 (ES) / v4.0.1
> **Convenciones:** ver [00-indice-y-guia.md](00-indice-y-guia.md). 📌 = ampliación · 🔄 = actualización · ⚠️ = fuera del CTFL

---

## Objetivos de aprendizaje de esta unidad

**De las cursadas**

- Comprender qué es la calidad de software evaluando atributos clave como la funcionalidad, la usabilidad y el rendimiento. *(TT C1)*
- Diferenciar de forma técnica las actividades de QA (orientadas al proceso) frente a QC/Testing (enfocado en el producto). *(TT C1)*
- Adoptar la mentalidad analítica, escéptica y detallista que distingue a un tester calificado de un usuario promedio. *(TT C1)*
- Diferenciar con precisión los conceptos de Error, Defecto y Fallo según ISTQB. *(TT C1)*
- Aprender a reportar un hallazgo preliminar documentando pasos de reproducción, resultado esperado y resultado real. *(TT C1)*
- Apropiar los 7 principios del testing de ISTQB como brújula conceptual. *(TT C2)*
- Reconocer los principios fundamentales del testing y su importancia en el proceso de pruebas. *(IFTS S1)*
- Distinguir entre errores y defectos en el contexto del desarrollo de software. *(IFTS S1)*
- Identificar los conceptos de verificación y validación. *(IFTS S1)*
- Comparar el enfoque estático y el dinámico. *(IFTS S1)*

**Del CTFL v4.0.1 cubiertos aquí**

| Código | Nivel | Objetivo |
|---|---|---|
| FL-1.1.1 | K1 | Identificar objetivos de prueba típicos |
| FL-1.1.2 | K2 | Diferenciar prueba de depuración |
| FL-1.2.1 | K2 | Ejemplificar por qué la prueba es necesaria |
| FL-1.2.2 | K1 | Recordar la relación entre prueba y aseguramiento de la calidad |
| FL-1.2.3 | K2 | Distinguir entre causa raíz, error, defecto y fallo |
| FL-1.3.1 | K2 | Explicar los siete principios de la prueba |
| FL-1.4.1 | K2 | Resumir las actividades y tareas de prueba |
| FL-1.4.2 | K2 | Explicar el impacto del contexto en el proceso de prueba |
| FL-1.4.3 | K2 | Diferenciar los productos de prueba (testware) |
| FL-1.4.4 | K2 | Explicar el valor de mantener la trazabilidad |
| FL-1.4.5 | K2 | Comparar los diferentes roles en la prueba |
| FL-1.5.1 | K2 | Dar ejemplos de las habilidades genéricas necesarias para probar |
| FL-1.5.2 | K1 | Recordar las ventajas del enfoque de equipo completo |
| FL-1.5.3 | K2 | Distinguir los beneficios y desventajas de la independencia de la prueba |

> Los niveles K indican profundidad: **K1** recordar, **K2** comprender, **K3** aplicar. Ver [21-carrera-y-certificacion.md](21-carrera-y-certificacion.md).

---

## 1. Una analogía para empezar: probar la silla

Imaginá que trabajás junto a un equipo que va a lanzar un nuevo modelo de silla. Antes de fabricar y vender miles de unidades, ¿qué harías? Tu instinto te diría que hay que probarla. Te sentarías en ella, te reclinarías, te moverías bruscamente. Le pedirías a diferentes personas que la usen, la dejarías bajo el sol para ver si el color se desgasta, revisarías si tiene astillas o bordes filosos.

No hacés esto para "romper" la silla, sino para **entenderla profundamente**: descubrir sus límites, confirmar que cumple lo que promete (ser cómoda y resistente) y asegurarte de que es segura. Querés **gestionar el riesgo** de que un cliente tenga una mala experiencia y proteger la reputación de tu marca.

En el mundo del software hacemos exactamente lo mismo. El testing es ese proceso disciplinado de "probar la silla digital" antes de que llegue a los usuarios.

📚 *TT C1*

---

## 2. ¿Qué es probar? (Prueba de software; *software testing*)

### 2.1 La definición vigente (CTFL v4.0)

Para el ISTQB, la **prueba** (*testing*) es un **conjunto de actividades** cuyo propósito es descubrir defectos y evaluar la calidad de los artefactos de software. Ese artefacto que se está probando se llama **objeto de prueba** (*test object*).

Dos ideas clave de esta definición:

1. **Probar no es solo ejecutar.** También es planificar, analizar requisitos, diseñar casos, revisar documentos, preparar datos, informar resultados y cerrar el ciclo.
2. **Se prueba mucho más que código.** Requisitos, historias de usuario, diseños, manuales y el propio código son productos de trabajo que se pueden (y deben) probar.

La prueba incluye tanto **verificación** (¿se cumplen los requisitos especificados?) como **validación** (¿el sistema satisface las necesidades de usuarios y otros implicados en su entorno real?). Ver §8.

Puede ser **dinámica** (se ejecuta el software) o **estática** (se revisan productos de trabajo sin ejecutarlos; incluye revisiones y análisis estático). Ver §9 y [05-pruebas-estaticas.md](05-pruebas-estaticas.md).

### 2.2 La mirada del material IFTS (Myers)

El testing de software es un proceso, o una serie de procesos, diseñado para asegurarse de que el código (de una computadora, un celular, una cámara de fotos, un router, un sensor o cualquier dispositivo electrónico) **haga lo que debe hacer y no haga nada que no debería hacer**. El software debe ser predecible y consistente, sin esconder sorpresas para los usuarios.

En un mundo ideal querríamos probar cada escenario y cada permutación de datos de un programa. En la mayoría de los casos no es posible por la cantidad de combinaciones de entradas y salidas: crear casos para cada escenario es poco práctico, requiere muchísimo tiempo y recursos económicos que harían inviable el proyecto (ver principio 2, §10).

Cuando probamos no solo queremos "verificar que no haya errores": queremos **agregar valor** al producto. Agregar valor mediante las pruebas implica aumentar la fiabilidad del software, y eso conlleva encontrar y eliminar sus errores y defectos. Es decir: **no probamos un software para ver que funcione, sino asumiendo que SÍ tiene errores y queriendo encontrarlos.**

De allí la definición clásica de Glenford Myers (*The Art of Software Testing*, 1979):

> "El testing es el proceso de ejecutar un programa con la intención de encontrar errores."

> 🔄 **Actualización.** La definición de Myers sigue siendo útil como **actitud** (buscar fallas activamente, no confirmar que "anda"), pero quedó **incompleta** frente al CTFL v4.0:
> - limita la prueba a **ejecutar un programa** (deja afuera la prueba estática: revisar requisitos, diseños y código sin ejecutar);
> - reduce el objetivo a **encontrar errores**, cuando hoy también se busca evaluar la calidad, reducir riesgos, generar confianza y dar información para decidir (ver §4).
>
> En un examen ISTQB, la respuesta correcta es la definición amplia de §2.1.

### 2.3 El caso de prueba como herramienta

Para encontrar errores y defectos utilizamos una herramienta llamada **caso de prueba** (*test case*), que reúne:

- un conjunto de **valores de entrada**;
- **precondiciones** de ejecución;
- **pasos** de ejecución;
- **resultados esperados**.

Los casos de prueba se desarrollan para probar el software en ciertas condiciones específicas, sirven para establecer una ruta a seguir al probar y permiten evaluar si se cumple un requisito en particular. Se desarrollan en profundidad en [10-casos-de-prueba.md](10-casos-de-prueba.md).

📚 *IFTS S1 · CTFL 1.1*

---

## 3. ¿Qué es la calidad? (Calidad; *quality*)

### 3.1 Mucho más allá de "sin errores"

El error más común es pensar que un producto "de calidad" es simplemente uno que no tiene fallos. La ausencia de errores es importante, pero el concepto es mucho más amplio.

La definición formal establece que la calidad es **el grado en que un producto satisface las necesidades explícitas e implícitas de sus usuarios**. No es un valor absoluto: depende directamente del **propósito** para el que fue creado.

**Ejemplo de la vida cotidiana:** un auto urbano pequeño y económico y un deportivo de lujo. ¿Pueden ambos tener "alta calidad"? Sí.

- La calidad del **auto urbano** reside en su bajo consumo, su facilidad para estacionar y su fiabilidad en los trayectos diarios. Cumple su propósito a la perfección.
- La calidad del **deportivo de lujo** reside en su aceleración, su diseño aerodinámico, los materiales de alta gama y la sensación de exclusividad que transmite.

📚 *TT C1*

### 3.2 Los atributos de la calidad del software

Para medir la calidad de forma más objetiva, la industria define características llamadas **atributos**. Como probadores, evaluamos el software basándonos en ellos:

| # | Atributo | Pregunta | Ejemplo |
|---|---|---|---|
| 1 | **Funcionalidad** | ¿El software hace lo que se supone que debe hacer? | Si tocás "Transferir" en la app del banco, la plata tiene que llegar correctamente a la cuenta de destino. |
| 2 | **Fiabilidad** (*reliability*) | ¿Funciona de manera consistente y predecible a lo largo del tiempo? | La app de streaming no puede cerrarse sola a mitad de una película ni colgarse el viernes a la noche cuando hay más usuarios conectados. |
| 3 | **Usabilidad** (*usability*) | ¿Es fácil de aprender y de usar? | Comprar un pasaje de micro o programar una alarma de forma intuitiva, sin leer un manual. También: que la app sea legible para personas con daltonismo o use buen contraste. |
| 4 | **Rendimiento** (*performance*) | ¿Es rápido y eficiente? | La pantalla de inicio de una red social no puede tardar 30 segundos en cargar las publicaciones nuevas. |
| 5 | **Seguridad** (*security*) | ¿Protege la información sensible de accesos no autorizados? | Nadie más que vos debería poder ver tus mensajes privados, tus contraseñas o el saldo de tu cuenta. |

La calidad, entonces, es un **balance** de todos estos atributos para cumplir de forma óptima con el propósito del producto.

📚 *TT C1*

> 📌 **Ampliación — el modelo de calidad de producto ISO/IEC 25010.** La lista anterior es una simplificación didáctica. El estándar internacional de referencia es **ISO/IEC 25010**, cuya revisión de **2023** define nueve características de calidad de producto:
>
> | Característica (ISO/IEC 25010:2023) | Qué abarca | Equivalente en la lista de arriba |
> |---|---|---|
> | Adecuación funcional | Completitud, corrección y pertinencia de las funciones | Funcionalidad |
> | Eficiencia de desempeño | Tiempos de respuesta, uso de recursos, capacidad | Rendimiento |
> | Compatibilidad | Coexistencia e interoperabilidad con otros sistemas | — |
> | Capacidad de interacción | Facilidad de aprendizaje y de uso, accesibilidad, protección contra errores del usuario. **Antes se llamaba "usabilidad".** | Usabilidad |
> | Fiabilidad | Madurez, disponibilidad, tolerancia a fallos, recuperabilidad | Fiabilidad |
> | Seguridad (*security*) | Confidencialidad, integridad, no repudio, autenticidad, responsabilidad | Seguridad |
> | Mantenibilidad | Modularidad, reusabilidad, analizabilidad, modificabilidad, **capacidad de ser probado** (*testability*) | — |
> | Flexibilidad | Adaptabilidad, escalabilidad, instalabilidad, reemplazabilidad. **Antes se llamaba "portabilidad".** | — |
> | Protección (*safety*) | Evitar daños a personas, bienes o el ambiente. **Característica nueva en 2023.** | — |
>
> En la industria vas a seguir escuchando "usabilidad" y "portabilidad"; ambos nombres son correctos en la conversación diaria. El CTFL no te pide memorizar el modelo, pero sí entender que **las pruebas no funcionales evalúan estas características** (ver [04-niveles-y-tipos-de-prueba.md](04-niveles-y-tipos-de-prueba.md)).

---

## 4. ¿Para qué probamos? (Objetivos de prueba; *test objectives*)

Probar no es solo una "caza de bugs". Es una actividad profesional con objetivos claros que defienden tanto al usuario como al negocio. Según el material de Talento Tech, los tres objetivos clave son:

- **Reducir el riesgo.** Todo software conlleva riesgos. Un fallo en el sistema de pago de un comercio electrónico es un riesgo financiero; un fallo en la privacidad de una red social es un riesgo legal. Probamos para encontrar y ayudar a mitigar estos riesgos antes del lanzamiento.
- **Generar confianza.** Nuestro trabajo proporciona información objetiva. Un informe de pruebas bien ejecutado es un diagnóstico real de la salud del software, que permite a los líderes del proyecto tomar decisiones informadas sobre si lanzar o posponer el producto.
- **Verificar que los requisitos se cumplen.** Somos los guardianes de lo que se le prometió al cliente: diseñamos pruebas que confirmen sistemáticamente que el software hace todo lo que se definió en las especificaciones.

📚 *TT C1*

> 📌 **Ampliación — la lista completa del CTFL (FL-1.1.1).** Los objetivos de prueba típicos son:
> 1. Evaluar productos de trabajo como requisitos, historias de usuario, diseños y código.
> 2. Provocar fallos y encontrar defectos.
> 3. Asegurar la cobertura requerida del objeto de prueba.
> 4. Reducir el nivel de riesgo de una calidad inadecuada del software.
> 5. Verificar si se han cumplido los requisitos especificados.
> 6. Verificar que el objeto de prueba cumple los requisitos contractuales, legales y normativos.
> 7. Proporcionar información a los implicados para que tomen decisiones informadas.
> 8. Generar confianza en la calidad del objeto de prueba.
> 9. Validar si el objeto de prueba está completo y funciona como esperan los implicados.
>
> **Los objetivos varían según el contexto:** el producto, los riesgos, el ciclo de vida, las restricciones de negocio, el nivel de prueba. En una prueba de componente el foco es encontrar defectos; en una prueba de aceptación el foco es generar confianza (ver [04-niveles-y-tipos-de-prueba.md](04-niveles-y-tipos-de-prueba.md)).

### 4.1 ¿Por qué es necesario probar? (FL-1.2.1)

> 📌 **Ampliación.** La prueba es una forma de **control de la calidad** que ayuda a alcanzar los objetivos acordados dentro del alcance, tiempo, calidad y presupuesto. Sus contribuciones concretas:
> - **Detecta defectos de forma rentable.** Los defectos encontrados pueden eliminarse (por depuración) antes de llegar a producción.
> - **Evalúa la calidad en distintas etapas** del ciclo de vida y alimenta decisiones como "¿pasamos a la siguiente etapa?" o "¿liberamos?".
> - **Representa indirectamente a los usuarios.** Los probadores llevan la mirada del usuario al proyecto, cuando involucrar usuarios reales en todo momento sería caro o imposible.
> - **Cumple requisitos externos.** Algunas pruebas son obligatorias por contrato, por ley o por normas del sector (salud, aviación, finanzas).

📚 *CTFL 1.2.1*

---

## 5. Prueba y depuración (*testing* vs. *debugging*)

> 📌 **Ampliación (FL-1.1.2).** Son actividades distintas y a menudo las realizan personas distintas:
>
> | | Prueba (*testing*) | Depuración (*debugging*) |
> |---|---|---|
> | Qué hace | **Provoca fallos** (prueba dinámica) o **encuentra defectos directamente** (prueba estática) | **Encuentra la causa** del fallo, la **analiza** y la **elimina** |
> | Quién suele hacerla | Probador (aunque cualquiera puede probar) | Desarrollador |
> | Resultado | Evidencia de que algo no funciona como se espera | Código corregido |
>
> El ciclo típico después de que la prueba dinámica provoca un fallo es: **reproducir** el fallo → **diagnosticarlo** (encontrar la causa raíz) → **corregir** la causa. Luego vienen dos pruebas posteriores:
> - **Prueba de confirmación** (*re-test*): verifica que la corrección resolvió el problema.
> - **Prueba de regresión**: verifica que la corrección no rompió otra cosa (ver [04-niveles-y-tipos-de-prueba.md](04-niveles-y-tipos-de-prueba.md)).
>
> Cuando la prueba estática detecta un defecto, la depuración consiste directamente en eliminarlo: no hace falta reproducir ni diagnosticar, porque no hubo un fallo.

---

## 6. Aseguramiento de la calidad y control de la calidad (QA vs. QC)

Son dos términos que a menudo se confunden y se usan mal en el día a día.

### 6.1 Aseguramiento de la calidad (QA; *quality assurance*)

Es un conjunto de actividades **proactivas** enfocadas en el **proceso**. El objetivo de QA es **prevenir** los defectos. Se pregunta de forma constante: *"¿Estamos haciendo las cosas de la manera correcta para evitar problemas futuros?"*

**Analogía:** en una fábrica de autos, QA sería diseñar una línea de ensamblaje perfecta, calibrar de forma exacta las máquinas robóticas, capacitar a los operarios y usar materiales de primera para asegurar que los vehículos se fabriquen bien desde el principio.

### 6.2 Control de la calidad (QC; *quality control*) / Prueba

Es un conjunto de actividades **reactivas** enfocadas en el **producto**. El objetivo de QC es **encontrar** los defectos. Se pregunta directamente: *"¿El producto que hemos construido es correcto y funciona bien?"*

**Analogía:** el QC es el inspector que se para al final de la línea de ensamblaje. Revisa cada auto terminado, enciende las luces, prueba los frenos en la pista de pruebas y busca rayas en la pintura antes de que el vehículo salga al concesionario.

### 6.3 ¿Y nosotros dónde estamos?

Como probadores, **somos la actividad principal del control de calidad**. Aunque en el mercado laboral a menudo se use el término "QA" para referirse a nuestro puesto, es técnicamente importante saber que nuestra función principal en el día a día es **inspeccionar el producto (QC)**.

📚 *TT C1*

> 📌 **Ampliación — la relación según el CTFL (FL-1.2.2).**
> - El **control de la calidad** es un enfoque **orientado al producto y correctivo**. Las actividades de prueba son una forma importante de QC; también lo son, por ejemplo, los métodos formales (verificación de modelos y prueba de corrección), la simulación y el prototipado.
> - El **aseguramiento de la calidad** es un enfoque **orientado al proceso y preventivo**. Parte de la idea de que si se sigue un buen proceso, este produce un buen producto. Se aplica tanto al desarrollo como a la prueba, y **es responsabilidad de todos** en el proyecto, no solo de los probadores.
> - Los **resultados de las pruebas** sirven a los dos: en QC se usan para **corregir defectos**; en QA dan **información sobre qué tan bien funcionan los procesos** de desarrollo y prueba (por ejemplo, para retrospectivas y mejora continua).
>
> En el mercado argentino y latinoamericano es habitual que el título del puesto sea "QA Analyst", "QA Tester" o "QA Engineer" aunque el trabajo sea mayoritariamente de control de calidad. Usá el término del aviso laboral para buscar trabajo, y la distinción técnica para hablar con precisión.

---

## 7. Error, defecto, fallo y causa raíz

### 7.1 ¿Qué es el ISTQB?

El **ISTQB** (*International Software Testing Qualifications Board*) es la organización internacional de referencia en la profesión. Es una organización sin fines de lucro que se encarga de crear el plan de estudios oficial (*syllabus*), definir terminología estándar y emitir las certificaciones para probadores en todo el mundo. En Hispanoamérica, la traducción oficial del programa la realizan las juntas locales (SSTQB en España, HASTQB en Hispanoamérica).

Imaginalo como la "Real Academia Española" del testing o el reglamento oficial de un deporte: **estandariza el idioma**. Gracias al ISTQB, si un probador en Japón, un programador en Alemania y vos acá en Argentina dicen la palabra "defecto", los tres están hablando exactamente de lo mismo. Conocer y usar su vocabulario es lo que nos separa de ser "usuarios que hacen clics" para convertirnos en profesionales.

📚 *TT C1* · Certificación: ver [21-carrera-y-certificacion.md](21-carrera-y-certificacion.md)

### 7.2 La cadena del defecto

Existe una cadena de eventos muy clara que lleva a que un usuario experimente un problema:

```mermaid
flowchart LR
    CR["Causa raíz<br/>(presión de tiempo, requisito ambiguo,<br/>falta de capacitación...)"] --> E["Error / equivocación<br/>acción humana incorrecta"]
    E --> D["Defecto (bug)<br/>queda en código, requisito,<br/>diseño o documentación"]
    D -->|"si se ejecuta"| F["Fallo (falla)<br/>el sistema se comporta<br/>de forma incorrecta"]
```

- **Error** (equivocación; *error*, *mistake*): es una **acción humana equivocada** que comete un profesional (desarrollador, diseñador, analista). Es el origen del problema.
- **Defecto** (bug, falta; *defect*, *bug*, *fault*): es el **resultado de ese error**, que queda guardado dentro del código, del diseño, de los requisitos o de la documentación. El software está "roto" por dentro aunque nadie lo note todavía.
- **Fallo** (falla; *failure*): es la **manifestación visible del defecto**. Ocurre cuando un usuario (o un probador) ejecuta el código defectuoso y el sistema no hace lo que debería o hace algo que no debería.

| Evento | Ejemplo de la vida real | Ejemplo de software |
|---|---|---|
| **Error** | Un chef lee mal la receta y usa 1 cucharada de sal en vez de 1 cucharadita. | El desarrollador escribe por error un signo de más (+) en lugar de un signo de menos (−) al calcular el total. |
| **Defecto** | La masa del pastel contiene diez veces más sal de la debida. La composición es incorrecta. | El código de la función "aplicar cupón" calcula incorrectamente el precio final. |
| **Fallo** | Un cliente prueba el pastel y el sabor es terriblemente salado. La experiencia es mala. | Un usuario aplica un cupón del 10% a un producto de $100 y el carrito muestra $10 en lugar de $90. |

**Regla general para tu carrera:** los probadores observamos y descubrimos **fallos** en la pantalla para poder investigar, aislar y reportar los **defectos** que fueron causados originalmente por **errores** humanos.

📚 *TT C1*

> 📌 **Ampliación — matices del CTFL (FL-1.2.3).**
> - **Causa raíz** (*root cause*): es la razón fundamental por la que ocurre un problema, por ejemplo la situación que llevó a cometer el error (presión de tiempo, complejidad, falta de conocimiento del dominio, mala comunicación, tecnología nueva). Se identifica con un **análisis de causa raíz**, que suele hacerse cuando hay un fallo o se detecta un defecto. Tratarla **previene** defectos similares en el futuro, por eso es una actividad de QA.
> - **No todo defecto produce un fallo.** Puede estar en una parte del código que nunca se ejecuta, o solo manifestarse con ciertos datos o configuraciones.
> - **No todo fallo viene de un defecto.** También pueden provocarlos **condiciones ambientales**: radiación o campos electromagnéticos que alteran el firmware, una configuración incorrecta del servidor, un disco lleno.
> - **Un error puede producir un defecto en cualquier producto de trabajo**, no solo en código: un error al redactar un requisito produce un defecto en ese requisito, que a su vez puede llevar a otro error del programador, que produce otro defecto en el código.
> - **Terminología del programa en español:** el CTFL traducido usa **error** (aclarando "equivocación"), **defecto** y **fallo**. En Argentina es habitual decir "falla" en lugar de "fallo"; ambas formas se entienden igual.

> 🔄 **Actualización — definiciones de IFTS S1.** El material IFTS define:
> - *Errores:* problemas de un artefacto que se encuentran **en la misma etapa** en la que se confecciona (por ejemplo, un error de especificación que se halla mientras se especifica).
> - *Defectos:* errores de un artefacto que se encuentran **en etapas posteriores** a su confección (por ejemplo, un defecto del software hallado en la etapa de testing).
>
> Esta distinción **por momento de detección** proviene de cierta literatura de ingeniería de software (por ejemplo, Pressman) y **no coincide con el ISTQB**. Para el CTFL la diferencia no es *cuándo* se encuentra, sino *qué es*: el **error** es la acción humana, el **defecto** es su consecuencia en el producto y el **fallo** es la manifestación al ejecutarlo. Usá la terminología ISTQB en el trabajo y en el examen.

### 7.3 Práctica: un código con errores (termostato)

El material IFTS abre con un ejemplo simple de un código con un error en un dispositivo electrónico: un termostato. El objetivo es que el termostato ajuste la temperatura según la temperatura deseada.

**El problema descripto:** hay un error en el flujo de control. Cuando la temperatura actual es igual a la deseada, el código sigue ejecutando `encenderCalentador()` y `encenderEnfriador()`, lo que no debería ocurrir porque ya se alcanzó la temperatura deseada.

```javascript
// Versión con el defecto (reconstruida a partir de la descripción del material)
function ajustarTemperatura(tempActual, tempDeseada) {
  if (tempActual < tempDeseada) {
    encenderCalentador();
  } else if (tempActual > tempDeseada) {
    encenderEnfriador();
  } else {
    // DEFECTO: con la temperatura ya alcanzada, enciende ambos equipos
    encenderCalentador();
    encenderEnfriador();
  }
}

function encenderCalentador() { console.log('Calentador encendido'); }
function encenderEnfriador()  { console.log('Enfriador encendido'); }
function apagarCalentador()   { console.log('Calentador apagado'); }
function apagarEnfriador()    { console.log('Enfriador apagado'); }

ajustarTemperatura(20, 20); // Fallo observable: "Calentador encendido" y "Enfriador encendido"
```

**La corrección:** modificar `ajustarTemperatura()` para que, cuando la temperatura actual sea igual a la deseada, **apague** ambos equipos en lugar de encenderlos.

```javascript
// Versión corregida
function ajustarTemperatura(tempActual, tempDeseada) {
  if (tempActual < tempDeseada) {
    encenderCalentador();
  } else if (tempActual > tempDeseada) {
    encenderEnfriador();
  } else {
    apagarCalentador();
    apagarEnfriador();
  }
}

// Llamamos a la función para ajustar la temperatura
ajustarTemperatura(25, 20); // "Enfriador encendido"
```

<details>
<summary>Ver versión original del material (Python)</summary>

```python
def ajustar_temperatura(temp_actual, temp_deseada):
    if temp_actual < temp_deseada:
        encender_calentador()
    elif temp_actual > temp_deseada:
        encender_enfriador()
    else:
        apagar_calentador()
        apagar_enfriador()

def encender_calentador():
    print("Calentador encendido")

def encender_enfriador():
    print("Enfriador encendido")

def apagar_calentador():
    print("Calentador apagado")

def apagar_enfriador():
    print("Enfriador apagado")

# Llamamos a la función para ajustar la temperatura
ajustar_temperatura(25, 20)
```

> Nota de edición: en el PDF de IFTS, la imagen del "código con errores" y la del "código corregido" son **idénticas** (las dos muestran ya la versión corregida). La versión con el defecto de arriba se reconstruyó a partir del texto del material.
</details>

**Lectura con la cadena ISTQB:**

- **Error:** el programador escribió las llamadas equivocadas en la rama `else` (por distracción o por copiar y pegar).
- **Defecto:** la rama `else` contiene `encenderCalentador(); encenderEnfriador();`.
- **Fallo:** con `ajustarTemperatura(20, 20)`, el sistema enciende los dos equipos a la vez y gasta energía (o daña el equipo) sin necesidad.
- **Observación:** con `ajustarTemperatura(25, 20)` **no hay fallo**, aunque el defecto sigue ahí. Un defecto solo se manifiesta si se ejecuta el camino que lo contiene: por eso hay que diseñar casos que recorran todas las ramas (ver [08-tecnicas-caja-blanca.md](08-tecnicas-caja-blanca.md)).

📚 *IFTS S1*

---

## 8. Verificación y validación (V&V)

Los procesos de comprobación del software y de análisis del entorno son una parte fundamental del desarrollo y contribuyen significativamente al éxito y la confiabilidad de los proyectos. Estos procesos:

- son **actividades sistemáticas y planificadas** que se realizan durante el ciclo de desarrollo;
- tienen el objetivo de **verificar y validar** que el software cumple con los requisitos especificados y se comporta de la manera esperada;
- dependen del **análisis del entorno**: la elección de técnicas y herramientas de comprobación se hace relevando las necesidades específicas del proyecto.

La **verificación y validación (V&V)** es el nombre que se da a los procesos de comprobación y análisis que aseguran que el software está acorde a su especificación y cumple las necesidades de los clientes. Es un proceso de **ciclo de vida completo**: empieza con las revisiones de requisitos, sigue con las revisiones de diseño y las inspecciones de código, y termina con la prueba del producto. Hay actividades de V&V en cada etapa del desarrollo.

Verificación y validación no son lo mismo, aunque es muy común confundirlas:

| | **Verificación** (*verification*) | **Validación** (*validation*) |
|---|---|---|
| Pregunta | **¿Estamos construyendo el producto correctamente?** | **¿Estamos construyendo el producto correcto?** |
| Compara contra | La **especificación**: requisitos funcionales y no funcionales | Las **expectativas y necesidades** reales del cliente y los usuarios |
| Ejemplo | El formulario valida que el email tenga "@", como dice el requisito | Los usuarios realmente pueden registrarse sin abandonar el proceso |

La validación va más allá de comprobar si el software está acorde a su especificación: busca probar que el software **hace lo que el usuario espera**, que puede ser distinto de lo que se especificó.

Es importante **validar los requisitos al inicio**. Es fácil cometer errores y omisiones durante el análisis de requisitos y, en esos casos, el software final no cumplirá las expectativas del cliente. La validación de requisitos y documentación es muy importante, pero en la práctica **no puede descubrir todos los problemas**: algunos defectos de los requisitos solo aparecen cuando la implementación está terminada.

> Nota del material IFTS: si bien el análisis de requisitos no es competencia directa de un Técnico Superior en Desarrollo de Software, la materia incluye contenidos para que pueda leer requisitos y ayudar a quien corresponda a encontrar errores en ellos.

📚 *IFTS S1 · CTFL 1.1.1*

> 📌 **Ampliación.** En el modelo en V (ver [03-testing-en-el-ciclo-de-vida.md](03-testing-en-el-ciclo-de-vida.md)), el lado izquierdo concentra la verificación de documentos (revisiones) y el lado derecho combina verificación (pruebas de componente, integración y sistema contra especificaciones) con validación (prueba de aceptación contra necesidades reales). En ágil, la validación se adelanta: el cliente o el *Product Owner* ven un incremento funcionando al final de cada *sprint*.

---

## 9. Enfoques de prueba: estático y dinámico

Hay dos enfoques que nos ayudan con la verificación y la validación, y que determinan qué herramientas usamos para encontrar errores y defectos.

### 9.1 Enfoque estático (prueba estática; *static testing*)

Buscamos errores o defectos **sin ejecutar el sistema**. Consiste en analizar y comprobar las representaciones del sistema: el documento de requisitos, los diagramas de diseño y el código fuente. Se aplica en **todas las etapas** del desarrollo y se complementa con análisis automático del código o de los documentos.

En el caso del código, el material menciona herramientas de **revisión colaborativa**, que permiten comentar porciones específicas del código y abrir conversaciones sobre ellas, y la comparación de cambios (*diff*) en repositorios como GitHub, que muestra el código anterior junto al agregado recientemente.

> 🔄 **Actualización — herramientas.** El material cita **Atlassian Crucible**. Atlassian dejó de vender licencias nuevas de Fisheye y Crucible el 13 de mayo de 2025, y su soporte termina el **15 de mayo de 2028**: hoy no es una opción para proyectos nuevos. Lo habitual en 2026 es:
> - **Revisión de código en *pull requests* / *merge requests*** de GitHub, GitLab, Bitbucket o Azure DevOps (comentarios por línea, aprobaciones obligatorias, discusiones).
> - **Análisis estático automático**: *linters* (ESLint para JavaScript/TypeScript), analizadores de calidad y seguridad (SonarQube / SonarCloud, GitHub CodeQL) integrados al pipeline de integración continua.
>
> Fuente: [Atlassian — Fisheye and Crucible end of support](https://www.atlassian.com/licensing/fisheye-and-crucible).

### 9.2 Enfoque dinámico (prueba dinámica; *dynamic testing*)

Implica la **ejecución real** del software bajo condiciones de prueba específicas, usando casos y escenarios para evaluar su comportamiento y rendimiento. Para ejecutar necesitamos un **entorno de trabajo**: el contexto y conjunto de condiciones bajo las cuales se desarrolla, prueba y usa el software. Incluye el hardware (memoria, procesador, hardware específico como una máquina expendedora), el software de base (sistema operativo, navegadores, paquetes de desarrollo, SDK, aplicaciones de monitoreo, otros programas que corren en la misma máquina) y la configuración de ambos.

Cuando programamos, lo hacemos en nuestras computadoras, que tienen características distintas a las del lugar donde se usará el software. **El entorno donde desarrollamos es distinto del entorno donde se usará la aplicación**, y por eso se definen varios entornos de trabajo (ver [03-testing-en-el-ciclo-de-vida.md](03-testing-en-el-ciclo-de-vida.md) §6).

### 9.3 Diferencias

| | Enfoque estático | Enfoque dinámico |
|---|---|---|
| **¿Cuándo se aplica?** | Desde las etapas iniciales del ciclo, antes de ejecutar el programa | Cuando hay algo ejecutable |
| **Método principal** | Revisión y análisis de artefactos: especificaciones, diagramas, código fuente. No ejecuta el software | Ejecución real del software con casos y escenarios de prueba |
| **Propósito** | Identificar errores, inconsistencias, problemas de diseño y de lógica antes de ejecutar, previniendo defectos en etapas posteriores | Evaluar el funcionamiento real, descubrir defectos funcionales, identificar problemas de rendimiento y verificar requisitos |
| **Qué encuentra** | **Defectos** directamente | **Fallos**, a partir de los cuales se buscan los defectos |

**En resumen:** el enfoque estático revisa y analiza sin ejecutar; el dinámico ejecuta para evaluar el comportamiento. **Son complementarios** y se usan en distintas etapas para garantizar la calidad y la fiabilidad del producto final.

📚 *IFTS S1* · Desarrollo completo: [05-pruebas-estaticas.md](05-pruebas-estaticas.md)

---

## 10. Los siete principios de la prueba (ISTQB)

Son los fundamentos conceptuales que todo profesional de QA debe conocer: la "brújula" de la profesión. Están en todos los exámenes CTFL (FL-1.3.1, K2).

### Principio 1 — La prueba muestra la presencia de defectos, no su ausencia

Podemos encontrar y reportar 100 bugs, pero eso no garantiza que no exista el bug número 101. La prueba **reduce la probabilidad** de que queden defectos sin descubrir, pero **no puede demostrar** que no existen.

### Principio 2 — La prueba exhaustiva es imposible

Probar cada combinación de datos de entrada, cada ruta de navegación en cada navegador y dispositivo es infinito (salvo en casos triviales). Por eso usamos **técnicas de prueba, priorización de casos y prueba basada en el riesgo** para concentrar el esfuerzo donde más importa.

### Principio 3 — La prueba temprana ahorra tiempo y dinero

Encontrar un error de lógica en una reunión de planificación cuesta minutos; encontrarlo después del lanzamiento puede costar miles de dólares y la confianza de los clientes. Los defectos que se eliminan temprano **no generan defectos derivados** en productos posteriores (un requisito mal escrito produce un diseño mal hecho, que produce código defectuoso). Este principio justifica nuestro rol en ágil y la idea de *shift-left* (ver [03-testing-en-el-ciclo-de-vida.md](03-testing-en-el-ciclo-de-vida.md)).

### Principio 4 — Los defectos se agrupan (*defect clustering*)

Un pequeño número de componentes suele concentrar la mayoría de los defectos descubiertos o de los fallos en operación. La experiencia muestra que aproximadamente **el 80% de los defectos se encuentra en el 20% de las funcionalidades** (principio de Pareto). Generalmente, las partes más nuevas y complejas son las que esconden más bugs. Los agrupamientos previstos y los observados son una entrada importante para la **prueba basada en el riesgo**.

### Principio 5 — Las pruebas se desgastan

Si las mismas pruebas se repiten muchas veces, se vuelven cada vez menos eficaces para detectar defectos nuevos. Hay que modificar las pruebas y los datos existentes, y escribir pruebas nuevas.

**Analogía:** si un agricultor siempre usa el mismo pesticida, los insectos se vuelven resistentes. Si como probadores siempre ejecutamos las mismas pruebas de la misma manera, el sistema se "inmuniza" y no encontramos nuevos tipos de defectos.

**Excepción importante:** repetir las mismas pruebas **sí es beneficioso** en la **prueba de regresión automatizada**, cuyo objetivo es justamente confirmar que lo que andaba sigue andando.

> 🔄 **Actualización.** Talento Tech llama a este principio **"la paradoja del pesticida"**, el nombre que tenía hasta el CTFL v3.1. Desde la v4.0 (2023) el nombre oficial es **"las pruebas se desgastan"** (*tests wear out*). Si en un examen aparece el nombre viejo, se refiere a este mismo principio.

### Principio 6 — La prueba depende del contexto

No existe un único enfoque universal. No se prueba igual una web de comercio electrónico (donde la seguridad de las transacciones es crítica) que un videojuego (donde la jugabilidad y el rendimiento son lo más importante) o el software de un equipo médico (donde está en juego la seguridad de las personas). **El contexto define la estrategia de pruebas.**

### Principio 7 — Falacia de la ausencia de defectos

Podemos lanzar un software técnicamente perfecto, sin un solo bug, pero si es difícil de usar, no resuelve el problema del usuario o no es lo que el mercado quería, el proyecto fracasó. Es una falacia (un razonamiento equivocado) esperar que la verificación por sí sola garantice el éxito: **también hay que validar**. El software debe ser funcional **y** útil.

📚 *TT C2 · CTFL 1.3.1*

---

## 11. Los diez principios de Myers (material IFTS)

> ⚠️ **Fuera del CTFL.** El material IFTS presenta diez principios que provienen de Glenford Myers, *The Art of Software Testing* (1979; ediciones posteriores con Sandler y Badgett). Son valiosos y muchos siguen vigentes como buenas prácticas, pero **no son los principios del ISTQB**. Al final de esta sección hay una tabla de equivalencias.

Se pueden establecer diez principios que deberían guiar la disciplina de prueba en una organización o proyecto:

```mermaid
flowchart LR
    P1["1 Definir<br/>el resultado esperado"] --> P2["2 Evitar<br/>probar el propio programa"] --> P3["3 Probar<br/>con otra organización"] --> P4["4 Inspeccionar<br/>los resultados"] --> P5["5 Escribir<br/>casos inválidos e inesperados"]
    P5 --> P6["6 Examinar<br/>lo que NO debe hacer"] --> P7["7 No improvisar"] --> P8["8 No asumir<br/>que no habrá errores"] --> P9["9 Encontrar<br/>donde ya hubo errores"] --> P10["10 Ser creativos"]
```

### Principio 1: Definir

> Una parte necesaria de un caso de prueba es la definición del resultado esperado.

Puede parecer obvio, pero ignorarlo es uno de los errores más frecuentes en las empresas. Si el resultado esperado no está definido, es muy probable que un resultado erróneo se interprete como correcto. Por eso un caso de prueba debe tener dos componentes:

- una descripción detallada de la **información de entrada** del programa o función;
- una descripción precisa de los **resultados esperados** para esos datos específicos.

**Ejemplo:** probamos una calculadora, empezando por la función suma, que toma 2 valores, los suma y devuelve el resultado.

- Entrada: valor 1 = 5, valor 2 = 10. Resultado esperado: **15**. Si devuelve 15, funciona como corresponde.
- Entrada: valor 1 = 5, valor 2 = "Hola". "Hola" no es numérico, así que no se puede sumar. Resultado esperado: el mensaje **"Error. Ambos valores deben ser numéricos para poder sumarlos"**. Si el programa no muestra ese mensaje específico (porque no emite mensajes o muestra otro distinto), **la prueba falla** y el programa debe corregirse.

Representación de cómo podrías probar la función suma con estas dos pruebas (una con valores numéricos válidos y otra con un valor no numérico):

```javascript
function suma(valor1, valor2) {
  if (typeof valor1 === 'number' && typeof valor2 === 'number') {
    return valor1 + valor2;
  }
  return 'Error. Ambos valores deben ser numéricos para poder sumarlos.';
}

// Prueba 1: valores numéricos válidos
let resultado = suma(5, 10);
if (resultado === 15) {
  console.log('La prueba 1 pasó. El resultado es 15.');
} else {
  console.log('La prueba 1 falló. El resultado es:', resultado);
}

// Prueba 2: valor no numérico
resultado = suma(5, 'Hola');
if (resultado === 'Error. Ambos valores deben ser numéricos para poder sumarlos.') {
  console.log('La prueba 2 pasó. Se emitió el mensaje de error correctamente.');
} else {
  console.log('La prueba 2 falló. El resultado es:', resultado);
}
```

<details>
<summary>Ver versión original del material (Python)</summary>

```python
def suma(valor1, valor2):
    if isinstance(valor1, (int, float)) and isinstance(valor2, (int, float)):
        return valor1 + valor2
    else:
        return "Error. Ambos valores deben ser numéricos para poder sumarlos."

# Prueba 1: Valores numéricos válidos
resultado = suma(5, 10)
if resultado == 15:
    print("La prueba 1 pasó. El resultado es 15.")
else:
    print("La prueba 1 falló. El resultado es:", resultado)

# Prueba 2: Valor no numérico
resultado = suma(5, "Hola")
if resultado == "Error. Ambos valores deben ser numéricos para poder sumarlos.":
    print("La prueba 2 pasó. Se emitió el mensaje de error correctamente.")
else:
    print("La prueba 2 falló. El resultado es:", resultado)
```
</details>

> 📌 **Ampliación — lo mismo con un framework.** El ejemplo compara resultados "a mano" con `if`. En la práctica se usa un framework de pruebas que hace las comparaciones (aserciones) y reporta qué pasó y qué falló. Con **Jest**:
>
> ```javascript
> // suma.test.js  (suma.js termina con: module.exports = { suma };)
> const { suma } = require('./suma');
>
> test('suma dos números válidos', () => {
>   expect(suma(5, 10)).toBe(15);
> });
>
> test('informa error si un valor no es numérico', () => {
>   expect(suma(5, 'Hola'))
>     .toBe('Error. Ambos valores deben ser numéricos para poder sumarlos.');
> });
> ```
>
> Se ejecuta con `npx jest`. Ver [17-pruebas-unitarias-y-dobles.md](17-pruebas-unitarias-y-dobles.md).

### Principio 2: Evitar

> Un programador debe evitar probar su propio programa.

Cualquier escritor sabe que es mala idea corregir sus propios textos: sabe lo que quiso decir, así que no reconoce cuándo en realidad dice otra cosa. Además, no quiere realmente encontrar errores en su propio trabajo. Lo mismo le pasa a quien escribe software: quien escribe código con una mirada **constructiva** tiene dificultades para mirarlo con un ojo **destructivo** para encontrar problemas.

Además de la psicología, muchos defectos surgen de **un mal entendimiento del negocio o de los requisitos**. En ese caso el programador no podrá encontrar esos errores aunque quiera, porque los cometió desde su propia interpretación.

Por eso existe este principio: una persona que programa **puede** probar su propio código, pero no lo hará de manera tan efectiva ni eficiente como otra persona. Una vez encontrados los errores y defectos, **lo mejor es que quien escribió el programa sea quien los arregle**.

> 📌 **Matiz actual.** Esto no significa que los desarrolladores no prueben: hoy escriben pruebas de componente (unitarias), muchas veces con TDD (ver [18-tdd-atdd-bdd.md](18-tdd-atdd-bdd.md)). El principio apunta a que **no sean la única mirada**. El CTFL lo trata como **independencia de la prueba** (ver §14).

### Principio 3: Probar

> Una organización de programación no debería probar sus propios programas.

Es similar al anterior: una organización tiene los mismos problemas psicológicos y de conocimiento del negocio que una persona. A eso se suman los **objetivos y métricas** de las organizaciones de software, generalmente ligados a tiempos de entrega y costos. Tiempos y costos son simples de medir; la calidad y la fiabilidad son extremadamente difíciles de medir.

Si los objetivos de una organización no están orientados a la fiabilidad ni a la calidad, es probable que no haga pruebas que realmente encuentren errores, porque encontrar errores retrasa las entregas y aumenta los costos.

> 📌 **Matiz actual.** Hoy es muy común que la misma empresa desarrolle y pruebe, con probadores integrados en equipos ágiles. La idea de fondo sigue vigente: hace falta **algún grado de independencia** y que la calidad tenga peso real en los objetivos. Para software crítico o regulado, se contratan **pruebas independientes externas**.

### Principio 4: Inspeccionar

> Cualquier proceso de pruebas debe incluir una inspección de los resultados de cada prueba.

Eso implica:

- analizar los resultados para revisar que efectivamente se esté probando de forma precisa;
- ver que los defectos reportados **sean realmente defectos** (evitar falsos positivos);
- observar que se encuentre la mayor cantidad posible de defectos.

Si se hacen muchas rondas de pruebas, es probable que las últimas encuentren defectos que no aparecieron en las originales.

**Ejemplo:** probás una aplicación de comercio electrónico. Una prueba verifica que los productos se agreguen correctamente al carrito. Al inspeccionar los resultados encontrás que la aplicación **no muestra el mensaje de confirmación** al agregar un producto. Es un hallazgo crucial: sin la confirmación, los usuarios pueden pensar que el producto no se agregó, lo que afecta la experiencia y las ventas. Detectarlo durante la inspección permite informarlo para que se corrija antes del lanzamiento.

### Principio 5: Escribir

> Los casos de prueba deben escribirse para condiciones de entrada inválidas e inesperadas, así como para las válidas y esperadas.

Hay una tendencia natural a concentrarse en lo válido y esperado y a evitar las condiciones inválidas e inesperadas (por ejemplo, evitar probar lo que dará mensajes de error).

Si el usuario debe ingresar un número entre 1 y 10, hay que probar una entrada válida (un número del 1 al 10) **y también** entradas inválidas (un número negativo, un número mayor a 10). Muchos defectos aparecen cuando los usuarios usan el software de formas incorrectas que no se nos ocurrieron durante el desarrollo. Un probador experto busca esas formas y procura pensar como los usuarios. Técnica formal: [07-tecnicas-caja-negra.md](07-tecnicas-caja-negra.md).

### Principio 6: Examinar

> Examinar un programa para ver si no hace lo que debe hacer es solo la mitad del trabajo; la otra mitad es ver que el programa no haga lo que no debe hacer.

Algo que muchos olvidan es probar que el software **no haga nada que no debe hacer**. Si no tiene errores en lo que debe hacer pero hace cosas que no debería, no funciona como corresponde.

**Ejemplo:** un programa de pago de sueldos que hace bien todos los pagos **pero también genera cheques para empleados que no existen**. ¿Qué habría que corregir?

- **Generación de cheques para empleados inexistentes:** error crítico. Debe validarse que solo se pague a empleados registrados y activos.
- **Falta de verificación contra la base de empleados:** el programa debería comparar la lista a pagar con la base de empleados existentes.
- **Falta de controles internos:** revisión y validación de datos antes de pagar, para que los procesos sean precisos y seguros.
- **Informes y auditoría:** una funcionalidad que permita rastrear los pagos, identificar pagos incorrectos o fraudulentos y seguir las transacciones.
- **Seguridad de datos:** proteger los datos de los empleados y los detalles de los pagos para evitar brechas de seguridad.

### Principio 7: No improvisar

> Evitar los casos de prueba improvisados.

En ciertas empresas es común sentarse a probar de forma improvisada, inventando casos sobre la marcha. El problema: **definir casos de prueba es una inversión** de tiempo y dinero; si no los registramos, la desechamos. Si hay que volver a probar, habrá que definir casos nuevos, que serán distintos y quizá prueben otras cosas.

Redefinir casos lleva mucho esfuerzo, así que los nuevos suelen ser menos exhaustivos. Si al corregir un error se introducen errores nuevos, es probable que no se detecten, porque la gente suele ir a probar lo que fallaba, no lo que funcionaba.

**Guardar los casos de prueba y volver a ejecutarlos completos después de cada cambio** es lo que llamamos **pruebas de regresión**: se vuelven a ejecutar todos los casos, incluso los que antes no habían fallado.

> 📌 **Matiz actual.** Este principio apunta a la prueba **improvisada sin registro**, no a la **prueba exploratoria**, que es una técnica reconocida por el CTFL: se diseña y ejecuta en simultáneo pero con un objetivo (*charter*), tiempo acotado y registro de lo hecho (ver [09-tecnicas-basadas-en-experiencia.md](09-tecnicas-basadas-en-experiencia.md)). Además, hoy la regresión no siempre re-ejecuta "todo": se seleccionan y priorizan casos (ver [04-niveles-y-tipos-de-prueba.md](04-niveles-y-tipos-de-prueba.md) §6.3).

### Principio 8: Asumir

> No se deben planear procesos de prueba asumiendo que no se encontrarán errores.

Es un error que aparece cuando no se comprende qué es probar. Es muy común en directores de proyecto que quieren terminar lo más rápido y barato posible evitando pruebas que encuentren errores.

**Ejemplo:** una líder de proyecto tiene un software importante con presupuesto ajustado y plazo apretado. Para ahorrar, decide omitir pruebas exhaustivas. El software sale al mercado sin una validación adecuada, con múltiples errores no detectados, lo que genera gran cantidad de quejas y problemas operativos. A pesar de la intención de ahorrar tiempo y dinero, la falta de pruebas termina en gastos adicionales de corrección, daño a la reputación y clientes insatisfechos. **Las pruebas son una inversión** en la calidad y la fiabilidad del software.

### Principio 9: Encontrar

> La probabilidad de que existan más errores en una sección del programa es proporcional a la cantidad de errores ya encontrados en esa sección.

Parece un sinsentido, pero es una heurística que se cumple en la mayoría de los programas. Si encontramos muchos errores en una parte, probablemente no esté hecha con gran calidad y haya aún más. Los errores **vienen en grupos**: si una sección tiene muchos, conviene seguir probándola.

**Ejemplo:** en un software de administración de una clínica, la sección "Programación de citas" suele ser propensa a errores por su complejidad y la cantidad de interacciones:

- **Doble reserva:** permite dos citas en el mismo horario para el mismo médico.
- **Citas perdidas:** citas que desaparecen o no se registran bien, dejando pacientes sin turno.
- **Incompatibilidad de horarios:** no verifica la disponibilidad del médico o del consultorio.
- **Falta de notificaciones:** no envía recordatorios, lo que genera ausencias.
- **Interfaz confusa:** lleva a errores de carga del personal administrativo.

Estos errores se agrupan en esa sección por su naturaleza compleja e interconectada. Corregirlos es esencial para un flujo eficiente y una buena experiencia para pacientes y personal.

### Principio 10: Ser creativos

> Probar es una tarea creativa e intelectualmente desafiante.

La creatividad necesaria para probar un programa es bastante mayor que la necesaria para diseñarlo. Es imposible probar lo suficiente para garantizar la ausencia total de errores; las metodologías que veremos ayudan a encontrar muchos errores y a confeccionar casos, pero todas requieren creatividad. ¿Dónde se necesita?

- **Diseño de escenarios:** cubrir situaciones típicas, casos de borde y situaciones inusuales.
- **Identificación de posibles problemas:** pensar cómo los usuarios pueden interactuar de maneras imprevistas.
- **Creación de datos de prueba:** generar datos que reflejen situaciones reales o difíciles de reproducir.
- **Escritura de informes:** describir con claridad problemas, pasos para reproducirlos e información relevante.
- **Exploración de funciones ocultas** o poco documentadas, que pueden revelar problemas que los usuarios típicos no ven.
- **Pruebas de usabilidad:** ponerse en el lugar del usuario y pensar cómo mejorar la experiencia.

Probar va más allá de seguir pasos predefinidos: requiere un enfoque creativo para descubrir problemas, evaluar la usabilidad y garantizar que el software funcione en una variedad de situaciones.

### 11.1 Equivalencias entre Myers y el ISTQB

| Principio de Myers (IFTS) | Concepto ISTQB relacionado |
|---|---|
| 1 Definir el resultado esperado | Caso de prueba y **oráculo de prueba** (fuente del resultado esperado) |
| 2 Evitar probar el propio programa | **Independencia de la prueba** (§14); sesgo de confirmación |
| 3 Una organización no debería probar sus programas | Independencia de la prueba (niveles de independencia) |
| 4 Inspeccionar los resultados | Actividad de **ejecución**: analizar resultados y anomalías (§12) |
| 5 Casos inválidos e inesperados | **Partición de equivalencia** con particiones inválidas; **predicción de errores** |
| 6 Que no haga lo que no debe | Prueba negativa; seguridad; validación |
| 7 No improvisar | **Productos de prueba** reutilizables; **prueba de regresión** |
| 8 No asumir que no habrá errores | Principio 1 (presencia, no ausencia); gestión del riesgo |
| 9 Los errores se agrupan | **Principio 4: los defectos se agrupan** |
| 10 Ser creativos | Habilidades del probador (§13); prueba exploratoria |

📚 *IFTS S1*

---

## 12. El proceso de prueba

Independientemente del modelo de desarrollo, los probadores seguimos un proceso propio para trabajar de forma ordenada y completa.

### 12.1 El ciclo de vida de las pruebas (STLC) según Talento Tech

1. **Análisis de requisitos:** leemos la documentación (historias de usuario en Scrum) para identificar qué se puede probar (qué es "testeable"; *testable*).
2. **Planificación de pruebas:** creamos la estrategia. ¿Qué probaremos? (alcance). ¿Cómo? (tipos de prueba). ¿Qué necesitamos? (ambientes, datos). ¿Cuándo? (cronograma).
3. **Diseño de casos de prueba:** escribimos los guiones detallados de las pruebas. Es el corazón del trabajo de preparación.
4. **Configuración del ambiente de pruebas:** nos aseguramos de tener servidores y dispositivos estables y bien configurados para probar de forma aislada, sin afectar a usuarios reales.
5. **Ejecución de pruebas:** corremos los casos, comparamos resultado real con esperado y documentamos todo: lo que pasó, lo que falló y la evidencia (capturas, logs).
6. **Cierre del ciclo de pruebas:** analizamos resultados, creamos informes y métricas, y participamos en la decisión de si la calidad es suficiente para el lanzamiento.

📚 *TT C2*

> 🔄 **Nota de edición — IFTS S1, sección "4. Proceso de Testing".** En el PDF de IFTS esa sección figura en el índice pero su contenido era un recurso interactivo que **no se imprimió** (la página está en blanco). Se completa con el proceso del CTFL.

### 12.2 Las actividades de prueba según el CTFL v4.0 (FL-1.4.1)

> 📌 **Ampliación.** El CTFL no usa la sigla STLC; habla de **actividades de prueba** agrupadas en un **proceso de prueba**. Son siete. No son fases estrictamente secuenciales: se solapan, se repiten en cada iteración y se adaptan al contexto.

```mermaid
flowchart LR
    PL["Planificación"] --> AN["Análisis<br/>¿qué probar?"] --> DI["Diseño<br/>¿cómo probarlo?"] --> IM["Implementación<br/>¿está todo listo?"] --> EJ["Ejecución"] --> CO["Compleción"]
    MC["Monitorización y control<br/>(durante todo el proceso)"] -.-> PL & AN & DI & IM & EJ & CO
```

| Actividad | Qué se hace | Productos típicos |
|---|---|---|
| **Planificación** (*test planning*) | Definir objetivos de prueba y el enfoque para cumplirlos dentro de las restricciones del contexto | Plan de prueba, calendario, registro de riesgos, criterios de entrada y salida |
| **Monitorización y control** (*test monitoring and control*) | Monitorizar: comparar continuamente el avance real con el plan usando métricas. Controlar: tomar acciones para cumplir los objetivos | Informes de avance, directivas de control, información de riesgos |
| **Análisis** (*test analysis*) | Analizar la **base de prueba** (requisitos, historias, diseños) para identificar características que se pueden probar y definir **condiciones de prueba** priorizadas. Responde **"¿qué probar?"**. Incluye detectar defectos en la propia base de prueba | Condiciones de prueba priorizadas (por ejemplo, criterios de aceptación), informes de defectos sobre la base de prueba |
| **Diseño** (*test design*) | Convertir las condiciones en **casos de prueba** y otros productos (por ejemplo, contratos de prueba para exploratoria). Identificar elementos de cobertura, requisitos de datos y de entorno. Responde **"¿cómo probar?"** | Casos de prueba priorizados, elementos de cobertura, requisitos de datos y de infraestructura |
| **Implementación** (*test implementation*) | Crear o conseguir lo necesario para ejecutar: datos de prueba, **procedimientos** y **juegos de prueba** (*test suites*), guiones automatizados, entorno de prueba, calendario de ejecución | Procedimientos, guiones automatizados, juegos de prueba, datos, elementos del entorno (*stubs*, controladores, simuladores, virtualización de servicios) |
| **Ejecución** (*test execution*) | Correr las pruebas según el calendario (manuales o automatizadas; también exploratorias), comparar resultados reales con esperados, registrar, analizar anomalías y reportar defectos | Registros de prueba (*test logs*), informes de defectos |
| **Compleción** (*test completion*) | Al cerrar un hito (fin de *sprint*, de proyecto, de nivel): registrar defectos no resueltos y pedidos de cambio, archivar productos de prueba reutilizables, apagar el entorno, analizar lecciones aprendidas, emitir el informe final | Informe de compleción, acciones de mejora, lecciones aprendidas, pedidos de cambio |

**Equivalencia con el STLC de Talento Tech:**

| STLC (TT) | Actividad CTFL |
|---|---|
| 1 Análisis de requisitos | Análisis |
| 2 Planificación | Planificación (+ monitorización y control continuos) |
| 3 Diseño de casos | Diseño |
| 4 Configuración del ambiente | Implementación |
| 5 Ejecución | Ejecución |
| 6 Cierre | Compleción |

> **Atención al orden:** en el CTFL la **planificación va primero** y el análisis después. En el STLC de TT, el análisis de requisitos aparece primero porque en la práctica hay que entender qué se pide antes de estimar. Ambos se solapan; en el examen, respetá el orden del CTFL.

📚 *CTFL 1.4.1, 1.4.3*

### 12.3 El proceso depende del contexto (FL-1.4.2)

> 📌 **Ampliación.** Cómo se realizan estas actividades depende de factores como: los implicados (necesidades, expectativas, disponibilidad), los miembros del equipo (habilidades, experiencia), el dominio de negocio (criticidad, riesgos, mercado, regulaciones), factores técnicos (tipo de software, arquitectura, tecnología), restricciones del proyecto (alcance, tiempo, presupuesto, recursos), factores organizativos (estructura, políticas, prácticas existentes), el ciclo de vida de desarrollo (prácticas de ingeniería, métodos) y las herramientas disponibles. Estos factores influyen en la estrategia, las técnicas, el grado de automatización, la cobertura, el nivel de detalle de la documentación y los informes.

### 12.4 Productos de prueba y trazabilidad (FL-1.4.3, FL-1.4.4)

> 📌 **Ampliación.**
> - **Productos de prueba** (*testware*): todo lo que produce el proceso de prueba (ver la columna "Productos típicos" de la tabla de §12.2). Deben gestionarse con **control de configuración** (versiones, ubicación) para que sean reutilizables.
> - **Trazabilidad:** mantener vínculos entre elementos de la base de prueba (por ejemplo, una historia de usuario), los productos de prueba asociados (condiciones, casos), los resultados y los defectos. Sirve para:
>   - **evaluar la cobertura** (¿qué requisitos tienen pruebas? ¿cuáles pasaron?);
>   - **analizar el impacto** de un cambio (si cambia el requisito X, ¿qué casos hay que actualizar y re-ejecutar?);
>   - **hacer auditorías** y cumplir normas;
>   - **informar en lenguaje del negocio** ("la historia de pagos está cubierta al 100% y tiene 2 defectos abiertos") en lugar de "pasaron 87 casos".
>
> Herramientas como Jira + Zephyr o Xray mantienen esta trazabilidad (ver [13-jira-y-zephyr.md](13-jira-y-zephyr.md)).

---

## 13. El probador: mentalidad, habilidades y roles

### 13.1 La mentalidad del tester: usuario vs. probador profesional

Adoptar la mentalidad correcta es la habilidad más importante. Un usuario y un probador pueden usar el mismo producto, pero sus mentes trabajan en lugares completamente distintos:

- **Un usuario quiere que el software funcione.** Su objetivo es completar una tarea rápida (pedir un taxi, mandar un mensaje). Sigue siempre el **"camino feliz"** y se frustra si algo se lo impide.
- **Un probador investiga activamente cómo podría fallar el software.** Su objetivo es encontrar debilidades ocultas. Explora el **"camino difícil"** y se siente exitoso cuando encuentra un fallo que puede corregirse a tiempo.

La mentalidad del probador se compone de **tres pilares**:

1. **Curiosidad extrema.** La pregunta constante: *"¿Qué pasa si...?"*
   **Ejemplo:** un formulario con un campo "Edad" que espera un entero entre 18 y 99. Un usuario común ingresa "25" y avanza. Un probador profesional prueba: **17** (límite inferior inválido), **18** (límite inferior válido), **100** (límite superior inválido), **99** (límite superior válido), **0**, negativos como **−5**, decimales como **30.5**, texto como **"hola"**, caracteres especiales (**#@**) y deja el campo **vacío** para ver cómo reacciona el sistema. (Técnica formal: [07-tecnicas-caja-negra.md](07-tecnicas-caja-negra.md).)
2. **Escepticismo constructivo.** No asume que algo funciona solo porque "debería" o porque le dijeron que ya lo arreglaron. Todo se verifica con hechos y pruebas reales. No se trata de desconfiar del equipo de desarrollo, sino de **validar el producto de forma objetiva**.
3. **Atención al detalle y comunicación clara.** Un buen probador nota el texto desalineado un píxel, la falta de ortografía en un mensaje de alerta o esa fracción de segundo extra que tarda una imagen. Pero de nada sirve tener ojo de halcón si después no sabés explicar el problema de forma **simple, concisa y respetuosa** para que el programador lo entienda y lo solucione.

📚 *TT C1*

### 13.2 Habilidades genéricas necesarias para probar (FL-1.5.1)

> 📌 **Ampliación.** El CTFL enumera como especialmente relevantes:
> - **Conocimiento de prueba**: técnicas, procesos y herramientas, para aumentar la eficacia.
> - **Minuciosidad, cuidado, curiosidad, atención al detalle y método**: para encontrar defectos difíciles.
> - **Buenas habilidades de comunicación, escucha activa y trabajo en equipo**: para interactuar con todos los implicados, transmitir información y reportar defectos de forma comprensible y **constructiva**.
> - **Pensamiento analítico, pensamiento crítico y creatividad**: para aumentar la eficacia de la prueba.
> - **Conocimiento técnico**: para usar herramientas y entender la tecnología del producto.
> - **Conocimiento del dominio**: para entender y comunicarse con usuarios finales y representantes del negocio.
>
> **Sobre la comunicación:** los probadores suelen ser portadores de malas noticias, y existe un **sesgo de confirmación** que hace difícil aceptar información que contradice nuestras creencias (por ejemplo, que nuestro código tiene un defecto). Hay quien percibe la prueba como una actividad destructiva, aunque contribuye enormemente al éxito del proyecto. Por eso la información sobre defectos debe comunicarse **de forma constructiva**, centrada en el producto y no en las personas. Ver *Bug Advocacy* en [12-gestion-de-defectos.md](12-gestion-de-defectos.md).

### 13.3 Roles en la prueba (FL-1.4.5)

> 📌 **Ampliación.** El CTFL distingue dos **roles** (que pueden ocupar una o varias personas, según el contexto):
>
> | Rol de gestión de la prueba | Rol de prueba |
> |---|---|
> | Responsabilidad general del proceso, del equipo y de dirigir las actividades | Aspecto técnico y de ingeniería de la prueba |
> | Se concentra en **planificación, monitorización y control, compleción** | Se concentra en **análisis, diseño, implementación y ejecución** |
> | En ágil, algunas tareas las absorbe el equipo; las que abarcan varios equipos o la organización pueden quedar en un gestor de pruebas fuera del equipo | Lo asume el probador o cualquier miembro del equipo que pruebe |
>
> En el mercado: el **rol de gestión** suele llamarse *QA Lead*, *Test Manager* o *QA Manager*; el **rol de prueba**, *QA Analyst*, *QA Tester*, *QA Engineer* o *SDET* (si es fuertemente técnico/automatización).

### 13.4 Enfoque de equipo completo (FL-1.5.2)

> 📌 **Ampliación.** El *whole team approach*, nacido en la Programación Extrema (XP), plantea que **cualquier miembro del equipo con los conocimientos necesarios puede realizar cualquier tarea**, y que **todos son responsables de la calidad**. Los miembros comparten espacio de trabajo (físico o virtual) y se comunican mucho. Ventajas: mejor comunicación y colaboración, aprovechamiento de las distintas habilidades del equipo, y la calidad como responsabilidad compartida.
>
> Los probadores trabajan con: **representantes del negocio** (para crear pruebas de aceptación adecuadas), **desarrolladores** (para acordar la estrategia de prueba y el enfoque de automatización) y transfieren conocimiento de prueba al resto del equipo. Según el contexto (por ejemplo, software crítico para la seguridad), puede requerirse además un alto nivel de independencia.

### 13.5 Independencia de la prueba (FL-1.5.3)

> 📌 **Ampliación.** Formaliza los principios 2 y 3 de Myers (§11). Hay distintos **grados de independencia**, de menor a mayor:
> 1. **Ninguna:** el autor prueba su propio trabajo.
> 2. **Algo de independencia:** prueba un colega del mismo equipo.
> 3. **Alta:** prueban personas de otro equipo dentro de la organización.
> 4. **Muy alta:** prueban personas externas a la organización.
>
> En la mayoría de los proyectos conviene **combinar niveles**: los desarrolladores hacen pruebas de componente e integración de componentes, el equipo de prueba hace pruebas de sistema e integración de sistemas, y los representantes del negocio hacen aceptación.
>
> | Beneficios | Desventajas |
> |---|---|
> | Los probadores independientes encuentran **otros tipos de fallos**, porque tienen otra formación, otra perspectiva técnica y otros sesgos | **Aislamiento** del equipo de desarrollo: falta de colaboración, problemas de comunicación, relación conflictiva |
> | Pueden **verificar, cuestionar o refutar** las suposiciones de los implicados durante la especificación y la implementación | Los desarrolladores pueden **perder el sentido de responsabilidad** por la calidad ("para eso está QA") |
> | | Los probadores pueden ser vistos como un **cuello de botella** o culpados por los retrasos |

---

## 14. Preguntas para reflexionar (con respuestas sugeridas)

**1. Si un equipo se enfoca en mejorar sus procesos de trabajo (usar mejores herramientas, capacitar al personal) para evitar problemas a futuro, ¿está aplicando QA o QC?** *(TT C1)*

> **QA (aseguramiento de la calidad).** Es una actividad orientada al **proceso** y **preventiva**: no inspecciona un producto terminado, sino que cambia la forma de trabajar para que los defectos no ocurran.

**2. Pensando en la mentalidad del tester: ¿por qué un analista de calidad profesional nunca se conforma con probar únicamente el "camino feliz"?** *(TT C1)*

> Porque el camino feliz es el que **más se probó durante el desarrollo** y el que menos defectos suele esconder. Los fallos aparecen con datos inválidos, límites, interrupciones y usos inesperados (principio 5 de Myers), y los usuarios reales los provocan todo el tiempo. Además, probar solo lo esperado no permite verificar que el sistema **no haga lo que no debe** (principio 6).

**3. Siguiendo el estándar ISTQB: si un programador se distrae (error) y deja una falla matemática oculta en el código (defecto), ¿qué nombre técnico recibe el momento exacto en el que el usuario ve que el sistema calcula mal en su pantalla?** *(TT C1)*

> **Fallo** (*failure*; en Argentina también "falla"): la manifestación observable del defecto al ejecutarse.

**4. Según los principios del ISTQB, ¿por qué cuesta menos dinero arreglar un error mientras leemos los requisitos que cuando el sistema ya está completamente programado?** *(TT C2)*

> Por el **principio 3 (la prueba temprana ahorra tiempo y dinero)**. Un defecto en un requisito se corrige editando un texto. Si pasa desapercibido, se propaga: genera diseño defectuoso, código defectuoso, casos de prueba equivocados y, si llega a producción, costos de soporte, parches, reputación y hasta multas. Cada etapa que atraviesa multiplica el costo de arreglarlo.

**5. Si repetís exactamente las mismas pruebas durante meses, el sistema se "inmuniza" y dejás de encontrar fallos nuevos. ¿Cómo se llama este principio?** *(TT C2)*

> **"Las pruebas se desgastan"** (principio 5 del CTFL v4.0). En versiones anteriores del syllabus y en mucho material se lo llama **"paradoja del pesticida"**. La respuesta es revisar y variar casos y datos, y sumar técnicas nuevas, salvo en la regresión automatizada, donde repetir es justamente el objetivo.

---

## 15. Ejercicio práctico: mi primera mirada como tester

> **Origen:** TT Clase 1. Se conserva el enunciado técnico.

**Objetivo:** entrenar la observación crítica y documentar un hallazgo con la estructura mínima de un reporte.

**Consigna:**

1. Elegí una aplicación que uses con mucha frecuencia (LinkedIn, Instagram, Mercado Libre, Spotify, la app de tu banco, etc.).
2. **Explorá con intención** durante 10 minutos: ya no sos un usuario común, sos un detective de software. Realizá acciones rápidas, tocá botones que normalmente ignorás, ingresá datos extraños en los buscadores o intentá interrumpir los procesos de carga.
3. **Encontrá un comportamiento inesperado:** algo confuso, lento, que se vea mal o que no funcione como lógicamente debería.
4. **Documentá tu hallazgo** respondiendo las tres preguntas básicas de cualquier observador de calidad:
   - ¿Qué estaba intentando hacer de forma exacta? → **Pasos para reproducir** (*steps to reproduce*).
   - ¿Qué esperaba que sucediera según la lógica del negocio? → **Resultado esperado** (*expected result*).
   - ¿Qué sucedió realmente? → **Resultado real u obtenido** (*actual result*).

Ejemplo del material: *"Estaba subiendo una historia a Instagram y quise añadir un sticker de música... esperaba que la lista de canciones se cargara en un par de segundos... la pantalla se quedó bloqueada con el ícono de 'cargando' por más de un minuto y nunca mostró los temas, forzándome a cerrar y reiniciar la app."*

### Resolución modelo

> La consigna es abierta (cada persona elige su app). Este es un ejemplo de cómo debería verse una buena respuesta.

**Aplicación:** app de un supermercado con compra online (Android 14, versión de la app 5.12.0, conexión 4G).

**Título:** El buscador muestra "Sin resultados" al buscar un producto con tilde, aunque existe sin tilde.

**Pasos para reproducir:**
1. Abrir la app con una sesión iniciada.
2. Tocar la barra de búsqueda de la pantalla principal.
3. Escribir `jamón` (con tilde) y tocar la lupa.
4. Volver atrás, escribir `jamon` (sin tilde) y tocar la lupa.

**Resultado esperado:** en ambos casos se listan los mismos productos de jamón. Un usuario no debería tener que adivinar si el catálogo está cargado con o sin tildes.

**Resultado real:** en el paso 3 aparece "No encontramos resultados para *jamón*". En el paso 4 se listan 23 productos.

**Frecuencia:** 3 de 3 intentos. También ocurre con `azúcar` / `azucar`.

**Evidencia:** captura de pantalla de cada búsqueda.

**Por qué es un buen hallazgo:**
- Es **reproducible** y los pasos son exactos (texto ingresado, pantalla de origen).
- Deja claro el **esperado** con una justificación de negocio (el usuario abandona la compra si "no hay" el producto).
- Incluye **contexto** (dispositivo, sistema operativo, versión, red) y **frecuencia**.
- Generaliza con cuidado (probó otro caso con tilde) sin afirmar más de lo que vio.
- Es neutral: describe el comportamiento, no culpa a nadie.

En [12-gestion-de-defectos.md](12-gestion-de-defectos.md) se completa la estructura con severidad, prioridad, entorno y estados.

---

## 16. Resumen

- La **calidad** es el grado en que un producto satisface necesidades explícitas e implícitas; depende del propósito y se evalúa con atributos (funcionalidad, fiabilidad, usabilidad, rendimiento, seguridad; modelo completo en ISO/IEC 25010).
- **Probar** es un conjunto de actividades (no solo ejecutar) para descubrir defectos y evaluar la calidad. Incluye prueba **estática** y **dinámica**, **verificación** y **validación**.
- **QA** previene (proceso); **QC** detecta (producto). La prueba es una forma de QC, y sus resultados también alimentan a QA.
- **Error → defecto → fallo**, con una **causa raíz** detrás. Prueba ≠ depuración.
- Los **7 principios ISTQB**: presencia y no ausencia · exhaustiva imposible · temprana ahorra · los defectos se agrupan · las pruebas se desgastan · depende del contexto · falacia de la ausencia de defectos.
- Los **10 principios de Myers** complementan con buenas prácticas.
- El **proceso de prueba** tiene siete actividades: planificación, monitorización y control, análisis, diseño, implementación, ejecución, compleción.
- El probador combina **curiosidad, escepticismo constructivo, detalle y comunicación**, trabaja en **equipo completo** y aporta **independencia**.

---

📚 **Fuentes de este archivo:** Talento Tech — Clase 1 (completa), Clase 2 (STLC y siete principios) · IFTS 29 — Semana 1 (§1 a §7: código con errores, introducción, principios, procesos, V&V, enfoques) · ISTQB CTFL v4.0 Programa de Estudio en español (SSTQB/HASTQB) y v4.0.1 · ISO/IEC 25010:2023 · [Atlassian — Fisheye and Crucible end of support](https://www.atlassian.com/licensing/fisheye-and-crucible)
