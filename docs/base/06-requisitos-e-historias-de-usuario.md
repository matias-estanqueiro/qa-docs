# Requisitos, historias de usuario y criterios de aceptación

> **Capítulo CTFL:** 4.5 — Enfoques de prueba basados en la colaboración (FL-4.5.1 a FL-4.5.3) · también 3.2.1 (retroalimentación temprana)
> **Fuentes:** Talento Tech Clase 3 (completa) · IFTS 29 Semana 2 (secciones 4 a 6: historias de usuario, plantilla, pruebas de usuario) · Programa de estudio CTFL v4.0 (ES) / v4.0.1
> **Convenciones:** ver [Índice y guía](00-indice-y-guia.md). 📌 = ampliación · 🔄 = actualización · ⚠️ = fuera del CTFL

---

## Objetivos de aprendizaje de esta unidad

**De las cursadas**

- Deconstruir, analizar y evaluar la calidad de una historia de usuario. *(TT C3)*
- Identificar los componentes clave de una historia de usuario y entender técnicas para refinarlas. *(TT C3)*
- Escribir criterios de aceptación precisos que sirvan como base sólida para la prueba. *(TT C3)*
- Comprender qué es una historia de usuario, su plantilla y las pruebas de usuario asociadas. *(IFTS S2)*

**Del CTFL v4.0.1 cubiertos aquí**

| Código | Nivel | Objetivo |
|---|---|---|
| FL-4.5.1 | K2 | Explicar cómo escribir historias de usuario en colaboración con desarrolladores y representantes del negocio |
| FL-4.5.2 | K2 | Clasificar las diferentes opciones para escribir criterios de aceptación |
| FL-4.5.3 | K3 | Usar el desarrollo guiado por pruebas de aceptación (ATDD) para derivar casos de prueba |

---

## 1. Introducción: la revolución de la conversación

Antes de sumergirnos en el "cómo", hay que entender el "por qué". En el pasado, los proyectos se regían por enormes **documentos de especificación de requisitos**: como contratos legales de 500 páginas, detallados, rígidos y entregados a desarrolladores y probadores como el manual de un electrodoméstico que nadie quiere leer.

¿Cuál era el problema? **Nadie los leía a fondo**, quedaban **obsoletos** al mes siguiente y levantaban un **muro** entre la gente del negocio y la que construía el software. Imaginá que encargás la construcción de una casa por correo sin hablar nunca con el arquitecto: probablemente termines con una puerta en el techo.

La **historia de usuario** nació para derribar ese muro. **No es un documento: es la promesa de una conversación.** Su propósito no es detallar cada aspecto técnico, sino contar una historia simple sobre una necesidad del usuario, obligando al equipo a hablar, preguntar y colaborar. Como probadores, somos **participantes clave** en esa conversación para evitar malentendidos desde el día cero.

📚 *TT C3*

---

## 2. ¿Qué es una historia de usuario?

Una **historia de usuario** (*user story*) es una forma de especificar requisitos **muy usada hoy**. Es **corta**, con **pocos detalles de implementación** y **centrada en el usuario**.

### 2.1 La plantilla

Se escribe así:

> **Como** &lt;rol> **quiero** &lt;funcionalidad> **para** &lt;valor de negocio>

Esto permite saber **qué usuario** usará la funcionalidad, **qué quiere hacer** y **qué valor de negocio** aporta, lo que ayuda a **priorizar** las funcionalidades.

Es una plantilla propia de las metodologías ágiles, en particular de Scrum, para expresar requisitos de una manera fácil de entender y priorizar. Se completa así:

- **&lt;Rol>:** el rol del usuario o la persona que necesita la funcionalidad. Puede ser un usuario real, como un cliente o un miembro del equipo, y suele describirse de forma específica. Por ejemplo: "Como cliente" o "Como administrador del sistema".
- **&lt;Funcionalidad>:** de manera concisa, lo que el rol desea. Debe ser claro, específico y breve.
- **&lt;Valor de negocio>:** **por qué** el rol necesita esa funcionalidad: el beneficio que se obtiene. Puede ser aumentar la eficiencia, mejorar la experiencia del usuario o cumplir con un requisito legal.

**Ejemplo:** "Como **cliente**, quiero **poder realizar compras en línea** (funcionalidad) para **facilitar la adquisición de productos y mejorar la conveniencia** (valor de negocio)."

La plantilla facilita la comunicación y la priorización, y ayuda a todos los involucrados a comprender **quién** necesita, **qué** necesita, **por qué** lo necesita y **cómo aporta valor** al negocio o a los usuarios.

### 2.2 Elementos adicionales

Además de la frase, las historias de usuario tienen:

- **Criterios de aceptación:** criterios que el usuario final usará para decidir si **acepta o no** una funcionalidad desarrollada (ver la sección 5).
- **Notas:** información adicional que no necesariamente se expresa en los criterios de aceptación.

**Ejemplo del material IFTS — Empresa potabilizadora de agua.** Es el caso de estudio que recorre las semanas 2 y 3 de la cursada (particiones, valores frontera y caja blanca). Primero, el contexto completo del negocio:

