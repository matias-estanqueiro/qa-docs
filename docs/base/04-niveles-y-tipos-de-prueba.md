# 04 · Niveles y tipos de prueba

> **Capítulo CTFL:** 2.2 — Niveles de prueba y tipos de prueba · 2.3 — Prueba de mantenimiento (FL-2.2.1 a FL-2.3.1)
> **Fuentes:** Talento Tech Clase 5 · IFTS 29 Semana 1 (§9 a §11) y Semana 9 (completa) · Programa de estudio CTFL v4.0 (ES) / v4.0.1
> **Convenciones:** ver [00-indice-y-guia.md](00-indice-y-guia.md). 📌 = ampliación · 🔄 = actualización · ⚠️ = fuera del CTFL

---

## Objetivos de aprendizaje de esta unidad

**De las cursadas**

- Diferenciar con claridad los distintos niveles de prueba y los principales enfoques de prueba. *(TT C5)*
- Comprender la estructura de la pirámide de pruebas y el alcance de las pruebas unitarias, de integración, de sistema y de aceptación (UAT). *(TT C5)*
- Distinguir el objetivo de las pruebas funcionales (el "qué" hace el sistema) de las no funcionales (el "cómo" lo hace). *(TT C5)*
- Entender dónde encaja el rol del probador manual funcional, que opera principalmente con técnicas de caja negra. *(TT C5)*
- Contrastar las pruebas adecuadas para cada nivel y reconocer el momento de uso. *(IFTS S1)*
- Reconocer las pruebas de integración y su objetivo de evaluar la interacción entre componentes. *(IFTS S9)*
- Aplicar las estrategias comunes de integración: descendente, ascendente e híbrida. *(IFTS S9)*
- Realizar pruebas de sistema identificando y documentando desviaciones respecto de los requisitos. *(IFTS S9)*
- Explicar cómo se diseñan y automatizan pruebas de regresión. *(IFTS S9)*
- Seleccionar el tipo de prueba de sistema adecuado para una aplicación específica. *(IFTS S9)*
- Reconocer las pruebas de aceptación y explicar las diferencias entre sus tipos. *(IFTS S9)*

**Del CTFL v4.0.1 cubiertos aquí**

| Código | Nivel | Objetivo |
|---|---|---|
| FL-2.2.1 | K2 | Distinguir los diferentes niveles de prueba |
| FL-2.2.2 | K2 | Distinguir los diferentes tipos de prueba |
| FL-2.2.3 | K2 | Distinguir la prueba de confirmación de la prueba de regresión |
| FL-2.3.1 | K2 | Resumir la prueba de mantenimiento y sus desencadenantes |

---

## 1. Tres formas de clasificar las pruebas

### 1.1 La analogía del crítico gastronómico

Imaginá que sos un crítico gastronómico que evalúa un restaurante de cinco estrellas. Tu veredicto no se basa en dar un solo bocado: hacés una inspección en varios niveles.

1. Vas a la cocina temprano y revisás **cada ingrediente por separado**: la frescura de las verduras, el corte de la carne, la procedencia de las especias → **pruebas unitarias**.
2. Observás **cómo se combinan los elementos** en la sartén: ¿la salsa complementa la proteína sin tapar el sabor? ¿la guarnición funciona con el plato principal? → **pruebas de integración**.
3. Probás **la experiencia completa** como un cliente real: el menú de degustación de principio a fin, la presentación, la música, el ambiente, los tiempos del servicio → **pruebas de sistema**.
4. A nivel negocio te preguntás: **¿cumplió la promesa** de una experiencia inolvidable? ¿El cliente volvería y pagaría lo que vale? → **pruebas de aceptación**.

Cada tipo de prueba da una perspectiva distinta para formar una opinión integral. En software aplicamos la misma lógica.

### 1.2 Las tres clasificaciones

| Clasificación | Pregunta | Valores |
|---|---|---|
| **Por nivel** | ¿Cuándo y sobre qué parte probamos? | Componente (unitaria), integración, sistema, aceptación |
| **Por objetivo** | ¿Qué aspecto evaluamos? | Funcional, no funcional |
| **Por enfoque** | ¿Cuánto vemos del código? | Caja negra, caja blanca, caja gris |

📚 *TT C5*

> 📌 **Ampliación — nivel vs. tipo según el CTFL.** El programa distingue:
> - **Niveles de prueba** (*test levels*): grupos de actividades de prueba organizadas y gestionadas juntas, cada una asociada a una **etapa** del desarrollo y a un **objeto de prueba** (desde un componente hasta el sistema completo).
> - **Tipos de prueba** (*test types*): grupos de actividades relacionadas con **características de calidad** específicas. El CTFL v4.0 define cuatro: **funcional, no funcional, de caja negra y de caja blanca**.
>
> **Se combinan:** cualquier tipo de prueba puede hacerse en cualquier nivel. Por ejemplo, una prueba de rendimiento (no funcional) puede hacerse sobre un componente o sobre el sistema completo.
>
> Las pruebas de **confirmación** y de **regresión** no son "tipos" en el CTFL v4.0: se tratan como **pruebas relacionadas con cambios** (§6).

---

## 2. Niveles de prueba

### 2.1 Qué son los niveles y por qué importan

Los niveles de prueba están asociados al **"qué"** se prueba, considerando el sistema como un conjunto de partes: cada nivel se enfoca en un **nivel de composición** del sistema. Conocerlos permite planificar bien las pruebas, **reducir riesgos y costos** asociados a errores detectados tarde y mejorar continuamente el proceso. Cada nivel tiene un **propósito específico** y se realiza en una **etapa particular** del ciclo de vida.

Cuatro preguntas guían el tema:

- ¿Qué son los niveles de prueba y por qué son importantes?
- ¿Cuáles son los tipos de prueba más comunes?
- ¿Cuándo se llevan a cabo las pruebas en el ciclo de desarrollo?
- ¿Cómo se seleccionan las pruebas adecuadas para un proyecto específico, teniendo en cuenta su entorno y requisitos?

📚 *IFTS S1*

### 2.2 Vista general

```mermaid
flowchart BT
    U["<b>Componente / unitaria</b><br/>funciones, métodos, clases aisladas<br/>Desarrolladores · automatizadas · milisegundos"]
    I["<b>Integración</b><br/>interacción entre componentes o sistemas<br/>Desarrolladores o probadores técnicos"]
    S["<b>Sistema</b><br/>la aplicación completa, de punta a punta<br/>Equipo de prueba"]
    A["<b>Aceptación</b><br/>¿resuelve el problema del negocio?<br/>Cliente, usuarios, Product Owner"]
    U --> I --> S --> A
```

| | Componente (unitaria) | Integración | Sistema | Aceptación |
|---|---|---|---|---|
| **Objeto** | Una unidad mínima: función, método, clase | Dos o más componentes o sistemas y sus interfaces | El sistema completo e integrado | El sistema completo, en condiciones reales de uso |
| **Base de prueba** | Diseño detallado, código | Diseño de arquitectura, interfaces, flujos de datos | Requisitos del sistema, casos de uso, historias | Requisitos de negocio, procesos, criterios de aceptación |
| **Quién** | El desarrollador que escribió el código | Desarrolladores o probadores técnicos; en equipos grandes, un equipo especializado | El equipo de prueba, independiente de quien desarrolló | Cliente, usuarios finales, Product Owner, operaciones |
| **Entorno** | Desarrollo | Desarrollo / integración / QA | QA o pre-producción, lo más parecido a producción | Pre-producción (UAT) o real |
| **Velocidad y costo** | Las más rápidas y baratas | Más lentas: requieren construir una versión con varios componentes | Más lentas y costosas | Las más costosas |
| **Localización del defecto** | Muy precisa: se sabe exactamente qué componente falla | Precisa a nivel de interfaz | Difícil | Muy difícil encontrar el lugar exacto del código |
| **Analogía del auto** | Probar las ruedas | Probar la transmisión: llantas, embrague, caja de cambios, diferencial | Probar el auto completo | Manejar por las sierras de Córdoba, la Ruta 40 o la 9 de Julio en hora pico |

📚 *IFTS S1 · IFTS S9 · TT C5*

### 2.3 Prueba de componente (prueba unitaria; *component testing*, *unit testing*)

- **¿Qué es?** La prueba más pequeña, económica y fundamental. Se enfoca en una **unidad mínima de código** (una función matemática, un método, una clase) de forma **totalmente aislada** del resto del sistema.
- **¿Quién la hace?** El mismo desarrollador que escribió ese código.
- **Propósito:** verificar que cada pieza del rompecabezas funcione perfectamente por sí sola. Son pruebas **automatizadas** y se ejecutan en **milisegundos**.
- **Características** (IFTS):
  - no requieren tener todo el sistema terminado: se prueba solo el método bajo análisis;
  - son las más rápidas de ejecutar y dan la **retroalimentación más rápida**: apenas se ejecutan se sabe si fallaron;
  - son las más eficaces para **detectar el componente exacto** donde hay un error;
  - se realizan en el **entorno de desarrollo** y pueden automatizarse.

