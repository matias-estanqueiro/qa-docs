# Desarrollo guiado por pruebas: TDD, ATDD, BDD, STDD y NDD

> **Capítulo CTFL:** 2.1.3 — Desarrollo guiado por pruebas (enfoques "pruebas primero"); 4.5.3 — ATDD (ver también [Requisitos e historias](06-requisitos-e-historias-de-usuario.md), sección 9).
> **Fuentes:** IFTS 29 Semana 8 ("S8. Test-Driven Development", completa) · Talento Tech Clase 3 (Gherkin, ya desarrollado en [Requisitos e historias](06-requisitos-e-historias-de-usuario.md)) · Programa de estudio CTFL v4.0 (ES) / v4.0.1 · Documentación de Cucumber
> **Convenciones:** ver [Índice y guía](00-indice-y-guia.md). 📌 = ampliación · 🔄 = actualización · ⚠️ = fuera del CTFL

---

## Objetivos de aprendizaje de esta unidad

**De las cursadas** *(IFTS S8)*

- Reconocer las prácticas iterativas que derivan del *Test-Driven Development* (TDD).
- Explicar cómo ATDD involucra a las partes interesadas en la creación de pruebas de aceptación.
- Escribir especificaciones BDD para una característica de software, incluyendo escenarios de prueba y pruebas automatizadas.
- Aplicar *Story Test-Driven Development* (STDD) en las historias de usuario en el desarrollo ágil.
- Utilizar NDD para desarrollar software que cumpla con los requisitos del cliente, creando pruebas y código de implementación.

**Relación con el CTFL v4.0**

| Código | Objetivo del programa | Nivel K | Dónde |
|---|---|---|---|
| FL-2.1.3 | Recordar los ejemplos de enfoques de desarrollo de "pruebas primero" (TDD, ATDD, BDD) | K1 | Secciones 1, 3, 4, 11 |
| FL-4.5.3 | Usar el desarrollo guiado por pruebas de aceptación (ATDD) para derivar casos de prueba | K3 | Sección 3 · [Requisitos e historias](06-requisitos-e-historias-de-usuario.md), sección 9 |

---

## 1. Introducción a TDD

***Test-Driven Development*** (**TDD**, en el CTFL "**desarrollo guiado por pruebas**") es una práctica **iterativa de diseño de software** orientado a objetos, presentada por **Kent Beck** y **Ward Cunningham** como parte de ***Extreme Programming*** (XP), en el libro *Extreme Programming Explained: Embrace Change*. Incluye **tres subprácticas**:

1. **Automatización:** las pruebas se escriben **en código**, y con solo ejecutarlas se sabe si lo probado funciona o no.
2. ***Test-First*** (primero la prueba): las pruebas se escriben **antes** del código a probar.
3. **Refactorización posterior:** para mantener la calidad del diseño, se cambia el diseño **sin cambiar la funcionalidad**, con las pruebas como reaseguro (ver [Pruebas unitarias](17-pruebas-unitarias-y-dobles.md), sección 5.3).

### 1.1 El ciclo de TDD

El material lo presenta como un diagrama de actividades; en la industria se lo conoce como **rojo → verde → refactorizar** (*red–green–refactor*):

```mermaid
flowchart LR
  R["🔴 ROJO<br/>Escribir UNA prueba<br/>que falle"] --> G["🟢 VERDE<br/>Escribir el código MÍNIMO<br/>para que pase"]
  G --> F["🔵 REFACTORIZAR<br/>Mejorar el diseño<br/>sin romper las pruebas"]
  F --> R
```

1. **Escribir una prueba** para una funcionalidad pequeña que todavía no existe.
2. **Correr las pruebas:** la nueva debe **fallar** (si pasa, o la funcionalidad ya existía o la prueba no prueba nada).
3. **Codificar** lo mínimo indispensable para que pase.
4. **Correr las pruebas:** si alguna falla, volver a codificar.
5. **Refactorizar** el código (y las pruebas) para eliminar duplicaciones y mejorar el diseño.
6. **Correr las pruebas** otra vez: todo debe seguir en verde. Volver al paso 1.

📚 *IFTS S8 (Figura 1: ciclo simple de TDD)*

### 1.2 Ventajas de TDD

- La **automatización** independiza del factor humano, con su subjetividad y variabilidad en el tiempo.
- También facilita **repetir** las mismas pruebas a un costo ínfimo comparado con una persona: útil para **regresiones**, depuración y errores que llegan desde producción.
- Escribir las pruebas **antes** minimiza el condicionamiento del autor por lo ya construido, y da más confianza en que el código que se escribe funciona.
- Escribir las pruebas antes permite **especificar el comportamiento sin atarse a una única implementación**.
- La **refactorización constante** mantiene un buen diseño a pesar de los cambios, que de otro modo lo degradarían.

**Reglas de oro:**

> "Nunca escribas nueva funcionalidad sin una prueba que falle antes."
>
> "Si no podés escribir una prueba para lo que estás por codificar, no deberías estar pensando en codificar."

Corolario: ninguna funcionalidad futura debería escribirse por adelantado sin las pruebas que verifiquen su corrección. Si además se escribe **de a una prueba por vez**, el resultado es un **desarrollo incremental extremo**: pequeños incrementos que corresponden a funcionalidades muy acotadas.

**¿Práctica de diseño o de prueba?** TDD se define como una práctica de **diseño**, no (o no principalmente) de prueba: al escribir las pruebas antes, el código **se deriva** de ellas, y las pruebas **explicitan los requisitos en forma de diseño**. Beck sostiene que si una prueba es **difícil de escribir**, probablemente hay un **problema de diseño**, y que el código **altamente cohesivo y poco acoplado** es fácil de probar automáticamente. Aun así, mucha gente destaca su **doble finalidad**: presta un servicio importante a la prueba, lo cual no está mal si se considera que la prueba y las correcciones pueden insumir **hasta el 50%** del esfuerzo de un proyecto.

TDD fue cambiando con el tiempo y se independizó de XP: hoy se usa en el marco de otras metodologías, ágiles o no.

📚 *IFTS S8*

### 1.3 Un ejemplo de TDD paso a paso (JavaScript + Jest)

> 📌 **Ampliación.** El material describe el ciclo sin un ejemplo de código. Este ejemplo aplica TDD a la contraseña del módulo de registro de Talento Lab. La regla completa (ficha de TL-01, [Requisitos e historias](06-requisitos-e-historias-de-usuario.md), sección 12.1) pide de 8 a 16 caracteres, con al menos una mayúscula, una minúscula y un número; TDD avanza **de a una regla por vez**, así que el ejemplo empieza por las dos primeras: **al menos 8 caracteres y al menos un número.**

**Iteración 1 — 🔴 rojo.** Una sola prueba, para la regla más simple. La función ni siquiera existe:

```javascript
// password.test.js
const { isValidPassword } = require('./password');

test('isValidPassword_TooShort_ReturnsFalse', () => {
  expect(isValidPassword('abc1')).toBe(false);
});
```

Al ejecutar `npx jest`, falla (`Cannot find module './password'`). Es el **rojo** esperado.

**Iteración 1 — 🟢 verde.** El código **mínimo** para que pase (aunque parezca "trampa"):

```javascript
// password.js
function isValidPassword(password) {
  return false;
}
module.exports = { isValidPassword };
```

**Iteración 2 — 🔴 rojo.** Una prueba que obliga a generalizar:

```javascript
test('isValidPassword_LongWithNumber_ReturnsTrue', () => {
  expect(isValidPassword('segura2026')).toBe(true);
});
```

**Iteración 2 — 🟢 verde:**

```javascript
function isValidPassword(password) {
  return password.length >= 8;
}
```

**Iteración 3 — 🔴 rojo.** La regla del número:

```javascript
test('isValidPassword_LongWithoutNumber_ReturnsFalse', () => {
  expect(isValidPassword('soloLetras')).toBe(false);
});
```

**Iteración 3 — 🟢 verde:**

```javascript
function isValidPassword(password) {
  return password.length >= 8 && /\d/.test(password);
}
```

**Iteración 4 — 🔵 refactorizar.** Las tres pruebas tienen la misma forma y faltan los **valores frontera** (7 y 8 caracteres, ver [Caja negra](07-tecnicas-caja-negra.md), sección 3). Se refactorizan **las pruebas** a una tabla y el **código** a reglas con nombre, sin cambiar el comportamiento:

```javascript
// password.test.js — después de refactorizar
const { isValidPassword } = require('./password');

describe('isValidPassword', () => {
  test.each([
    ['abc1', false, 'demasiado corta'],
    ['abcdef1', false, '7 caracteres (frontera inválida)'],
    ['abcdefg1', true, '8 caracteres (frontera válida)'],
    ['segura2026', true, 'larga y con número'],
    ['soloLetras', false, 'sin número'],
    ['', false, 'vacía'],
  ])('"%s" → %p (%s)', (password, expected) => {
    expect(isValidPassword(password)).toBe(expected);
  });
});
```