> **El caso de la empresa potabilizadora de agua**
>
> La empresa necesita un software para gestionar la prestación del servicio de agua potable en distintas localidades.
>
> **Descripción.** Para facturar, un grupo de empleados llamados **Lecturistas** recorre la localidad tomando las lecturas de los **medidores** de agua instalados en cada propiedad (un medidor mide el consumo de agua de una propiedad). La gestión interna, que permite al **Responsable de Medición** asignar los medidores que cada Lecturista debe leer, se hace con una aplicación web.
>
> **Organización de las lecturas.**
> - Cada **localidad** está dividida en **zonas**, y cada zona tiene un Lecturista responsable. Cada zona incluye un conjunto de **propiedades**, que se dan de alta al instalar el medidor.
> - En cada zona se definen **rutas**: recorridos formados por un conjunto de propiedades de la zona **en un orden determinado**. La ruta indica, una a una, las propiedades que debe medir el Lecturista y el orden en que debe recorrerlas. Para cada propiedad indica el domicilio y el número y la marca del medidor. Dentro de una zona puede haber varias rutas, pero **una propiedad pertenece a una única ruta**. Por ejemplo, en la zona Noreste de Carlos Paz, primero se recorren 5 propiedades de la calle Cárcano, luego 7 de la calle Juncal, y así hasta terminar la ruta. Para simplificar, no se considera el armado de un mapa con calles, cruces y numeración. La ruta se genera **de forma manual**, indicando cada propiedad y su orden.
> - Los medidores se identifican por **marca y número**; los que no están asignados quedan en un **depósito**. Al dar de alta una conexión, el **Responsable de Instalación** instala uno de los medidores del depósito, lo asigna a la propiedad e indica la **lectura inicial**.
> - Al salir a medir, el Lecturista elige una de sus rutas asignadas **con lecturas pendientes** y sigue el orden de lectura.
> - Al ingresar una lectura, selecciona el medidor y ve la **última lectura** y los datos del medidor (marca y número); con eso controla el medidor e ingresa la lectura. Si no puede leerlo (por ejemplo, visor roto o empañado), registra la **falla** correspondiente; las fallas están **tipificadas**.
> - Si no se pudo leer, el Lecturista ingresa una **lectura estimada**: el promedio entre la última lectura y la del mismo período del año anterior. La aplicación **propone** ese valor, pero el Lecturista puede modificarlo. Hay un **máximo de lecturas estimadas por año**: por ejemplo, no más de **3**.
> - El sistema gestiona **usuarios y permisos**: cada usuario tiene como nombre el **legajo** del empleado y una **contraseña de 8 o más caracteres con letras y números**. Cada usuario tiene uno o más **perfiles** (Lecturista, Responsable de Medición, Responsable de Facturación o Administrador del sistema, que da de alta zonas, localidades, etc.), y cada perfil, un conjunto de permisos.
> - El Responsable de Medición quiere generar **estadísticas de consumo por zona y localidad** para evaluar el uso del servicio, con exportación a Excel (XLS o XLSX).

La funcionalidad a probar está descrita en esta historia de usuario:

> **Generar estadística de consumos de agua por período**
>
> Como **Responsable de Medición** quiero **generar reportes estadísticos de consumo** para **analizar el uso del servicio de agua por parte de los clientes**.
>
> - **Nota 1:** Los reportes estadísticos pueden ejecutarse por período, por zona y localidad.
> - **Nota 2:** En la salida deben mostrarse los m³ consumidos por período, zona y localidad.
> - **Nota 3:** El período no puede ser nulo.
> - **Nota 4:** Los campos Localidad y Zona pueden dejarse vacíos; en ese caso, el reporte considerará TODAS las zonas o TODAS las localidades.
> - **Nota 5:** El reporte puede descargarse en formato PDF, XLS o XLSX.

Tenemos que desarrollar una funcionalidad para generar estadísticas de consumo de agua por un período. Para hacerlo vamos a necesitar **hablar con el cliente** y pedir más información: **de eso se tratan las historias de usuario**.

> Esta historia se retoma en [Caja negra](07-tecnicas-caja-negra.md), sección 2.6 (particiones de equivalencia y casos de prueba, con la resolución original de la cátedra) y en [Caja blanca](08-tecnicas-caja-blanca.md), sección 5 (su pseudocódigo como ejemplo de caja blanca).
>
> 📌 **El caso tiene mucho más para probar** que esta historia. Algunas reglas que darían buenas particiones y valores frontera: la contraseña de **8 o más caracteres con letras y números**; el máximo de **3 lecturas estimadas por año** (¿qué pasa con la cuarta?); la **lectura estimada** como promedio editable; una propiedad en **una única ruta**; y los **permisos por perfil**. Sirven para practicar con el mismo dominio.

📚 *IFTS S2 · anexo "El caso completo de la empresa potabilizadora de agua"*

---

## 3. Las tres C

Según el programa ISTQB para metodologías ágiles, la **comunicación constante** es el pilar de la calidad. Para entender cómo funciona una historia de usuario se usa el modelo de **las tres C**: *Card* (tarjeta), *Conversation* (conversación) y *Confirmation* (confirmación).

### 3.1 Primera C — Tarjeta (*Card*)

Imaginá que dejás un post-it en la heladera que dice: "Comprar ingredientes para hacer pizza". Ese post-it no es la receta completa ni dice cuánto gastar: es un **recordatorio** para no olvidar una necesidad. En software, la tarjeta es esa frase corta: *"Como usuario, quiero buscar productos..."*. Es solo **la invitación a hablar del tema**.

### 3.2 Segunda C — Conversación (*Conversation*)

Alguien ve el post-it y te llama: "Vi tu nota de la pizza. ¿La querés de muzzarella o napolitana? ¿Masa fina o gruesa?". **Ahí ocurre la magia.** En software, la conversación es cuando el programador, el probador y el dueño del producto se sientan a charlar. **La prueba empieza acá**, cuando el probador hace preguntas para evitar errores futuros.