**Ejemplos cotidianos:** en una fábrica de autos, antes de ensamblar un motor se prueba cada tornillo (que la rosca sea perfecta), cada pistón (que soporte la presión) y cada bujía (que genere chispa). En tu casa, es probar que una lamparita enciende antes de instalarla en la araña del living.

Aunque los probadores funcionales no solemos escribir estas pruebas, **si la base unitaria es robusta, el software que recibimos tiene una calidad inicial mucho mayor** y no falla por errores básicos de lógica.

**Ejemplo de código.** Si tenemos un método que suma dos números, una prueba unitaria declara valores para `a` y `b`, los pasa al método y comprueba que el resultado sea el correcto:

```javascript
// sumar.js
function sumar(a, b) {
  return a + b;
}
module.exports = { sumar };

// sumar.test.js (Jest)
const { sumar } = require('./sumar');

test('sumar 5 y 10 devuelve 15', () => {
  const a = 5;
  const b = 10;
  expect(sumar(a, b)).toBe(15);
});
```

<details>
<summary>Ver versión original del material (pseudocódigo estilo Java)</summary>

```text
public int sumar(int a, int b) {
    return a + b;
}

int a = 5
int b = 10
@Test
assertEquals(15, sumar(a, b));
```

El material aclara que es **pseudocódigo**: imita al código sin pertenecer a ningún lenguaje en particular.
</details>

Desarrollo completo (frameworks, *stubs*, *mocks*, parametrización): [17-pruebas-unitarias-y-dobles.md](17-pruebas-unitarias-y-dobles.md).

📚 *IFTS S1 · TT C5*

> 📌 **Ampliación — en el CTFL.** La prueba de componente suele requerir **arneses de prueba** (*test harness*) o marcos de prueba unitaria, y a menudo **dobles de prueba** (*stubs*, controladores) para aislar el componente. En ágil se hace frecuentemente con **TDD**.

### 2.4 Prueba de integración (*integration testing*)

#### 2.4.1 Qué es

Se enfoca en la **combinación de distintos componentes**: su interacción y los errores que aparecen **al unir las partes** desarrolladas. Busca defectos en las "costuras" del sistema: los módulos pueden funcionar de maravilla por separado y fallar estrepitosamente al interactuar o compartir datos.

- No son tan rápidas como las unitarias porque requieren **construir una versión** del sistema que incluya todos los componentes a probar.
- Pueden hacerlas los desarrolladores y también pueden automatizarse; en equipos grandes suele haber un **equipo especializado**.
- **Son tan imprescindibles como las unitarias**: haber comprobado cada componente con éxito **no asegura** el correcto funcionamiento entre ellos.
- Se usan objetos que simulan partes del sistema o datos: **stubs, drivers** (controladores), subsistemas, bases de datos, APIs y microservicios.
- La **descripción del error** detectado es especialmente importante, porque el defecto involucra elementos creados por varios desarrolladores, y cada uno solo conoce a fondo su parte.

**Ejemplos:** en la fábrica de autos, se prueba si el motor se acopla bien a la caja de cambios y si juntos transmiten la fuerza. En tu casa, es enchufar la consola al televisor y comprobar que el audio y el video se transmiten bien. Y con módulos de software: si el módulo del acelerador indica que el auto va a 60 km/h, el módulo del tablero debe mostrar la aguja del velocímetro en 60 km/h.

📚 *IFTS S1 · IFTS S9 · TT C5*

#### 2.4.2 ¿Por qué hacemos pruebas de integración?

Aunque cada componente haya pasado sus pruebas unitarias, los defectos siguen existiendo por varios motivos:

- Cada módulo suele estar diseñado por un desarrollador distinto, cuyo **entendimiento del dominio y lógica de programación** puede diferir del de otros. La integración asegura que los módulos funcionen juntos a pesar de esas diferencias.
- Durante el desarrollo es muy probable que haya **cambios de requisitos** que no estén cubiertos por las pruebas unitarias.
- Las **interfaces con la base de datos** pueden estar mal: la conexión o el manejo de tablas pueden contener errores que solo aparecen integrando.
- Las **interfaces con hardware externo** pueden estar mal programadas.
- El **manejo inadecuado de excepciones**: es normal que un desarrollador no maneje una excepción porque excede su tarea, y eso puede provocar un error grave en tiempo de ejecución. La integración permite encontrar esas excepciones y ver cómo afectan al resto.

#### 2.4.3 Objetivos

El objetivo principal es **encontrar errores en la unión de componentes** desarrollados por distintos programadores. Se desglosa en:

- encontrar errores en la **seguridad** de la aplicación, reduciendo ese riesgo;
- encontrar errores en las **interfaces**, verificando que el comportamiento entre ellas sea el esperado;
- **generar confianza** en la calidad de las interfaces (un software que se presenta con muchos errores genera desconfianza y no se usa);
- encontrar defectos en las **comunicaciones entre servicios y componentes**;
- **prevenir** la aparición de defectos en fases posteriores.

#### 2.4.4 Desafíos

- Probar dos o más sistemas integrados implica probar no solo las uniones sino también **el entorno**, con muchos caminos y permutaciones posibles.
- La gestión se complica por factores como la base de datos, la plataforma y el entorno de trabajo.
- Integrar un sistema nuevo con uno **heredado** (*legacy*, un sistema viejo usado por muchos años), o dos heredados entre sí, requiere muchos cambios y esfuerzo de prueba.
- Integrar sistemas de **dos organizaciones diferentes** es un gran desafío por el impacto mutuo de cualquier cambio.

#### 2.4.5 Ejemplo de casos de prueba de integración

Los casos de integración se enfocan en las **interfaces entre componentes y el flujo de información entre módulos**; la prioridad son las uniones, no las funciones que ya cubrieron las pruebas unitarias.

**Escenario:** un software con 3 módulos desarrollados por separado e integrados después: **Inicio de sesión**, **Casilla de correo** y **Borrado de emails**. No nos concentramos en la página de inicio de sesión en sí (ya la cubrieron las unitarias), sino en **cómo se enlaza** con la casilla, y cómo la casilla se integra con el borrado.

| ID | Objetivo | Pasos | Resultado esperado |
|---|---|---|---|
| 1 | Revisar la interfaz entre **Inicio de sesión** y **Casilla de correo** | 1. Ingresar credenciales correctas. 2. Hacer clic en "Iniciar sesión". | Ser redirigido a la Casilla de correo |
| 2 | Revisar la interfaz entre **Casilla de correo** y **Borrado de emails** | 1. Desde la casilla, seleccionar un email. 2. Hacer clic en "Borrar email". 3. Hacer clic en "Ver emails borrados". | El email seleccionado aparece en la carpeta de borrados |

📚 *IFTS S9*

#### 2.4.6 Estrategias de integración

Las estrategias se dividen en **incrementales** y **no incrementales**. Cualquier estrategia de integración debería ser, en lo posible, **incremental**, y los módulos o subsistemas **críticos** deben probarse **lo antes posible**.

```mermaid
flowchart TB
    E["Estrategias de integración"] --> INC["Incrementales<br/>se integra de a uno"]
    E --> NOI["No incrementales"]
    INC --> TD["Descendente<br/>(top-down)"]
    INC --> BU["Ascendente<br/>(bottom-up)"]
    INC --> SW["Híbrida<br/>(sándwich)"]
    NOI --> BB["Big Bang"]
```

**Incrementales.** Los módulos se agregan uno por uno según la necesidad de prueba. Los módulos elegidos deben estar relacionados de forma lógica: se integran dos o más, se comprueba su funcionamiento conjunto y se continúa de a poco hasta integrar todo y encontrar los errores aparentes. Implica una fuerte relación entre módulos dependientes que deben probarse.

**a) Descendente (*top-down*).** Se prueban primero los componentes de **más alto nivel** y se avanza hacia los de más bajo nivel a medida que el código pasa las pruebas. Primero se desarrollan las interfaces entre subsistemas, que devuelven valores controlados (**stubs**), y después se reemplazan con el código real. Esto permite probar antes el flujo completo en los niveles superiores. Se agrega de a uno el **módulo hijo** del anterior (por ejemplo, *Child C* es hijo de *Child B*), probando la integración entre módulos dependientes.

```mermaid
flowchart TB
    A["A (principal)"] --> B["B"] --> C["C"]
    A -. "C todavía no existe:<br/>se reemplaza con un stub" .-> SC["stub de C"]
```

| Ventajas | Desventajas |
|---|---|
| La localización de errores es más fácil | Se requieren **muchos stubs** para simular los hijos que no existen, lo que complica las pruebas |
| Se pueden obtener **prototipos tempranos** | Los módulos de más bajo nivel se prueban de forma inadecuada, y pueden arrastrarse errores de integraciones previas |
| Los **módulos críticos se prueban primero**: las fallas graves de diseño se detectan y corrigen temprano | |

