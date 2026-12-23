# Cypress

> **Capítulo CTFL:** ⚠️ las herramientas concretas no forman parte del CTFL; el marco general está en el capítulo 6 (ver [Fundamentos de automatización](16-fundamentos-automatizacion.md)).
> **Fuentes:** IFTS 29 Semana 13 ("Características de la herramienta Cypress", completa; basada en la documentación oficial de Cypress 10) · [Documentación de Cypress](https://docs.cypress.io)
> **Convenciones:** ver [Índice y guía](00-indice-y-guia.md). 📌 = ampliación · 🔄 = actualización · ⚠️ = fuera del CTFL

> **Sobre el código.** Cypress se escribe **en JavaScript** (o TypeScript), así que aquí el código del material ya está en el lenguaje principal de esta base: se transcribió de las imágenes del PDF con los comentarios traducidos al español. Las imágenes del material muestran **Cypress 10**; las diferencias con la versión actual (**Cypress 16**, septiembre de 2026) se marcan con 🔄.

---

## Objetivos de aprendizaje de esta unidad

> El archivo de objetivos de la cursada **no trae objetivos para la Semana 13** (los campos "Contenidos" y "Objetivos" están vacíos). Estos objetivos se **redactaron a partir del contenido** del material, con el mismo estilo que las semanas anteriores:

- Explicar las diferencias de **arquitectura** entre Cypress y Selenium, y sus consecuencias (acceso nativo, control de la red, resistencia a la intermitencia, depuración).
- Reconocer los **tipos de prueba** que soporta Cypress: de punta a punta, de componente y de API.
- **Instalar** Cypress, abrirlo y configurarlo mediante el *Launchpad* y el archivo de configuración (`baseUrl`).
- Usar los **conceptos clave**: consultas (`cy.get`, `cy.contains`), reintentos y *timeouts*, cadena de comandos y *subjects*, asincronía y cola de comandos, alias.
- Escribir **aserciones** implícitas (`.should`, `.and`) y explícitas (`expect`), y reconocer las **aserciones predeterminadas**.
- Escribir y ejecutar una **prueba de punta a punta** real, siguiendo el patrón preparar–actuar–verificar.
- Aplicar **estrategias de prueba**: siembra de datos, *stubbing* de respuestas del servidor, comandos personalizados e inicio de sesión con `cy.session()`.

---

## 1. Introducción: ¿qué es Cypress?

**Cypress** es una herramienta de prueba **integral basada en JavaScript**, diseñada para la automatización moderna de pruebas web. Opera **directamente en el navegador**, manipulando el DOM, y permite a desarrolladores de *front-end* y a ingenieros de QA escribir pruebas web automatizadas **eliminando muchos puntos débiles** de las herramientas tradicionales.

📚 *IFTS S13*

---

## 2. Diferencias con Selenium

### 2.1 Arquitectura

La mayoría de las herramientas (como Selenium) corren **fuera del navegador** y le envían **comandos remotos por la red** (el protocolo WebDriver). Cypress, en cambio, **se ejecuta en el mismo ciclo de ejecución que la aplicación**.

```mermaid
flowchart LR
  subgraph SEL [Selenium]
    T1["Script de prueba<br/>Node, C#, Java..."] -- "HTTP / protocolo WebDriver" --> D1["Driver del navegador"] --> B1["Navegador con la app"]
  end
  subgraph CY [Cypress]
    N["Proceso Node.js<br/>servidor de Cypress"]
    subgraph B2 [Navegador]
      T2["Código de prueba"] <--> A2["App bajo prueba"]
    end
    N <-- "sincronización constante<br/>y proxy de red" --> B2
  end
```

- Detrás de Cypress hay un **proceso de servidor Node.js**. Cypress (en el navegador) y Node se comunican, sincronizan y realizan tareas el uno para el otro **constantemente**. Tener acceso a ambas partes permite **responder en tiempo real** a los eventos de la aplicación y, a la vez, hacer **fuera del navegador** tareas que requieren más privilegios.
- Cypress también opera en la **capa de red**: **lee y altera el tráfico** al vuelo. Así puede modificar todo lo que entra y sale del navegador, e incluso cambiar código que interferiría con la automatización. Como controla todo el proceso de punta a punta, **entiende lo que pasa dentro y fuera** del navegador y da resultados consistentes.
- Como está instalado **localmente**, aprovecha el **sistema operativo**: capturas de pantalla, **videos**, operaciones con el sistema de archivos y de red.

**En resumen:** la arquitectura es una de las principales ventajas de Cypress: le da **más control, rendimiento y fiabilidad** que las herramientas tradicionales.

### 2.2 Acceso nativo

Como corre **dentro** de la aplicación, tiene **acceso nativo a cada objeto**: la `window`, el `document`, un elemento del DOM, una instancia de la aplicación, una función, un temporizador, un *service worker*... **No hay serialización** de objetos ni protocolo de red de por medio: el código de prueba accede a **los mismos objetos** que el código de la aplicación.

### 2.3 Una nueva forma de probar

El máximo control sobre la aplicación, la red y los objetos abre posibilidades nuevas. En lugar de construir el estado necesario con pasos lentos y costosos, se puede **crear ese estado artificialmente**, como en una prueba unitaria. Por ejemplo:

- **Reemplazar** (*stub*) funciones del navegador o de la aplicación para que se comporten como necesita el caso de prueba.
- **Exponer los almacenes de datos** (como Redux) y modificar el estado de la aplicación desde la prueba.
- Probar **casos extremos**, como vistas vacías, forzando al servidor a enviar respuestas vacías.
- Probar cómo responde la aplicación a **errores del servidor**, cambiando el código de estado a **500**.
- Modificar el DOM directamente, por ejemplo, **mostrar elementos ocultos**.
- Controlar *widgets* complejos de terceros (selecciones múltiples, autocompletado, menús, árboles, calendarios) **llamando a sus métodos** en lugar de lidiar con su interfaz.
- **Evitar que Google Analytics** se cargue durante la prueba.
- Recibir **notificaciones sincrónicas** cuando la aplicación cambia de página o empieza a descargarse.
- **Controlar el tiempo**, adelantándolo o atrasándolo, para que temporizadores y sondeos se disparen sin esperar.
- Agregar **oyentes de eventos** propios; cambiar el comportamiento de la aplicación cuando corre bajo Cypress.
- Controlar mensajes de **WebSocket**, cargar *scripts* de terceros de forma condicional o llamar funciones de la aplicación.

### 2.4 Atajos (*shortcuts*)

- **`cy.session()`** guarda en caché el contexto del navegador: hay que **autenticarse una sola vez** para toda la *suite* y restaurar la sesión entre pruebas, sin visitar el login, escribir usuario y contraseña y esperar redirecciones en cada prueba. Si hace falta, se combina con **`cy.origin()`** (para flujos que pasan por otro dominio, como un proveedor de identidad).
- **`cy.request()`** envía **peticiones HTTP** directamente y, sin embargo, las **sincroniza con el navegador**: las *cookies* se envían y se aplican automáticamente, y las restricciones **CORS** no aplican. Sirve para iniciar sesión **por programa**.

### 2.5 Resistente a la intermitencia (*flake resistant*)

Cypress **conoce todo lo que pasa en la aplicación de forma sincrónica**: se entera cuando la página carga y cuando se descarga; es imposible que "se le pasen" elementos al disparar eventos. Sabe **qué tan rápido se anima** un elemento y **espera a que termine**; espera automáticamente a que los elementos estén **visibles, habilitados y no cubiertos**; cuando la página cambia, **pausa** los comandos hasta que la siguiente cargó; e incluso puede **esperar peticiones de red** específicas.

Como ejecuta la mayoría de los comandos **dentro del navegador**, **no hay demoras de red**. Las **aserciones** le dicen a Cypress cuál debe ser el estado deseado, y Cypress **espera automáticamente** a que la aplicación llegue a él. No hay que preocuparse por esperas ni reintentos manuales, y nunca entrega **elementos obsoletos** (desconectados del DOM).

### 2.6 Depuración

- **Cientos de mensajes de error** personalizados que explican la razón precisa del fallo.
- Una **interfaz rica** que muestra visualmente cada comando, aserción, petición de red, espía, *stub*, carga de página o cambio de URL.
- **Viaje en el tiempo** (*time travel*): Cypress toma **instantáneas** y permite volver al estado de la aplicación en cada comando.
- Las **herramientas de desarrollador** del navegador funcionan durante las pruebas: consola, red, inspector, e incluso `debugger` en el código de la prueba o de la aplicación.

> 📌 **Contrapartida de esta arquitectura** (lo que el material no dice): correr **dentro** del navegador impone límites. Una prueba de Cypress controla **una sola pestaña** (no maneja múltiples pestañas ni ventanas como Selenium, sección 9.4 de [Selenium WebDriver](19-selenium-webdriver.md)); los navegadores soportados son los basados en **Chromium**, **Firefox** y, de forma experimental, **WebKit**; el código de prueba es **solo JavaScript/TypeScript**; y algunas interacciones nativas (por ejemplo, el diálogo de impresión o ciertos eventos de teclado del sistema operativo) no se pueden reproducir. Ver la comparación completa en [Comparativa de herramientas](20b-comparativa-selenium-cypress-playwright.md).

📚 *IFTS S13*

---

## 3. Tipos de pruebas soportados

| Tipo | Qué hace | Ejemplo |
|---|---|---|
| **De punta a punta** (*end-to-end*, E2E) | El uso original de Cypress: **visita la aplicación** en un navegador y actúa por la interfaz **como un usuario real** | Abrir la aplicación de tareas, agregar dos y verificar que se muestren |
| **De componente** | **Monta un componente** de un *framework* compatible (React, Vue, Angular, Svelte) y lo prueba aislado, "como una mini aplicación web" | Montar `<TodoList>` con dos tareas y verificar que muestre dos |
| **De API** | Hace **llamadas HTTP** arbitrarias con `cy.request()` | Ver la sección 9.4 y [APIs y Postman](15-testing-de-apis.md) |

```javascript
// Prueba E2E
it('agrega tareas', () => {
  cy.visit('https://todo.app.com');
  cy.get('[data-testid="new-todo"]')
    .type('escribir código{enter}')
    .type('escribir pruebas{enter}');
  // confirmar que la aplicación muestra dos elementos
  cy.get('[data-testid="todos"]').should('have.length', 2);
});
```

```javascript
// Prueba de componente (React)
import TodoList from './components/TodoList';

it('muestra la cantidad correcta de tareas', () => {
  const todos = [
    { text: 'Comprar leche', id: 1 },
    { text: 'Aprender pruebas de componentes', id: 2 },
  ];
  cy.mount(<TodoList todos={todos} />);
  // el componente empieza a funcionar como una mini aplicación web
  cy.get('[data-testid="todos"]').should('have.length', todos.length);
});
```

📚 *IFTS S13*

---

## 4. Comenzando con Cypress

### 4.1 Instalación

Cypress se instala como **dependencia del proyecto** con un gestor de paquetes:

```bash
npm install cypress --save-dev
# o
yarn add cypress --dev
```

El paquete npm es un **envoltorio del binario** de Cypress (una aplicación de escritorio basada en Electron): la versión del paquete determina la versión del binario descargado. Desde la versión 3.0, el binario se descarga a una **caché global** compartida por todos los proyectos. Para la descarga se respetan las variables de *proxy* del sistema (`http_proxy`, `https_proxy`, `no_proxy`) y, con menor prioridad, las de npm (`npm_config_proxy`, `npm_config_https_proxy`).

> 🔄 Hoy también se puede usar **pnpm** y, desde Cypress 15.17 (junio de 2026), **Bun**. Cypress 16 requiere una versión LTS reciente de Node.js (trae Node 24 incorporado).

### 4.2 Abrir Cypress

Desde la raíz del proyecto:

```bash
npx cypress open                     # con npx (la forma recomendada)
yarn run cypress open                # con yarn
./node_modules/.bin/cypress open     # con la ruta completa
```

> 🔄 El material también menciona el atajo **`$(npm bin)/cypress open`**. **Ya no funciona**: el comando `npm bin` fue **eliminado en npm 9** (2022). Usar `npx cypress open`.

Lo más cómodo es agregar **scripts** al `package.json`:

```json
{
  "scripts": {
    "cy:open": "cypress open",
    "cy:run": "cypress run"
  }
}
```

```bash
npm run cy:open   # abre la interfaz interactiva
npm run cy:run    # ejecuta todo sin interfaz (headless), ideal para CI
```

> 📌 **`cypress open` vs. `cypress run`:** `open` abre la aplicación interactiva para **escribir y depurar** (con recarga automática al guardar); `run` ejecuta las pruebas **sin interfaz** (*headless*), genera capturas de los fallos (y videos, si se activan) y devuelve un código de salida: es lo que se usa en **integración continua**. Opciones útiles: `--browser firefox`, `--spec "cypress/e2e/login.cy.js"`.

### 4.3 El *Launchpad*

Al abrir Cypress por primera vez, el ***Launchpad*** (lanzador) guía las decisiones y la configuración inicial:

1. **Elegir el tipo de prueba:** E2E o de componente (los ejemplos siguientes usan **E2E**).
2. **Configuración rápida:** el Launchpad genera los **archivos de configuración** adecuados y lista los cambios para revisarlos (`cypress.config.js`, `cypress/support/e2e.js`, `cypress/support/commands.js`, `cypress/fixtures/example.json`).
3. **Elegir el navegador:** muestra los navegadores compatibles encontrados en el sistema (más **Electron**, que viene incluido).
4. Se abre la lista de ***specs*** (archivos de prueba) para empezar.

```text
proyecto/
├── cypress.config.js        ← configuración (baseUrl, timeouts, etc.)
└── cypress/
    ├── e2e/                 ← pruebas de punta a punta: *.cy.js
    ├── fixtures/            ← datos de prueba (JSON) para stubs
    └── support/
        ├── commands.js      ← comandos personalizados (cy.login)
        └── e2e.js           ← código que corre antes de cada spec
```

> 🔄 Antes de Cypress 10, la configuración estaba en `cypress.json` y las pruebas en `cypress/integration/`. Muchos tutoriales viejos usan esa estructura.

📚 *IFTS S13*

---

## 5. Conceptos clave de Cypress

### 5.1 Cypress puede ser simple

Simplicidad es **hacer más con menos tipeo**:

```javascript
describe('Post Resource', () => {
  it('Crear una publicación nueva', () => {
    cy.visit('/posts/new'); // 1. (o cy.mount(<PostBuilder />) en una prueba de componente)

    cy.get("input.post-title") // 2.
      .type('My First Post'); // 3.

    cy.get("input.post-body") // 4.
      .type('Hello, world!'); // 5.

    cy.contains('Submit') // 6.
      .click(); // 7.

    cy.get('h1') // 8.
      .should('contain', 'My First Post');
  });
});
```

Se lee casi en lenguaje natural:

1. Visitar la página `/posts/new` (o montar el componente `PostBuilder`).
2. Encontrar el `<input>` con la clase `post-title`.
3. Escribirle "My First Post".
4. Encontrar el `<input>` con la clase `post-body`.
5. Escribirle "Hello, world!".
6. Encontrar el elemento que contiene el texto `Submit`.
7. Hacerle clic.
8. Encontrar la etiqueta `h1` y asegurarse de que contenga "My First Post".

Es una prueba sencilla, pero **cubre mucho código**, tanto en el cliente como en el servidor.

### 5.2 Consultar elementos: Cypress es como jQuery...

En jQuery se consulta un elemento con `$('.my-selector')`; en Cypress, con **`cy.get('.my-selector')`**. De hecho, Cypress **incluye jQuery** y expone muchos de sus métodos para recorrer el DOM:

```javascript
// Cada consulta de Cypress equivale a su par de jQuery
cy.get('#main-content').find('.article').children('img[src^="/static"]').first();
```

**Concepto clave:** Cypress aprovecha el motor de selección de jQuery para que las pruebas sean **familiares y legibles**.

### 5.3 ...pero Cypress no es como jQuery

**Acceder** a los elementos que devuelve la consulta funciona **distinto**:

```javascript
// Esto está bien: jQuery devuelve el elemento de forma sincrónica.
const $jqElement = $('.element');

// ¡Esto no funciona! Cypress no devuelve el elemento de forma sincrónica.
const $cyElement = cy.get('.element');
```

**¿Qué pasa cuando jQuery no encuentra el elemento?** Devuelve una **colección vacía**: hay un objeto, pero sin el elemento buscado. Entonces empezamos a agregar verificaciones condicionales y reintentos manuales:

```javascript
// $() devuelve inmediatamente una colección vacía.
const $myElement = $('.element').first();

// Lleva a verificaciones condicionales feas
// y, peor, ¡a pruebas intermitentes!
if ($myElement.length) {
  doSomething($myElement);
}
```

**¿Qué pasa cuando Cypress no lo encuentra?** **Reintenta la consulta automáticamente** hasta que:

```javascript
// 1. ...encuentra el elemento:
cy
  // cy.get() busca '#element' y repite la consulta hasta que...
  .get('#element')
  // ...¡lo encuentra! Ahora se puede trabajar con él usando .then
  .then(($myElement) => {
    doSomething($myElement);
  });

// 2. ...o se alcanza el timeout:
cy
  // cy.get() busca '#element-does-not-exist' y repite la consulta hasta que...
  // ...no lo encuentra antes del timeout.
  // Cypress se detiene y la prueba falla.
  .get('#element-does-not-exist')
  // ...este código nunca se ejecuta...
  .then(($myElement) => {
    doSomething($myElement);
  });
```

Esto hace a Cypress **robusto** frente a decenas de problemas comunes por los que una consulta podría fallar: el DOM **todavía no cargó**, el *framework* no terminó de arrancar, una **petición XHR** no respondió, una **animación** no terminó... Antes había que escribir código para cada caso: una mezcla de esperas arbitrarias, reintentos condicionales y verificaciones de nulos. Con los reintentos incorporados y los *timeouts* configurables, Cypress evita todo eso.

**Concepto clave:** Cypress envuelve todas las consultas al DOM con una **lógica robusta de reintento y *timeout***. Se cambia un detalle en la forma de obtener elementos por una **gran mejora de estabilidad**.

- Para trabajar **directamente** con el elemento, se usa **`.then()`** con una función que lo recibe como primer argumento.
- Para **saltear** reintentos y *timeouts* y hacer trabajo sincrónico tradicional, existe **`Cypress.$`** (jQuery directo).

### 5.4 Consultar por el contenido del texto

Una forma **más humana** de encontrar cosas es por lo que el usuario **ve**. Para eso está **`cy.contains()`**:

```javascript
// Encontrar un elemento en el documento que contenga el texto 'New Post'
cy.contains('New Post');

// Encontrar un elemento dentro de '.main' que contenga el texto 'New Post'
cy.get('.main').contains('New Post');
```

Es útil para escribir pruebas desde la perspectiva del usuario: sabe que quiere tocar el botón "Enviar", no que tiene `type="submit"` ni la clase `my-submit-button`.

> 📌 En Cypress también es una buena práctica usar **atributos dedicados a pruebas** (`data-cy`, `data-testid`): `cy.get('[data-cy="btn-registrar"]')`. La guía oficial de buenas prácticas de Cypress los recomienda por encima de clases, IDs y textos.

### 5.5 Cuando faltan elementos: *timeouts*

Cypress anticipa la naturaleza **asíncrona** de las aplicaciones web y **no falla** la primera vez que no encuentra un elemento: le da a la aplicación una **ventana de tiempo** para terminar lo que esté haciendo. Ese es el ***timeout***; el **predeterminado es de 4 segundos** y la mayoría de los comandos permiten cambiarlo:

```javascript
// Darle a este elemento 10 segundos para aparecer
cy.get('.my-slow-selector', { timeout: 10000 });
```

También se puede cambiar **globalmente** con la opción de configuración **`defaultCommandTimeout`**.

**Concepto clave:** para acompañar el comportamiento de las aplicaciones web, Cypress es asíncrono y usa *timeouts* para saber cuándo dejar de esperar. Se configuran globalmente o por comando.

**Tiempos de espera y rendimiento:** hay una **compensación**. Los comandos **avanzan apenas se cumple** lo esperado, así que las pruebas que funcionan corren tan rápido como la aplicación lo permite. Pero una prueba que falla por *timeout* **consume todo el período**, por diseño. Por eso, aunque convenga aumentar el *timeout* para partes específicas lentas, **no** hay que hacerlo "más largo, por las dudas".

### 5.6 Cadena de comandos e interacción con elementos

Cypress gestiona una **cadena de promesas** por nosotros: cada comando le entrega un **sujeto** (*subject*) al siguiente, hasta que la cadena termina o hay un error. No hace falta usar promesas directamente, pero entenderlo ayuda.

```javascript
cy.get('textarea.post-body').type('This is an excellent post.');
```

`.type()` está **encadenado** a `cy.get()`: escribe en el sujeto que produjo la consulta (un elemento del DOM).

**Comandos de acción:**

| Comando | Acción |
|---|---|
| `.click()` · `.dblclick()` · `.rightclick()` | Clic, doble clic, clic derecho |
| `.type('texto')` | Escribir (admite teclas especiales: `{enter}`, `{backspace}`, `{selectall}`) |
| `.clear()` | Borrar el valor de un campo o área de texto |
| `.check()` · `.uncheck()` | Marcar / desmarcar casillas o botones de opción |
| `.select('opción')` | Elegir una `<option>` de un `<select>` |
| `.focus()` · `.blur()` | Dar o quitar el foco |
| 📌 `.selectFile('ruta')` | Subir un archivo (Cypress 9.3+) |
| 📌 `.trigger('mouseover')` · `.scrollIntoView()` | Disparar eventos; desplazar hasta el elemento |

**Garantías antes de actuar:** por ejemplo, antes de `.click()`, Cypress se asegura de que se pueda interactuar con el elemento **como lo haría un usuario real**, esperando a que esté en un estado **"accionable"**:

- **no oculto**;
- **no cubierto** por otro elemento;
- **no deshabilitado**;
- **no animándose**.

Esto evita fallos al interactuar. Generalmente se puede anular con la opción **`{ force: true }`** (con cuidado: igual que el clic por JavaScript en Selenium, puede **ocultar un defecto real**, como un botón tapado por un banner).

**Concepto clave:** Cypress ofrece un algoritmo **simple pero poderoso** para interactuar con elementos.

### 5.7 Aserciones sobre elementos

Las aserciones describen el **estado deseado**: que un elemento sea visible, tenga un atributo, una clase CSS o un estado. Cypress **espera automáticamente** hasta que se cumplan, o falla la prueba:

```javascript
cy.get(':checkbox').should('be.disabled');
cy.get('form').should('have.class', 'form-horizontal');
cy.get('input').should('not.have.value', 'US');
```

En todos los casos, Cypress **espera** a que pase la aserción: no hay que saber en qué momento exacto el elemento llega a ese estado.

### 5.8 Gestión del sujeto (*subject management*)

Una cadena nueva **siempre empieza con `cy.[comando]`**, y lo que produce cada comando determina qué otros se pueden encadenar.

**Todos los comandos producen un valor:**

- `cy.clearCookies()` produce `null`: se puede encadenar con comandos que **no esperen** un sujeto.
- `cy.contains()` produce un **elemento** del DOM: se le puede encadenar `.click()` o incluso otro `.contains()`.
- `.click()` produce **el mismo sujeto** que recibió.

**Algunos comandos requieren un sujeto previo:**

- `.click()` requiere un **elemento** del comando anterior.
- `.its()` requiere un sujeto **de cualquier tipo**.
- `cy.contains()` cambia según el sujeto: encadenado directamente de `cy` (o tras un comando que produjo `null`), busca en **todo el documento**; si el sujeto es un elemento, busca **solo dentro** de él.
- `cy.clearCookies()` no requiere sujeto previo.

```javascript
cy.clearCookies() // Sin sujeto previo; produce null
  .visit('/')      // ¡Encadenar visit es válido, pero no lo hagas!

cy.get('.main-container') // Produce los elementos que coinciden
  .contains('Headlines')  // Produce el primer elemento con ese texto
  .click()                // Produce el mismo elemento de antes
  .should('have.class', 'active');

cy.request('/users/1') // Produce el objeto de la respuesta
  .its('body')         // Produce el cuerpo de la respuesta
  .should('deep.eq', { name: 'Jane' });
```

**Concepto clave:** los comandos de Cypress **no devuelven** sus sujetos, los **ceden** (*yield*). Son asíncronos y se **encolan**; durante la ejecución, los sujetos pasan de un comando al siguiente, y entre cada comando corre mucho código de Cypress para garantizar que todo esté en orden.

### 5.9 No continuar una cadena después de actuar sobre el DOM

**Regla general:** si se realiza una **acción** (navegar, hacer clic, desplazarse), **terminar la cadena ahí** y empezar otra desde `cy`. Seguir encadenando después de una acción es posible, pero puede generar **elementos obsoletos** (el DOM pudo re-renderizarse).

```javascript
// ❌ Evitar
cy.get('input').type('Ana').parent().find('button').click().should('be.disabled');

// ✅ Preferir: una cadena por acción
cy.get('input').type('Ana');
cy.get('button').click();
cy.get('button').should('be.disabled');
```

**`.then()` para actuar sobre el sujeto:** cuando se resuelve el comando anterior, `.then()` llama a la función con el sujeto como primer argumento. Para **seguir encadenando** después, hay que **devolver** un valor (que no sea `null` ni `undefined`), que Cypress cede al comando siguiente:

```javascript
cy
  // Buscar el elemento con id 'some-link'
  .get('#some-link')
  .then(($myElement) => {
    // ...hacer cualquier código sincrónico...

    // Obtener su propiedad href
    const href = $myElement.prop('href');

    // Quitarle el 'hash' y lo que le sigue
    return href.replace(/(#.*)/, '');
  })
  .then((href) => {
    // href es ahora el nuevo sujeto, con el que podemos trabajar
  });
```

**Alias para referirse a sujetos anteriores:** con `.as()` se guarda una referencia, y Cypress **vuelve a consultar el DOM** automáticamente si cambió (muy útil con *frameworks* que re-renderizan mucho):

```javascript
cy.get('.my-selector')
  .as('myElement') // crea el alias
  .click();

/* muchos otros comandos */

cy.get('@myElement') // vuelve a consultar el DOM si hace falta
  .click();
```

### 5.10 Los comandos son asíncronos

Los comandos de Cypress **no hacen nada en el momento en que se invocan**: se **encolan** para ejecutarse más tarde.

```javascript
it('cambia la URL cuando se hace clic en "awesome"', () => {
  const user = cy.get('[data-cy="user"]'); // ❌ user NO es el elemento

  cy.visit('/my/resource/path'); // Todavía no pasa nada

  cy.get('.awesome-selector') // Todavía no pasa nada
    .click(); // Todavía no pasa nada

  cy.url() // Todavía no pasa nada
    .should('include', '/my/resource/path#awesomeness'); // Todavía no pasa nada
});

// Recién ahora que la función de prueba terminó,
// Cypress empieza a ejecutar los comandos encolados.
```

**Cypress no inicia la automatización del navegador hasta que termina la función de prueba.**

### 5.11 Mezclar código asíncrono y sincrónico

Si se mezclan comandos de Cypress con código **sincrónico**, el sincrónico se ejecuta **de inmediato**, sin esperar a los comandos que están "arriba".

**❌ Uso incorrecto:** `el` se evalúa **antes** de que se ejecute `cy.visit()`, así que siempre es una colección vacía:

```javascript
it('no espera a los comandos de Cypress', () => {
  // Abrir el sitio
  cy.visit('/my/resource/path');
  // ¡Esto se ejecuta ANTES del visit! Siempre da una colección vacía
  const el = Cypress.$('.new-el');
  if (el.length) {
    // ¡Este bloque nunca se ejecuta!
    cy.get('.another-selector');
  } else {
    // Esto siempre se ejecuta, aunque la condición fuera verdadera
    cy.get('.optional-selector');
  }
});
```

**✅ Uso correcto:** meter la lógica dentro de un `.then()`, que corre **cuando** el comando anterior terminó:

```javascript
it('sí espera a los comandos de Cypress', () => {
  cy.visit('/my/resource/path');
  cy.get('body').then(($body) => {
    // Esto corre después de que visit terminó y body existe
    const el = $body.find('.new-el');
    if (el.length) {
      cy.get('.another-selector');
    } else {
      cy.get('.optional-selector');
    }
  });
});
```

**Concepto clave:** cada comando (y cada cadena) **vuelve inmediatamente**, porque solo se agregó a una cola. **No se puede hacer nada útil con el valor de retorno** de un comando.

Cypress diseñó así su API porque el DOM es **altamente mutable** y se vuelve obsoleto constantemente: para evitar la intermitencia y saber cuándo avanzar, administra los comandos de forma **determinista y controlada**.

**¿Por qué no se puede usar `async/await`?** Porque los comandos **no son promesas** (sección 5.14): son intencionalmente distintos.

### 5.12 Evitar bucles

Usar bucles de JavaScript como `while` puede tener efectos inesperados. **Ejemplo:** la aplicación muestra un **número aleatorio** al cargar; la prueba debe detenerse cuando aparece el **7**, y si no, recargar y volver a mirar.

**❌ Prueba incorrecta** — no funciona y probablemente **cuelgue el navegador**:

```javascript
let found7 = false;

while (!found7) {
  // esto encola MUCHOS comandos cy.get()
  // y nunca ejecuta ninguno
  cy.get('#result')
    .should('not.be.empty')
    .invoke('text')
    .then(parseInt)
    .then((number) => {
      if (number === 7) {
        found7 = true;
        cy.log('¡ganamos!');
      } else {
        cy.reload();
      }
    });
}
```

La prueba sigue **agregando** comandos `cy.get('#result')` a la cola sin ejecutar ninguno: la cola crece, pero **nunca se ejecuta**, porque la función de prueba **nunca termina**. El `while` no le permite a Cypress empezar siquiera el primer comando.

**✅ Prueba correcta** — usar **recursión**, dándole a Cypress la oportunidad de ejecutar comandos antes de decidir si seguir:

```javascript
const checkAndReload = () => {
  // obtener el elemento con el número
  cy.get('#result')
    .should('not.be.empty')
    .invoke('text')
    .then(parseInt)
    .then((number) => {
      // si encontramos el 7, terminamos
      if (number === 7) {
        cy.log('¡ganamos!');
        return;
      }

      // si no, recargar la página
      // y volver a verificar
      cy.wait(500, { log: false });
      cy.reload();
      checkAndReload();
    });
};

cy.visit('public/index.html');
checkAndReload();
```

> El material recomienda el video de YouTube **"Avoid while loop in Cypress"** (no incluido en el PDF; está referenciado en el campus) para profundizar.
>
> 📌 En la práctica, conviene **evitar que la prueba dependa del azar**: si la aplicación genera un número aleatorio, se puede **controlar** desde la prueba (por ejemplo, reemplazando `Math.random` con `cy.stub` en `onBeforeLoad` de `cy.visit`) para que el resultado sea **determinista**. Además, la recursión necesita un **límite de intentos** para no correr indefinidamente.

### 5.13 Los comandos corren en serie

Cuando la función de prueba termina, Cypress **ejecuta** los comandos encolados. Ejemplo:

```javascript
it('oculta el elemento cuando se hace clic en él', () => {
  cy.visit('/my/resource/path'); // o cy.mount(<MyComponent />)

  cy.get('.hides-when-clicked')
    .should('be.visible')
    .click();

  cy.get('.hides-when-clicked').should('not.be.visible');
});
```

Se ejecuta **en este orden, uno tras otro**, nunca en paralelo, con algo de "magia" ✨ oculta en cada paso:

1. Visitar la URL ✨ **y esperar** al evento `load` de la página, después de que se cargaron todos los recursos externos ✨ (o montar el componente ✨ y esperar a que termine de montarse ✨).
2. Encontrar un elemento por su selector ✨ **y reintentar** hasta encontrarlo en el DOM ✨.
3. Afirmar que es visible ✨ **y reintentar** hasta que pase la aserción ✨.
4. Hacer clic ✨ **después de esperar** a que el elemento esté en estado accionable ✨.
5. Encontrar el elemento ✨ **y reintentar** hasta encontrarlo ✨.
6. Afirmar que **ya no es visible** ✨ **y reintentar** hasta que pase ✨.

Algunos comandos se resuelven tan rápido que no se los ve pendientes; otros tardan segundos o decenas de segundos. Los especializados que esperan cosas lentas, como **`cy.visit()`**, tienen *timeouts* propios más largos (documentados en la configuración).

**Concepto clave:** toda espera o reintento necesario para garantizar que un paso se completó **debe terminar antes de que empiece el siguiente**. Si no se completa antes del *timeout*, la prueba falla.

### 5.14 La cola de comandos y sus compensaciones

Aunque la API se parece a las promesas (por su `.then()`), **los comandos y consultas de Cypress no son promesas**: son comandos **en serie** que se pasan a una **cola central** para ejecutarse de forma asíncrona más tarde. Están diseñados para dar pruebas **deterministas, repetibles y consistentes**. Casi todos tienen **reintento incorporado**; sin él, las aserciones fallarían al azar (intermitencia).

Hay decisiones de diseño **intencionales** (no limitaciones técnicas) que pueden sorprender a quien viene de las promesas:

**1. No se pueden "correr en carrera" ni ejecutar varios comandos a la vez (en paralelo).** Cypress garantiza que ejecuta todo de forma **determinista e idéntica** en cada corrida. Muchos comandos **cambian el estado** del navegador: `cy.request()` obtiene y establece *cookies*; `cy.clearCookies()` las borra; `.click()` hace reaccionar a la aplicación. **Ninguno es idempotente**: todos tienen efectos secundarios, así que deben ejecutarse **en serie**. Como las pruebas E2E imitan a un **usuario real**, Cypress modela su ejecución como un usuario que trabaja **paso a paso**.

**2. No se puede agregar un manejador de errores `.catch` a un comando fallido.** No hay recuperación de errores incorporada: un comando y sus aserciones **pasan**, o si uno falla, **los demás no se ejecutan** y la prueba falla.

**¿Y el flujo condicional (`if/else`)?** "Si un elemento existe (o no), hacer tal cosa": el problema es que ese flujo termina siendo **no determinista**: distintas ejecuciones pueden comportarse distinto. Solo hay un puñado de situaciones muy específicas en las que se justifica; es posible hacerlo (como en la sección 5.11), pero conociendo los riesgos.

> 📌 **La regla práctica:** una prueba debe **controlar el estado** de la aplicación (con datos sembrados o *stubs*, sección 8) para saber **de antemano** qué va a pasar, en lugar de preguntar "¿apareció el banner?" y decidir sobre la marcha. Una prueba que a veces toma un camino y a veces otro **no prueba siempre lo mismo**.

📚 *IFTS S13*

---

## 6. Aserciones

### 6.1 Qué son y cómo las usa Cypress

> **Definición:** las aserciones describen el **estado deseado** de los elementos, los objetos y la aplicación.

Lo que distingue a Cypress es que los comandos **reintentan automáticamente** sus aserciones: miran "aguas abajo" lo que expresamos y **adaptan su comportamiento** para que pasen. Hay que pensar en las aserciones como **guardias**: describen cómo debería verse la aplicación, y Cypress **bloquea, espera y reintenta** hasta llegar a ese estado.

**Concepto clave:** cada comando documenta cómo se comporta con las aserciones (cómo reintenta o espera).

**Aserciones en lenguaje natural:**

> "Después de hacer clic en este `<button>`, espero que su clase **eventualmente** sea `active`."

```javascript
cy.get('button').click();
cy.get('button').should('have.class', 'active');
```

Pasa aunque la clase `.active` se aplique **de forma asíncrona** o después de un tiempo indeterminado.

> "Después de hacer una petición HTTP a mi servidor, espero que el cuerpo de la respuesta sea `{ name: 'Jane' }`."

```javascript
cy.request('/users/1').its('body').should('deep.eq', { name: 'Jane' });
```

### 6.2 Cuándo hacer una aserción

A pesar de las docenas de aserciones disponibles, **a veces la mejor prueba no tiene ninguna**:

```javascript
it('valida y formatea la fecha de nacimiento', () => {
  cy.visit('/my/resource/path'); // o cy.mount(<MyComponent />)

  cy.get('[data-testid="first-name"]').type('johnny');
  cy.get('[data-testid="birth-date"]').type('01/01/1983');
  cy.get('[data-testid="submit"]').click();
});
```

Sin una sola aserción explícita, hay **docenas de formas** en que esta prueba puede fallar:

- `cy.visit()` (o `cy.mount()`) podría responder con algo distinto del éxito;
- cualquier `cy.get()` podría no encontrar su elemento;
- el elemento sobre el que se hace clic podría estar **cubierto**;
- el campo donde se escribe podría estar **deshabilitado**;
- el envío del formulario podría dar un código de estado de **error**;
- el JavaScript de la página (o del componente) podría lanzar un **error**.

**Concepto clave:** con Cypress no hace falta una aserción para que una prueba sea útil: unas pocas líneas pueden garantizar que miles de líneas de código funcionan en el cliente y el servidor, gracias a las **aserciones predeterminadas**.

> 📌 Igual, conviene que cada prueba **verifique el resultado esperado** del caso (aquí: que se muestre la fecha formateada). Una prueba sin aserción de resultado confirma que "nada explotó", pero no que el sistema **hizo lo correcto** (es la diferencia entre un *smoke test* y una prueba de la regla de negocio).

### 6.3 Aserciones predeterminadas

Muchos comandos tienen aserciones (o requisitos) **incorporados** que los hacen fallar sin necesidad de una aserción explícita:

| Comando | Aserción predeterminada |
|---|---|
| `cy.visit()` | La página responde contenido `text/html` con código **200** |
| `cy.request()` | El servidor remoto **existe** y responde |
| `cy.contains()` | El elemento con ese contenido **eventualmente existe** en el DOM |
| `cy.get()` · `.find()` | El elemento **eventualmente existe** en el DOM |
| `.type()` | El elemento **eventualmente** está en un estado en el que se puede **escribir** |
| `.click()` | El elemento **eventualmente** está en un estado **accionable** |
| `.its()` | **Eventualmente** encuentra la propiedad en el sujeto actual |

- Algunos fallan **de inmediato** sin reintentar (como `cy.request()`, si no hay respuesta).
- Las **consultas al DOM** reintentan y esperan a que existan sus elementos.
- Los **comandos de acción** esperan a que el elemento sea accionable.

**Concepto clave:** todos los comandos DOM esperan automáticamente a que sus elementos existan. **Nunca hace falta escribir `.should('exist')`** después de una consulta. Casi todos permiten anular las formas predeterminadas de fallar con **`{ force: true }`**.

**Ejemplos:**

```javascript
// Ejemplo 1: existencia y accionabilidad
cy
  // ahí está el botón
  .get('button')
  // es clickeable
  .click();

// Ejemplo 2: invertir la aserción predeterminada
// después de hacer clic en el botón...
cy.get('button.close').click();
// ...esperamos que el botón ya NO exista
cy.get('button.close').should('not.exist');
// ...y que el diálogo #modal ya NO exista
cy.get('#modal').should('not.exist');

// Ejemplo 3: otras aserciones predeterminadas
// crear un objeto vacío
const obj = {};
// agregarle la propiedad 'foo' dentro de 1 segundo
setTimeout(() => {
  obj.foo = 'bar';
}, 1000);
// .its() espera hasta que el objeto tenga la propiedad 'foo'
cy.wrap(obj).its('foo');
```

**Concepto clave:** al agregar **`.should('not.exist')`** a un comando DOM, Cypress **invierte** su aserción predeterminada y espera hasta que el elemento **deje de existir**.

### 6.4 Escribir aserciones: implícitas y explícitas

Hay dos formas:

**1. Sujetos implícitos: `.should()` y `.and()`** — la forma **preferida**. Son comandos de Cypress, así que se aplican al **sujeto actual** de la cadena:

```javascript
// el sujeto implícito es el <tr> que contiene "My first Todo"
cy.get('tbody tr:first').should('have.class', 'active');

// varias aserciones con .and(), otro nombre de .should() que se lee mejor
cy.get('#header a')
  .should('have.class', 'active')
  .and('have.attr', 'href', '/users');
```

Como `.should('have.class')` **no cambia el sujeto**, `.and('have.attr')` se ejecuta sobre el **mismo** elemento.

La misma aserción en forma **explícita** ("el camino largo"):

```javascript
cy.get('tbody tr:first').should(($tr) => {
  expect($tr).to.have.class('active');
  expect($tr).to.have.attr('href', '/users');
});
```

¡La implícita es mucho más corta! La explícita conviene cuando se quiere **afirmar varias cosas** del mismo sujeto o **transformarlo** antes de afirmar.

**2. Sujetos explícitos: `expect`** — como en las pruebas unitarias; permite pasar un sujeto específico:

```javascript
// el sujeto explícito es el booleano: true
expect(true).to.be.true;
```

> 📌 Las aserciones de Cypress vienen de **Chai** (`expect`, y los textos de `.should('have.class', ...)` son "cadenas de Chai"), con extensiones de **Chai-jQuery** (`be.visible`, `have.value`) y **Sinon-Chai** (para *stubs* y espías: `be.calledWith`).

### 6.5 Aserciones complejas

`.should()` acepta una **función de *callback*** que recibe el sujeto. Funciona como `.then()`, pero Cypress **espera y reintenta** hasta que pase **todo** lo que está dentro. Es ideal para consultar desde un **padre** a varios **hijos** y afirmar su estado sin consultarlos uno por uno:

```javascript
cy.get('p').should(($p) => {
  // podemos transformar el sujeto
  const texts = $p.map((i, el) => Cypress.$(el).text());

  // jQuery map devuelve un objeto jQuery
  // y .get() lo convierte en un arreglo
  const paragraphs = texts.get();

  // el arreglo debe tener 3 elementos
  expect(paragraphs, 'tiene 3 párrafos').to.have.length(3);

  // usamos el segundo argumento de expect(...) como mensaje
  expect(paragraphs, 'tiene el contenido esperado').to.deep.eq([
    'Some text from first p',
    'More text from second p',
    'And even more text from third p',
  ]);
});
```

> ⚠️ Dentro de un `.should(callback)` **no** se deben llamar comandos `cy.*` ni producir efectos secundarios: la función se ejecuta **muchas veces** mientras reintenta.

📚 *IFTS S13*

---

## 7. Prueba de punta a punta con Cypress

### 7.1 Agregar un archivo de prueba

En la lista de *specs*, la opción ***Create new empty spec*** abre un cuadro para escribir el nombre (se puede dejar el predeterminado). Cypress muestra la *spec* creada y la agrega **de inmediato** a la lista: **vigila** los archivos y detecta los cambios automáticamente.

### 7.2 La primera prueba

Objetivos: escribir una prueba **que pase**, hacerla **fallar** y ver cómo Cypress **recarga en tiempo real**.

```javascript
// cypress/e2e/spec.cy.js
describe('Mi primera prueba', () => {
  it('¡No hace mucho!', () => {
    expect(true).to.equal(true);
  });
});
```

Al guardar, el navegador **se recarga**. En el **registro de comandos** (*Command Log*) aparece la *suite*, la prueba y su primera aserción, **en verde**. A la derecha, Cypress avisa que está en la página predeterminada (supone que vamos a visitar una URL, pero funciona sin eso).

Ahora, la primera prueba **que falla**:

```javascript
describe('Mi primera prueba', () => {
  it('¡No hace mucho!', () => {
    expect(true).to.equal(false);
  });
});
```

Cypress la muestra **en rojo** (`true` no es igual a `false`), con la **traza de la pila** y el **fragmento de código** donde falló; el enlace azul abre el archivo en el editor.

**¿De dónde vienen `describe`, `it` y `expect`?** De bibliotecas que Cypress incluye: `describe` e `it` vienen de **Mocha**; `expect`, de **Chai**.

### 7.3 Una prueba real: preparar, actuar, verificar

Una prueba sólida suele cubrir **tres fases** (el patrón AAA de [Pruebas unitarias](17-pruebas-unitarias-y-dobles.md), sección 4.4):

1. **Preparar** el estado de la aplicación.
2. **Tomar una acción.**
3. **Hacer una aserción** sobre el estado resultante.

Llevado a comandos de Cypress:

1. Visitar una página.
2. Consultar un elemento.
3. Interactuar con ese elemento.
4. Afirmar algo sobre el contenido de la página.

Para practicar se usa la aplicación **Kitchen Sink**, de Cypress (`https://example.cypress.io`).

**Paso 1 — Visitar una página:**

```javascript
describe('Mi primera prueba', () => {
  it('Visita la Kitchen Sink', () => {
    cy.visit('https://example.cypress.io');
  });
});
```

Al guardar: el *Command Log* muestra la acción **VISIT**; la aplicación se carga en el panel de vista previa; la prueba está **en verde aunque no tenga aserciones**; y VISIT se muestra en **azul (pendiente)** hasta que la página termina de cargar. Si la respuesta hubiera sido un código no 2xx (404, 500) o hubiera un **error de JavaScript** en la aplicación, la prueba **habría fallado**.

**Paso 2 — Consultar un elemento:** buscar el enlace `type` por su contenido:

```javascript
it('encuentra el contenido "type"', () => {
  cy.visit('https://example.cypress.io');
  cy.contains('type');
});
```

Aparece **CONTAINS** en el *Command Log* y la prueba sigue en verde: es una **aserción predeterminada**. Para comprobarlo, reemplazar `type` por algo que no esté en la página, como `hype`: la prueba se pone **roja después de unos 4 segundos**, porque Cypress estuvo **esperando y reintentando**. (Volver a `type` antes de seguir.)

**Paso 3 — Hacer clic:**

```javascript
it('hace clic en el enlace "type"', () => {
  cy.visit('https://example.cypress.io');
  cy.contains('type').click();
});
```

Esto es **encadenar** (*chaining*): las pruebas expresan **de forma declarativa** lo que hace la aplicación. El panel de vista previa sigue el enlace y muestra la página de destino.

**Paso 4 — Una aserción:** verificar que la **URL** nueva sea la esperada:

```javascript
it('al hacer clic en "type" navega a una URL nueva', () => {
  cy.visit('https://example.cypress.io');
  cy.contains('type').click();

  // La URL debe incluir '/commands/actions'
  cy.url().should('include', '/commands/actions');
});
```

### 7.4 Más comandos y aserciones

Una prueba no está limitada a una sola interacción: muchas interacciones requieren **varios pasos**. Con `cy.get()` se selecciona un elemento por su clase, con `.type()` se escribe, y con otro `.should()` se verifica que el valor refleje lo escrito:

```javascript
describe('Mi primera prueba', () => {
  it('Recorre la Kitchen Sink', () => {
    cy.visit('https://example.cypress.io');

    cy.contains('type').click();

    // La URL debe incluir '/commands/actions'
    cy.url().should('include', '/commands/actions');

    // Obtener un campo y escribir en él
    cy.get('.action-email').type('fake@email.com');

    // Verificar que el valor se actualizó
    cy.get('.action-email').should('have.value', 'fake@email.com');
  });
});
```

**Estructura recomendada:** `consulta → consulta → comando o aserción(es)`. **No encadenar nada después de un comando de acción.**

### 7.5 Transiciones de página

La prueba pasó por **dos páginas** (el `cy.visit()` inicial y el `.click()` hacia otra). Cypress **detecta** las transiciones y **detiene** los comandos hasta que la página siguiente terminó de cargar (si no termina, la prueba falla con un error). No hay que preocuparse por comandos que corran en una página **obsoleta** ni en una **cargada a medias**.

Aunque el *timeout* para encontrar un elemento es de **4 segundos**, al detectar una transición de página Cypress lo **aumenta automáticamente a 60 segundos** para ese evento de carga. Es decir, **adapta los *timeouts*** al comportamiento de la aplicación (los valores están en la documentación de configuración: `pageLoadTimeout`).

📚 *IFTS S13*

---

## 8. Probar nuestra propia aplicación

### 8.1 Paso 1 — Iniciar el servidor local

Lo primero es levantar el **servidor de desarrollo local** que aloja la aplicación (algo como `http://localhost:8080`).

**¿Por qué no probar directamente la aplicación en producción?** Se puede, pero **no es el punto óptimo** de Cypress:

- Cypress está optimizado para el **desarrollo local diario**: se prueba y desarrolla **al mismo tiempo**, construyendo más rápido y obteniendo pruebas "gratis".
- Como permite **reemplazar respuestas de red**, se puede desarrollar el *front-end* **sin un servidor** que devuelva JSON válido.
- Agregar pruebas a una aplicación **ya construida** es mucho más difícil que escribirlas **mientras** se construye.
- La razón más importante: en local **se puede controlar** el servidor. En producción no. En desarrollo se puede: **tomar atajos**, **sembrar datos** con *scripts*, **exponer rutas** solo para pruebas, **deshabilitar** funciones de seguridad que dificultan la automatización (como un CAPTCHA) y **restablecer** el estado del servidor o la base de datos.

Igual, se pueden hacer ambas cosas.

> 📌 En la práctica, las *suites* de Cypress también se ejecutan contra **ambientes de QA o *staging*** en el *pipeline* (ver [Ciclo de vida](03-testing-en-el-ciclo-de-vida.md), sección 10). Lo que importa es tener **control sobre los datos** del ambiente.

### 8.2 Paso 2 — Visitar el servidor

```bash
rm cypress/e2e/spec.cy.js            # borrar la spec de ejemplo
touch cypress/e2e/home_page.cy.js    # crear la nuestra
```

```javascript
// cypress/e2e/home_page.cy.js
describe('La página de inicio', () => {
  it('carga correctamente', () => {
    cy.visit('http://localhost:8080'); // cambiar por la URL de desarrollo
  });
});
```

Si el servidor **no está levantado**, Cypress muestra un error claro (`cy.visit() failed trying to load ... ECONNREFUSED`), con las causas comunes: sin internet, servidor sin iniciar, servidor inaccesible o configuración de red extraña. Si está levantado, se ve la aplicación cargada.

### 8.3 Paso 3 — Configurar Cypress (`baseUrl`)

Como cada prueba visitará alguna página, conviene no repetir la URL. En el archivo de configuración se agrega **`baseUrl`**:

```javascript
// cypress.config.js
const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:8080',
  },
});
```

`baseUrl` se **antepone automáticamente** a `cy.visit()` y `cy.request()`. Cada vez que se modifica la configuración, Cypress **se reinicia** y cierra los navegadores abiertos (hay que volver a hacer clic en la *spec*). Ahora se visitan **rutas relativas**:

```javascript
describe('La página de inicio', () => {
  it('carga correctamente', () => {
    cy.visit('/');
  });
});
```

> 📌 **Para cambiar de ambiente sin tocar el código:** `npx cypress run --config baseUrl=https://qa.miapp.com`, o la variable de entorno `CYPRESS_BASE_URL`.

### 8.4 Estrategias de prueba

Todo depende del tipo de aplicación, pero las pruebas web modernas comparten problemas. Algunos consejos para situaciones comunes:

#### Sembrar datos (*seeding*)

La aplicación suele estar **controlada por el servidor**, que envía respuestas que reflejan su estado (normalmente, en una base de datos). Tradicionalmente, con Selenium, antes de automatizar el navegador se hace alguna **preparación y limpieza** en el servidor: generar un usuario con sus registros asociados, o preparar estados como una **vista vacía** o una **vista con paginación**.

Cypress ofrece tres formas:

| Comando | Para qué |
|---|---|
| `cy.exec()` | Ejecutar **comandos del sistema** |
| `cy.task()` | Ejecutar **código en Node** mediante `setupNodeEvents` en la configuración |
| `cy.request()` | Hacer **peticiones HTTP** |

Por ejemplo, con un servidor Node, un `beforeEach` que ejecuta tareas npm:

```javascript
describe('La página de inicio', () => {
  beforeEach(() => {
    // restablecer y sembrar la base de datos antes de cada prueba
    cy.exec('npm run db:reset && npm run db:seed');
  });

  it('carga correctamente', () => {
    cy.visit('/');
  });
});
```

Para más flexibilidad, se pueden **exponer rutas** solo en el ambiente de prueba y combinar varias peticiones para crear exactamente el estado deseado:

```javascript
describe('La página de inicio', () => {
  beforeEach(() => {
    // restablecer y sembrar la base de datos antes de cada prueba
    cy.exec('npm run db:reset && npm run db:seed');

    // sembrar una publicación que controlamos desde las pruebas
    cy.request('POST', '/test/seed/post', {
      title: 'First Post',
      authorId: 1,
      body: '...',
    });

    // sembrar un usuario que controlamos desde las pruebas
    cy.request('POST', '/test/seed/user', { name: 'Jane' })
      .its('body')
      .as('currentUser');
  });

  it('carga correctamente', function () {
    // this.currentUser apunta ahora al cuerpo de la respuesta
    // del cy.request(), que podemos usar para iniciar sesión
    cy.visit('/');
  });
});
```

> Nota: para usar `this.currentUser` (el alias), la prueba debe declararse con `function () {}` y no con una función flecha.

No hay nada malo en este enfoque, pero agrega **complejidad**: hay que sincronizar el estado entre servidor y navegador, y siempre preparar y limpiar antes de las pruebas (**lento**). Cypress ofrece otros enfoques, posiblemente mejores y más rápidos.

#### Reemplazar el servidor (*stubbing*)

El enfoque opuesto: **omitir el servidor**. La aplicación sigue recibiendo el HTML, JS y CSS normales, pero las **respuestas JSON** se reemplazan por datos controlados. En lugar de restablecer la base o sembrarla, se **obliga** a que el servidor "responda" lo que queramos.

**Ventajas:** no hay que sincronizar estado; las pruebas **no mutan** el estado del servidor (no se afectan entre sí); y se puede desarrollar el *front-end* **sin que exista el contrato del servidor**, probando todos los casos extremos.

```javascript
// Reemplazar la respuesta de la API de publicaciones con datos de un fixture
cy.intercept('GET', '/api/posts', { fixture: 'posts.json' }).as('getPosts');
cy.visit('/');
cy.wait('@getPosts'); // esperar a que la aplicación haga la petición
cy.get('[data-cy="post"]').should('have.length', 3);

// Probar la vista vacía
cy.intercept('GET', '/api/posts', []).as('getPosts');

// Probar un error del servidor
cy.intercept('GET', '/api/posts', { statusCode: 500, body: { error: 'Internal' } });
cy.visit('/');
cy.contains('No pudimos cargar las publicaciones').should('be.visible');
```

> 🔄 En versiones anteriores a Cypress 6, esto se hacía con `cy.server()` y `cy.route()`, **eliminados**. El comando actual es **`cy.intercept()`**, que también permite **espiar** sin reemplazar (`cy.intercept('POST', '/api/users').as('crear')` y luego `cy.wait('@crear').its('response.statusCode').should('eq', 201)`).

#### Evitar inconsistencias

El *stubbing* es excelente, pero **no garantiza** que las respuestas simuladas coincidan con lo que el servidor **realmente** envía. Formas de mitigarlo:

- **Generar los *fixtures* desde el servidor** con anticipación, para que reflejen sus respuestas reales.
- **Combinar ambas estrategias:** una **sola** prueba E2E **real, sin *stubs*** (con siembra de base de datos y configuración de estado) que confirme que el flujo funciona de punta a punta, y **el resto con *stubs*** para los casos extremos y escenarios adicionales. En la mayoría de los casos no hay beneficio en usar datos reales: las pruebas con datos simulados son **órdenes de magnitud más rápidas** y mucho menos complejas.

> 📌 Una técnica de la industria para el problema de las respuestas simuladas desactualizadas son las **pruebas de contrato** (por ejemplo, con **Pact**): el *front-end* y el *back-end* comparten un "contrato" verificado automáticamente en ambos lados.

### 8.5 Iniciar sesión

Uno de los primeros (y más difíciles) obstáculos es **iniciar sesión**. Nada ralentiza tanto una *suite* como iniciar sesión en cada prueba, pero las partes valiosas de la aplicación suelen requerir un usuario autenticado.

**Probar el flujo de inicio de sesión una sola vez por la interfaz.** El registro y el login son de **misión crítica** y deberían involucrar al servidor real: conviene probarlos **por la interfaz**, como un usuario real, junto con la siembra de la base:

```javascript
describe('La página de inicio de sesión', () => {
  beforeEach(() => {
    // restablecer y sembrar la base de datos antes de cada prueba
    cy.exec('npm run db:reset && npm run db:seed');

    // sembrar un usuario que controlamos desde las pruebas,
    // suponiendo que genera una contraseña aleatoria
    cy.request('POST', '/test/seed/user', { username: 'jane.lane' })
      .its('body')
      .as('currentUser');
  });

  it('establece la cookie de autenticación al iniciar sesión por el formulario', function () {
    // desestructurar el objeto this.currentUser
    const { username, password } = this.currentUser;

    cy.visit('/login');

    cy.get('input[name=username]').type(username);

    // {enter} hace que se envíe el formulario
    cy.get('input[name=password]').type(`${password}{enter}`);

    // deberíamos ser redirigidos a /dashboard
    cy.url().should('include', '/dashboard');

    // la cookie de autenticación debería estar presente
    cy.getCookie('your-session-cookie').should('exist');

    // la interfaz debería reflejar que el usuario inició sesión
    cy.get('h1').should('contain', 'jane.lane');
  });
});
```

Probablemente también haya que probar la interfaz de login para: **usuario o contraseña inválidos**, **nombre de usuario ya tomado**, **requisitos de complejidad** de la contraseña y casos extremos como **cuentas bloqueadas o eliminadas**. Cada uno probablemente requiere una prueba E2E completa.

**Reutilizar el código de inicio de sesión.** Copiar y pegar el login en cada prueba, o meter todas las pruebas en un solo archivo con el login en un `beforeEach`, **no es mantenible** ni elegante. Mucho mejor: un **comando personalizado** `cy.login()`. Los comandos personalizados encapsulan y reutilizan lógica, con la **misma API encadenable y asíncrona** que los comandos de Cypress. Se agregan en `cypress/support/commands.js` para usarlos en cualquier *spec*:

```javascript
// En cypress/support/commands.js
Cypress.Commands.add('login', (username, password) => {
  cy.visit('/login');

  cy.get('input[name=username]').type(username);

  // {enter} hace que se envíe el formulario
  cy.get('input[name=password]').type(`${password}{enter}`, { log: false });

  // deberíamos ser redirigidos a /dashboard
  cy.url().should('include', '/dashboard');

  // la cookie de autenticación debería estar presente
  cy.getCookie('your-session-cookie').should('exist');

  // la interfaz debería reflejar que el usuario inició sesión
  cy.get('h1').should('contain', username);
});

// En una spec
it('hace algo en una página protegida', function () {
  const { username, password } = this.currentUser;
  cy.login(username, password);

  // ...resto de la prueba
});
```

> `{ log: false }` evita que la **contraseña** aparezca en el *Command Log* (y en capturas y videos).

**Mejorar el rendimiento con `cy.session()`.** Guarda en caché el contexto del navegador (*cookies*, `localStorage`, `sessionStorage`) asociado al usuario y lo **reutiliza** en varias pruebas sin repetir el login:

```javascript
Cypress.Commands.add('login', (username, password) => {
  cy.session(
    username, // identificador de la sesión en caché
    () => {
      cy.visit('/login');
      cy.get('input[name=username]').type(username);
      cy.get('input[name=password]').type(`${password}{enter}`, { log: false });
      cy.url().should('include', '/dashboard');
      cy.get('h1').should('contain', username);
    },
    {
      validate: () => {
        // verificar que la sesión restaurada sigue siendo válida
        cy.getCookie('your-session-cookie').should('exist');
      },
    },
  );
});
```

La primera vez se ejecuta el login completo; las siguientes, la sesión se **restaura** desde la caché (y si `validate` falla, se vuelve a crear).

> 📌 **Todavía más rápido:** dentro de `cy.session()`, iniciar sesión **por API** con `cy.request('POST', '/api/login', { username, password })` en lugar de la interfaz. La interfaz de login ya se probó **una vez** en su propia *spec*; el resto de las pruebas solo necesita **estar autenticado**.

📚 *IFTS S13*

---

## 9. Ampliaciones prácticas

### 9.1 Configuración útil

```javascript
// cypress.config.js
const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:8080',
    defaultCommandTimeout: 4000, // timeout de consultas y aserciones (por defecto, 4 s)
    pageLoadTimeout: 60000,      // carga de página (por defecto, 60 s)
    viewportWidth: 1280,         // tamaño de la ventana de la app (por defecto, 1000 × 660)
    viewportHeight: 720,
    video: false,                // grabar video en `cypress run` (desactivado por defecto desde v13)
    retries: { runMode: 2, openMode: 0 }, // reintentar pruebas fallidas en CI
    setupNodeEvents(on, config) {
      on('task', {
        log(mensaje) { console.log(mensaje); return null; }, // usable con cy.task('log', '...')
      });
    },
  },
});
```

> ⚠️ Los **reintentos de pruebas** (`retries`) ayudan a que el *pipeline* no se trabe por una falla esporádica, pero **no la corrigen**: una prueba que pasa "al segundo intento" es **intermitente** y hay que investigarla (puede esconder un defecto real de concurrencia).

### 9.2 Pruebas responsivas con `cy.viewport()`

Conecta con [Mobile y responsive](14-testing-mobile-y-responsive.md):

```javascript
const dispositivos = ['iphone-se2', 'ipad-2', [1280, 720]];

dispositivos.forEach((dispositivo) => {
  it(`el formulario de registro no tiene scroll horizontal en ${dispositivo}`, () => {
    Cypress._.isArray(dispositivo) ? cy.viewport(...dispositivo) : cy.viewport(dispositivo);
    cy.visit('/register');
    cy.document().then((doc) => {
      expect(doc.documentElement.scrollWidth).to.be.at.most(doc.documentElement.clientWidth);
    });
    cy.contains('button', 'Registrarse').should('be.visible');
  });
});
```

### 9.3 Organizar con Page Objects (o comandos personalizados)

El patrón *Page Object* de [Selenium WebDriver](19-selenium-webdriver.md), sección 11 también se aplica en Cypress. La comunidad de Cypress tiende a preferir **comandos personalizados** y funciones de ayuda; ambas opciones son válidas siempre que los **selectores estén en un solo lugar**.

```javascript
// cypress/pages/registro.page.js
export const registroPage = {
  visitar: () => cy.visit('/register'),
  completar: ({ email, password }) => {
    cy.get('[data-cy="email"]').type(email);
    cy.get('[data-cy="password"]').type(password, { log: false });
  },
  enviar: () => cy.get('[data-cy="btn-registrar"]').click(),
  mensaje: () => cy.get('[data-cy="mensaje"]'),
};
```

### 9.4 Pruebas de API con `cy.request()`

Conecta con [APIs y Postman](15-testing-de-apis.md):

```javascript
describe('API de usuarios', () => {
  it('POST /api/users crea un usuario', () => {
    cy.request('POST', '/api/users', {
      nombre: 'Ana',
      email: `ana.${Date.now()}@ejemplo.com`,
    }).then((res) => {
      expect(res.status).to.eq(201);
      expect(res.body).to.have.property('id');
    });
  });

  it('POST /api/users sin datos devuelve 400', () => {
    cy.request({ method: 'POST', url: '/api/users', body: {}, failOnStatusCode: false })
      .its('status')
      .should('eq', 400);
  });
});
```

> `failOnStatusCode: false` es necesario para probar **respuestas de error**: por defecto, `cy.request()` falla ante cualquier código 4xx o 5xx (es su aserción predeterminada).

### 9.5 Cypress en integración continua

```yaml
# .github/workflows/e2e.yml (GitHub Actions)
name: Pruebas E2E
on: [push, pull_request]
jobs:
  cypress:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: cypress-io/github-action@v6
        with:
          start: npm start                  # levanta la app
          wait-on: 'http://localhost:8080'  # espera a que responda
          browser: chrome
      - uses: actions/upload-artifact@v4
        if: failure()
        with:
          name: capturas-de-fallos
          path: cypress/screenshots
```

> 🔄 **Cypress en 2026.** La versión actual es la **16** (septiembre de 2026), que agregó soporte de **HTTP/2** en navegadores Chromium, pasó a **Node.js 24** y **eliminó `Cypress.env()`** para que los secretos no queden expuestos en el navegador (la guía de migración explica la alternativa). Desde la v12, **`cy.origin()`** permite visitar varios dominios en una prueba; la grabación de **video** quedó desactivada por defecto desde la v13; y **Cypress Cloud** (servicio pago, antes *Dashboard*) ofrece paralelización, historial y análisis de pruebas intermitentes.

---

## 10. Ejercicio práctico: el registro de Talento Lab con Cypress

> 📌 **Ejercicio de práctica (ampliación).** El material no incluye una consigna para la Semana 13. Este ejercicio integra los conceptos de la semana con el **módulo de registro** que recorre toda la base de conocimiento (ficha de TL-01 en [Requisitos e historias](06-requisitos-e-historias-de-usuario.md), sección 12.1; estrategia en [Gestión de pruebas](11-gestion-de-pruebas.md), sección 9).

**Enunciado.** La página `/register` tiene los campos **nombre** (`data-cy="nombre"`), **apellido** (`data-cy="apellido"`), **email** (`data-cy="email"`), **contraseña** (`data-cy="password"`), **CV** (`data-cy="cv"`, un campo de archivo), una casilla de **términos** (`data-cy="terminos"`, obligatoria con el atributo `required` de HTML5) y el botón **Registrarse** (`data-cy="btn-registrar"`). Al registrarse, la aplicación hace `POST /api/users`:

- si la API responde **201**, redirige a `login.html`;
- si responde **409** (email existente), muestra debajo del email (`data-cy="error-email"`) el mensaje *"Este email ya está en uso. ¿Deseas iniciar sesión?"*, con un enlace a `login.html`;
- ante cualquier otro error, muestra un mensaje en `data-cy="mensaje-error"`.

Escribir una *spec* de Cypress que:

1. Verifique el **registro exitoso** contra la API **real**, comprobando además que la petición respondió **201** y que se redirigió a `login.html`.
2. Verifique el mensaje de **email duplicado** y su enlace usando un ***stub*** del servidor.
3. Verifique que, sin aceptar los términos, el formulario **no se envía** (validación nativa de HTML5).
4. Verifique que una **falla del servidor (500)** muestre un mensaje de error y **no** redirija.

> Los atributos `data-cy` son los que el equipo agregaría para la automatización. Si se practica sobre el portal de la cursada, hay que adaptar los selectores a los que tenga la página.

### Resolución modelo

```javascript
// cypress/e2e/registro.cy.js
describe('Registro de postulantes', () => {
  beforeEach(() => {
    cy.visit('/register');
  });

  // Ayuda local: completar el formulario (los selectores quedan en un solo lugar)
  const completar = (email, { aceptarTerminos = true } = {}) => {
    cy.get('[data-cy="nombre"]').type('Ana');
    cy.get('[data-cy="apellido"]').type('Pérez');
    cy.get('[data-cy="email"]').type(email);
    cy.get('[data-cy="password"]').type('Segura2026', { log: false });
    cy.get('[data-cy="cv"]').selectFile('cypress/fixtures/cv_valido.pdf'); // PDF de 2 MB
    if (aceptarTerminos) {
      cy.get('[data-cy="terminos"]').check();
    }
  };

  it('1. registra un postulante nuevo (E2E real, sin stubs)', () => {
    // espiar (no reemplazar) la petición real
    cy.intercept('POST', '/api/users').as('crearUsuario');

    completar(`ana.${Date.now()}@ejemplo.com`); // email único por ejecución
    cy.get('[data-cy="btn-registrar"]').click();

    cy.wait('@crearUsuario').its('response.statusCode').should('eq', 201);
    cy.location('pathname').should('include', 'login.html');
  });

  it('2. informa cuando el email ya está registrado (stub 409)', () => {
    cy.intercept('POST', '/api/users', {
      statusCode: 409,
      body: { error: 'EMAIL_DUPLICADO' },
    }).as('crearUsuario');

    completar('ya.existe@ejemplo.com');
    cy.get('[data-cy="btn-registrar"]').click();

    cy.wait('@crearUsuario');
    cy.get('[data-cy="error-email"]')
      .should('contain.text', 'Este email ya está en uso. ¿Deseas iniciar sesión?')
      .find('a')
      .should('have.attr', 'href')
      .and('include', 'login.html');
    cy.location('pathname').should('include', '/register');
  });

  it('3. no envía el formulario sin aceptar los términos', () => {
    // un espía como respuesta: registra si hubo petición, sin alterar nada más
    cy.intercept('POST', '/api/users', cy.spy().as('crearUsuario'));

    completar('ana@ejemplo.com', { aceptarTerminos: false });
    cy.get('[data-cy="btn-registrar"]').click();

    cy.get('[data-cy="terminos"]').then(($casilla) => {
      expect($casilla[0].validity.valueMissing).to.equal(true); // la validación nativa lo frenó
    });
    cy.get('@crearUsuario').should('not.have.been.called');
    cy.location('pathname').should('include', '/register');
  });

  it('4. muestra un error ante una falla del servidor (stub 500)', () => {
    cy.intercept('POST', '/api/users', { statusCode: 500, body: {} }).as('crearUsuario');

    completar('ana@ejemplo.com');
    cy.get('[data-cy="btn-registrar"]').click();

    cy.wait('@crearUsuario');
    cy.get('[data-cy="mensaje-error"]').should('be.visible');
    cy.location('pathname').should('not.include', 'login.html');
  });
});
```

**Por qué es una buena resolución:**

- Sigue la estrategia recomendada por el material: **una** prueba E2E **real** (caso 1) y los casos extremos **con *stubs*** (casos 2 y 4), rápidos y deterministas.
- Usa **`cy.intercept` como espía** en el caso 1 para verificar el **201** sin alterar la respuesta (conecta con la diferencia 200/201 de [APIs y Postman](15-testing-de-apis.md), sección 10), y en el caso 3 para demostrar que **no hubo** petición.
- Verifica los **resultados literales** de la especificación: el texto exacto del mensaje y el destino del enlace, no solo que "aparezca un error".
- El caso 3 prueba la **validación nativa** del navegador: el mensaje que muestra el navegador depende del idioma y de la versión, así que no se compara su texto, sino el estado de validez del campo (`validity.valueMissing`).
- **Selectores `data-cy`**, una **acción por cadena**, ninguna espera fija (`cy.wait` solo con **alias** de red) y la contraseña fuera del registro (`log: false`).
- El caso 4 es una prueba **negativa** de robustez: que un error del servidor **no** se trate como éxito (un defecto clásico).
- Email **único** por ejecución en el caso 1, para que la prueba sea **repetible** sin limpiar la base.

---

## 11. Resumen

- **Cypress** corre **dentro del navegador**, en el mismo ciclo que la aplicación, con un **proceso Node** detrás y control de la **red**: acceso nativo, *stubs*, control del tiempo, *time travel*, capturas y videos.
- **Tipos:** E2E, de componente y de API.
- **Instalar:** `npm install cypress --save-dev`; **abrir:** `npx cypress open` (🔄 `$(npm bin)` ya no existe); **ejecutar en CI:** `npx cypress run`. *Launchpad* → tipo de prueba → configuración → navegador.
- **Consultas** (`cy.get`, `cy.contains`) con **reintento automático** hasta el *timeout* (4 s por defecto; 60 s en cargas de página).
- **Cadena de comandos:** cada comando **cede** un sujeto; no encadenar después de una acción; `.then()` para trabajar con el sujeto; **alias** con `.as()`.
- **Asincronía:** los comandos se **encolan** y corren **en serie** cuando termina la función de prueba; no son promesas (sin `async/await`, sin `.catch`); evitar bucles `while` (usar recursión) y flujos condicionales no deterministas.
- **Aserciones:** implícitas (`.should`, `.and`, preferidas) y explícitas (`expect`); **predeterminadas** (`cy.visit` espera 200, `cy.get` espera existencia, `.click` espera accionabilidad); `.should('not.exist')` invierte la espera.
- **Estrategias:** `baseUrl`; **sembrar datos** (`cy.exec`, `cy.task`, `cy.request`) o **reemplazar el servidor** (`cy.intercept`); una prueba E2E real y el resto con *stubs*; probar el login **una vez** por la interfaz, luego **`cy.login()`** personalizado + **`cy.session()`**.

---

📚 **Fuentes de este archivo:** IFTS 29 — Semana 13 ("Características de la herramienta Cypress", completa: introducción, diferencias con Selenium, tipos de pruebas, instalación y *Launchpad*, conceptos clave, aserciones, E2E paso a paso, probar la aplicación, estrategias de siembra y *stubbing*, inicio de sesión, bibliografía) · [Documentación de Cypress](https://docs.cypress.io) (*Introduction to Cypress*, *Writing Your First E2E Test*, *Testing Your App*, *Best Practices*) · [Cypress 16 — notas de la versión](https://www.cypress.io/blog/cypress-16-faster-tests-starting-with-http2-support)