### 3.3 Tercera C — Confirmación (*Confirmation*)

Después de charlar, concluyen: "Ok, la pizza va a ser de muzzarella, masa fina, y tiene que alcanzar para 4 personas". Esas son las condiciones para darte por satisfecho. En la industria, la confirmación son los **criterios de aceptación**: las reglas claras que el probador usará para decir *"Sí, esta funcionalidad cumple lo acordado"*.

### 3.4 Requisito tradicional vs. historia de usuario

| Requisito tradicional (el problema) | Historia de usuario (la solución) |
|---|---|
| Es un **monólogo**: "El sistema deberá..." | Es un **diálogo**: "Hablemos de lo que el usuario quiere..." |
| Enfocado en la **funcionalidad**: "Implementar un botón de exportar." | Enfocado en el **valor**: "¿Por qué es valioso para el usuario exportar?" |
| **Rígido y detallado**: se asume que todo se sabe desde el principio | **Flexible y negociable**: los detalles surgen de la conversación |
| Crea **silos**: el negocio escribe, desarrollo construye, QA prueba | Fomenta la **colaboración**: todo el equipo la entiende y la refina |

📚 *TT C3*

> 📌 **Ampliación — escritura colaborativa de historias (FL-4.5.1).** El CTFL usa exactamente este modelo (tarjeta, conversación, confirmación) y destaca que las historias se escriben **en colaboración** entre representantes del negocio, desarrolladores y probadores, con técnicas como **lluvia de ideas** y **mapas mentales**. Cada perspectiva aporta algo distinto: el negocio, el valor; desarrollo, la viabilidad técnica; prueba, la **capacidad de ser probada** y los casos de borde. El resultado es una **visión compartida** de lo que se va a construir. El probador aporta especialmente preguntas como "¿qué pasa si...?", "¿cómo sabremos que funciona?" y "¿qué no debería pasar?".

---

## 4. La anatomía de una historia de usuario

La estructura **Rol – Objetivo – Beneficio** es la base. Profundicemos en la excelencia de cada componente:

> Como un **&lt;rol / persona>**, quiero **&lt;objetivo / acción>** para que **&lt;beneficio / valor>**.

### 4.1 El rol: "Como un..." — ¿para quién construimos esto?

Un buen rol va más allá de un simple "usuario". Conviene pensar en **personas**: arquetipos de usuarios con motivaciones y frustraciones reales. Eso nos da empatía.

- **Mal rol:** "Como un usuario..." (demasiado genérico).
- **Buen rol:** "Como un comprador ocupado que usa la app desde el celular..." (el contexto "ocupado" y "celular" ya nos dice que la funcionalidad debe ser rápida y simple).
- **Otro buen rol:** "Como administrador de inventario..." (nos dice que necesita eficiencia y precisión, no necesariamente un diseño lindo).

### 4.2 El objetivo: "Quiero..." — ¿qué meta busca alcanzar?

El objetivo debe ser una **acción de negocio, libre de detalles de implementación**. No describimos botones, menús ni campos: describimos lo que el usuario quiere lograr.

- **Mal objetivo:** "...quiero un menú desplegable con las categorías de productos..." (describe la solución técnica).
- **Buen objetivo:** "...quiero filtrar los productos por categoría..." (describe la meta; el equipo decidirá si conviene un menú, *checkboxes* o un buscador).

### 4.3 El beneficio: "Para que..." — ¿por qué debería importarnos?

Es **el alma de la historia**. Conecta la funcionalidad con el valor real para el usuario y el negocio. Si una historia no tiene un beneficio claro, quizás no debería construirse. **Para un probador, el beneficio indica qué es lo más crítico a validar.**

- **Mal beneficio:** "...para que haya un filtro de categorías." (no es un beneficio, repite el objetivo).
- **Buen beneficio:** "...para que pueda encontrar los zapatos de hombre rápidamente sin tener que ver toda la ropa de mujer." (el valor es ahorrar tiempo y reducir la frustración).

📚 *TT C3*

---

## 5. El modelo INVEST: la receta de la historia perfecta

Para saber si una historia está lista para programarse, la industria ágil usa la regla **INVEST**. Imaginá que hacés un pedido en un restaurante: tu orden debe cumplir seis requisitos para que la cocina no se vuelva un caos.

| Letra | Significado | En el restaurante | En la historia |
|---|---|---|---|
| **I** | **Independiente** | Podés pedir el postre sin estar obligado a pedir la sopa | No debe depender estrictamente de otras para poder terminarse |
| **N** | **Negociable** | Si falta un ingrediente, el chef te ofrece una alternativa | No es un contrato rígido escrito en piedra; es una invitación a charlar y negociar |
| **V** | **Valiosa** | Satisface tu hambre | Entrega un beneficio real, tangible y claro al cliente o al negocio |
| **E** | **Estimable** | El mozo te puede decir si tu plato tarda 15 o 40 minutos | El equipo puede leerla y calcular cuánto esfuerzo llevará |
| **S** | **Pequeña** (*Small*) | Es una porción manejable, no un banquete para cien | Si es inmensa, hay que cortarla en partes más chicas |
| **T** | **Testeable** (*Testable*) | Cuando llega el plato, podés probarlo y confirmar que es lo que pediste | Si no sabemos cómo medirla o probarla, no está lista para programarse |