**b) Ascendente (*bottom-up*).** Se prueban primero los componentes de **más bajo nivel** y se avanza hacia los de más alto nivel, revisando el flujo de información en ese orden. Se agrega de a uno el **módulo padre** del anterior. Para invocar a los módulos de bajo nivel antes de que existan los superiores se usan **drivers** (controladores).

```mermaid
flowchart BT
    C["C (bajo nivel)"] --> B["B"] --> A["A"]
    D["driver<br/>(simula a quien llama)"] -.-> C
```

| Ventajas | Desventajas |
|---|---|
| La localización de errores es más fácil | Los **módulos críticos de alto nivel**, que controlan el flujo, se integran y prueban **al final**, por lo que son más propensos a tener errores |
| No hay que esperar a que se desarrollen todos los módulos | No es posible tener un **prototipo temprano** |

**c) Híbrida o sándwich (*sandwich testing*).** Combina descendente y ascendente **al mismo tiempo**: se prueban los módulos de alto nivel con los de bajo nivel y viceversa, de forma simultánea. Hay menos probabilidad de dejar errores porque se prueba cada interfaz de cada módulo.

| Ventajas | Desventajas |
|---|---|
| Es la estrategia más rápida | Es complicada de usar |
| Permite pruebas completas de todos los módulos | Exige mucha concentración: hay que integrar en ambas direcciones a la vez |
| Combina las ventajas de descendente y ascendente | |

**No incrementales — Big Bang.** Se prueba todo el software junto **una vez integrado**. Se usa cuando el flujo de datos es tan complejo que es difícil identificar padres e hijos: se crea información en cualquier módulo y se prueba la integración en todos los demás. En Big Bang se integran **todos los módulos de una sola vez** y luego se prueban los flujos e integraciones de todo el software.

**Ejemplo:** un cliente de email tipo Gmail. Al hacer clic en *Inbox* se muestra la casilla, y desde la misma pantalla se accede a redactar, enviados, borradores, destacados, carpetas y papelera, con acciones como borrar, reenviar y mover. No hay módulos padres ni hijos claros: se prueba de forma no incremental.

| Ventajas | Desventajas |
|---|---|
| Muy conveniente para **sistemas pequeños** | Es **difícil identificar el origen** de los defectos: no se sabe qué integración los causó |
| | Problemas en módulos e integraciones pequeñas son fáciles de pasar por alto |
| | Hay **menos tiempo** para probar: hay que esperar a que todo esté terminado |
| | Es probable olvidarse de probar algo |

📚 *IFTS S1 · IFTS S9*

> 📌 **Ampliación — integración en el CTFL y hoy.**
> - El CTFL separa dos niveles: **prueba de integración de componentes** (interacciones e interfaces **entre componentes** de un sistema; suele hacerla desarrollo) y **prueba de integración de sistemas** (interacciones con **otros sistemas y servicios externos**: APIs de terceros, pasarelas de pago, el servicio de facturación del fisco; suele hacerla el equipo de prueba, después o en paralelo con la prueba de sistema).
> - En arquitecturas de **microservicios** se usan además **pruebas de contrato** (por ejemplo, Pact), que verifican que proveedor y consumidor de una API respeten el mismo "contrato" sin levantar todo el sistema.
> - Con **integración continua**, el Big Bang prácticamente desapareció: el código se integra varias veces por día y las pruebas de integración automatizadas corren en cada integración.
> - Las pruebas de **API** son hoy la forma más común de prueba de integración que hace un probador (ver [15-testing-de-apis.md](15-testing-de-apis.md)).

### 2.5 Prueba de sistema (*system testing*)

- **¿Qué es?** Se prueba **el sistema como un todo**, completo e integrado. Puede hacerse de forma granular (casos de uso o funcionalidades individuales) o combinando **flujos completos de inicio a fin** (*end-to-end*), simulando lo que haría un usuario real.
- **¿Quién la hace?** Siguiendo los principios de independencia, alguien **diferente de quien desarrolló** el software: el equipo de prueba. Es el **dominio principal** del probador funcional.
- **Propósito:** encontrar errores evaluando las especificaciones del sistema de punta a punta y validar que cumple los requisitos técnicos y de negocio especificados (por ejemplo, en las historias de usuario). No importa cómo están programadas "las tripas del motor": importa que el auto acelere, frene y doble cuando pisamos los pedales.
- **Alcance:** no solo la funcionalidad, también recuperación ante fallas, seguridad, estrés y rendimiento.

**Ejemplos:** un piloto de pruebas maneja el auto ensamblado en una pista, enciende el aire acondicionado, prueba el bluetooth, frena bruscamente sobre agua y toma curvas cerradas. O una casa recién terminada: abrís la canilla de la cocina, prendés la luz del living y tirás la cadena del baño al mismo tiempo para ver si baja la presión o salta la térmica. Evaluás la experiencia como un todo.

**El entorno importa.** El entorno donde se hace la prueba de sistema (normalmente QA o pre-producción) debe ser **lo más parecido posible** al de uso real. Si son muy distintos, pueden aparecer errores que en uso normal no existirían o, peor, **no aparecer errores que sí ocurrirán** en producción. Aunque se aspira a esa similitud, muchas veces no es posible anticipar las condiciones reales: un e-commerce puede estar pensado para miles de usuarios y aun así colapsar en un **Hot Sale** o en las fiestas, cuando el tráfico crece de forma imposible de anticipar. Y sin llegar a esos extremos, habrá defectos que solo se encuentren en producción.

📚 *IFTS S1 · IFTS S9 · TT C5*

> 🔄 **Actualización.** IFTS S1 afirma que, si bien las pruebas de sistema pueden automatizarse, "no es tan común hoy en día". Eso ya no refleja la práctica: en 2026 la automatización de pruebas de sistema *end-to-end* sobre la interfaz web (Selenium, Cypress, Playwright) y sobre APIs es habitual, y forma parte de los pipelines de CI/CD. Lo que sí sigue siendo cierto es que **no conviene automatizar todo** en este nivel, porque estas pruebas son lentas y frágiles: se automatizan los flujos críticos y la regresión, y se complementan con prueba manual y exploratoria (ver la pirámide en §5 y [16-fundamentos-automatizacion.md](16-fundamentos-automatizacion.md)). IFTS S9 ya lo matiza: "algunas pueden automatizarse y otras no".

#### 2.5.1 Tipos de pruebas de sistema más usados

Existen más de 50 tipos de pruebas de sistema, pero las organizaciones suelen concentrarse en siete:

1. **Funcionales** (§3.1 y [07-tecnicas-caja-negra.md](07-tecnicas-caja-negra.md)). Buscan los errores de funcionalidad, desde la interfaz de usuario hasta el impacto en la base de datos.
2. **De regresión** (§6.2).
3. **De carga** (§3.3).
4. **De recuperación** (§3.4).
5. **De migración** (§3.5).
6. **De usabilidad** (§3.6).
7. **De hardware/software** (§3.7).

📚 *IFTS S9*

### 2.6 Prueba de aceptación (*acceptance testing*)

- **¿Qué es?** Se prueba el sistema como un todo, pero **en condiciones reales de uso**. Es la última validación antes del lanzamiento formal a producción. Una vez terminada la prueba de sistema, el software se entrega a clientes y usuarios para que evalúen su **aceptabilidad**: se verifican los flujos de negocio de punta a punta en escenarios similares a los reales, y los usuarios dicen si están dispuestos a usarlo.
- **¿Quién la hace?** El cliente que pagó por el software, los usuarios finales o el *Product Owner*.
- **Propósito:** **establecer confianza** en el sistema, en sus partes o en sus características no funcionales, y confirmar que **resuelve el problema de negocio** y aporta el valor esperado. **Encontrar defectos no es el foco principal** (aunque pueden aparecer); cualquier defecto encontrado en esta etapa es **extremadamente costoso**. Es "la firma del contrato".
- **Características:** son las más costosas de realizar y es más difícil encontrar el lugar exacto del código donde se originó un error.

**Ejemplo:** el cliente que encargó el auto va a la concesionaria, lo maneja una vuelta a la manzana y dice: "Sí, esto es exactamente lo que pedí y lo que necesito para mi familia. Lo compro."

#### 2.6.1 Tipos de prueba de aceptación