```javascript
// password.js — después de refactorizar
const MIN_LENGTH = 8;
const hasMinLength = (p) => p.length >= MIN_LENGTH;
const hasNumber = (p) => /\d/.test(p);

function isValidPassword(password) {
  return hasMinLength(password) && hasNumber(password);
}
module.exports = { isValidPassword };
```

Todo en verde. Las reglas que faltan (máximo 16 caracteres, mayúscula y minúscula) se agregan igual: **una prueba roja por regla**, el código mínimo para pasarla y la refactorización. El resultado final es la función `registrar` del ejemplo de BDD (sección 4.3).

**Qué aprendimos:** el código creció **solo cuando una prueba lo exigió**; las pruebas quedaron como **documentación ejecutable** de la regla; y la refactorización fue segura porque las pruebas cuidaban la espalda.

---

## 2. De TDD a UTDD: la aparición de los frameworks

En los primeros años, TDD se vio como sinónimo de **pruebas unitarias automatizadas escritas antes del código**. En paralelo surgieron los primeros frameworks: **SUnit** para Smalltalk y **JUnit** para Java, base de la familia llamada genéricamente **xUnit** (NUnit, el de las semanas 6 y 7, es parte de ella).

**Dos problemas de esta definición simplificada:**

1. **Habla solo de pruebas.** El propio nombre incluye *test*: aunque se dice que es una técnica de **diseño**, el nombre invita a pensar otra cosa. Las primeras herramientas exigían métodos que empezaran con `test` y clases que heredaran de `TestCase` (NUnit y JUnit 4 lo mejoraron, pero la palabra sigue en las anotaciones). Nadie niega que TDD genera un buen conjunto de **pruebas de regresión**, pero eso es un **efecto lateral positivo**, no su objetivo principal.
2. **Habla solo de pruebas unitarias.** Los ejemplos de sus creadores trabajan sobre porciones pequeñas de código, y las herramientas lo reflejan en el nombre (JUnit, SUnit, NUnit). Pero el esquema de TDD y sus ventajas **exceden en mucho** las pruebas unitarias.

Con estos equívocos de origen, **UTDD** (*Unit Test-Driven Development*) se aplicó con creciente éxito, aunque con el tiempo aparecieron sus contras:

| Ventajas de UTDD | Desventajas de UTDD |
|---|---|
| Las pruebas en código **documentan** el uso esperado de clases y métodos | Tiende a basar todo el desarrollo en **pequeñas unidades**, sin visión de conjunto. Antipatrón clásico: **una clase de prueba por clase** y **un método de prueba por método** |
| Indican con **menos ambigüedad** qué deben hacer | Muchos critican la pretensión de que la **arquitectura evolucione sola**, sin diseño previo |
| Escritas antes, ayudan a **entender mejor** la clase antes de escribirla | **No permite probar interfaces de usuario** ni el comportamiento esperado por el cliente |
| Escritas antes, suelen incluir **más casos negativos** que las escritas después | Centrada en la programación: **no sirve para especialistas del negocio ni probadores** (que tienden a desconfiar de ella) |
| | Los cambios de diseño medianos y grandes suelen **exigir cambiar las pruebas** unitarias |

**El ciclo parcial de UTDD** (Figura 2 del material) agrega un paso al ciclo simple: después de escribir las pruebas unitarias, se escribe un **esqueleto** del código para que **compile** sin funcionalidad, se corren las pruebas (fallan), se codifica, se corren, se refactoriza y se corren de nuevo. Al escribir las pruebas se **define la interfaz** de las clases a crear, y el ciclo se repite por cada porción de código.

**Estructura de cada prueba xUnit** (ya vista en [Pruebas unitarias](17-pruebas-unitarias-y-dobles.md), sección 4.4):

1. Se establece un **estado inicial** de los objetos a probar.
2. Se les envían ciertos **mensajes**.
3. Se verifica que el **estado** de los receptores cambió como se esperaba y que los **objetos devueltos** tienen los valores esperados.
4. De ser necesario, se **restablece** el estado.

📚 *IFTS S8*

### 2.1 Los primeros intentos de pruebas de integración

La primera falla conceptual de UTDD es probar porciones pequeñas (típicamente clases), cuando la orientación a objetos ve un programa como **objetos que colaboran enviándose mensajes**. Como en toda integración, aparece el problema de **qué desarrollar primero** y **cómo probar las interacciones con módulos aún no implementados**.

La idea más simple fue construir **módulos ficticios** (*stubs*) que devuelven valores fijos o tienen un comportamiento limitado. Con el tiempo se vio la necesidad de **distintos tipos de dobles**: *dummy*, *stub*, *spy*, *mock* y *fake* (la clasificación completa, con ejemplos, está en [Pruebas unitarias](17-pruebas-unitarias-y-dobles.md), sección 6.2). Lo que se busca con todos es **separar el objeto bajo prueba de los demás**, disminuyendo dependencias.