La **T** es la letra favorita de QA.

### 5.1 Tu filtro de calidad (autopreguntas)

Como analistas de calidad, nuestro trabajo preventivo empieza acá. Antes de aprobar una historia para que entre a desarrollo, pasala por estas **cuatro preguntas**:

1. ¿Está claro **quién** lo pide? (Debe ser un perfil humano específico, no "el sistema").
2. ¿Entiendo perfectamente **qué acción** se quiere lograr?
3. ¿Se explica claramente el **por qué** o el beneficio real que aporta?
4. **La regla de oro del probador:** ¿puedo **imaginarme cómo probar esto**? Si la respuesta es "no sé cómo probarlo", la historia **no es testeable** y debe volver al Product Owner para reescribirse.

📚 *TT C3*

> 📌 **Ampliación.** El acrónimo INVEST lo propuso **Bill Wake** (2003). El CTFL lo menciona como criterio de calidad de las historias de usuario. Cuando una historia cumple INVEST y tiene criterios de aceptación acordados, suele considerarse que cumple la **Definición de Preparado** (*Definition of Ready*, DoR), ver [Gestión de pruebas](11-gestion-de-pruebas.md).

---

## 6. Galería de ejemplos: buenas, malas y horribles

| Historia de usuario | Calificación | Análisis |
|---|---|---|
| "Implementar API de login." | **Horrible** | No es una historia de usuario: es una **tarea técnica**. No sabemos para quién es, qué logra ni por qué importa. Imposible de probar desde la perspectiva del negocio. |
| "El usuario quiere iniciar sesión." | **Mala** | Le falta el rol específico y, sobre todo, el **beneficio**. ¿Para ver su perfil? ¿Para comprar? ¿Para acceder a contenido exclusivo? Sin el "por qué" no podemos priorizarla ni probarla. |
| "El usuario necesita cambiar su foto de perfil." | **Mala** | Muy vaga. ¿Qué usuario? ¿Desde dónde (celular, web)? ¿Para qué? |
| "Como visitante recurrente, quiero registrarme con mi cuenta de Google para que pueda crear una cuenta en menos de 10 segundos sin tener que inventar otra contraseña." | **Excelente** | Rol específico (visitante recurrente), objetivo claro (registrarse con Google) y beneficio invaluable (velocidad y comodidad). Como probadores ya sabemos que hay que probar **la rapidez** y **la integración con Google**. |
| "Como usuario activo de la comunidad, quiero subir una nueva foto de perfil para que pueda mantener mi imagen actualizada y ser reconocido por otros miembros." | **Excelente** | El rol ("usuario activo de la comunidad") y el beneficio ("ser reconocido") nos dicen que importan la **visibilidad** y la **calidad de la imagen**. Probaremos que la nueva foto se actualice en **todos los lugares** donde aparece. |

📚 *TT C3*

---

## 7. Descomponer historias grandes (*splitting*)

A menudo nos enfrentamos a historias demasiado grandes, llamadas **épicas**. Imaginá que te traen una torta entera y te dicen "comela de un bocado": imposible, te vas a atragantar. Una habilidad clave del equipo es **cortar** esa torta en porciones más chicas.

**Ejemplo:**

- **Historia grande (la torta entera):** "Como comprador, quiero pagar mi pedido para poder recibir mis productos." (Implica tarjetas, bancos, facturas... es demasiado).
- **Historias divididas (las porciones):**
  1. "Como comprador, quiero pagar usando una tarjeta de crédito Visa para completar mi compra de forma segura."
  2. "Como comprador, quiero que el sistema me avise si mi tarjeta está vencida para poder usar otra."

Cada porción es pequeña, se programa rápido y, lo más importante para nosotros, **es fácil de probar de forma aislada**.

📚 *TT C3*

> 📌 **Ampliación — patrones comunes para dividir.** Por **pasos de un flujo** (buscar → elegir → pagar); por **variaciones de reglas de negocio** (tarjeta de crédito / débito / transferencia); por **camino feliz vs. caminos alternativos y de error** (primero el pago exitoso, luego el rechazo); por **tipos de datos o de usuario** (persona / empresa); por **operaciones** (crear, consultar, modificar, borrar); por **interfaz** (web primero, móvil después); o **"primero simple, después completo"** (sin filtros, luego con filtros). Regla práctica: **cortar en rebanadas verticales**, es decir, que cada historia entregue valor de punta a punta (interfaz, lógica y datos), no "la parte de la base de datos" por un lado y "la pantalla" por otro.

---

## 8. Criterios de aceptación (AC): confirmar la conversación

### 8.1 ¿Qué son?

La historia de usuario nos dice **qué** quiere el cliente y **por qué**, pero por su naturaleza suele ser amplia y general. Ahí entran los **criterios de aceptación** (*acceptance criteria*, AC) para poner la lupa sobre los detalles.

En términos profesionales, son una **lista de condiciones exactas, objetivas e innegociables** que una funcionalidad debe cumplir para que el equipo (y el Product Owner) la considere **formalmente terminada y exitosa**. Son las reglas del juego que marcan la línea entre lo que está bien y lo que es un defecto.

**Analogía — alquilar un departamento:**

- **Historia de usuario (el deseo):** "Como inquilino, quiero alquilar un departamento de dos ambientes para vivir más cómodo y tener mi propio espacio."
- **Criterios de aceptación (las reglas):** 1. Tiene que tener balcón al frente. 2. El consorcio debe aceptar mascotas. 3. Las expensas no pueden superar el 20% del alquiler.