| Tipo | Qué evalúa | Quién / dónde |
|---|---|---|
| **Prueba de aceptación del usuario (UAT)** | Si el producto funciona correctamente para su uso según el usuario. Se seleccionan los requisitos que los usuarios finales usan con más frecuencia. También se llama **prueba de usuario final**: se hace desde la perspectiva y el punto de vista de quienes van a usar el software. | Usuarios finales |
| **Prueba de aceptación de negocio (BAT)** ⚠️ | Si el producto cumple los objetivos y propósitos **comerciales**, sobre todo los beneficios económicos. Es desafiante por los cambios del mercado y la tecnología, que pueden obligar a cambios con presupuesto adicional. Un producto puede pasar los requisitos técnicos y **fallar BAT** por estas razones. | Negocio |
| **Prueba de aceptación contractual (CAT)** | Que se cumpla un contrato que establece que, una vez en funcionamiento y dentro de un período predeterminado, el producto debe pasar todos los casos de aceptación. El contrato suele incluir un **acuerdo de nivel de servicio (SLA)** con condiciones de pago atadas al cumplimiento. A veces se acuerda antes de que el producto entre en funcionamiento. | Cliente / proveedor |
| **Prueba de aceptación regulatoria (RAT)** | Si el producto **viola reglas y regulaciones** del país donde se lanza. Puede no ser intencional, pero tiene impacto negativo. El software global debe pasar RAT en cada país o región; si viola alguna regla, esa región no podrá usarlo y se considera una falla. Los proveedores son responsables si se libera con una infracción. | Organismos, auditores, cumplimiento |
| **Prueba de aceptación operativa (OAT)** | La **disponibilidad operativa**. Es una prueba no funcional: recuperación, compatibilidad, mantenibilidad, disponibilidad de soporte técnico, confiabilidad, conmutación por error (*failover*), localización. Asegura la estabilidad antes del pasaje a producción. | Operaciones / administración de sistemas |
| **Prueba alfa** | El producto se evalúa en un **entorno controlado** (de la organización que desarrolla) por un equipo especializado, los **alfa testers**. Sus comentarios ayudan a mejorar el uso y corregir errores. | En las instalaciones del desarrollador |
| **Prueba beta / de campo** | El producto se expone a **usuarios finales reales** (beta testers) **en su propio entorno**, de forma no controlada: el usuario no tiene restricciones de uso. Se recogen comentarios continuos y se corrigen problemas para lograr una experiencia más rica. | En el entorno de los usuarios |

> En IFTS S1 la prueba alfa se describe como la que hace el usuario "en ambiente de laboratorio" y la beta "en ambientes de trabajo reales"; cuando no hay un cliente que pidió el producto (por ejemplo, un producto masivo), se usa la beta con clientes seleccionados antes de liberar la versión.

📚 *IFTS S1 · IFTS S9 · TT C5*

> 📌 **Ampliación — en el CTFL.** El programa nombra como formas de prueba de aceptación: **UAT**, **OAT**, **aceptación contractual y regulatoria**, y **alfa y beta**. La **BAT** no figura en el CTFL (⚠️), aunque el concepto se usa en la industria. El CTFL agrega que en la OAT se verifican, entre otras cosas: copias de seguridad y restauración, instalación, desinstalación y actualización, recuperación ante desastres, gestión de usuarios, mantenimiento, carga y migración de datos, vulnerabilidades de seguridad y rendimiento.

---

## 3. Tipos de prueba por objetivo: funcional y no funcional

### 3.1 Prueba funcional (*functional testing*)

- **¿Qué es?** Verifica **qué hace** el sistema. Se basa en requisitos, historias de usuario y casos de uso, y prueba funcionalidades tangibles.
- **Pregunta clave:** *"¿Si completo este formulario y hago clic en 'Registrarse', el sistema efectivamente me crea una cuenta?"*
- **Ejemplo:** con el control remoto de la TV, verificamos que "Subir volumen" efectivamente sube el volumen y que el botón "5" cambia al canal 5.

> 📌 **Ampliación — CTFL.** La prueba funcional evalúa las funciones que debe realizar el componente o sistema. Su objetivo principal es verificar la **completitud funcional**, la **corrección funcional** y la **pertinencia funcional** (subcaracterísticas de la adecuación funcional de ISO/IEC 25010).

### 3.2 Prueba no funcional (*non-functional testing*)

- **¿Qué es?** Verifica **cómo funciona** el sistema: las características de calidad y la experiencia de usuario más allá de la funcionalidad.
- **Pregunta clave:** *"¿La aplicación es lo suficientemente rápida, es segura contra ataques y resulta fácil de entender?"*
- **Ejemplo:** con el control remoto, no solo probamos que el volumen sube (funcional), sino **cuán rápido** responde la tele (rendimiento), si los botones son ergonómicos y fáciles de entender (usabilidad) y si sigue funcionando aunque apuntes a la pared (fiabilidad).

**Tipos comunes en la industria:**

| Tipo | Qué evalúa | Ejemplo |
|---|---|---|
| **Rendimiento** (*performance*, estrés) | Velocidad de carga y estabilidad del servidor | ¿Se cae la página si 10.000 personas quieren comprar entradas para un recital al mismo tiempo? |
| **Usabilidad** | Qué tan intuitiva es la interfaz | ¿Una persona mayor o sin mucha experiencia tecnológica puede completar una compra sin pedir ayuda? |
| **Seguridad** | Vulnerabilidades técnicas | ¿Puede un usuario inyectar código malicioso para robar las contraseñas de otros? |
| **Compatibilidad** | Que la aplicación se adapte a distintos entornos | ¿La web se ve y funciona igual en el último iPhone, en un Android de hace 5 años, en Chrome y en Safari? |

📚 *TT C5*

> 📌 **Ampliación — CTFL.** La prueba no funcional evalúa atributos distintos de las características funcionales: **eficiencia de desempeño, compatibilidad, usabilidad (capacidad de interacción), fiabilidad, seguridad, mantenibilidad, portabilidad (flexibilidad)** y, desde ISO/IEC 25010:2023, **protección** (*safety*). Puntos clave:
> - **Conviene empezar temprano**: muchos defectos no funcionales (por ejemplo, de arquitectura o rendimiento) son muy caros de corregir si se descubren tarde.
> - Muchas pruebas no funcionales se derivan de **pruebas funcionales**: se usan los mismos flujos, pero se verifica una restricción no funcional (por ejemplo, que la búsqueda responda en menos de 2 segundos).
> - Algunas requieren un **entorno específico**, como un laboratorio de usabilidad.
> - Ver el detalle del modelo en [02-fundamentos-calidad-y-testing.md](02-fundamentos-calidad-y-testing.md) §3.2.

### 3.3 Pruebas de carga y rendimiento

Son los procesos en los que se introducen **cargas de trabajo** a un sistema para determinar su comportamiento en condiciones de carga **normal** o **máxima**.

- Ayudan a identificar la **capacidad máxima** de operaciones, detectar **cuellos de botella** y determinar qué elementos causan **degradación**.
- También sirven para investigar, medir, validar o verificar otros atributos como **escalabilidad, confiabilidad y uso de recursos**.

**Cómo se hacen:**

1. Se inicia una cantidad de usuarios simultáneos que se sabe compatible con la infraestructura. Eso establece **líneas base** de rendimiento: velocidad de conexión promedio, latencia promedio, tiempo promedio para descargar un archivo de tamaño fijo, etc.
2. Con las líneas base conocidas, se aumenta la cantidad de usuarios hasta un número **realista esperado** para un período de muestra.
3. Se mantiene esa carga estática durante varios minutos para verificar la **estabilidad** una vez que el sistema se estabiliza en el nuevo nivel.
4. Si la carga está dentro de la capacidad del sistema, los **tiempos de respuesta deben mantenerse dentro de las pautas** definidas.
5. Si se empuja el sistema **más allá** de esos límites, se pasa al terreno de las **pruebas de estrés**: presión deliberada para identificar qué componentes fallan.

**Tipos relacionados en IFTS S1:**

- **Pruebas de rendimiento o capacidad:** miden la capacidad de procesamiento y comparan los valores obtenidos con los requeridos.
- **Pruebas de escala completa:** el sistema funciona al máximo, con todos los parámetros en valores máximos, todos los equipos conectados y muchos usuarios ejecutando casos de uso simultáneamente. Si está hecho para 1000 usuarios simultáneos, se prueba con esos 1000.
- **Pruebas de sobrecarga:** cómo se comporta el sistema **sobrecargado**. No se espera que "pase", pero sí que **no se venga abajo** de forma catastrófica. Cuántas veces se cayó es una medida interesante. Con el sistema de 1000 usuarios, se prueba con 1001 o con tanta sobrecarga como se necesite.

📚 *IFTS S1 · IFTS S9 · TT C5*

> 📌 **Ampliación — vocabulario y herramientas actuales.**
>
> | Prueba | Pregunta | Patrón de carga |
> |---|---|---|
> | **Carga** (*load*) | ¿Cumple los tiempos con la carga esperada? | Subida gradual hasta la carga normal o pico esperado y se sostiene |
> | **Estrés** (*stress*) | ¿Dónde se rompe y cómo se recupera? | Más allá del máximo esperado |
> | **Picos** (*spike*) | ¿Aguanta un salto repentino? (Hot Sale, venta de entradas) | Subida brusca y bajada |
> | **Resistencia** (*soak*, *endurance*) | ¿Se degrada con el tiempo? (pérdidas de memoria) | Carga normal durante horas |
> | **Escalabilidad** | ¿Mejora al agregar recursos? | Carga creciente con más instancias |
>
> **Métricas típicas:** tiempo de respuesta (promedio y percentiles p95/p99), rendimiento (*throughput*: transacciones por segundo), tasa de error, uso de CPU y memoria.
>
> **Herramientas en 2026:** Apache JMeter, Grafana k6 (scripts en JavaScript), Gatling, Locust (Python); y servicios en la nube para generar carga distribuida. Se complementan con **observabilidad** (Grafana, Datadog, New Relic) para ver qué pasa del lado del servidor durante la prueba.