En el fondo, se intenta **mantener las pruebas de integración como unitarias**, limitándolas a un solo objeto: no son verdaderas pruebas de integración, aunque se acerquen. Por eso algunos especialistas propusieron **reemplazar los dobles por objetos reales** a medida que se implementan las clases, llegando a la integración **de forma incremental** desde las pruebas unitarias (la idea de la integración ascendente/descendente con *stubs* y *drivers*, ver [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 2.4).

Los dobles no se usan solo por clases no implementadas: a veces es **muy lento o complicado** probar contra una base de datos o un sistema externo. Sirven para **desacoplar interacciones**.

📚 *IFTS S8*

### 2.2 La visión de las pruebas de cliente de XP

Al presentar XP, Beck planteó como condición la presencia de un **representante del cliente** junto al equipo, que entre otras cosas escribiera las **pruebas funcionales** (automatizadas). Lo curioso es que, al desarrollar los frameworks, Beck **no previó** estas pruebas de cliente: el foco quedó en pruebas **técnicas** y unitarias.

El problema de las pruebas técnicas (las de la familia xUnit, sean unitarias o de integración) es que ponen el foco en el **diseño**, y no en lo que se espera de una buena prueba de cliente: el foco en los **requisitos**.

📚 *IFTS S8*

---

## 3. ATDD: TDD ampliado a los requisitos

***Acceptance Test-Driven Development*** (**ATDD**, en el CTFL "**desarrollo guiado por pruebas de aceptación**") es una práctica de diseño que obtiene el producto **a partir de las pruebas de aceptación**. Usa la misma noción de *Test-First*, pero en lugar de pruebas unitarias (que escriben y usan los programadores) se escriben **pruebas de aceptación de usuario, junto con los usuarios**.

**La idea:** tomar cada requisito, en forma de **historia de usuario**, construir varias **pruebas de aceptación** del usuario, a partir de ellas las **pruebas automáticas de aceptación**, y recién entonces escribir el código.

```mermaid
flowchart LR
  A[Tomar historia<br/>de usuario] --> B[Escribir prueba<br/>de aceptación]
  B --> C[Automatizar la prueba<br/>de aceptación]
  C --> D{Correr: ¿falla?}
  D -- "sí (rojo)" --> E[["Ciclo UTDD completo<br/>(prueba unitaria → código → refactorizar)"]]
  E --> F{¿Pasa la prueba<br/>de aceptación?}
  F -- no --> E
  F -- sí --> G{¿Quedan pruebas de<br/>aceptación de la HU?}
  G -- sí --> B
  G -- no --> H([Historia terminada])
```

Por cada prueba de aceptación se recorre **todo el ciclo de UTDD** (Figura 3 del material: "ciclo parcial ATDD").

**Por qué funciona:**

- Las historias de usuario son requisitos simples que **no representan el cómo**, sino **quién necesita qué y por qué**: *representan* el requisito, no lo *especifican*. Las pruebas de aceptación de una historia se convierten en sus **condiciones de satisfacción**.
- ATDD se presentó como técnica **complementaria y más abarcativa** que TDD. La automatización también se traslada: en ATDD los criterios de aceptación se convierten en **especificaciones ejecutables**.
- **Premisa fundamental:** TDD se concibió para diseñar y probar **código**, pero a los clientes no les interesa el código, sino que el sistema **satisfaga sus necesidades** con la mejor calidad posible.
- Permite saber **cuándo se satisfizo un requisito**, tanto para desarrollo como para el cliente: basta con preguntar si **todas las pruebas de aceptación de la historia pasan**.
- Evita los requisitos que el cliente **da por sobreentendidos** y el ***gold-plating*** (agregar funcionalidades que el cliente no pidió ni necesita), y da **más visibilidad del avance**.
- Los criterios de aceptación **no tienen por qué ser solo funcionales**: los atributos de calidad (rendimiento, seguridad, usabilidad) también pueden incluirse, con sus pruebas de aceptación.

📚 *IFTS S8* · Cómo derivar los casos de aceptación (FL-4.5.3, K3): [Requisitos e historias](06-requisitos-e-historias-de-usuario.md), sección 9.

---

## 4. BDD: TDD mejorado

### 4.1 Origen e ideas

En respuesta a las contras de TDD, **Dan North** empezó a hablar de ***Behavior-Driven Development*** (**BDD**, "**desarrollo guiado por el comportamiento**"). Con clara influencia de **Eric Evans** y su ***Domain-Driven Design*** (DDD), North propone que en vez de pensar en **pruebas** pensemos en **especificaciones o comportamiento**:

- Así se pueden **validar más fácilmente** con clientes y especialistas del negocio.
- Poner el foco en el comportamiento da **más abstracción**: las pruebas se escriben desde el punto de vista de quien **consume**, no de quien **produce**.
- TDD no es una técnica para probar solo porciones pequeñas de código, sino la **interacción de objetos en escenarios**. North objeta que TDD pone el acento en una división **estructural** (clases y métodos), cuando lo lógico sería probar **porciones de comportamiento esperado**.

Las primeras herramientas de BDD enfatizaron los **cambios de nombre**: reemplazar `test` por ***should*** (debería) o ***must*** (debe), para que parecieran especificaciones. También se asoció BDD a buenas prácticas como **una clase de prueba por requisito** (historia o caso de uso) y **un método por aserción**.

**En la filosofía de BDD, las clases y los métodos se escriben con el lenguaje del negocio**, de modo que los nombres se lean como **oraciones**. Los nombres son especialmente útiles **cuando las pruebas fallan**. Unificar el vocabulario mejora la comunicación entre negocio y desarrollo (en línea con el **lenguaje ubicuo** de DDD) y mantiene la abstracción sin caer en detalles de implementación. Además, hablar de **especificaciones** en lugar de **pruebas** facilitó su adopción: pocos líderes de proyecto querían escribir *pruebas* antes del código, pero sí *requisitos*; y algunos programadores sentían que estaban reemplazando a los probadores sin reconocimiento.

```javascript
// El cambio de nombres de BDD, en Jest: se lee como una especificación
describe('Una contraseña de registro', () => {
  it('debería rechazarse si tiene menos de 8 caracteres', () => { /* ... */ });
  it('debería rechazarse si no incluye un número', () => { /* ... */ });
  it('debería aceptarse con 8 caracteres o más y al menos un número', () => { /* ... */ });
});
```

El ciclo de BDD (Figura 4 del material) es casi igual al de ATDD: **tomar la historia → escribir escenarios con estructura *Given–When–Then* → traducirlos al framework de BDD → correrlos → ciclo UTDD** hasta que pasen.

📚 *IFTS S8*

### 4.2 Críticas y avances de BDD

Las críticas más comunes:

- "BDD es solo un **cambio de nombre** a TDD, cuidando un poco el lenguaje."
- "BDD es simplemente **TDD bien hecho**."

Son válidas, pero BDD tiene mérito: como el código parte de requisitos, **ayuda a entender los requisitos**, y los nombres importan mucho.

**La gran contribución: *Given–When–Then*.** A partir de la plantilla de historia de usuario (*As a [X] / I want [Y] / so that [Z]* — "Como [X], deseo [Y], para lograr [Z]"), North propuso expresar el **comportamiento** y, por lo tanto, el **criterio de aceptación**, así:

```text
Given [un contexto inicial]          Dado [un contexto inicial]
When  [ocurre un evento]             Cuando [ocurre un evento]
Then  [se obtiene lo siguiente]      Entonces [se obtiene lo siguiente]
```

Las herramientas de BDD lo adoptaron; por ejemplo, **JBehave**, la primera para Java. Al principio el foco estaba en ayudar a los desarrolladores a practicar "un buen TDD"; pero BDD sumado a las ideas de ATDD llevó a una **nueva generación** de BDD, como práctica y como herramientas, dirigida a una **audiencia mayor**: analistas de negocio, probadores, clientes y otros interesados.

📚 *IFTS S8* · El formato Gherkin con los criterios del módulo de registro: [Requisitos e historias](06-requisitos-e-historias-de-usuario.md), sección 8.3.

### 4.3 BDD con Cucumber.js: especificación ejecutable

> 📌 **Ampliación.** La "nueva generación" de BDD se materializó en **Cucumber** (Ruby, 2008; hoy con versiones para JavaScript, Java y otros lenguajes) y su lenguaje **Gherkin**. El flujo tiene dos partes: un archivo **`.feature`** en lenguaje del negocio (lo puede escribir y leer cualquier rol) y las **definiciones de pasos** (*step definitions*) en código, que conectan cada frase con la aplicación.

**1. La especificación (`registro.feature`)**, escrita en español gracias a `# language: es`:

```gherkin
# language: es
Característica: Registro de postulantes
  Como persona que busca trabajo
  Quiero registrarme en el portal con mis datos y mi CV
  Para postularme a las búsquedas sin volver a cargar mis datos

  Antecedentes:
    Dado que estoy en la página de registro

  Escenario: Registro exitoso con datos válidos
    Cuando completo el email "ana.perez@ejemplo.com" y la contraseña "Segura2026"
    Y confirmo el registro
    Entonces soy redirigido a "login.html"

  Esquema del escenario: Rechazo de contraseñas inválidas
    Cuando completo el email "ana.perez@ejemplo.com" y la contraseña "<contraseña>"
    Y confirmo el registro
    Entonces veo el error "<error>"

    Ejemplos:
      | contraseña        | error                                             |
      | Abcde12           | La contraseña debe tener entre 8 y 16 caracteres  |
      | Abcdefghijk123456 | La contraseña debe tener entre 8 y 16 caracteres  |
      | abcde1234         | La contraseña debe incluir al menos una mayúscula |
      | ABCDE1234         | La contraseña debe incluir al menos una minúscula |
      | Abcdefghi         | La contraseña debe incluir al menos un número     |
```

Las reglas son las de la ficha de TL-01 ([Requisitos e historias](06-requisitos-e-historias-de-usuario.md), sección 12.1). Para que el ejemplo se concentre en la contraseña, el escenario omite los demás campos (nombre, apellido, CV, términos); en la especificación completa, cada uno tendría sus propios escenarios.

**2. Las definiciones de pasos (`features/step_definitions/registro.steps.js`)**. En este ejemplo los pasos llaman directamente a la lógica de registro (prueba de aceptación **sin interfaz**, como recomienda el material en la sección 8); con Selenium, Cypress o Playwright podrían operar sobre la página (ver [Selenium WebDriver](19-selenium-webdriver.md), [Cypress](20-cypress.md)).

```javascript
// features/step_definitions/registro.steps.js
const { Given, When, Then, Before } = require('@cucumber/cucumber');
const assert = require('node:assert/strict');
const { registrar } = require('../../src/registro'); // lógica de negocio bajo prueba

Before(function () {
  this.datos = {};
  this.resultado = null;
});

Given('que estoy en la página de registro', function () {
  this.datos = { email: '', password: '' };
});

When('completo el email {string} y la contraseña {string}', function (email, password) {
  this.datos.email = email;
  this.datos.password = password;
});

When('confirmo el registro', function () {
  this.resultado = registrar(this.datos);
});

Then('soy redirigido a {string}', function (pagina) {
  assert.equal(this.resultado.ok, true);
  assert.equal(this.resultado.redireccion, pagina);
});

Then('veo el error {string}', function (error) {
  assert.equal(this.resultado.ok, false);
  assert.equal(this.resultado.error, error);
});
```

```javascript
// src/registro.js — código de producción que hace pasar los escenarios
const REGLAS = [
  { cumple: (p) => p.length >= 8 && p.length <= 16, error: 'La contraseña debe tener entre 8 y 16 caracteres' },
  { cumple: (p) => /[A-Z]/.test(p), error: 'La contraseña debe incluir al menos una mayúscula' },
  { cumple: (p) => /[a-z]/.test(p), error: 'La contraseña debe incluir al menos una minúscula' },
  { cumple: (p) => /\d/.test(p), error: 'La contraseña debe incluir al menos un número' },
];

function registrar({ email, password }) {
  const incumplida = REGLAS.find((regla) => !regla.cumple(password));
  if (incumplida) {
    return { ok: false, error: incumplida.error };
  }
  return { ok: true, redireccion: 'login.html', email };
}
module.exports = { registrar };
```

```bash
npm install --save-dev @cucumber/cucumber
npx cucumber-js                      # busca features/**/*.feature y los pasos
```

```text
6 scenarios (6 passed)
24 steps (24 passed)
```

> Nota: la palabra clave `Y` (y también `Pero`) reutiliza el tipo del paso anterior: `Y confirmo el registro` es un paso `When`. Cada **fila de "Ejemplos"** es un escenario distinto: así se convierten las **particiones y fronteras** en especificaciones ejecutables (y conecta con STDD, sección 5).

> 🔄 **Herramientas BDD en 2026.** **Cucumber** (JS, Java, Ruby) sigue siendo la referencia; en .NET, **SpecFlow** llegó al **fin de su vida útil** en diciembre de 2024 y la comunidad continúa con su sucesor de código abierto, **Reqnroll**; en Python, **behave** y **pytest-bdd**; en Playwright, la biblioteca **playwright-bdd** genera pruebas a partir de archivos `.feature`. JBehave, mencionado en el material, sigue existiendo pero es mucho menos usado.

### 4.4 BDD frente a ATDD

ATDD (2002) y BDD (2003) son casi contemporáneas. Surgieron para resolver cosas distintas (**BDD como mejora** de TDD, **ATDD como ampliación**), pero llegaron a conclusiones **para nada disjuntas**: ambas empiezan por lo general y las **necesidades del usuario** para ir deduciendo comportamientos y generar **especificaciones ejecutables**.

El límite entre ambas **no es claro**; es más bien filosófico y de tipo de herramientas:

| | BDD | ATDD |
|---|---|---|
| Origen | Mejora de TDD (North) | Ampliación de TDD a la aceptación |
| Formato típico | Historias y escenarios *Given–When–Then* | **Tablas** que escriben clientes o especialistas del negocio (más fáciles de entender para no informáticos; por ejemplo, FIT/FitNesse) |
| Debilidad | Supone, quizás con optimismo, que el código (o el Gherkin) es comprensible para no informáticos | Los frameworks tabulares no generan las pruebas automáticamente: hay que **vincular** tablas y código funcional con código de prueba |
| Foco del diseño | Diseño basado en el **dominio** | **Requisitos** |

Ambas pusieron el énfasis en que no se desarrollan pruebas de pequeñas porciones de código sino **especificaciones de requisitos ejecutables**, y en que el software se construye para **dar valor al negocio**, no por cuestiones técnicas: están muy alineadas con los métodos ágiles.

> **En definitiva: UTDD facilita el buen diseño de clases, mientras que ATDD y BDD facilitan construir el sistema correcto.** (Es la diferencia entre **verificación** y **validación**, ver [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 8.)

**Objetivos comunes de BDD y ATDD:**

- Mejorar las especificaciones.
- Facilitar el paso de especificaciones a pruebas.
- Mejorar la comunicación entre perfiles: clientes, usuarios, analistas, desarrolladores y probadores.
- Mejorar la visibilidad de la satisfacción de requisitos y del avance.
- Disminuir el *gold-plating*.
- Usar un lenguaje único, más cercano al consumidor.
- Focalizar en la **comunicación**, no en las pruebas.
- Simplificar las refactorizaciones o cambios de diseño.

**La crítica de Bertrand Meyer** (impulsor del **diseño por contrato** y del lenguaje Eiffel): son los **contratos** los que deben dirigir el diseño y las pruebas. De un contrato se pueden derivar pruebas individuales, pero no al revés: miles de pruebas individuales no reemplazan la abstracción de una especificación contractual.

**La respuesta** (Ward Cunningham, *Fit for Developing Software*): las especificaciones abstractas son más generales, pero las pruebas concretas, justamente por ser concretas, son **más fáciles de comprender y acordar** con los analistas de negocio y otros interesados. **Lasse Koskela** agrega que los ejemplos concretos son fáciles de **leer, entender y validar**.

El material decide, desde ese punto, considerar **sinónimos** ATDD y BDD.

> 🔄 **Matiz CTFL.** El programa de estudio los presenta como **dos enfoques distintos** (aunque relacionados) de "pruebas primero": **ATDD** deriva pruebas de los **criterios de aceptación** como parte del proceso de diseño del sistema; **BDD** expresa el **comportamiento deseado** en un lenguaje natural de dominio, generalmente *Given–When–Then*, que se traduce automáticamente en pruebas ejecutables. Para el examen, conviene conocer ambos por separado.

📚 *IFTS S8* · Programa CTFL v4.0, sección 2.1.3

---

## 5. STDD: ejemplos como pruebas y pruebas como ejemplos

### 5.1 La idea

Buscando hacer confluir las **pruebas de cliente** de Beck con BDD y ATDD surgió ***Story-Test Driven Development*** (**STDD**), nombre elegido por Mugridge y Kerievsky (poco habitual, pero el más difundido).

**La idea:** usar **ejemplos** como parte de las especificaciones, y que esos mismos ejemplos sirvan para **probar** la aplicación, de modo que **todos los roles trabajen con ejemplos idénticos**.

Habitualmente: el analista escribe especificaciones; los desarrolladores escriben pruebas unitarias basadas en ejemplos de entradas y salidas; los probadores escriben casos de prueba, que también contienen ejemplos; a veces desarrolladores y probadores le piden al analista ejemplos concretos para aclarar; y a veces el analista provee **escenarios**, que no son otra cosa que **requisitos instanciados con ejemplos**. Hay muchos ejemplos dando vueltas... ¿por qué no **especificar directamente con ejemplos**?

**Ventajas de los requisitos con ejemplos:**

- Sirven como **herramienta de comunicación**.
- Se expresan **por extensión** (casos concretos), en lugar de largas descripciones y reglas en prosa, propensas a interpretaciones diversas.
- Son más sencillos de **acordar con los clientes**, porque son concretos.
- Evitan que cada rol escriba **ejemplos distintos** una y otra vez, con su potencial divergencia.
- Sirven como **pruebas de aceptación**.

> La técnica **no exige automatizar** los ejemplos (aunque suele hacerse): su fundamento principal es **mejorar la comunicación** con el lenguaje del negocio, y que ese lenguaje llegue al diseño y al código.

**Los roles en cada enfoque:**

| Rol | Enfoque tradicional | Enfoque STDD |
|---|---|---|
| **Analista de negocio** | "Traductor" entre clientes y desarrolladores/probadores: escucha expectativas y necesidades, elabora y prioriza especificaciones | **Facilitador** del intercambio de conocimiento |
| **Desarrollador** | Recibe especificaciones, diseña, programa y ejecuta pruebas unitarias y de integración técnicas. No habla con el cliente | Uno más de los participantes en la elaboración de **escenarios y ejemplos**, que luego le sirven para desarrollar y para las pruebas técnicas |
| **Probador** | Valida contra las especificaciones: recibe especificaciones, elabora y ejecuta casos. No habla con el cliente, usa al analista de interlocutor | Otro participante en la elaboración de escenarios y ejemplos, que luego le sirven para **probar** la aplicación |
| **Cliente o usuario** | Solo habla con el analista | Rol **más activo**: **autor principal** de las pruebas de aceptación con ejemplos, asistido por el resto |

> 📌 Este cambio de roles es el que el CTFL describe como el **enfoque de "equipo completo"** (*whole team*) y la colaboración de los **"tres amigos"** (negocio, desarrollo y prueba) (FL-1.5.2, FL-1.5.3; ver [Fundamentos](02-fundamentos-calidad-y-testing.md) y [Requisitos e historias](06-requisitos-e-historias-de-usuario.md)).

📚 *IFTS S8*

### 5.2 Aspectos metodológicos

STDD propone un **taller por iteración** para intercambiar ideas y establecer un **lenguaje común** cercano al del negocio (el **lenguaje ubicuo** de DDD). En esos talleres surgen **requisitos implícitos** que nadie habría contemplado, se reduce la brecha de entendimiento entre participantes y hay una **revisión implícita** (los requisitos se tienen más presentes que si hubiera que leerlos de un documento).

Aunque no es obligatorio, automatizar las especificaciones por extensión aprovecha todas las ventajas de TDD partiendo de **genuinos criterios de aceptación**. Siguiendo la premisa de TDD: **no deberían desarrollarse funcionalidades sin una prueba de aceptación**, y si en una prueba manual o en producción surge un problema, hay que analizar **qué pasó con la prueba de aceptación correspondiente** antes de resolverlo.

**Otras denominaciones de STDD:**

- **Brian Marick:** "**especificación con ejemplos**" (otro de los nombres más habituales) y "pruebas **de cara al negocio**" (*business-facing*, origen de los cuadrantes de prueba, ver [Gestión de pruebas](11-gestion-de-pruebas.md), sección 2.5).
- **Gerald Weinberg y Donald Gause:** "requerimientos de caja negra".
- **Gojko Adzic:** "especificación con ejemplos", "requerimientos guiados por pruebas" y "pruebas de aceptación ágiles".

Más allá de los nombres, en todos los casos es una **técnica de captura de requisitos**, algo especialmente importante porque, como dice **Fred Brooks**, la tarea más difícil al construir software es **decidir con precisión qué construir**.

> 📌 Hoy el nombre más difundido es ***Specification by Example*** (especificación mediante ejemplos), por el libro homónimo de Gojko Adzic (2011). La técnica de taller más usada para descubrir ejemplos es el ***Example Mapping*** (Matt Wynne, 2015): en tarjetas de colores se anotan la **historia** (amarilla), sus **reglas** (azules), los **ejemplos** de cada regla (verdes) y las **preguntas** abiertas (rojas). Los ejemplos verdes se convierten casi directamente en escenarios Gherkin.

### 5.3 Limitaciones de especificar con ejemplos

- Los requisitos **por intención** (abstractos) expresan cosas que no siempre se llevan a los ejemplos. Por eso los escenarios deben estar **agrupados en historias de usuario**, que se escriben aunque no surjan de los talleres y tengan solo una o dos oraciones.
- Al plantear todo como ejemplos se puede **perder la visión global**: conviene escribir **épicas** (requisitos de mayor granularidad que una historia) con **pruebas de aceptación globales**.
- **No todo requisito puede llevarse a ejemplos:** si la aplicación genera **números al azar**, ningún ejemplo sirve como prueba de aceptación; tampoco es fácil escribir ejemplos para pruebas de **estrés o rendimiento**.
- Cuando la **interacción** importa más que el comportamiento, como en las pruebas de **usabilidad**.

**¿Qué tan bien cumple STDD las características deseables de un requisito?**

| Característica | Ajuste de STDD |
|---|---|
| Completo | ❌ No se puede lograr: son ejemplos concretos |
| Consistente | 🟡 Se logra trabajando bien en el taller de la iteración |
| Correcto | 🟡 Ídem |
| Modificable | ✅ Ajuste perfecto: los cambios se llevan a los ejemplos |
| Conciso | ❌ No se garantiza; se contradice con la especificación por extensión |
| Rastreable | 🟡 Solo entre pruebas y código |
| No ambiguo | ✅ Ajuste perfecto, por la naturaleza de los ejemplos |
| Comprensible | ✅ Ajuste perfecto |
| Validable contra las expectativas de los usuarios | ✅ Ajuste perfecto |
| Verificable contra las especificaciones | ✅ Ajuste perfecto |
| Independiente | 🟡 Se logra trabajando bien en el taller |
| Adecuado nivel de abstracción | ❌ No se garantiza; se contradice con la especificación por extensión |

### 5.4 Formatos de las especificaciones

| Formato | Ventajas | Desventajas |
|---|---|---|
| **Tablas** | Notación usual para **entradas y salidas calculables** | Inadecuadas para **flujos de tareas**; requieren bastante programación para automatizar |
| **Texto libre** | **Todos los perfiles** lo entienden | Difícil de convertir en pruebas; menos rico para comunicar entradas y salidas |
| **Diagramas** | Muy expresivos para **flujos de tareas**; útiles a mano alzada en talleres | Poco aptos para entradas y salidas; mucho trabajo para derivar pruebas automáticas |
| **Código** | Generación de pruebas automáticas **fácil** (a veces sin costo) | Las menos adecuadas para **comunicar**; resistencia casi instintiva de los roles no técnicos |

Hay que elegir el formato con cuidado: también **condiciona las herramientas**.

> 📌 **Gherkin** es, en la práctica, un **híbrido** que resolvió buena parte de este dilema: **texto estructurado** (*Given–When–Then*) para los flujos, más **tablas** (`Ejemplos:` en los esquemas de escenario) para entradas y salidas, y ejecutable mediante las definiciones de pasos.

📚 *IFTS S8*

---

## 6. NDD: el foco en el diseño orientado a objetos

### 6.1 El problema del comportamiento

TDD nació en ambientes orientados a objetos (Smalltalk) y, aunque es independiente del paradigma, se usa sobre todo allí. La orientación a objetos pone el énfasis en el **comportamiento** de los objetos más que en su **estado**. Por eso, estos fragmentos son **inadecuados**, porque revelan el estado interno, **violan el encapsulamiento** y sugieren cómo se representan los datos:

```javascript
// ❌ Expresado en términos de ESTADO
// mover un punto 2 píxeles en forma horizontal:
punto.setX(punto.getX() + 2);

// depósito de 1000 pesos:
cuentaBancaria.setSaldo(cuentaBancaria.getSaldo() + 1000);

// si el cliente y la sucursal están en la misma localidad:
if (cliente.getDomicilio().getLocalidad() === sucursal.getDomicilio().getLocalidad()) { /* ... */ }
```

Estas líneas son más apropiadas, porque expresan lo mismo en términos de **comportamiento**:

```javascript
// ✅ Expresado en términos de COMPORTAMIENTO
punto.moverHorizontalPixeles(2);
cuentaBancaria.depositar(1000);
if (cliente.estaEnMismaLocalidad(sucursal)) { /* ... */ }
```

Este principio es la **Ley de Deméter**: los objetos deben revelar lo mínimo posible de su estado interno y dar a conocer solo su comportamiento ("hablá solo con tus vecinos inmediatos").

En TDD, primero se establece la **interfaz** de los objetos y se escriben pruebas suponiendo esa interfaz: el encapsulamiento debe garantizarse **con ejemplos antes de implementar**. Pero los frameworks de UTDD verifican el comportamiento por **cambios de estado** o **valores devueltos**, y eso tiene dos problemas:

1. **No todo comportamiento se ve en el estado o en lo devuelto.** ¿Y si el propósito de un mensaje es que el objeto **imprima** algo, **envíe un mail** o **guarde datos** en una base?
2. Para verificar el estado, a veces se necesitan **métodos de consulta que la clase no tiene**, y hay que cambiar la interfaz **solo para las pruebas**, contra el principio de encapsulamiento.

📚 *IFTS S8*

<details>
<summary>Ver versión original del material (Java)</summary>

```java
// mover un punto 2 pixeles en forma horizontal:
punto.setX ( punto.getX ( ) + 2);

// depósito de 1000 pesos:
cuentaBancaria.setSaldo ( cuentaBancaria.getSaldo ( ) + 1000 );

// si el cliente y la sucursal están en la misma localidad:
if ( cliente.getDomicilio().getLocalidad().equals(
    sucursal.getDomicilio().getLocalidad() ) ) { ... }

// Versión basada en comportamiento:
punto.moverHorizontalPixeles ( 2 );
cuentaBancaria.depositar ( 1000 );
if ( cliente.estaEnMismaLocalidad (sucursal) ) { ... }
```

> La imagen original incluye una línea `return go(f, seed, [])` que es un resto de la herramienta de capturas y no forma parte del ejemplo.

</details>

### 6.2 La propuesta: *Need-Driven Development*

**Steve Freeman** y otros tres autores (entre ellos **Nat Pryce**) plantearon que el comportamiento de un objeto debería definirse **también por cómo envía mensajes a otros objetos**, además de por los resultados que devuelve (lo propio de UTDD). Esta práctica se presentó como ***Need-Driven Development*** (**NDD**). Luego los mismos autores hablaron de lograr un **lenguaje específico de dominio** con NDD, lo que la vincula con BDD. Tiene una variante llamada ***Responsibility-Driven Design***, que no exige que las pruebas sean previas al código.

**Propósito:** un buen diseño orientado a objetos y una clara separación de responsabilidades, sobre la base de:

- mejorar el código con **términos de dominio**;
- **preservar el encapsulamiento**;
- **reducir dependencias**;
- **clarificar las interacciones** entre clases.

**La diferencia con UTDD:** NDD define **de antemano qué mensajes emitirá** el objeto bajo prueba cuando reciba un mensaje dado. Como los objetos que recibirán esos mensajes pueden **no existir todavía**, NDD los implementa como **objetos ficticios** a partir **solo de la interfaz requerida**. En resumen: **UTDD se basa en la interfaz provista** por el objeto probado; **NDD necesita además la interfaz requerida** a sus vecinos (y su comportamiento), y para eso usa ***mock objects*** (sus creadores desarrollaron la herramienta **jMock**).

```mermaid
sequenceDiagram
  title Prueba UTDD tradicional (Figura 5)
  participant T as ClaseTest
  participant R as objetoReceptor: ClaseProbada
  T->>R: establecer estado inicial()
  T->>R: mensaje()
  T->>R: real = getEstado()
  T->>T: assertEqual(esperado, real)
```

```mermaid
sequenceDiagram
  title Prueba NDD (Figura 6)
  participant T as ClaseTest
  participant R as objetoReceptor: ClaseProbada
  participant M1 as objetoFicticio1: InterfazRequerida1
  participant M2 as objetoFicticio2: InterfazRequerida2
  participant F as framework de mocks
  T->>R: establecer estado inicial()
  T->>F: establecer expectativas()
  T->>R: mensaje()
  R->>M1: solicitud()
  F->>M1: comprobar expectativas()
  R->>M2: solicitud2()
  F->>M2: comprobar expectativas()
  opt hay que comprobar estado
    T->>R: real = getEstado()
    T->>T: assertEquals(esperado, real)
  end
```

En el diagrama de clases correspondiente, `ClaseTest` usa `ClaseProbada`, que **requiere** `InterfazRequerida1` e `InterfazRequerida2`; `Mock1` y `Mock2` las implementan y los **genera el framework** de *mocks*.

### 6.3 Procedimiento NDD

Para cada método a probar:

1. Escribir las **expectativas** que describen los **servicios** que el objeto receptor requiere del resto del sistema.
2. Representar esos servicios como ***mock objects***, mediante sus **interfaces**.
3. Crear el resto del **contexto** para que la prueba corra.
4. Definir las **poscondiciones** necesarias.
5. **Verificar** las expectativas y las poscondiciones.

**Recomendaciones:**

- Crear objetos ficticios **solo para las clases que podamos cambiar**; las utilitarias o ajenas se usan como están.
- Crear *mocks* a partir de **interfaces, no de clases**: interesa la **comunicación**, no el estado ni la implementación.
- Crear objetos ficticios **solo para los vecinos inmediatos** del receptor.
- **No imponer un orden** de invocación si no es necesario: especificar solo lo que se necesita.
- **Evitar los métodos de consulta** (no es obligatorio, pero lleva a un diseño basado en el comportamiento).
- **Muchos *mocks* en una misma prueba** indican que el objeto receptor tiene **demasiadas responsabilidades**.

**Ejemplo en JavaScript (Jest).** Requisito: "al confirmar un registro, se debe **enviar un correo de bienvenida** y **registrar** al postulante". `ServicioRegistro` todavía no tiene implementados sus vecinos: solo conocemos las **interfaces requeridas** (`repositorio.guardar` y `notificador.enviarBienvenida`).

```javascript
// servicio-registro.test.js — escrito ANTES de implementar el servicio (NDD)
const { ServicioRegistro } = require('./servicio-registro');

test('confirmar_DatosValidos_GuardaYEnviaBienvenida', () => {
  // 1-2. Expectativas sobre los servicios requeridos, como mocks de sus interfaces
  const repositorio = { guardar: jest.fn().mockReturnValue({ id: 42 }) };
  const notificador = { enviarBienvenida: jest.fn() };
  // 3. Contexto
  const servicio = new ServicioRegistro(repositorio, notificador);

  // Act
  const resultado = servicio.confirmar({ email: 'ana@ejemplo.com', password: 'segura2026' });

  // 4-5. Verificar expectativas (mensajes salientes) y poscondiciones
  expect(repositorio.guardar).toHaveBeenCalledWith(
    expect.objectContaining({ email: 'ana@ejemplo.com' }),
  );
  expect(notificador.enviarBienvenida).toHaveBeenCalledWith('ana@ejemplo.com');
  expect(resultado).toEqual({ ok: true, id: 42 });
});
```

```javascript
// servicio-registro.js — implementación que surge de la prueba
class ServicioRegistro {
  constructor(repositorio, notificador) {
    this.repositorio = repositorio;
    this.notificador = notificador;
  }
  confirmar({ email, password }) {
    const { id } = this.repositorio.guardar({ email, password });
    this.notificador.enviarBienvenida(email);
    return { ok: true, id };
  }
}
module.exports = { ServicioRegistro };
```

La prueba **diseñó** dos interfaces angostas (`guardar` y `enviarBienvenida`) antes de que existieran sus implementaciones.

> 📌 En la industria, NDD es conocido como el estilo **"de Londres"** o ***mockist*** de TDD (por el libro de Freeman y Pryce, *Growing Object-Oriented Software, Guided by Tests*, 2009), en contraste con el estilo **"clásico"** o **"de Chicago"**, que verifica estado y usa dobles solo cuando es imprescindible. La mayoría de los equipos combina ambos.

### 6.4 Pros y contras

**A favor:**

- Al trabajar sobre **protocolos** definidos en la forma restringida que necesita cada funcionalidad, se llega a **interfaces angostas** y a conceptos **abstractos** a nivel de interfaz; se cumple el principio de **programar contra interfaces**.
- El código de prueba queda **menos acoplado** a implementaciones particulares, lo que también baja el acoplamiento de la aplicación.
- Promueve el **ocultamiento de la implementación**: impone un protocolo, pero no dice cómo implementarlo.
- Permite definir objetos y pruebas no solo por los cambios de estado, sino por los **mensajes salientes**.

**En contra:**

- Es **sensible a las refactorizaciones de los colaboradores**: si los frameworks de *mocks* buscan métodos por nombre (por reflexión), al renombrar un método las pruebas dejan de funcionar. Y refactorizar es **tanto o más necesario** que en UTDD, para evitar duplicación cuando distintas cadenas de objetos ficticios llegan a los mismos objetos concretos.
- Usado por gente **inexperta**, puede **empeorar** el acoplamiento y la ubicación de responsabilidades.
- Es **costoso** crear *mocks* realistas para todas las interfaces posibles.

**Conclusión:** no hay que exagerar. El comportamiento suele evidenciarse enviando mensajes, pero muchas veces un mensaje solo busca **cambiar un estado u obtener un valor**: en esos casos, el **UTDD tradicional** alcanza.

📚 *IFTS S8*

---

## 7. Pruebas de interacción: TDD y la interfaz de usuario

### 7.1 El dilema

Todas las prácticas anteriores (TDD, ATDD, BDD, STDD, NDD) se pensaron para especificar, diseñar y probar el **comportamiento del dominio**, no para automatizar pruebas de **interfaz de usuario** (de interacción). Rick Mugridge y Ward Cunningham insisten en que **no conviene** automatizar sobre la interfaz porque **cambia mucho** y las pruebas se desactualizan; North, Adzic, Freeman y Pryce enfatizan **separar el qué del cómo**: el cómo es menos relevante y más cambiante, y se discute al implementar. Además, las pruebas de interfaz son **lentas** (contra las "barreras tecnológicas" a la agilidad que planteaba Beck), y hay cosas que **solo un humano** evalúa bien: la ubicación de los botones, los colores, la consistencia general. Cada cambio de interfaz requiere al menos un recorrido.

**Pero** esto deja de lado algo fundamental: el **valor para el negocio**, que se logra mediante el comportamiento, **se exhibe y se materializa** en la enorme mayoría de los casos **a través de la interfaz**. Los usuarios consideran que la aplicación les sirve cuando la ven funcionando en su interfaz. Si cada iteración debe terminar con un entregable potencial, solo debería considerarse **terminada** si incluye la interfaz con su **interacción y navegación probadas**. **No se puede dejar sin probar la interfaz de usuario.**

Hace décadas que existen herramientas de automatización de interfaz (fue el **primer campo** de automatización de pruebas), casi todas basadas en **grabar** una prueba manual y reproducirla (para verificar correcciones o hacer regresión). El conflicto con TDD es **filosófico**: construir algo para **luego grabar** su ejecución no se lleva bien con *Test-First*. Hubo intentos de construir pruebas a partir de **maquetas** de interfaz y de **modelos**.

### 7.2 La falta de una visión integral

Para que TDD sea completo, faltaría **integrar** las pruebas de interacción con las de comportamiento del modelo de negocio. Al separar el **modelo de dominio** de la **interfaz** (lo habitual), también se separan las pruebas: el modelo se somete a pruebas automáticas de aceptación, y las de interacción quedan sin relación con él.

Pero la interfaz **también tiene comportamiento**, a veces complejo, y puede **modelarse con objetos**. Por eso hubo intentos de usar BDD para desarrollar interfaces web; el más destacado es el patrón **Page Object** (ver [Selenium WebDriver](19-selenium-webdriver.md) y [Cypress](20-cypress.md)). Aun sin integración total, probar ambos por separado es un gran avance: probar la interfaz **sabiendo que el comportamiento ya fue probado** da tranquilidad y menos sorpresas.

### 7.3 Limitaciones de las pruebas de interacción: la prueba frágil

Las pruebas de interacción automatizadas tienen tan mala fama que el problema tiene nombre: **"el problema de la prueba frágil"**. Las generadas por **grabación** son sensibles a:

| Sensibilidad | Qué la rompe |
|---|---|
| **Al comportamiento** | Los cambios de comportamiento provocan cambios importantes en la interfaz |
| **A la interfaz** | Aun cambios pequeños en la interfaz hacen que dejen de correr |
| **A los datos** | Si cambian los datos, cambian los resultados: hay que generar datos especiales para probar |
| **Al contexto** | Cambios en dispositivos o sistemas externos a la aplicación |

Esta fragilidad, más la **lentitud**, son las principales quejas. **Cuidados al automatizar:**

- No probar **juntas** (ni en el mismo juego de pruebas) la lógica de negocio y la de interacción.
- Evitar automatizarlas si la lógica de negocio es **muy cambiante**.
- Como son más frágiles, hay que **regenerarlas** cada tanto (su "esperanza de vida" es menor que la de las pruebas BDD o STDD, aunque similar a las de NDD).

📚 *IFTS S8*

> 🔄 **Actualización — la automatización de interfaz en 2026.** El diagnóstico del material sigue siendo correcto (las pruebas de interfaz son las más lentas y frágiles, y por eso están en la **punta de la pirámide**), pero varias causas de fragilidad se mitigaron:
> - Casi nadie automatiza por **grabación** pura: se **escribe código** con patrones como **Page Object** y **localizadores estables** (`data-testid`, roles de accesibilidad) en lugar de rutas XPath que se rompen con cualquier cambio.
> - Herramientas como **Cypress** y **Playwright** incorporan **espera automática** (*auto-wait*) y reintentos, que eliminan buena parte de las fallas intermitentes por sincronización (ver [Fundamentos de automatización](16-fundamentos-automatizacion.md), [Cypress](20-cypress.md), [Comparativa de herramientas](20b-comparativa-selenium-cypress-playwright.md)).
> - Los datos se controlan con **API** o *fixtures* antes de cada prueba, reduciendo la sensibilidad a los datos.
> - Los **grabadores modernos** (Playwright *codegen*, Cypress Studio, Selenium IDE) se usan para generar un **borrador** de código que luego se refactoriza, no como producto final.
> - Así, hoy es habitual escribir el escenario Gherkin **antes** de que exista la pantalla y automatizarlo apenas existe, acercando la interfaz al ciclo *Test-First*.

---

## 8. Limitaciones de TDD y prácticas afines

Como toda práctica, TDD tiene límites. Situaciones en que **no es buena idea** (o hay que adaptarlo):

1. **Mantenimiento evolutivo** de software ya construido **sin TDD**: sin pruebas de regresión automatizadas previas, cuesta ver las ventajas en refactorizaciones y cambios. TDD se pensó para construir aplicaciones **desde cero**.
2. **Diseño y prueba de interfaces de usuario**: no es imposible, pero es dudoso que sea mejor opción que otras prácticas.
3. **Operaciones contra bases de datos**: técnicamente sencillo, pero consume mucho tiempo de ejecución y exige mucho código de inicialización e infraestructura de pruebas.
4. **Infraestructura de servicios web**: probar la funcionalidad es fácil, pero hay aspectos (variables de entorno, identificación de clientes por IP u otro identificador de red, permisos) que no lo son y también deberían probarse.
5. **Proyectos grandes o complejos** que necesitan un **diseño previo**, aunque sea a nivel macro: TDD suele asociarse a evitar el diseño completo por adelantado. **Abandonar el dogmatismo extremo** es buen remedio.
6. Hay **muchas más herramientas para UTDD** que para otras formas de TDD. No es una limitación del modelo: mejores herramientas cambiarían la percepción.
7. **Escribir pruebas para absolutamente todo el código** no es buena práctica, aunque haya herramientas que midan cobertura y fomenten el 100%: el costo sería innecesariamente alto. Recordar la máxima de Beck: probar **"aquello que se supone que puede fallar"**.
8. Probar ***getters* y *setters***, o cada rama insignificante, **no es buena idea**.
9. Las pruebas automatizadas pueden generar un **exceso de confianza**: las **escriben humanos** y pueden tener errores. Revisar las pruebas de aceptación con clientes y usuarios las hace menos propensas a errores.

📚 *IFTS S8*

> 🔄 **Actualización de algunos límites:**
> - **Bases de datos y servicios:** con **contenedores** (por ejemplo, la biblioteca **Testcontainers**, disponible para Java, .NET, Node.js, Python y Go) hoy es práctico levantar una base de datos **real y descartable** por cada ejecución de pruebas, en segundos. Las pruebas de integración con base de datos ya no son tan costosas como cuando se escribió el material.
> - **Código heredado:** la técnica habitual es escribir primero **pruebas de caracterización** (que capturan el comportamiento **actual**, sea correcto o no) antes de modificar, como propone Michael Feathers en *Working Effectively with Legacy Code*. Así se gana la "red" que permite aplicar TDD a partir de ese punto.
> - **El 100% de cobertura** no garantiza ausencia de defectos (principio 1) ni que las pruebas tengan buenas aserciones: la **prueba de mutación** (Stryker para JavaScript y .NET, PIT para Java) mide si las pruebas detectan cambios introducidos a propósito en el código.

---

## 9. Mapa comparativo

| Práctica | ¿Qué guía el desarrollo? | ¿Quién escribe las pruebas? | Formato típico | Herramientas (JS / otras) | Responde a... |
|---|---|---|---|---|---|
| **TDD / UTDD** | Pruebas **unitarias** escritas antes del código | Desarrolladores | Código (xUnit) | Jest, Vitest, `node:test` / NUnit, JUnit, pytest | ¿Construimos **bien** el código? (diseño de clases) |
| **ATDD** | Pruebas de **aceptación** acordadas con el cliente | Cliente + equipo | Tablas, escenarios | Cucumber, FitNesse, Robot Framework | ¿Construimos **lo que se pidió**? |
| **BDD** | **Comportamiento** expresado en lenguaje del negocio | Equipo completo ("tres amigos") | *Given–When–Then* (Gherkin) | Cucumber.js, playwright-bdd / Reqnroll, behave | ¿El sistema **se comporta** como el negocio espera? |
| **STDD** (especificación con ejemplos) | **Ejemplos** concretos compartidos por todos los roles | Cliente (autor principal) + equipo | Ejemplos en tablas o escenarios | Las de ATDD/BDD | ¿Todos entendemos **lo mismo**? |
| **NDD** (TDD "de Londres") | Los **mensajes** que un objeto necesita enviar a sus vecinos | Desarrolladores | Código con *mocks* | `jest.fn()` / jMock, Mockito, NSubstitute | ¿Qué **necesita** este objeto de los demás? |

---

## 10. Ejercicio práctico: especificación BDD de una característica

> 📌 **Ejercicio de práctica (ampliación).** El encuadre de la Semana 8 menciona un caso de estudio para "el TP1", que no forma parte de las fuentes. (Los trabajos prácticos que sí aportó la cátedra están resueltos en [Caja negra](07-tecnicas-caja-negra.md), sección 11 —login y catálogo de películas— y en [Pruebas unitarias](17-pruebas-unitarias-y-dobles.md), sección 12 —gestión de productos con pruebas unitarias—; la numeración de los TP puede variar entre cursadas.) Este ejercicio aplica el objetivo "escribir especificaciones BDD para una característica, incluyendo escenarios y pruebas automatizadas" al caso de la **empresa potabilizadora de agua** usado en la cursada (ver [Requisitos e historias](06-requisitos-e-historias-de-usuario.md) y [Caja negra](07-tecnicas-caja-negra.md)).

**Enunciado:** la empresa calcula el **cargo por consumo** de agua de cada cliente residencial según los metros cúbicos (m³) consumidos en el mes. Reglas (simplificadas para el ejercicio):

- De **0 a 10 m³**: cargo fijo de **$5.000**.
- De **11 a 30 m³**: $5.000 + **$600 por cada m³ por encima de 10**.
- **Más de 30 m³**: lo anterior hasta 30, + **$900 por cada m³ por encima de 30**.
- Un consumo **negativo** es inválido y debe informarse el error "Consumo inválido".

Tareas:

1. Escribir la característica en **Gherkin** (en español), con un **esquema de escenario** que cubra las particiones y los valores frontera, y un escenario para el caso inválido.
2. Escribir las **definiciones de pasos** en Cucumber.js.
3. Implementar la función con **TDD** hasta que todos los escenarios pasen.

### Resolución modelo

**Análisis previo (particiones y fronteras):** particiones válidas `[0–10]`, `[11–30]`, `[31–∞)`; inválida `(–∞, –1]`. Fronteras: –1, 0, 10, 11, 30, 31. Cálculo de los esperados:

| m³ | Cálculo | Cargo |
|---|---|---|
| 0 | fijo | $5.000 |
| 10 | fijo | $5.000 |
| 11 | 5.000 + 1 × 600 | $5.600 |
| 30 | 5.000 + 20 × 600 | $17.000 |
| 31 | 17.000 + 1 × 900 | $17.900 |
| 45 | 17.000 + 15 × 900 | $30.500 |
| –1 | inválido | error |

**1. `features/consumo-agua.feature`**

```gherkin
# language: es
Característica: Cálculo del cargo por consumo de agua residencial
  Como empresa potabilizadora
  Quiero calcular el cargo mensual según los metros cúbicos consumidos
  Para facturar a cada cliente de acuerdo con su tramo de consumo

  Regla: El cargo depende del tramo de consumo

    Esquema del escenario: Cargo según el tramo (particiones y fronteras)
      Dado un cliente residencial
      Cuando registra un consumo de <m3> m³ en el mes
      Entonces el cargo por consumo es de $<cargo>

      Ejemplos: Tramo fijo (0 a 10 m³)
        | m3 | cargo |
        | 0  | 5000  |
        | 10 | 5000  |

      Ejemplos: Segundo tramo (11 a 30 m³)
        | m3 | cargo |
        | 11 | 5600  |
        | 30 | 17000 |

      Ejemplos: Tercer tramo (más de 30 m³)
        | m3 | cargo |
        | 31 | 17900 |
        | 45 | 30500 |

  Regla: Un consumo negativo es inválido

    Escenario: Consumo negativo
      Dado un cliente residencial
      Cuando registra un consumo de -1 m³ en el mes
      Entonces se informa el error "Consumo inválido"
```

> La palabra clave `Regla:` (Gherkin 6+) agrupa escenarios por **regla de negocio**, igual que las tarjetas azules del *Example Mapping*. Cada tabla `Ejemplos:` documenta **qué partición** cubre.

**2. `features/step_definitions/consumo.steps.js`**

```javascript
const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('node:assert/strict');
const { calcularCargo } = require('../../src/consumo');

Given('un cliente residencial', function () {
  this.tipo = 'residencial';
});

When('registra un consumo de {int} m³ en el mes', function (m3) {
  try {
    this.cargo = calcularCargo(m3);
    this.error = null;
  } catch (e) {
    this.error = e.message;
  }
});

Then('el cargo por consumo es de ${int}', function (cargo) {
  assert.equal(this.error, null);
  assert.equal(this.cargo, cargo);
});

Then('se informa el error {string}', function (mensaje) {
  assert.equal(this.error, mensaje);
});
```

> En las expresiones de Cucumber, `{int}` captura un entero (incluso negativo) y el `$` es un carácter literal.

**3. Implementación guiada por TDD (`src/consumo.js`)** — resultado final después de los ciclos rojo–verde–refactorizar (primero el tramo fijo, luego el segundo, luego el tercero, luego el inválido):

```javascript
const CARGO_FIJO = 5000;
const LIMITE_TRAMO_1 = 10;
const LIMITE_TRAMO_2 = 30;
const PRECIO_TRAMO_2 = 600;
const PRECIO_TRAMO_3 = 900;

function calcularCargo(m3) {
  if (!Number.isInteger(m3) || m3 < 0) {
    throw new Error('Consumo inválido');
  }
  const enTramo2 = Math.min(Math.max(m3 - LIMITE_TRAMO_1, 0), LIMITE_TRAMO_2 - LIMITE_TRAMO_1);
  const enTramo3 = Math.max(m3 - LIMITE_TRAMO_2, 0);
  return CARGO_FIJO + enTramo2 * PRECIO_TRAMO_2 + enTramo3 * PRECIO_TRAMO_3;
}
module.exports = { calcularCargo };
```

Resultado esperado al ejecutar `npx cucumber-js`: **7 escenarios (7 pasaron)**, 21 pasos. **Preguntas para los "tres amigos"** que surgieron al escribir los ejemplos: ¿los consumos pueden tener decimales (por ejemplo, 10,5 m³)? ¿Hay un tope máximo razonable de consumo a partir del cual se sospecha un error de lectura del medidor? Cada respuesta se convertiría en una nueva regla con sus ejemplos.

---

## 11. Preguntas para reflexionar (con respuestas sugeridas)

**1. ¿Por qué se dice que TDD es una práctica de diseño y no de prueba?**

> Porque el código **se deriva** de las pruebas escritas antes: al escribir la prueba se decide la **interfaz** (cómo se llama, qué recibe, qué devuelve), y la dificultad para escribirla revela **problemas de diseño** (acoplamiento, demasiadas responsabilidades). Las pruebas de regresión que quedan son un **efecto lateral** valioso, no el objetivo principal.

**2. ¿Cuál es la diferencia esencial entre UTDD y ATDD/BDD?**

> UTDD asegura que **construimos bien** las clases (diseño, verificación); ATDD y BDD aseguran que **construimos el sistema correcto** (requisitos, validación), con la participación del cliente y en su lenguaje.

**3. Si tuvieras que convencer a un PO de participar en la escritura de escenarios BDD, ¿qué argumentos usarías?**

> Que los escenarios son **sus requisitos**, escritos en **su lenguaje** y con **ejemplos concretos**, más fáciles de validar que una especificación en prosa; que eliminan malentendidos **antes** de programar (más barato que corregir después); que le dan **visibilidad**: la historia está terminada cuando todos sus escenarios pasan; y que evitan el *gold-plating*.

**4. ¿Cuándo NO conviene usar *mocks* (NDD) y sí verificar estado (UTDD clásico)?**

> Cuando el mensaje solo busca **obtener un valor o cambiar un estado** observable: verificar el resultado es más simple y menos frágil ante refactorizaciones. Los *mocks* convienen cuando el resultado **es** la interacción (enviar un correo, registrar en un servicio externo).

---

## 12. Resumen

- **TDD** (Beck y Cunningham, XP): **automatización + *Test-First* + refactorización**. Ciclo **rojo → verde → refactorizar**. Es práctica de **diseño**; las pruebas de regresión son un efecto lateral.
- **UTDD:** TDD reducido a pruebas unitarias con frameworks **xUnit**. Ventaja: documentación y diseño de clases. Riesgo: perder la visión de conjunto, no cubrir interfaz ni negocio.
- **ATDD:** pruebas de **aceptación** escritas con el cliente **antes** del código; cada una dispara ciclos de UTDD. Evita *gold-plating* y define "terminado".
- **BDD** (North): **comportamiento** en lenguaje del negocio, **Given–When–Then** (Gherkin), herramientas como **Cucumber**. "UTDD diseña bien las clases; ATDD/BDD construyen el sistema correcto".
- **STDD** (especificación con ejemplos): los **mismos ejemplos** sirven a todos los roles; el cliente es autor principal; talleres por iteración. No todo se puede expresar con ejemplos (azar, rendimiento, usabilidad).
- **NDD** (Freeman y Pryce): el comportamiento también se define por los **mensajes salientes**; se usan ***mocks*** de las **interfaces requeridas**; respeta la **Ley de Deméter**.
- Las pruebas de **interfaz** son las más **frágiles** (comportamiento, interfaz, datos, contexto), pero no se puede dejar de probarla; hoy se mitigan con **Page Object**, localizadores estables y espera automática.
- **Límites de TDD:** código heredado, interfaz, bases de datos, servicios web, proyectos que requieren diseño previo; no perseguir el 100% de cobertura; las pruebas también pueden tener errores.

---

📚 **Fuentes de este archivo:** IFTS 29 — Semana 8 (completa: introducción y ventajas de TDD, UTDD y frameworks, ciclo parcial UTDD, primeros intentos de integración y dobles, pruebas de cliente de XP, ATDD, BDD y sus críticas, BDD vs. ATDD, STDD y sus aspectos metodológicos, limitaciones y formatos, NDD, procedimiento y pros/contras, pruebas de interacción, limitaciones de TDD) · Programa de estudio CTFL v4.0, sección 2.1.3 · Beck, K. (2002). *Test-Driven Development: By Example* · North, D. (2006). *Introducing BDD* · Adzic, G. (2011). *Specification by Example* · Freeman, S. y Pryce, N. (2009). *Growing Object-Oriented Software, Guided by Tests* · Feathers, M. (2004). *Working Effectively with Legacy Code* · [Documentación de Cucumber (Gherkin y Cucumber.js)](https://cucumber.io/docs/gherkin/reference/) · [Reqnroll](https://reqnroll.net/)