Si la inmobiliaria te muestra un departamento hermoso, luminoso y barato, pero no aceptan mascotas, **no pasa tus pruebas**: se rechaza porque incumple un criterio fundamental.

### 8.2 ¿Por qué son la herramienta más poderosa del probador?

Para QA, los criterios de aceptación son **la fuente de la verdad**:

1. **Eliminan la ambigüedad y los supuestos.** Evitan que el programador invente cómo debería funcionar algo. En lugar de un vago "que la contraseña sea segura", un buen AC dice: *"La contraseña debe requerir un mínimo de 8 caracteres, incluyendo una mayúscula y un número"*.
2. **Separan los bugs de los "nuevos requisitos".** Si el cliente se queja de que la web no tiene modo oscuro, pero eso nunca se escribió en los AC, **no es un bug**: es una funcionalidad nueva para el próximo sprint. Te protege de discusiones interminables.
3. **Son el mapa de nuestras pruebas.** Tomamos cada criterio y lo transformamos en casos de prueba (ver [Casos de prueba](10-casos-de-prueba.md)). Si una historia llega **sin criterios de aceptación, no se puede probar**, porque no sabés contra qué comparar el resultado.

Los AC representan **la tercera C (confirmación)**: la lista de verificación que transforma una charla en algo concreto.

### 8.3 El formato Gherkin: Dado / Cuando / Entonces

Para escribirlos se suele usar un formato universal llamado **Gherkin**. Es como escribir el guion de una obra de teatro:

- **Dado** (*Given*): establece el **escenario inicial**. *Dado que tengo el auto encendido...*
- **Cuando** (*When*): describe la **acción**. *Cuando piso el acelerador...*
- **Entonces** (*Then*): describe el **resultado**. *Entonces el auto debe avanzar.*

**Ejemplo detallado.**

**Historia:** "Como usuario, quiero recuperar mi contraseña olvidada para poder volver a acceder a mi cuenta."

- **AC 1 — Escenario de éxito (el camino feliz)**
  - **Dado** que soy un usuario registrado y estoy en la página de "Recuperar contraseña",
  - **Cuando** introduzco mi email correcto y hago clic en "Enviar enlace",
  - **Entonces** veo un mensaje de confirmación y recibo un email.
- **AC 2 — Escenario de error (el camino triste)**
  - **Dado** que estoy en la página de "Recuperar contraseña",
  - **Cuando** introduzco un email que NO existe en la base de datos,
  - **Entonces** veo un cartel rojo que dice "La dirección de email no fue encontrada".

📚 *TT C3*

> 📌 **Ampliación — el mismo AC en un archivo `.feature`.** Gherkin es también un lenguaje **ejecutable**: herramientas como Cucumber.js lo conectan con código de automatización (ver [TDD, ATDD y BDD](18-tdd-atdd-bdd.md)). Gherkin admite palabras clave en español con la directiva `# language: es`:
>
> ```gherkin
> # language: es
> Característica: Recuperar contraseña
>   Como usuario
>   Quiero recuperar mi contraseña olvidada
>   Para poder volver a acceder a mi cuenta
>
>   Antecedentes:
>     Dado que estoy en la página "Recuperar contraseña"
>
>   Escenario: Email registrado
>     Dado que "ana@ejemplo.com" es un usuario registrado
>     Cuando ingreso "ana@ejemplo.com" y hago clic en "Enviar enlace"
>     Entonces veo el mensaje "Te enviamos un enlace a tu email"
>     Y recibo un email con el enlace de recuperación
>
>   Escenario: Email no registrado
>     Cuando ingreso "nadie@ejemplo.com" y hago clic en "Enviar enlace"
>     Entonces veo el mensaje de error "La dirección de email no fue encontrada"
> ```
>
> **Ojo con la seguridad:** el AC 2 revela si un email está registrado o no (**enumeración de usuarios**), algo que las guías de seguridad como OWASP desaconsejan. Una buena pregunta de probador en la conversación sería: "¿No conviene mostrar el mismo mensaje en ambos casos, del tipo *si el email existe, te enviamos un enlace*?". Es un ejemplo de cómo el probador aporta en la segunda C.

### 8.4 Opciones para escribir criterios de aceptación (FL-4.5.2)

> 📌 **Ampliación.** El CTFL distingue dos formatos principales:
>
> | Formato | Cómo se escribe | Cuándo conviene |
> |---|---|---|
> | **Orientado a escenarios** | Dado / Cuando / Entonces (Gherkin), como en BDD | Comportamientos con un flujo: acción del usuario y resultado esperado |
> | **Orientado a reglas** | Lista de verificación con viñetas, o tabla de correspondencias entrada → salida | Reglas de validación, cálculos, restricciones. Por ejemplo: "• La contraseña tiene entre 8 y 16 caracteres • Contiene al menos una mayúscula y un número" |
>
> También son válidos otros formatos acordados por el equipo, siempre que los criterios estén **bien definidos y sin ambigüedades**.
>
> **Para qué sirven los AC según el CTFL:** definir el **alcance** de la historia; alcanzar **consenso** entre los implicados; describir escenarios **positivos y negativos**; servir de base para la **prueba de aceptación**; y permitir una **planificación y estimación** precisas.
>
> **Qué suelen cubrir:** comportamiento funcional, reglas de negocio, flujos de usuario, características de calidad (por ejemplo, tiempos de respuesta), restricciones de diseño, y la interacción con la interfaz.