### 3.4 Pruebas de recuperación

Confirman la **fiabilidad, confianza y responsabilidad** del software, y la capacidad de confiar en sus **medidas de recuperación**. El software debería poder recuperarse sin problemas de los errores o incidentes que puedan surgir.

📚 *IFTS S9*

> 📌 **Ampliación.** Se prueban, por ejemplo: qué pasa si se corta la base de datos a mitad de una transacción (¿se revierte o queda a medias?), si se cae un servidor del clúster (¿el tráfico pasa a otro?, *failover*), si se restaura un *backup* (¿se recuperan todos los datos y en cuánto tiempo?). Dos métricas habituales: **RTO** (*Recovery Time Objective*, cuánto tiempo puede estar caído el servicio) y **RPO** (*Recovery Point Objective*, cuántos datos se pueden perder). La práctica de provocar fallas controladas en producción para validar la resiliencia se llama **ingeniería del caos** (*chaos engineering*).

### 3.5 Pruebas de migración

Verifican la **migración del sistema heredado al nuevo** con un mínimo de interrupción o tiempo de inactividad, con **integridad de datos y sin pérdidas**, garantizando que se cumplan todos los aspectos funcionales y no funcionales especificados después de la migración. Una aplicación se migra por consolidación de sistemas, tecnología obsoleta, optimización u otras razones.

Durante una migración es esencial:

- evitar o minimizar cualquier interrupción o inconveniente para el usuario (tiempo de inactividad, pérdida de datos);
- asegurar que el usuario pueda seguir usando todas las funciones, con daño mínimo o nulo (cambios de funcionalidad, eliminación de alguna función);
- anticipar y descartar todos los posibles fallos u obstáculos de la migración real en producción.

Para lograr una migración fluida, es esencial hacer pruebas **antes** de migrar en producción.

**¿Cuándo?** Antes y después de la migración. Hay **tres fases**:

```mermaid
flowchart LR
    F1["Fase 1<br/>Pruebas previas<br/>a la migración"] --> F2["Fase 2<br/>Prueba de<br/>migración"] --> F3["Fase 3<br/>Pruebas posteriores<br/>a la migración"]
```

Además, como parte de toda la actividad se ejecutan la **verificación de compatibilidad con versiones anteriores** y la **prueba de reversión** (*rollback*).

Antes de empezar, el probador debe comprender claramente:

- los cambios del nuevo sistema (servidor, interfaz, base de datos, esquema, flujo de datos, funcionalidad);
- la estrategia de migración del equipo: cómo ocurre, los cambios paso a paso en el *backend* y los *scripts* responsables.

Por eso hay que estudiar a fondo el sistema viejo y el nuevo, y planificar y diseñar en consecuencia los casos y escenarios de cada fase.

**Fase 1 — Pruebas previas a la migración.** Pueden omitirse en aplicaciones simples, pero son **imprescindibles** en las complejas. Acciones comunes:

- establecer un **alcance claro de los datos**: qué incluir, qué excluir, qué necesita transformaciones o conversiones;
- hacer el **mapeo de datos** entre la aplicación heredada y la nueva: para cada tipo de dato del sistema viejo, comparar su tipo en el nuevo y asignarlo (**mapeo de nivel superior**);
- si el nuevo sistema tiene un campo **obligatorio** que en el viejo no lo era, asegurarse de que el viejo no tenga ese campo nulo (**mapeo de nivel inferior**);
- estudiar el **esquema de datos** nuevo: nombres de campo, tipos, valores mínimos y máximos, longitud, obligatoriedad, validaciones;
- estudiar las **interfaces** nuevas y sus conexiones: los datos que fluyen deben estar protegidos y no romperse;
- preparar casos, escenarios y casos de uso para las nuevas condiciones;
- ejecutar un conjunto de casos con un conjunto de usuarios y **guardar los resultados**, para comparar después de la migración y garantizar que los datos y la funcionalidad heredados estén intactos.

**Fase 2 — Prueba de migración.** Se sigue estrictamente la **guía de migración** elaborada por el equipo de migración.

- Idealmente, se empieza con un **respaldo de los datos** para poder restaurar el sistema heredado en cualquier momento.
- Los *scripts*, la guía y demás información se toman del **repositorio de control de versiones**.
- Se mide el **tiempo real de migración**, desde el inicio hasta la restauración exitosa. Es uno de los casos a ejecutar, y el "tiempo necesario para migrar" se registra en el informe final: será útil para el lanzamiento en producción. El tiempo de inactividad registrado en prueba se **extrapola** para estimar el de producción.
- Durante esta prueba, normalmente se desactivan los componentes del entorno y se los saca de la red, así que hay que registrar el **tiempo de indisponibilidad** de la prueba, que idealmente coincide con el tiempo de migración.

> 🔄 **Actualización menor.** El material habla de respaldar los datos "en cinta". Hoy el respaldo suele hacerse con *snapshots* de base de datos, almacenamiento en la nube o réplicas; la cinta subsiste en archivado de largo plazo. Lo importante sigue siendo lo mismo: **tener un respaldo restaurable antes de migrar y probar la restauración**.

**Fase 3 — Pruebas posteriores a la migración.** Con la aplicación migrada, se hace la **prueba de sistema de punta a punta** en el entorno de prueba: se ejecutan los casos, escenarios y casos de uso identificados, con **datos heredados y con datos nuevos**. Como el alcance es muy grande, conviene **separar primero las pruebas críticas** que califican la migración como exitosa y hacer el resto después. También es aconsejable **automatizar** los casos funcionales de punta a punta para reducir tiempos y tener resultados rápido.

📚 *IFTS S9*

> 📌 **Ampliación — verificaciones típicas de datos en una migración.** Conteo de registros origen vs. destino; sumas de control (por ejemplo, total facturado por mes); muestreo aleatorio de registros comparados campo por campo; integridad referencial (que no queden registros "huérfanos"); caracteres especiales y codificación (tildes, ñ); fechas y zonas horarias; valores nulos y por defecto. Estas comprobaciones se automatizan con consultas SQL o *scripts*.

### 3.6 Pruebas de usabilidad

Son pruebas **no funcionales** que evalúan la **comprensibilidad, facilidad de aprendizaje, operabilidad, atractivo y cumplimiento** del software: hasta qué punto el producto se entiende, es fácil de aprender y de operar, y resulta atractivo para los usuarios bajo condiciones y requisitos específicos.

Generalmente las ejecutan **usuarios reales**, no el equipo de desarrollo: quien creó el producto difícilmente detecte defectos de experiencia de usuario.

| Ventajas | Desventajas |
|---|---|
| Permite encontrar y corregir fallas del producto antes del lanzamiento, mejorando la calidad | Pueden resultar **costosas** para la organización |
| Resuelve discusiones internas con evidencia de uso real | |
| Detecta defectos que el equipo de desarrollo no ve | |
| La retroalimentación viene directamente del usuario y ayuda a adaptar el producto al público objetivo | |

**Métodos de prueba de usabilidad:**

1. **Pruebas de pasillo** (*hallway testing*): personas al azar, sin conocimiento previo del producto, lo prueban en lugar de profesionales. Es uno de los métodos más eficaces y rentables: dan resultados precisos y comentarios honestos.
2. **Prueba de usabilidad remota:** la hacen personas ubicadas en otras provincias o países, que registran y envían sus comentarios (a veces por videoconferencia). Las hacen personas al azar, no expertos.
3. **Revisión de expertos:** un experto en el campo prueba el producto y envía sus resultados. Suele ser caro, pero es rápido y confiable; vale la pena cuando el producto tiene una característica crítica. También puede hacerse a distancia.
4. **Prueba de prototipos de papel:** se discute el flujo y se dibujan bocetos o prototipos en papel considerando entradas, escenarios y condiciones. Se hace dentro del equipo en etapas tempranas para eliminar los problemas principales. Es económica, pero no la más eficaz: puede llevar más tiempo y dejar pasar problemas.
5. **Pruebas de usabilidad automatizadas:** se escriben *scripts* que ejecutan casos y registran resultados. Requiere a alguien que sepa programar y construir un marco de automatización. El material lo presenta como muy usado por ser más barato que la revisión de expertos y menos básico que el prototipo de papel.

📚 *IFTS S9 · TT C5*

> 🔄 **Matiz sobre el método 5.** La usabilidad, en sentido estricto, **no se puede automatizar del todo**: requiere observar a personas reales. Lo que sí se automatiza con éxito es la **accesibilidad** (con herramientas como axe-core, Lighthouse o WAVE, que detectan contraste insuficiente, imágenes sin texto alternativo o formularios sin etiquetas) y la **analítica de uso** (mapas de calor, grabaciones de sesión, embudos de conversión). En 2026 también son comunes las plataformas de **prueba con usuarios remotos no moderada**, donde participantes reales graban su pantalla y su voz mientras cumplen tareas.
>
> 📌 **Accesibilidad.** Es una característica de calidad en sí misma y, en muchos países, una obligación legal. La referencia es **WCAG** (*Web Content Accessibility Guidelines*), versión **2.2**, con niveles A, AA y AAA. En Argentina, la Ley 26.653 exige accesibilidad en sitios web del Estado y sus proveedores. Ver también [14-testing-mobile-y-responsive.md](14-testing-mobile-y-responsive.md).

### 3.7 Pruebas de hardware/software (compatibilidad)

Se refieren a probar tanto el hardware como el software: las configuraciones de hardware deben ser **compatibles** con el software que deben ejecutar, para evitar problemas en producción.

📚 *IFTS S9*

> 📌 **Ampliación.** En aplicaciones web y móviles, la compatibilidad se prueba sobre una **matriz** de navegadores, sistemas operativos, dispositivos y resoluciones, elegida según los datos de uso reales de los clientes (no se puede probar todo: principio 2). Se usan granjas de dispositivos en la nube (BrowserStack, Sauce Labs, LambdaTest) y la ejecución en paralelo de Selenium Grid o Playwright (ver [14-testing-mobile-y-responsive.md](14-testing-mobile-y-responsive.md) y [19-selenium-webdriver.md](19-selenium-webdriver.md)).

### 3.8 Otros tipos de prueba (catálogo de IFTS S1)

Hay muchos tipos de prueba que permiten asegurar una calidad mínima. **Ninguno es independiente ni excluyente**: en un proceso completo se usan varios combinados.

| Tipo (IFTS S1) | Descripción | Nombre actual habitual |
|---|---|---|
| **Pruebas de operación** | El tipo más común: el sistema se prueba en operación normal. Mide la confiabilidad y permite obtener mediciones estadísticas. | Prueba de fiabilidad / operación |
| **Pruebas de performance o capacidad** | Ver §3.3 | Rendimiento, capacidad |
| **Pruebas de escala completa** | Ver §3.3 | Carga máxima |
| **Pruebas de sobrecarga** | Ver §3.3 | Estrés |
| **Pruebas negativas** | El sistema se usa de forma **sistemática e intencionalmente incorrecta**. Este "maltrato" se planea para probar casos especiales y asegurar la **tolerancia a fallos**. | Prueba negativa (sigue vigente) |
| **Pruebas basadas en requisitos** | Se pueden **rastrear directamente** desde la especificación de requisitos. | Prueba basada en requisitos, con trazabilidad |
| **Pruebas ergonómicas** | Muy importantes si el sistema será usado por gente inexperta. Prueban: consistencia de la interfaz, consistencia entre casos de uso, si los menús son lógicos y legibles, si se entienden los mensajes de error. | Usabilidad / capacidad de interacción |
| **Pruebas de documentación del usuario** | Con el mismo estilo que las ergonómicas, se prueba la **documentación** del sistema. | Revisión de documentación (prueba estática) |
| **Prueba de aceptación** | La ejecuta la organización que solicita el sistema, en un entorno real (alfa). Genera la aceptación o no. Sin un solicitante, se usan pruebas beta con clientes seleccionados. | Ver §2.6.1 |

📚 *IFTS S1*

---

## 4. Tipos de prueba por enfoque: caja negra, blanca y gris

Esta clasificación se basa en el **nivel de conocimiento técnico y acceso** que tenemos sobre el funcionamiento interno (el código fuente) del sistema.

### 4.1 Caja negra (*black-box testing*)

- **¿Qué es?** No tenemos conocimiento previo ni acceso al código fuente ni a la arquitectura de la base de datos. Vemos el sistema como una **caja cerrada**.
- **¿Cómo probamos?** Nos comportamos como un usuario final: damos **entradas** (clics, textos) y verificamos las **salidas** (lo que devuelve la pantalla). Es el enfoque primordial del probador manual funcional.
- **Ejemplo:** usar un microondas. Sabés que si ponés un plato, apretás "30 segundos" y le das inicio, la comida sale caliente. No tenés idea de cómo se programó la placa, qué es un magnetrón ni cómo rebotan las ondas. Lo evaluás solo por el resultado.

### 4.2 Caja blanca (*white-box testing*)

- **¿Qué es?** El enfoque opuesto: tenemos **acceso total al código fuente**. La caja es de cristal.
- **¿Cómo probamos?** Leemos el código y diseñamos pruebas técnicas para asegurar que **cada línea, cada bucle y cada decisión lógica** (los `if/else`) se ejecuten y se comporten correctamente. Requiere habilidades sólidas de programación.
- **Ejemplo:** el técnico electrónico matriculado que desarma el microondas, lee los planos y mide el voltaje en los circuitos para asegurarse de que cada componente cumpla la especificación del fabricante.

> 🔄 **Corrección.** El material dice que la caja blanca busca que cada línea se ejecute "sin errores de sintaxis". Los errores de sintaxis los detecta el compilador o el intérprete (o el análisis estático) antes de cualquier prueba. La caja blanca busca **errores de lógica**: que cada sentencia y cada rama produzcan el resultado correcto. Ver [08-tecnicas-caja-blanca.md](08-tecnicas-caja-blanca.md).

### 4.3 Caja gris (*gray-box testing*)

- **¿Qué es?** Una solución híbrida: el probador tiene un **conocimiento parcial** de la arquitectura interna. Por ejemplo, no ve el código de la pantalla, pero sabe cómo está estructurada la base de datos o cómo se llama la API que procesa los pagos.
- **¿Cómo probamos?** Usamos ese conocimiento para diseñar pruebas más inteligentes. **Ejemplo:** creamos un usuario desde el formulario web (caja negra) y luego nos conectamos a la base de datos para verificar que la información se guardó **cifrada y en la tabla correcta** (conocimiento interno). Si algo sale mal, podemos aislar el defecto con exactitud.
- **Analogía:** el dueño de un auto que, sin ser mecánico, sabe que si enciende el aire al máximo el motor pierde potencia en las subidas. Usa conocimiento interno para operar y evaluar el auto de forma más eficiente.

📚 *TT C5*

> 📌 **Ampliación — CTFL.** El CTFL v4.0 trata **caja negra** y **caja blanca** como **tipos de prueba** (basados en la especificación y en la estructura, respectivamente) y también como **categorías de técnicas de diseño** (capítulo 4). La **caja gris** no es un término del CTFL (⚠️), pero es muy usado en la industria, sobre todo en pruebas de API y de base de datos. Las técnicas concretas están en [07-tecnicas-caja-negra.md](07-tecnicas-caja-negra.md), [08-tecnicas-caja-blanca.md](08-tecnicas-caja-blanca.md) y [09-tecnicas-basadas-en-experiencia.md](09-tecnicas-basadas-en-experiencia.md).

---

## 5. La pirámide de pruebas

Los niveles se suelen representar con una **pirámide** (la *Agile Testing Pyramid*, popularizada por Mike Cohn) para ilustrar el **volumen, la velocidad y el costo** de cada capa. Las pruebas se construyen desde la **base amplia** hacia la **cima estrecha**.

```mermaid
flowchart BT
    B["<b>Base</b>: muchas pruebas unitarias<br/>rápidas · baratas · aisladas"] --> M["<b>Medio</b>: pruebas de integración / servicio / API"] --> T["<b>Cima</b>: pocas pruebas end-to-end por la interfaz<br/>lentas · caras · frágiles"]
```

Talento Tech ubica al probador manual funcional **en la cima**: pruebas de sistema, con objetivo funcional y técnica de caja negra.

📚 *TT C5*

> 🔄 **Aclaración conceptual.** El material de TT presenta los **cuatro niveles de prueba** (unitaria, integración, sistema, aceptación) como si fueran la pirámide. Son dos ideas relacionadas pero distintas:
> - Los **niveles de prueba** (CTFL 2.2) responden a *qué parte del sistema y en qué etapa*.
> - La **pirámide de pruebas** (CTFL 5.1.6, ver [11-gestion-de-pruebas.md](11-gestion-de-pruebas.md)) es un modelo para **distribuir el esfuerzo de automatización**: muchas pruebas pequeñas y rápidas abajo, pocas grandes y lentas arriba. Las capas varían según el autor (por ejemplo, unidad / servicio / UI) y la **aceptación** no suele ser una capa de la pirámide, sino una actividad que puede apoyarse en pruebas de cualquier capa.
>
> 📌 **Modelos complementarios.** El **antipatrón del cono de helado** es la pirámide invertida: casi todo se prueba manualmente o por la interfaz y hay pocas pruebas unitarias, lo que vuelve la regresión lenta y frágil. Otros modelos como el **"trofeo de pruebas"** (Kent C. Dodds), muy citado en el ecosistema JavaScript, ponen más peso en las pruebas de integración. Los **cuadrantes de prueba ágil** (Brian Marick, CTFL 5.1.7) clasifican las pruebas según si apoyan al equipo o critican el producto, y si están orientadas al negocio o a la tecnología.