---

## 9. Desarrollo guiado por pruebas de aceptación (ATDD) (FL-4.5.3)

> 📌 **Ampliación.** El **ATDD** es un enfoque "primero la prueba": los casos de prueba de aceptación se crean **antes** de implementar la historia, en colaboración entre negocio, desarrollo y prueba.
>
> **Pasos:**
> 1. **Taller de especificación:** el equipo analiza, discute y escribe la historia y sus criterios de aceptación. Se resuelven ambigüedades, se corrigen incompletitudes y se eliminan errores.
> 2. **Crear casos de prueba** a partir de los AC (pueden escribirlos los probadores, o el equipo junto con el negocio). Los casos son **ejemplos** de cómo debe comportarse el sistema y **deben ser comprensibles para todos** los implicados.
> 3. **Orden recomendado:**
>    - primero, **casos positivos** que confirmen el comportamiento correcto sin excepciones ni errores (el camino feliz);
>    - después, **casos negativos**;
>    - por último, casos sobre **características no funcionales** (rendimiento, usabilidad).
> 4. Al aplicar técnicas como **partición de equivalencia, valores frontera o tablas de decisión** (ver [Caja negra](07-tecnicas-caja-negra.md)), los casos cubren todas las características de la historia **sin ir más allá** de ella. **No deben repetirse**: dos casos no deben describir las mismas características.
> 5. Cuando están en un formato soportado por un *framework* de automatización (por ejemplo, Gherkin con Cucumber), los desarrolladores pueden **automatizarlos** al implementar la funcionalidad, y los casos se convierten en **especificaciones ejecutables**.
>
> **Ejemplo aplicado a "recuperar contraseña":**
>
> | # | Tipo | Ejemplo (caso de aceptación) |
> |---|---|---|
> | 1 | Positivo | Email registrado → mensaje de confirmación y email con enlace |
> | 2 | Positivo | El enlace recibido permite definir una nueva contraseña e ingresar con ella |
> | 3 | Negativo | Email no registrado → mensaje neutral, sin email |
> | 4 | Negativo | Email con formato inválido ("ana@") → error de validación sin llamar al servidor |
> | 5 | Negativo | Enlace usado una vez → al reusarlo, mensaje "enlace vencido" |
> | 6 | No funcional | El email llega en menos de 2 minutos |
>
> Desarrollo completo de TDD, ATDD y BDD: [TDD, ATDD y BDD](18-tdd-atdd-bdd.md).

---

## 10. Pruebas de usuario (material IFTS)

Las historias de usuario cuentan con **pruebas de usuario**, que **no deben confundirse con casos de prueba**. Los casos de prueba son documentos que describen **en detalle** cómo se probará una funcionalidad específica; su propósito es verificar que una parte del software funcione según lo previsto.

**Definición:** las **pruebas de usuario** son **pruebas rápidas, sin especificar del todo**, que el usuario final o cliente usará para determinar si se cumplen los criterios de aceptación y, por lo tanto, si **acepta la historia de usuario**. Esa lista no es exhaustiva y puede ser bastante corta.

**Ampliando el concepto:**

- Son una fase más amplia del aseguramiento de la calidad, centrada en **validar todo el sistema desde la perspectiva del usuario final**.
- Evalúan si el software **satisface las necesidades y expectativas** de los usuarios.
- Pueden incluir casos de prueba, pero también escenarios más amplios como **UAT**, **pruebas de usabilidad** y **pruebas de rendimiento**.
- Se centran en la **experiencia del usuario final** y la **satisfacción del cliente**.
- Evalúan si el software es fácil de usar, cumple las expectativas y satisface las necesidades del negocio.
- Como las UAT, se hacen generalmente en una **etapa posterior**, cuando el software está cerca de estar listo para implementarse.

**Ejemplo — pruebas de usuario para la historia "Generar estadística de consumos de agua por período":**

- [ ] Probar visualizar reporte para un período existente, para una única zona y localidad **(pasa)**
- [ ] Probar visualizar reporte para un período existente, para todas las zonas y localidades **(pasa)**
- [ ] Probar visualizar reporte para un período a futuro **(falla)**
- [ ] Probar visualizar reporte sin loguearse como Responsable de Medición **(falla)**
- [ ] Probar visualizar reporte para un período sin consumos **(pasa)**
- [ ] Probar visualizar reporte para una localidad inexistente **(falla)**

> Notación: **(pasa)** indica que el sistema debe **permitir** la operación; **(falla)** indica que debe **rechazarla** (mostrar un error o impedir el acceso). No significan que la prueba "pase" o "falle".

📚 *IFTS S2*

> 📌 **Ampliación — pruebas de usuario, AC y casos de prueba.** En la práctica ágil actual, las "pruebas de usuario" del material IFTS cumplen el mismo papel que los **criterios de aceptación orientados a reglas** (sección 8.4) o los **ejemplos** de ATDD (sección 9): una lista breve, en lenguaje del negocio, que el cliente puede verificar. De cada una se derivan luego uno o varios **casos de prueba** detallados (ver [Casos de prueba](10-casos-de-prueba.md)). Observá además cómo esta lista mezcla escenarios **positivos** y **negativos**, incluyendo uno de **seguridad** (sin el rol adecuado) y uno de **datos límite** (período sin consumos).

---

## 11. Preguntas para reflexionar (con respuestas sugeridas)