---

## 6. Pruebas relacionadas con cambios: confirmación y regresión

### 6.1 Prueba de confirmación (*confirmation testing*, *re-test*)

> 📌 **Ampliación (FL-2.2.3).** Después de corregir un defecto, la prueba de confirmación verifica que **el defecto original se haya corregido**. Según el riesgo, puede consistir en:
> - **re-ejecutar todos los casos** que fallaron por ese defecto;
> - **agregar casos nuevos** para cubrir cambios que la corrección haya requerido.
>
> Si el tiempo o el dinero son escasos, puede limitarse a **ejecutar los pasos que reproducían el fallo** y comprobar que ya no ocurre.

### 6.2 Prueba de regresión (*regression testing*)

La prueba de regresión verifica que **un cambio en el código no afecte la funcionalidad existente**: que el producto funcione bien con funciones nuevas, correcciones de errores o cualquier cambio en funciones existentes. Se **vuelven a ejecutar casos ya ejecutados** para verificar el impacto del cambio y detectar si se introdujeron errores nuevos.

- Puede hacerse en un nuevo build cuando hay un cambio significativo, **incluso por una sola corrección**.
- **Regresión significa volver a probar las partes no modificadas** de la aplicación.
- **No depende del lenguaje de programación**: es un método para probar el producto ante modificaciones o actualizaciones.
- La mayoría de las organizaciones busca **automatizarla**, porque re-ejecutar los mismos casos manualmente una y otra vez es lento y tedioso.

**Ejemplo:** un producto X que envía emails de **confirmación**, **aceptación** y **despacho** al hacer clic en los botones Confirmar, Aceptar y Despachar. Hay un problema en el email de confirmación y se cambia código para solucionarlo. No solo hay que probar el email de confirmación: **también los de aceptación y despacho**, para asegurarse de que el cambio no los afectó.

**¿Por qué hacerla?** La regresión se inicia cuando un programador corrige un error o agrega código para una funcionalidad nueva. Puede haber **muchas dependencias** entre lo nuevo y lo existente. Es una medida de calidad para comprobar que el código nuevo convive con el viejo sin afectarlo. Si no se hace, el producto puede tener **problemas críticos en producción**. Muchas veces el equipo de prueba debe verificar **cambios de último momento**; en ese caso conviene probar **solo el área afectada**, cubriendo los aspectos principales, para terminar a tiempo.

| Ventajas | Desventajas |
|---|---|
| Mejora la calidad del producto | Debe hacerse **incluso para cambios pequeños**, porque un cambio mínimo puede romper funcionalidad existente |
| Garantiza que correcciones y mejoras no afecten lo existente | Sin automatización, es **tediosa y lleva mucho tiempo** |
| Se puede automatizar | |
| Asegura que los problemas ya solucionados **no vuelvan a ocurrir** | |

#### 6.2.1 Técnicas de prueba de regresión

| Técnica | Descripción | Costo |
|---|---|---|
| **Volver a probar todo** (*retest all*) | Se re-ejecutan **todos** los casos del juego de pruebas | El más costoso en tiempo y recursos |
| **Selección de pruebas de regresión** | Se seleccionan casos según el **cambio de código** en el módulo. Los casos se dividen en **reutilizables** (sirven para ciclos futuros) y **obsoletos** (no se usan en próximos ciclos) | Menor |
| **Priorización de casos de prueba** | Se ejecutan primero los de **prioridad alta**, luego media y baja. La prioridad depende de la **criticidad**, el **impacto** y la **frecuencia de uso** de la funcionalidad | Variable |
| **Híbrida** | Combina selección y priorización: se seleccionan solo los casos a re-ejecutar y se ordenan por prioridad | Equilibrado |

#### 6.2.2 Automatización de la regresión

La regresión es el área donde **más se puede automatizar**: hay un conjunto de casos disponibles, ejecutarlos a mano consume mucho tiempo y **conocemos los resultados esperados**. El grado de automatización depende de **cuántos casos seguirán siendo aplicables con el tiempo**: si los casos cambian constantemente y el alcance sigue creciendo, automatizar puede ser una pérdida de tiempo.

Agregar y actualizar casos de regresión automatizados es una tarea engorrosa: al elegir herramienta, hay que verificar que permita **agregar y actualizar casos fácilmente**, porque los cambios frecuentes del sistema obligan a actualizarlos seguido.

📚 *IFTS S9 · IFTS S1 (principio 7 de Myers)*

> 🔄 **Actualización — herramientas.** IFTS S9 (bibliografía de 2022) afirma que "la mayoría de las herramientas de regresión son de tipo grabación y reproducción" y lista: Selenium, AdventNet QEngine, vTest, "agua", actiWATE, SilkTest y TimeShiftX. Estado actual:
> - **Grabación y reproducción** quedó como opción secundaria (Selenium IDE, el *codegen* de Playwright, el *Cypress Studio*): los guiones grabados son frágiles y difíciles de mantener. Hoy la regresión automatizada se **programa** con buenas prácticas (Page Object Model, selectores estables, datos independientes) y corre en **CI/CD**.
> - **Vigentes y muy usadas:** **Selenium WebDriver** (ver [19-selenium-webdriver.md](19-selenium-webdriver.md)), **Cypress** (ver [20-cypress.md](20-cypress.md)) y **Playwright** (ver [20b-comparativa-selenium-cypress-playwright.md](20b-comparativa-selenium-cypress-playwright.md)) para web; **Appium** para móvil; **Postman/Newman**, **REST Assured** o el propio Playwright/Cypress para APIs.
> - **"agua"** es una traducción automática errónea de **Watir** (*Web Application Testing in Ruby*), que sigue existiendo pero tiene uso marginal.
> - **AdventNet QEngine, vTest, actiWATE**: herramientas discontinuadas o sin presencia relevante en el mercado actual.
> - **SilkTest** (hoy *OpenText Silk Test*) sigue existiendo como producto comercial de nicho.
> - **TimeShiftX** no es una herramienta de regresión: sirve para **simular cambios de fecha y hora** del sistema (por ejemplo, para probar procesos de fin de mes o de año), y puede complementar pruebas de regresión.
>
> 📌 **Análisis de impacto.** Para seleccionar la regresión conviene apoyarse en la **trazabilidad** (qué casos cubren qué requisitos y componentes) y, en CI/CD, en la ejecución selectiva según los archivos modificados. Los juegos de regresión **crecen con cada versión**: hay que mantenerlos (eliminar casos obsoletos o redundantes) para que no se vuelvan inmanejables.

### 6.3 Confirmación vs. regresión

| | Prueba de confirmación | Prueba de regresión |
|---|---|---|
| **Pregunta** | ¿Se arregló **el defecto**? | ¿El cambio **rompió algo más**? |
| **Qué se ejecuta** | Los casos que fallaron (y los nuevos que haga falta) | Casos de áreas que **no** cambiaron pero pueden verse afectadas |
| **Alcance** | Acotado al defecto | Amplio: el objeto de prueba, otros componentes, sistemas conectados e incluso el entorno |
| **Automatización** | A veces | **Fuertemente recomendada** |

> 📌 **Ampliación (CTFL).** Ambas son necesarias **en todos los niveles** si se corrigen defectos o se hacen cambios. Antes de la regresión conviene hacer un **análisis de impacto** para optimizar su alcance. En ágil y en CI/CD, la regresión automatizada corre con cada integración.

---

## 7. Prueba de mantenimiento (*maintenance testing*)

> 📌 **Ampliación (FL-2.3.1).** Una vez en producción, el software y los sistemas siguen cambiando. La **prueba de mantenimiento** se ocupa de esos cambios, que pueden ser:
> - **correctivos** (corregir defectos);
> - **adaptativos** (adaptarse a cambios del entorno, por ejemplo una nueva versión del sistema operativo o de una API externa);
> - **de mejora** del rendimiento o la mantenibilidad.
>
> Puede incluir **lanzamientos planificados** o **no planificados** (correcciones urgentes, *hotfixes*).
>
> **Su alcance depende de:** el **nivel de riesgo** del cambio, el **tamaño** del sistema existente y el **tamaño del cambio**.
>
> **Desencadenantes** (motivos que la disparan):
> 1. **Modificaciones**: mejoras planificadas (versiones), correcciones, *hotfixes*.
> 2. **Mejoras o migraciones del entorno operativo**: de una plataforma a otra, que requieren pruebas del nuevo entorno y del software cambiado, o **pruebas de conversión de datos** al migrar datos de otra aplicación (ver §3.5).
> 3. **Retiro**: cuando una aplicación llega al final de su vida. Puede requerir probar el **archivado de datos** y los procedimientos de **restauración y recuperación** si se necesita conservar datos por mucho tiempo.
>
> Incluye siempre la **evaluación del éxito del cambio** (confirmación) y la verificación de **posibles efectos secundarios** (regresión), apoyadas en un **análisis de impacto**.