**1. Si un programador recibe una historia de usuario, la lee y se encierra a escribir código sin hablar con el Product Owner ni con QA, ¿cuál de las "3 C" se está salteando?** *(TT C3)*

> La **Conversación** (segunda C). Tiene la tarjeta, pero no la conversación que aclara los detalles, y probablemente tampoco una confirmación acordada. El riesgo es construir algo distinto de lo que se necesitaba.

**2. Según INVEST, si leés un requisito y pensás "no tengo idea de cómo voy a verificar si esto funciona", ¿qué letra falla y qué hacés con la historia?** *(TT C3)*

> Falla la **T (testeable)**. La historia **no está lista**: vuelve al Product Owner para refinarla, idealmente con preguntas concretas que ayuden a convertirla en criterios de aceptación verificables (por ejemplo, "¿qué significa 'rápido'? ¿menos de 2 segundos?").

**3. En Gherkin (Dado / Cuando / Entonces), ¿qué palabra describe el estado del sistema antes de que el usuario interactúe?** *(TT C3)*

> **Dado** (*Given*): establece el contexto o las precondiciones.

---

## 12. Ejercicio práctico: analizar y refinar la historia TL-01

> **Origen:** TT Clase 3. Se conserva el enunciado técnico.

**Objetivo:** deconstruir un requisito inicial, formular preguntas clave para generar "la conversación" y proponer criterios de aceptación testeables.

**Contexto:** en la primera reunión de un proyecto de portal de empleo, la Product Owner presenta el ticket **TL-01**: *"Como usuario, quiero registrarme en el portal para poder aplicar a las búsquedas"*. Te preguntan si la tarjeta está lista para empezar a trabajar.

**Tarea:** redactá un breve informe en cuatro pasos:

1. **Análisis crítico:** identificá **dos** problemas de la historia tal como está escrita, según la fórmula Rol–Objetivo–Beneficio.
2. **La conversación:** escribí **dos** preguntas para el Product Owner que aclaren las dudas.
3. **La tarjeta refinada:** reescribí TL-01 en su versión mejorada, imaginando las respuestas.
4. **La confirmación:** escribí **dos** criterios de aceptación con Dado / Cuando / Entonces (uno de éxito y otro de error).

**Se espera** que las críticas se fundamenten en los conceptos de la unidad, que las preguntas sean **abiertas** y busquen entender el **por qué** (por ejemplo: *"¿Qué problema principal estamos resolviendo para este 'usuario' al permitirle registrarse? ¿Es para guardar su progreso, recibir alertas, o algo más?"*), y que la historia refinada y los AC sean tan claros que cualquiera del equipo los entienda sin más explicaciones.

### Resolución modelo

**1. Análisis crítico**

- **El rol es demasiado genérico.** "Usuario" no dice si es un **postulante** que busca trabajo, una **empresa** que publica búsquedas o un **administrador**. Cada uno tiene datos, reglas y flujos de registro distintos.
- **El beneficio es débil y casi repite el objetivo.** "Para poder aplicar a las búsquedas" describe una consecuencia técnica (aplicar requiere cuenta), no el **valor** para la persona. No sabemos qué es lo crítico: ¿la velocidad del registro? ¿no perder su información? ¿recibir alertas?
- *(Adicional)* **No es testeable tal como está:** no define qué datos son obligatorios, qué pasa con un email duplicado ni qué ocurre después del registro. Falla la T de INVEST.

**2. La conversación (preguntas al Product Owner)**

1. "¿Quién es exactamente este usuario? ¿Es solo el postulante o también las empresas se registran por este mismo flujo?"
2. "¿Qué problema le resolvemos al postulante con el registro? ¿Que no tenga que cargar sus datos y su CV en cada postulación, que pueda seguir el estado de sus postulaciones, o que reciba alertas de búsquedas nuevas?"
3. *(Adicional)* "¿Qué datos son imprescindibles para registrarse y cuáles puede completar después? ¿Qué debería pasar si el email ya está registrado?"

**Respuestas de la PO** (las que se obtuvieron en la cursada, ver [Gestión de pruebas](11-gestion-de-pruebas.md), sección 9): es solo para postulantes; el valor principal es **no volver a cargar los datos** en cada postulación; los obligatorios son nombre, apellido, email, contraseña, CV y la aceptación de los términos; el email no puede repetirse; al terminar, se redirige al inicio de sesión.

**3. La tarjeta refinada**

> **TL-01 — Registro de postulante**
> **Como** persona que busca trabajo,
> **quiero** crear una cuenta en el portal con mis datos personales y mi CV
> **para** postularme a varias búsquedas sin volver a cargar mis datos cada vez.
>
> *Notas:* el email debe ser único. La contraseña tiene entre 8 y 16 caracteres, con al menos una mayúscula, una minúscula y un número. El CV debe ser PDF o DOCX de menos de 5 MB. Al registrarse, se redirige a la pantalla de inicio de sesión. (Especificación completa en la sección 12.1.)

**4. La confirmación (criterios de aceptación)**

```gherkin
# language: es
Escenario: Registro exitoso de un postulante nuevo
  Dado que estoy en el formulario de registro del portal
  Y que el email "ana.perez@ejemplo.com" no está registrado
  Cuando completo nombre "Ana", apellido "Pérez", email "ana.perez@ejemplo.com" y contraseña "Segura2026"
  Y adjunto el archivo "cv_ana.pdf" de 1 MB
  Y acepto los términos y condiciones
  Y hago clic en "Registrarse"
  Entonces el sistema crea la cuenta
  Y me redirige a la pantalla de inicio de sesión "login.html"

Escenario: Registro con un email ya registrado
  Dado que estoy en el formulario de registro del portal
  Y que el email "ana.perez@ejemplo.com" ya está registrado
  Cuando completo todos los campos obligatorios con datos válidos y ese email
  Y hago clic en "Registrarse"
  Entonces permanezco en el formulario de registro
  Y veo debajo del campo email el mensaje "Este email ya está en uso. ¿Deseas iniciar sesión?"
  Y el mensaje incluye un enlace a "login.html"
  Y no se crea una cuenta nueva
```

> Nota: el segundo escenario revela si un email está registrado. Si el equipo lo considera un riesgo de seguridad, puede reemplazarse por un mensaje neutral más un email de aviso al titular. Es una decisión de negocio que el probador debe **plantear**, no tomar solo.

### 12.1 Ficha de referencia de TL-01 (la especificación que usa toda la base)

La historia TL-01 del portal de empleo **Talento Lab** se usa como ejemplo en muchos archivos de esta base (casos de prueba, defectos, Jira, automatización). Esta es la especificación de referencia, armada con las **fuentes reales de la cursada**: la plantilla de Jira de la Clase 10 y las respuestas de la PO en la pre-entrega (archivo 11, sección 9).

| Elemento | Regla |
|---|---|
| **Historia** | **Como** persona que busca trabajo, **quiero** crear una cuenta con mis datos personales y mi CV **para** postularme a las búsquedas sin volver a cargar mis datos cada vez. |
| **Nombre** | Obligatorio. |
| **Apellido** | Obligatorio. |
| **Email** | Obligatorio, con formato válido y **único**. Si ya existe, se muestra **debajo del campo** el mensaje *"Este email ya está en uso. ¿Deseas iniciar sesión?"* con un enlace a `login.html`. |
| **Contraseña** | Obligatoria, de **8 a 16 caracteres**, con al menos **una mayúscula**, **una minúscula** y **un número**. Se valida **en tiempo real** mientras se escribe: el borde del campo cambia de color y se muestran u ocultan mensajes de ayuda. |
| **CV** | Obligatorio, en formato **PDF o DOCX**, con un peso **menor a 5 MB**. Un archivo inválido muestra un **mensaje de error específico** y el campo **queda vacío**. |
| **Términos y condiciones** | Casilla obligatoria. |
| **Campos vacíos** | Al hacer clic en "Registrarse" con un campo obligatorio vacío, el formulario no se envía y se indica cuál es el campo (validación nativa de HTML5 del navegador). |
| **Registro exitoso** | Se guardan los datos y se redirige a la pantalla de inicio de sesión, `login.html`. |
| **Portal de práctica** | `https://talento-lab-test-web.netlify.app/register` (entorno de pruebas de la cursada, con defectos **sembrados a propósito**). |

> ⚠️ **Una contradicción real entre fuentes, para practicar.** La plantilla de Jira dice "CV PDF/DOCX **máximo** 5 MB" (5 MB incluido) y la PO respondió "el peso debe ser **menor a** 5 MB" (5 MB excluido). Para un archivo de exactamente 5 MB, las dos fuentes esperan resultados **opuestos**. En esta base vale la **regla de la PO**, que es la dueña del requisito; pero el hallazgo en sí es un ejemplo de **prueba estática** (archivo 05): la contradicción se detectó leyendo, antes de ejecutar nada, y se resuelve **preguntando**, no eligiendo por cuenta propia. Otra pregunta que conviene hacer: ¿"5 MB" son 5.000.000 bytes o 5.242.880 bytes (5 MiB)? El valor frontera exacto depende de la respuesta (ver [Caja negra](07-tecnicas-caja-negra.md), sección 3).

📚 *TT C3 (ejercicio) · TT C10 (plantilla de Jira "Módulo de registro") · TT pre-entrega 1 (respuestas de la PO) · TT C9 (portal de práctica)*

---

## 13. Resumen

- La historia de usuario es **la promesa de una conversación**: Como &lt;rol> quiero &lt;objetivo> para &lt;beneficio>, más notas y criterios de aceptación.
- **Las 3 C:** tarjeta (recordatorio), conversación (donde empieza la prueba) y confirmación (criterios de aceptación).
- **Rol** específico (personas), **objetivo** sin detalles de implementación, **beneficio** real: el alma de la historia.
- **INVEST:** independiente, negociable, valiosa, estimable, pequeña, **testeable**.
- Las épicas se **dividen** en porciones pequeñas y probables de forma aislada.
- Los **criterios de aceptación** eliminan ambigüedad, separan bugs de nuevos requisitos y son el mapa de las pruebas. Se escriben **orientados a escenarios** (Gherkin) u **orientados a reglas**.
- **ATDD:** casos de aceptación antes del código, primero positivos, luego negativos y no funcionales.
- Las **pruebas de usuario** (IFTS) son una lista breve que el cliente usa para aceptar la historia.

---

📚 **Fuentes de este archivo:** Talento Tech — Clase 3 (completa) · IFTS 29 — Semana 2 (sección 4 Historias de usuario, sección 5 Plantilla, sección 6 Pruebas de usuario y caso de la empresa potabilizadora de agua) · ISTQB CTFL v4.0 Programa de Estudio (ES) / v4.0.1, sección 4.5 · Bill Wake, "INVEST in Good Stories" (2003) · Documentación de Gherkin (Cucumber)