---

## 8. Preguntas para reflexionar (con respuestas sugeridas)

**1. Imaginá que los desarrolladores deciden saltearse las pruebas unitarias y de integración para "ganar tiempo" y te entregan el sistema directamente. ¿Qué tipo de problemas básicos vas a encontrar en tus pruebas de sistema y cómo afectará eso a los tiempos reales del proyecto?** *(TT C5)*

> Vas a encontrar errores **de lógica básica** (cálculos mal hechos, validaciones que faltan, excepciones sin manejar) y **de interfaces** (datos que un módulo envía mal a otro, servicios que no se conectan). Esos defectos:
> - **bloquean** la ejecución de muchos casos de sistema (si el registro falla, no podés probar nada que dependa de estar registrado);
> - son **más difíciles de localizar** desde la interfaz, así que cada reporte requiere más investigación y más idas y vueltas;
> - generan **muchos ciclos** de reporte → corrección → confirmación → regresión.
>
> El "tiempo ganado" se pierde varias veces: el proyecto se demora más, el costo sube (principio 3) y la confianza baja. Es el antipatrón del cono de helado (§5).

**2. Si el botón "Comprar" de un e-commerce procesa el pago a la perfección, pero la pantalla tarda 45 segundos en cargar y el usuario abandona la compra, ¿por qué el cliente consideraría que el software falló aunque la funcionalidad técnica sea impecable?** *(TT C5)*

> Porque la calidad no es solo funcionalidad: es el grado en que el producto satisface las **necesidades explícitas e implícitas** del usuario. Un tiempo de respuesta inaceptable es un **fallo no funcional** (eficiencia de desempeño) con impacto directo en el negocio: ventas perdidas. Es un caso de la **falacia de la ausencia de defectos** (principio 7): funcionalmente no hay bugs, pero el sistema no cumple su propósito.

**3. El equipo de desarrollo te asegura que revisó el código línea por línea y que no hay ningún error lógico. ¿Por qué sigue siendo indispensable que pruebes la aplicación interactuando solo con la pantalla, como un usuario real?** *(TT C5)*

> - La revisión de código (prueba estática, caja blanca) verifica la **implementación contra lo que el desarrollador entendió**; si entendió mal el requisito, el código puede ser "correcto" y el producto, equivocado. La caja negra contrasta contra la **especificación y las necesidades** del usuario (validación).
> - Hay defectos que **solo aparecen al ejecutar** el sistema integrado: configuración, entorno, datos reales, integraciones, rendimiento.
> - **Independencia**: otra mirada encuentra otros tipos de fallos (principio 2 de Myers; independencia de la prueba).
> - Y el principio 1: la revisión **no demuestra la ausencia** de defectos.

---

## 9. Ejercicio práctico: estrategia de pruebas para un módulo de registro

> **Origen:** TT Clase 5. Se conserva el enunciado técnico.

**Objetivo:** aplicar los niveles, objetivos y enfoques de prueba a un caso concreto.

**Contexto:** un módulo de **registro de postulantes** de una plataforma de empleo. El formulario pide nombre, email, contraseña y la carga de un CV, y al finalizar envía un email de bienvenida.

**Consigna:** describí brevemente un escenario para cada categoría, aplicado exclusivamente a este módulo:

1. **Una prueba de sistema (funcional / caja negra):** una prueba completa de punta a punta que ejecutarías como probador funcional, con **pasos para reproducir** y **resultado esperado**.
2. **Una prueba no funcional:** elegí un atributo (rendimiento, usabilidad, seguridad o compatibilidad) y describí una prueba específica. Sé concreto sobre qué medirías o qué situación provocarías.

**Se espera** que muestres la diferencia de alcance entre niveles (unidad vs. sistema) y objetivos (funcional vs. no funcional), que la prueba de sistema refleje un flujo natural de usuario, y que la no funcional se enfoque en el "cómo" responde el sistema, no en si el botón "anda".

### Resolución modelo

**1. Prueba de sistema — funcional, caja negra**

**Título:** Registro exitoso de un postulante nuevo con CV en PDF.

**Precondiciones:**
- Entorno de QA disponible con la versión a probar.
- El email `postulante.qa+001@ejemplo.com` no está registrado.
- Archivo `cv_valido.pdf` de 500 KB disponible.
- Acceso a la bandeja de entrada de ese email de prueba.

**Pasos:**
1. Abrir la página principal e ir a "Registrarme".
2. Completar Nombre: `Ana Pérez`.
3. Completar Email: `postulante.qa+001@ejemplo.com`.
4. Completar Contraseña: `Segura#2026` y confirmarla.
5. Adjuntar `cv_valido.pdf`.
6. Aceptar los términos y condiciones.
7. Hacer clic en "Crear cuenta".
8. Revisar la bandeja de entrada del email de prueba.
9. Iniciar sesión con el email y la contraseña registrados e ir a "Mi perfil".

**Resultado esperado:**
- Paso 7: se muestra el mensaje de registro exitoso y se redirige al panel del postulante.
- Paso 8: llega un email de bienvenida dirigido a "Ana Pérez" en menos de 5 minutos.
- Paso 9: el inicio de sesión es exitoso y el perfil muestra nombre, email y el CV adjunto, que se puede descargar y coincide con el archivo cargado.

**Por qué es una prueba de sistema:** recorre el flujo completo que haría un usuario (formulario → almacenamiento → servicio de email → inicio de sesión → perfil), atravesando varios componentes integrados, y se verifica solo por lo observable (caja negra). Una **prueba unitaria**, en cambio, verificaría por ejemplo solo la función `validarEmail()` con distintos valores, sin interfaz ni base de datos.

**2. Prueba no funcional — elegí rendimiento (con una alternativa de seguridad)**

**Rendimiento (carga):** simular **200 usuarios concurrentes** que completan el registro durante 15 minutos (el pico esperado del primer día de una campaña de búsqueda laboral), cada uno subiendo un CV de entre 1 y 4,9 MB (el máximo permitido es "menos de 5 MB").

**Qué medir:**
- Tiempo de respuesta del envío del formulario: **p95 ≤ 3 segundos**.
- Tiempo de carga de un CV de 4,9 MB: **≤ 8 segundos**.
- Tasa de error: **< 1%**.
- Que todos los emails de bienvenida se encolen y lleguen (no se pierden por la carga).
- Uso de CPU y memoria del servidor (sin crecimiento sostenido que indique pérdidas de memoria).

**Cómo:** con una herramienta como k6 o JMeter, en el entorno de staging, con datos generados (emails únicos por usuario virtual) y monitoreando el servidor.

**Alternativa — seguridad:** intentar registrar un usuario ingresando en el campo Nombre `<script>alert('x')</script>` y verificar que, al mostrarse en el perfil y en el panel de la empresa, el texto aparezca **escapado** y no se ejecute (prueba de XSS). Además, intentar subir un archivo `cv.pdf.exe` o un PDF con un tamaño mayor al permitido y verificar que el sistema lo **rechace** con un mensaje claro y que el archivo no quede almacenado.

**Por qué son no funcionales:** no preguntan si el registro "anda", sino **cómo** se comporta bajo exigencias (volumen, tiempos, ataques).

---

## 10. Resumen

- **Niveles** (cuándo y sobre qué): componente/unitaria → integración (de componentes y de sistemas) → sistema → aceptación. Cada uno con su objeto, base de prueba, responsables y entorno.
- **Integración**: incremental (descendente con *stubs*, ascendente con *drivers*, sándwich) o no incremental (Big Bang).
- **Aceptación**: UAT, contractual, regulatoria, operativa (OAT), alfa, beta (y BAT en la industria).
- **Tipos** (qué): funcional (qué hace) y no funcional (cómo lo hace: rendimiento, usabilidad, seguridad, compatibilidad, fiabilidad, recuperación, migración...). **Enfoques**: caja negra, blanca y gris.
- **Confirmación** (¿se arregló?) vs. **regresión** (¿se rompió otra cosa?). La regresión se selecciona, prioriza y automatiza.
- **Pirámide**: muchas pruebas pequeñas y rápidas abajo, pocas grandes arriba. No confundirla con los niveles.
- **Mantenimiento**: pruebas de cambios en producción por modificaciones, migraciones o retiro.

---

📚 **Fuentes de este archivo:** Talento Tech — Clase 5 (completa) · IFTS 29 — Semana 1 (§9 a §11: niveles y tipos) y Semana 9 (completa: integración, estrategias, sistema, regresión, carga, recuperación, migración, usabilidad, hardware/software, aceptación) · ISTQB CTFL v4.0 Programa de Estudio (ES) / v4.0.1, secciones 2.2 y 2.3 · ISO/IEC 25010:2023 · WCAG 2.2 (W3C)
