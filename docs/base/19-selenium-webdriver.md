# Selenium WebDriver

> **Capítulo CTFL:** ⚠️ las herramientas concretas no forman parte del CTFL; el marco general está en el capítulo 6 (herramientas de prueba y automatización, ver [Fundamentos de automatización](16-fundamentos-automatizacion.md)).
> **Fuentes:** IFTS 29 Semana 10 ("S11. Pruebas automatizadas con Selenium", secciones 2 a 4) · Semana 11 ("S12. Gestión de esperas y elementos con WebDriver", completa) · Semana 12 ("S13. Selenium Web Driver Interactions", completa) · [Documentación oficial de Selenium](https://www.selenium.dev/documentation/)
> **Convenciones:** ver [Índice y guía](00-indice-y-guia.md). 📌 = ampliación · 🔄 = actualización · ⚠️ = fuera del CTFL

> **Sobre el código.** El material usa **C#** (el texto de las semanas 11 y 12 es, en gran parte, una traducción de la documentación oficial de Selenium). La versión principal de este archivo usa **JavaScript con el paquete oficial `selenium-webdriver` para Node.js**; el código C# original se conserva en los bloques desplegables. En JavaScript **todas las operaciones de WebDriver son asíncronas**: cada comando devuelve una promesa y se usa `await`.
>
> **Sobre la numeración:** los PDF de las semanas 10, 11 y 12 están titulados "S11", "S12" y "S13" (la numeración interna del campus está corrida una semana respecto de los archivos).

---

## Objetivos de aprendizaje de esta unidad

**De las cursadas**

- Enumerar los beneficios de las pruebas automatizadas, como la mejora de la velocidad de ejecución y la repetibilidad. *(IFTS S10 → ver [Fundamentos de automatización](16-fundamentos-automatizacion.md))*
- Seleccionar y justificar el uso de Selenium como herramienta de automatización para un proyecto específico. *(IFTS S10)*
- Enumerar los pasos para instalar Selenium WebDriver en un entorno de desarrollo. *(IFTS S10)*
- Utilizar los componentes básicos de Selenium, como WebDriver, para diseñar y ejecutar pruebas automatizadas sobre un sitio web. *(IFTS S10)*
- Configurar y utilizar esperas para que las interacciones con elementos se realicen de manera sincronizada; reconocer las esperas implícitas y fluidas. *(IFTS S11)*
- Realizar interacciones con elementos web (clic, enviar texto, verificar estado); explicar la carga de archivos; enumerar los tipos de localizadores; usar la información de los elementos. *(IFTS S11)*
- Interactuar con el navegador: ventanas y pestañas, alertas, cookies; aplicar la autenticación en las pruebas con Selenium. *(IFTS S12)*

---

## 1. Selenium: qué es y sus componentes

**Selenium** es un **conjunto de utilidades** para automatizar navegadores y obtener juegos de pruebas para aplicaciones web. Permite **grabar, editar y depurar** casos de prueba que luego se ejecutan de forma automática y repetida. Además de registrar acciones, permite editarlas o **crearlas desde cero** con APIs en distintos lenguajes.

**Características destacadas:** facilidad de registro y ejecución; referencia a objetos del DOM por **ID, nombre o XPath** (entre otros); autocompletado de comandos; ejecución **paso a paso**; depuración con **puntos de ruptura**; pruebas almacenables en distintos formatos. Su gran potencial es la **generación de pruebas de regresión**: una batería automatizada que se repite cuando haga falta.

**Componentes:**

| Componente | Qué es | Estado en 2026 |
|---|---|---|
| **Selenium Core** | El núcleo original: el *JavaScriptTestRunner* y la API de comandos básicos | 🔄 **Histórico**: era la base de Selenium RC (Selenium 1), eliminado en Selenium 3. Hoy los navegadores se controlan mediante el **protocolo WebDriver** estándar del W3C |
| **Selenium IDE** | Entorno para **grabar, editar y depurar** pruebas; originalmente *Selenium Recorder*. Genera scripts en **Selenese** (comandos como hacer clic, seleccionar de una lista, verificar un texto) | Extensión de **Chrome y Firefox**; puede **exportar** a código (incluido JavaScript con Mocha/Jest) |
| **Selenium WebDriver** | El componente **más usado**: APIs para controlar el navegador desde código en distintos lenguajes. Cada navegador provee su **driver** (por ejemplo, Google mantiene **ChromeDriver**). Se integra con Cucumber, TestNG, JUnit, NUnit, Jest, etc. | **Selenium 4** (la versión 4.51 es de octubre de 2026); lenguajes oficiales: Java, .NET (C#), Python, Ruby y **JavaScript** |
| **Selenium Grid** | Servidor que ejecuta pruebas **en paralelo** en varias máquinas y navegadores: un ***hub*** (servidor "maestro") que reparte las instrucciones y ***nodos*** (máquinas remotas) donde corren los scripts. Proveedores en la nube (LambdaTest, BrowserStack, Sauce Labs) ofrecen *grids* listos | **Grid 4**: modos *standalone*, *hub & node* y distribuido; se despliega fácilmente con las imágenes **Docker Selenium** |

**Novedades de Selenium 4 que menciona el material:** **localizadores relativos** (sección 6.4); en Chromium y Firefox, manejo de **autenticación**, intercepción de la **red**, espera de **cambios en el DOM** y lectura de **errores de JavaScript**. El material habla de "siete localizadores" y luego enumera **ocho** (sección 6.3): son ocho.

> 🔄 **WebDriver BiDi.** Muchas de esas capacidades "avanzadas" dependían del protocolo propietario de Chrome (**CDP**). Desde 2024–2025, Selenium las está migrando a **WebDriver BiDi**, un protocolo **bidireccional estándar del W3C** que funciona en Chrome, Edge y Firefox: escuchar mensajes de consola y errores de JavaScript, interceptar peticiones de red, etc. Es el camino a futuro.

📚 *IFTS S10*

### 1.1 Ventajas y desventajas

| Ventajas | Desventajas |
|---|---|
| Funciona en todos los navegadores modernos (Chrome, Firefox, Safari, Edge, Opera) y sistemas operativos (Windows, Linux, macOS) | Para **escritorio y móvil** requiere otros drivers o herramientas (por ejemplo, **Appium** para móviles) |
| Varios **lenguajes** de programación | Los **informes** solo existen integrando otras herramientas |
| **Selenium Grid** permite ejecutar en **paralelo** y reducir el tiempo | **Mantener la infraestructura** (componentes, Grid, actualizaciones, parches) lleva tiempo |
| **Código abierto** y **gratuito**, sin licencias; gran comunidad y documentación | Requiere **saber programar**: muchos probadores no tienen esa formación |
| Simple de instalar; mucha capacidad de **integración** | |
| **Reutilización** del código en distintos escenarios y navegadores | |

### 1.2 Tipos de pruebas que se automatizan con Selenium

- **Funcionales de interfaz:** Selenium controla remotamente el navegador, obtiene los elementos de la interfaz y simula interacciones (completar campos, elegir opciones de listas desplegables, hacer clic).
- **Regresión:** asegurar que los cambios de código o las funcionalidades nuevas no introduzcan **efectos secundarios**; la automatización ahorra tiempo en cada versión.
- **Compatibilidad:** verificar que la aplicación funcione en distintas combinaciones de **sistema operativo y navegador** (aquí brilla el soporte multiplataforma).
- **De punta a punta (*end-to-end*):** verificar todos los puntos de contacto; por ejemplo, búsqueda, registro, pago y consulta de un producto, y que **fallen correctamente** con valores inválidos.

### 1.3 ¿Por qué y cuándo automatizar con Selenium?

Cuando las pruebas se hacen **con frecuencia y de forma repetitiva**, y cuando hacerlas a mano **consume mucho tiempo**, es momento de evaluar automatizarlas. Selenium aporta: sin licencias, imita acciones de usuario, fácil de implementar, herramientas para cada escenario, varios lenguajes, compatible con otros frameworks, código reutilizable y una gran comunidad. (Los beneficios y riesgos generales de la automatización están en [Fundamentos de automatización](16-fundamentos-automatizacion.md).)

### 1.4 ¿Qué componente de Selenium elegir?

| Si necesitás... | Usá |
|---|---|
| Empezar con **poco conocimiento de programación**; crear casos y *suites* simples para luego **exportar** a WebDriver; ejecutar JavaScript personalizado con `runScript`; probar en Chrome y Firefox | **Selenium IDE** |
| Usar un **lenguaje específico**; generar **informes** personalizados (HTML); probar con **datos dinámicos** y funcionalidades **AJAX**; ejecutar en distintas plataformas o en **CI/CD** | **Selenium WebDriver** |
| Ejecutar en **varios navegadores y sistemas operativos a la vez**; ejecutar una *suite* muy grande en el menor tiempo posible | **Selenium Grid** |

📚 *IFTS S10*

> 📌 **¿Selenium, Cypress o Playwright?** La comparación completa, con criterios de elección para 2026, está en [Comparativa de herramientas](20b-comparativa-selenium-cypress-playwright.md).

---

## 2. Instalación de Selenium WebDriver

### 2.1 Las bibliotecas

**JavaScript (Node.js):**

```bash
mkdir pruebas-selenium && cd pruebas-selenium
npm init -y
npm install --save-dev selenium-webdriver jest
```

> `selenium-webdriver` requiere una versión **LTS** reciente de Node.js (hoy, 22 o superior). Las pruebas se escriben como pruebas de Jest (o Mocha, o el *runner* nativo de Node).

<details>
<summary>Ver versión original del material (C# / .NET)</summary>

```text
# Package Manager (Visual Studio)
Install-Package Selenium.WebDriver

# .NET CLI
dotnet add package Selenium.WebDriver

# Como referencia en el .csproj
<PackageReference Include="Selenium.WebDriver" Version="4.7.0" />
```

> 🔄 La versión 4.7.0 es de fines de 2022; la actual es la 4.51 (octubre de 2026). Conviene no fijar una versión vieja: `dotnet add package Selenium.WebDriver` instala la última.

</details>

### 2.2 Los drivers de los navegadores

WebDriver soporta los principales navegadores (Chrome, Chromium, Firefox, Safari, Edge). Cada navegador provee su **propio driver**, que no viene con la biblioteca. El material describe **tres formas estables** de instalarlo y menciona una cuarta, **Selenium Manager**, que decide no usar "porque aún está en beta".

> 🔄 **Actualización importante — Selenium Manager.** Desde **Selenium 4.6** (fines de 2022), Selenium incluye **Selenium Manager**, que **descarga y configura automáticamente el driver correcto** (y, si hace falta, el propio navegador en su versión **Chrome for Testing**) cuando no hay uno en el PATH. Sigue numerado como 0.x (formalmente "beta"), pero es **el mecanismo por defecto y el recomendado** por el proyecto Selenium. En la práctica, **hoy no hace falta ninguna de las tres opciones del material**: alcanza con instalar la biblioteca y ejecutar.
>
> ```javascript
> const { Builder, Browser } = require('selenium-webdriver');
> const driver = await new Builder().forBrowser(Browser.CHROME).build(); // Selenium Manager resuelve el driver
> ```
>
> Las opciones del material siguen siendo útiles en casos especiales (redes sin acceso a internet, versiones fijas por política corporativa):
>
> | Opción del material | Qué hace | Estado |
> |---|---|---|
> | **Software de gestión de drivers** (en .NET, `WebDriverManager.Net`: `new DriverManager().SetUpDriver(new ChromeConfig());`) | Biblioteca de terceros que descarga el driver que coincide con el navegador instalado (los navegadores se actualizan solos, pero los drivers no) | Reemplazado por Selenium Manager en la mayoría de los casos |
> | **Variable de entorno PATH** | Descargar el driver a mano y agregar su carpeta al PATH (`echo %PATH%`, `setx PATH "%PATH%;C:\WebDriver\bin"`, probar con `chromedriver.exe`). El material la recomendaba para código que va a producción | Válida, pero obliga a actualizar el driver a mano con cada versión del navegador |
> | **Ubicación fija en el código** (`new ChromeDriver(@"C:\WebDriver\bin")`) | Indicar la ruta del driver en el código. Simple, pero frágil entre máquinas | Desaconsejada |
>
> Otros datos desactualizados: la salida de ejemplo muestra **ChromeDriver 95** (2021) y el sitio `chromedriver.chromium.org`; desde Chrome 115 los drivers se publican en **Chrome for Testing** (`googlechromelabs.github.io/chrome-for-testing`). El material también menciona **Internet Explorer**, retirado por Microsoft en junio de 2022 (sobrevive como "modo IE" dentro de Edge).

📚 *IFTS S10* · [Selenium Manager](https://www.selenium.dev/documentation/selenium_manager/)

---

## 3. El primer script: los 8 comandos básicos

Lo único que hace Selenium es **enviar comandos al navegador** (para que haga algo) o **pedirle información**. Casi todo es una combinación de **ocho comandos básicos**:

| # | Comando | JavaScript (`selenium-webdriver`) | C# (material) |
|---|---|---|---|
| 1 | **Iniciar la sesión** (abrir el navegador) | `const driver = await new Builder().forBrowser(Browser.CHROME).build();` | `IWebDriver driver = new ChromeDriver();` |
| 2 | **Acción del navegador** (navegar) | `await driver.get('https://www.selenium.dev/selenium/web/web-form.html');` | `driver.Navigate().GoToUrl("...");` |
| 3 | **Pedir información del navegador** (título, tamaño, posición, cookies, alertas...) | `const title = await driver.getTitle();` | `var title = driver.Title;` |
| 4 | **Estrategia de espera** | `await driver.manage().setTimeouts({ implicit: 500 });` | `driver.Manage().Timeouts().ImplicitWait = TimeSpan.FromMilliseconds(500);` |
| 5 | **Encontrar un elemento** | `const textBox = await driver.findElement(By.name('my-text'));` | `var textBox = driver.FindElement(By.Name("my-text"));` |
| 6 | **Acción sobre un elemento** | `await textBox.sendKeys('Selenium'); await submitButton.click();` | `textBox.SendKeys("Selenium"); submitButton.Click();` |
| 7 | **Pedir información del elemento** | `const value = await message.getText();` | `var value = message.Text;` |
| 8 | **Finalizar la sesión** (cerrar el navegador y liberar recursos) | `await driver.quit();` | `driver.Quit();` |

Sobre la **espera** (comando 4): sincronizar el código con el estado del navegador es **uno de los mayores desafíos** de Selenium. Hay que asegurarse de que el elemento **esté en la página** y en un **estado que permita interactuar** antes de usarlo. El material advierte que la **espera implícita suele ser una mala solución** (dependemos de que "las cosas se hagan solas"), pero es la más fácil de mostrar; las alternativas están en la sección 5.

### 3.1 Juntando todo: el script completo

```javascript
// first-script.test.js — ejecutar con: npx jest first-script.test.js
const { Builder, Browser, By } = require('selenium-webdriver');

jest.setTimeout(30000); // las pruebas de navegador tardan más que las unitarias

describe('Formulario web de ejemplo de Selenium', () => {
  let driver;

  beforeAll(async () => {
    driver = await new Builder().forBrowser(Browser.CHROME).build(); // 1. iniciar sesión
  });

  afterAll(async () => {
    await driver.quit(); // 8. finalizar sesión (siempre, aunque la prueba falle)
  });

  test('enviar el formulario muestra "Received!"', async () => {
    await driver.get('https://www.selenium.dev/selenium/web/web-form.html'); // 2
    expect(await driver.getTitle()).toBe('Web form'); // 3

    await driver.manage().setTimeouts({ implicit: 500 }); // 4

    const textBox = await driver.findElement(By.name('my-text')); // 5
    const submitButton = await driver.findElement(By.css('button'));

    await textBox.sendKeys('Selenium'); // 6
    await submitButton.click();

    const message = await driver.findElement(By.id('message'));
    expect(await message.getText()).toBe('Received!'); // 7
  });
});
```

El script **combina** las herramientas de pruebas unitarias de las semanas 6 y 7 (estructura AAA, aserciones, *setup/teardown*) con los comandos de Selenium para automatizar la interfaz web.

<details>
<summary>Ver versión original del material (C#)</summary>

```csharp
using System;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using OpenQA.Selenium;
using OpenQA.Selenium.Chrome;

namespace SeleniumDocs.GettingStarted
{
    [TestClass]
    public class FirstScriptTest
    {
        [TestMethod]
        public void ChromeSession()
        {
            IWebDriver driver = new ChromeDriver();
            driver.Navigate().GoToUrl("https://www.selenium.dev/selenium/web/web-form.html");
            var title = driver.Title;
            Assert.AreEqual("Web form", title);
            driver.Manage().Timeouts().ImplicitWait = TimeSpan.FromMilliseconds(500);
            var textBox = driver.FindElement(By.Name("my-text"));
            var submitButton = driver.FindElement(By.TagName("button"));
            textBox.SendKeys("Selenium");
            submitButton.Click();
            var message = driver.FindElement(By.Id("message"));
            var value = message.Text;
            Assert.AreEqual("Received!", value);
            driver.Quit();
        }
    }
}
```

> Notas: (1) este ejemplo usa **MSTest** (`[TestClass]`, `[TestMethod]`), no NUnit como las semanas 6 y 7; en NUnit sería `[TestFixture]` y `[Test]`. (2) Si una aserción falla, `driver.Quit()` **no se ejecuta** y el navegador queda abierto: conviene cerrarlo en un método de limpieza (`[TearDown]` / `[TestCleanup]`, o `afterAll` en Jest), como se ve en la sección 8.4.

</details>

📚 *IFTS S10*

---

## 4. Sesiones del driver y sus opciones

Una **sesión** se crea automáticamente al inicializar un driver, y se cierra con `quit()`. Puede ser **local** (el navegador se abre en nuestra computadora, la opción por defecto) o **remota** (en otra máquina). Hay opciones **comunes a todos los navegadores** y otras **específicas** de cada uno (ver la documentación de Selenium).

### 4.1 Opciones comunes

| Opción | Qué define |
|---|---|
| `browserName` | El navegador de la sesión. En una sesión remota, si no está instalado en la máquina remota, la creación de la sesión **falla** |
| `browserVersion` | (Opcional) La versión del navegador. Si se especifica, esa versión debe estar instalada en la máquina remota o la sesión falla. 🔄 Con Selenium Manager también se pueden usar etiquetas como `stable`, `beta` o `dev`, y la descarga automáticamente |
| `pageLoadStrategy` | Cuándo se considera "cargada" la página (ver abajo) |
| `platformName` | El sistema operativo de la máquina remota |
| `acceptInsecureCerts` | Si se aceptan certificados TLS **vencidos o inválidos**. En `false`, un certificado problemático lanza un error; en `true`, el navegador lo acepta (útil en entornos de prueba con certificados propios) |

**Estrategias de carga de la página** (útiles cuando una página es muy pesada):

| Estrategia | Cuándo devuelve el control `get()` / la navegación | `document.readyState` |
|---|---|---|
| **`normal`** (por defecto) | Cuando la página cargó **por completo**, con todos sus recursos | `complete` |
| **`eager`** | Cuando el **DOM está listo**, aunque imágenes o videos sigan cargando | `interactive` |
| **`none`** | **Inmediatamente**, sin esperar ningún recurso | — |

```javascript
const { Builder, Browser } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

const options = new chrome.Options();
options.setPageLoadStrategy('eager'); // 'normal' | 'eager' | 'none'
options.setAcceptInsecureCerts(true);

const driver = await new Builder()
  .forBrowser(Browser.CHROME)
  .setChromeOptions(options)
  .build();
try {
  await driver.get('https://example.com');
} finally {
  await driver.quit();
}
```

<details>
<summary>Ver versión original del material (C#)</summary>

```csharp
using OpenQA.Selenium;
using OpenQA.Selenium.Chrome;

namespace pageLoadStrategy {
  class pageLoadStrategy {
    public static void Main(string[] args) {
      var chromeOptions = new ChromeOptions();
      chromeOptions.PageLoadStrategy = PageLoadStrategy.Normal; // o .Eager, o .None
      IWebDriver driver = new ChromeDriver(chromeOptions);
      try {
        driver.Navigate().GoToUrl("https://example.com");
      } finally {
        driver.Quit();
      }
    }
  }
}
```

El material repite el mismo ejemplo tres veces, cambiando solo `PageLoadStrategy.Normal`, `.Eager` y `.None`.

</details>

### 4.2 *Timeouts*

Un *timeout* es el **tiempo máximo de espera**: si una operación tarda más, se lanza un error. Hay tres:

| *Timeout* | Qué limita | Valor por defecto |
|---|---|---|
| **Script** | Cuánto puede durar un script que se ejecuta en el navegador | 30.000 ms (30 s) |
| **Page Load** | Cuánto puede tardar en cargar una página; si se supera, se interrumpe y se lanza `TimeoutError` | 300.000 ms (5 min) |
| **Implicit Wait** | Cuánto se reintenta la **búsqueda de elementos** (sección 5.4) | 0 (desactivada) |

```javascript
await driver.manage().setTimeouts({ script: 30000, pageLoad: 300000, implicit: 0 });
const timeouts = await driver.manage().getTimeouts();
```

### 4.3 *Proxy*

Un **servidor *proxy*** es un intermediario entre cliente y servidor. En automatización sirve para **capturar el tráfico** de red, **simular** (*mockear*) llamadas al *backend** y acceder al sitio bajo **topologías de red complejas** o políticas corporativas estrictas.

```javascript
const proxy = require('selenium-webdriver/proxy');
const chrome = require('selenium-webdriver/chrome');

const options = new chrome.Options().addArguments('--ignore-certificate-errors');
const driver = await new Builder()
  .forBrowser(Browser.CHROME)
  .setChromeOptions(options)
  .setProxy(proxy.manual({ https: '<HOST:PORT>' }))
  .build();
await driver.get('https://www.selenium.dev/');
```

<details>
<summary>Ver versión original del material (C#)</summary>

```csharp
using OpenQA.Selenium;
using OpenQA.Selenium.Chrome;
public class ProxyTest {
  public static void Main() {
    ChromeOptions options = new ChromeOptions();
    Proxy proxy = new Proxy();
    proxy.Kind = ProxyKind.Manual;
    proxy.IsAutoDetect = false;
    proxy.SslProxy = "<HOST:PORT>";
    options.Proxy = proxy;
    options.AddArgument("ignore-certificate-errors");
    IWebDriver driver = new ChromeDriver(options);
    driver.Navigate().GoToUrl("https://www.selenium.dev/");
  }
}
```

</details>

### 4.4 *Remote WebDriver*

Se usa igual que el local, pero el navegador corre en **otra máquina**. Tiene dos partes: el **cliente** (nuestras pruebas) y el **servidor** (Selenium Server / Grid, que aloja los navegadores). Para conectarse se indica la **URL del servidor** y las opciones de la sección 4.1.

```javascript
const { Builder, Browser } = require('selenium-webdriver');
const firefox = require('selenium-webdriver/firefox');

const driver = await new Builder()
  .usingServer('http://localhost:4444') // URL de Selenium Grid / Server
  .forBrowser(Browser.FIREFOX)
  .setFirefoxOptions(new firefox.Options())
  .build();
await driver.get('http://www.google.com');
await driver.quit();
```

> 📌 La forma más simple de tener un servidor remoto para practicar es Docker: `docker run -d -p 4444:4444 --shm-size=2g selenium/standalone-chrome` y luego `usingServer('http://localhost:4444')`. La consola de Grid queda en `http://localhost:4444/ui`. Con `SELENIUM_REMOTE_URL=http://localhost:4444` como variable de entorno, `selenium-webdriver` usa el servidor remoto sin cambiar el código.

<details>
<summary>Ver versión original del material (C#)</summary>

```csharp
FirefoxOptions firefoxOptions = new FirefoxOptions();
IWebDriver driver = new RemoteWebDriver(new Uri("http://www.example.com"), firefoxOptions);
driver.Navigate().GoToUrl("http://www.google.com");
driver.Quit();

// Chrome 67 en Windows XP
var chromeOptions = new ChromeOptions();
chromeOptions.BrowserVersion = "67";
chromeOptions.PlatformName = "Windows XP";
IWebDriver driver = new RemoteWebDriver(new Uri("http://www.example.com"), chromeOptions);
driver.Navigate().GoToUrl("http://www.google.com");
driver.Quit();
```

> 🔄 El ejemplo de **Chrome 67 sobre Windows XP** (2018 y 2001) es ilustrativo, pero hoy ninguna nube ni Grid ofrece esa combinación. El material describe el servidor como "un *servlet* de Java"; en Selenium Grid 4 es una aplicación Java independiente (`java -jar selenium-server-<versión>.jar standalone`).

</details>

### 4.5 *LocalFileDetector*: subir archivos a una máquina remota

Si una prueba remota debe **subir un archivo**, el archivo está en **nuestra** máquina y no en la remota. El ***LocalFileDetector*** transfiere automáticamente el archivo local al servidor remoto durante la ejecución. No viene activado por defecto:

```javascript
const remote = require('selenium-webdriver/remote');

driver.setFileDetector(new remote.FileDetector());

await driver.get('https://the-internet.herokuapp.com/upload');
const upload = await driver.findElement(By.id('file-upload'));
await upload.sendKeys('/ruta/local/a/darkbulb.jpg'); // se transfiere al nodo remoto
```

<details>
<summary>Ver versión original del material (C#)</summary>

```csharp
var allowsDetection = this.driver as IAllowsFileDetection;
if (allowsDetection != null)
{
    allowsDetection.FileDetector = new LocalFileDetector();
}

driver.Navigate().GoToUrl("http://sso.dev.saucelabs.com/test/guinea-file-upload");
IWebElement upload = driver.FindElement(By.Id("myfile"));
upload.SendKeys(@"/Users/sso/the/local/path/to/darkbulb.jpg");
```

</details>

📚 *IFTS S10*

---

## 5. Esperas (*waits*): sincronizar la prueba con el navegador

### 5.1 El problema: condiciones de carrera

Se suele decir que WebDriver tiene una **API bloqueante**: es una biblioteca que corre **fuera del navegador** y le envía instrucciones. Pero la plataforma web es **asíncrona por naturaleza**, y WebDriver **no lleva un registro en tiempo real del estado del DOM**. La mayoría de los problemas con Selenium vienen de ese **desfasaje** (*race condition*) entre el navegador y las instrucciones; por ejemplo, navegar a una página y recibir un error ***no such element*** al buscar un elemento.

**Ejemplo.** Este documento agrega un párrafo **después** de terminar de cargar:

```html
<!doctype html>
<meta charset=utf-8>
<title>Race Condition Example</title>
<script>
  var initialised = false;
  window.addEventListener("load", function() {
    var newElement = document.createElement("p");
    newElement.textContent = "Hello from JavaScript!";
    document.body.appendChild(newElement);
    initialised = true;
  });
</script>
```

Estas instrucciones parecen inocentes:

```javascript
await driver.get('file:///race_condition.html');
const element = await driver.findElement(By.css('p'));
expect(await element.getText()).toBe('Hello from JavaScript!');
```

El problema: la estrategia de carga por defecto espera a que `document.readyState` sea `complete` antes de volver de `get()`. Como el `<p>` se agrega **después**, la búsqueda puede ocurrir **antes** de que exista: la prueba falla **a veces sí y a veces no** (una **prueba intermitente**, *flaky*). No hay garantías sobre elementos o eventos que ocurren de forma asíncrona sin una espera explícita.

> 🔄 **Aclaración.** El material dice que el script "podría no terminar nunca". En realidad, lo que ocurre es que `findElement` **falla de inmediato** con `NoSuchElementError` si el elemento todavía no está (o lo encuentra si llegó a tiempo): el resultado es **impredecible**, no un bloqueo infinito.

**Lo que sí está garantizado:** los comandos normales sobre elementos (`click`, `sendKeys`) son **sincrónicos** respecto del navegador: no vuelven hasta que el navegador completó el comando. Las excepciones son las **acciones avanzadas** de teclado y mouse (*Actions API*), diseñadas como asíncronas.

**Esperar** es hacer que la prueba aguarde a que se cumpla algo antes de continuar. Para eso, la mayoría de los clientes de Selenium tienen un **paquete de esperas**; usarlo es una **espera explícita**.

### 5.2 Espera explícita

Detiene la ejecución hasta que **una condición se resuelva**. La condición se evalúa **repetidamente** (con cierta frecuencia) hasta que devuelva un valor **verdadero** o se agote el tiempo. Un valor "verdadero" es cualquier cosa que el lenguaje considere verdadera: un *string* no vacío, un número, `true`, un objeto (incluido un `WebElement`) o una lista **no vacía**. Cuando la condición se cumple, **su valor de retorno es el valor de retorno de la espera**. Si nunca se cumple, se lanza un **error de *timeout***.

```javascript
const { By, until } = require('selenium-webdriver');

await driver.get('file:///race_condition.html');
// Esperar hasta 2 s a que el <p> aparezca; until.elementLocated devuelve el elemento
const element = await driver.wait(until.elementLocated(By.css('p')), 2000);
expect(await element.getText()).toBe('Hello from JavaScript!');
```

La condición también puede ser una **función propia** (anónima o con nombre, para reutilizarla). La utilidad de espera **ignora los errores *no such element*** mientras reintenta, así que se puede escribir de forma concisa:

```javascript
// Condición personalizada: la página terminó su inicialización
await driver.wait(async () => driver.executeScript('return initialised;'), 2000);

// Buscar resultados después de una búsqueda
await driver.get('https://www.google.com/ncr');
await driver.findElement(By.name('q')).sendKeys('cheese', Key.ENTER);
const firstResult = await driver.wait(until.elementLocated(By.xpath('//a/h3')), 10000);
console.log(await firstResult.getText());
```

> En un entorno con varios hilos (C#, Java), la condición recibe **como parámetro** la referencia al driver, y conviene usar esa y no la del ámbito externo. En JavaScript no aplica.

**Opciones:** el tiempo de espera se puede **ajustar** para cada caso (a veces no conviene esperar el máximo, porque el costo de una condición que no se cumple es alto).

<details>
<summary>Ver versión original del material (C#)</summary>

```csharp
// El script con condición de carrera
driver.Navigate().GoToUrl("file:///race_condition.html");
IWebElement element = driver.FindElement(By.TagName("p"));
assertEquals(element.Text, "Hello from JavaScript!");

// Espera explícita
driver = new ChromeDriver();
driver.Url = "https://www.google.com/ncr";
driver.FindElement(By.Name("q")).SendKeys("cheese" + Keys.Enter);
WebDriverWait wait = new WebDriverWait(driver, TimeSpan.FromSeconds(10));
IWebElement firstResult = wait.Until(e => e.FindElement(By.XPath("//a/h3")));
Console.WriteLine(firstResult.Text);

// Versión concisa
using (var driver = new FirefoxDriver())
{
    var foo = new WebDriverWait(driver, TimeSpan.FromSeconds(3))
        .Until(drv => drv.FindElement(By.Name("q")));
    Debug.Assert(foo.Text.Equals("Hello from JavaScript!"));
}

// Ajustar el timeout
new WebDriverWait(driver, TimeSpan.FromSeconds(3)).Until(driver => driver.FindElement(By.Name("q")));
```

</details>

### 5.3 Condiciones esperadas

Como sincronizar el DOM es tan común, los clientes traen **condiciones predefinidas**. Varían según el lenguaje; en JavaScript están en el módulo `until`:

| Condición (material) | JavaScript (`until.…`) |
|---|---|
| La alerta está presente | `until.alertIsPresent()` |
| El elemento existe | `until.elementLocated(By...)` |
| El elemento es visible | `until.elementIsVisible(elemento)` |
| El título contiene | `until.titleContains('texto')` |
| El título es | `until.titleIs('texto')` |
| El elemento quedó desactualizado (*staleness*: ya no está en el DOM) | `until.stalenessOf(elemento)` |
| Texto visible | `until.elementTextIs(elemento, 'texto')` · `until.elementTextContains(...)` |
| (otras útiles) | `until.elementIsEnabled`, `until.urlContains`, `until.elementsLocated` |

### 5.4 Espera implícita

Con una **espera implícita**, WebDriver **sondea el DOM** durante cierto tiempo cada vez que busca **cualquier** elemento. Puede ser útil cuando los elementos tardan en aparecer. Está **desactivada por defecto** (valor 0); una vez establecida, **dura toda la sesión**.

```javascript
await driver.manage().setTimeouts({ implicit: 10000 });
await driver.get('http://somedomain/url_that_delays_loading');
const dynamicElement = await driver.findElement(By.name('dynamicElement'));
```

> ⚠️ **No mezclar esperas implícitas y explícitas.** Combinarlas causa **tiempos de espera impredecibles**: por ejemplo, una implícita de 10 s con una explícita de 15 s puede terminar en un *timeout* a los **20 s**. La recomendación actual de la documentación de Selenium es **usar solo esperas explícitas**.

### 5.5 Espera fluida (*FluentWait*)

Una espera fluida define el **tiempo máximo** de espera **y la frecuencia** con que se verifica la condición, y puede **ignorar tipos de excepciones** específicas mientras espera (por ejemplo, `NoSuchElementException`). En JavaScript, `driver.wait` acepta directamente el intervalo de sondeo como cuarto parámetro:

```javascript
// driver.wait(condición, timeout, mensajeSiFalla, intervaloDeSondeo)
const foo = await driver.wait(
  until.elementLocated(By.id('foo')),
  30000,                                   // espera máxima: 30 s
  'El elemento #foo no apareció en 30 s',  // mensaje claro para el reporte
  5000,                                    // verificar cada 5 s
);
```

<details>
<summary>Ver versión original del material (C#)</summary>

```csharp
// Espera implícita
IWebDriver driver = new ChromeDriver();
driver.Manage().Timeouts().ImplicitWait = TimeSpan.FromSeconds(10);
driver.Url = "http://somedomain/url_that_delays_loading";
IWebElement dynamicElement = driver.FindElement(By.Name("dynamicElement"));

// Espera fluida
using (var driver = new FirefoxDriver())
{
    WebDriverWait wait = new WebDriverWait(driver, timeout: TimeSpan.FromSeconds(30))
    {
        PollingInterval = TimeSpan.FromSeconds(5),
    };
    wait.IgnoreExceptionTypes(typeof(NoSuchElementException));
    var foo = wait.Until(drv => drv.FindElement(By.Id("foo")));
}
```

</details>

> 📌 **Lo que nunca hay que hacer: esperas fijas.** `await driver.sleep(5000)` (o `Thread.Sleep(5000)`) espera **siempre** 5 segundos: si la página tarda 1 s, se pierden 4; si tarda 6, la prueba falla igual. Las esperas fijas hacen las *suites* **lentas e intermitentes**. Usar siempre una espera explícita **por condición**.

📚 *IFTS S11*

---

## 6. Elementos web: subir archivos, localizadores y buscadores

### 6.1 Subir archivos (*file upload*)

El diálogo de subida de archivos se maneja con Selenium cuando el `<input>` es de **tipo `file`**: no se abre el diálogo del sistema operativo, sino que se **envía la ruta** del archivo al campo con `sendKeys`. El archivo debe existir.

```javascript
const path = require('node:path');

await driver.get('https://the-internet.herokuapp.com/upload');
await driver.findElement(By.id('file-upload')).sendKeys(path.resolve('selenium-snapshot.jpg'));
await driver.findElement(By.id('file-submit')).click();
expect(await driver.getPageSource()).toContain('File Uploaded!');
```

<details>
<summary>Ver versión original del material (C#)</summary>

```csharp
using System;
using OpenQA.Selenium;
using OpenQA.Selenium.Chrome;
namespace SeleniumDocumentation.SeleniumPRs
{
    class FileUploadExample
    {
        static void Main(String[] args)
        {
            IWebDriver driver = new ChromeDriver();
            try
            {
                // Navigate to Url
                driver.Navigate().GoToUrl("https://the-internet.herokuapp.com/upload");
                driver.FindElement(By.Id("file-upload")).SendKeys("selenium-snapshot.jpg");
                driver.FindElement(By.Id("file-submit")).Submit();
                if (driver.PageSource.Contains("File Uploaded!"))
                {
                    Console.WriteLine("file uploaded");
                }
                else
                {
                    Console.WriteLine("file not uploaded");
                }
                driver.Quit();
            }
        }
    }
}
```

> Notas: el `try` del original no tiene `catch` ni `finally` (no compila tal cual); usa `Submit()`, que en Selenium 4 se desaconseja (sección 7); y `SendKeys` necesita una **ruta absoluta** al archivo.

</details>

### 6.2 ¿Qué es un localizador?

Un **localizador** (*locator*) es una forma de **identificar uno o más elementos** del DOM; es el argumento que reciben los métodos de búsqueda (`findElement`, `findElements`).

### 6.3 Localizadores tradicionales: las ocho estrategias

| Localizador | Localiza elementos... | JavaScript |
|---|---|---|
| **Nombre de clase** (*class name*) | Cuya clase **contiene** el valor (no admite nombres de clase compuestos) | `By.className('tomatoes')` |
| **Selector CSS** | Que coinciden con un **selector CSS** | `By.css('#fruits .tomatoes')` |
| **ID** | Cuyo atributo `id` coincide | `By.id('message')` |
| **Nombre** (*name*) | Cuyo atributo `name` coincide | `By.name('my-text')` |
| **Texto del enlace** (*link text*) | Enlaces `<a>` cuyo texto visible **coincide** | `By.linkText('More information...')` |
| **Texto parcial del enlace** | Enlaces cuyo texto visible **contiene** el valor (si hay varios, el primero) | `By.partialLinkText('More')` |
| **Nombre de etiqueta** (*tag name*) | Por etiqueta HTML | `By.tagName('button')` (equivale a `By.css('button')`) |
| **XPath** | Que coinciden con una expresión **XPath** | `By.xpath('//a/h3')` |

> 📌 El estándar W3C de WebDriver solo define cinco estrategias (CSS, *link text*, *partial link text*, *tag name* y XPath); las demás (id, name, class name) las **traducen las bibliotecas a selectores CSS**. Por eso, en este archivo los ejemplos de JavaScript usan casi siempre `By.css(...)`.

> 📌 **¿Qué localizador usar? Orden de preferencia de la industria:**
> 1. **Atributos dedicados a pruebas**: `data-testid`, `data-test`, `data-cy` (`By.css('[data-testid="btn-registrar"]')`). No cambian con el diseño ni con el texto. Pedírselos a desarrollo es una buena práctica de **diseño para la testeabilidad**.
> 2. **ID** único y estable (no generado automáticamente, como `ember123` o `mat-input-7`).
> 3. **`name`** en campos de formulario.
> 4. **Selector CSS** corto y semántico.
> 5. **Texto del enlace**, si el texto es estable (cuidado con sitios multilingües).
> 6. **XPath**, solo cuando no hay alternativa (por ejemplo, buscar por texto con `//button[normalize-space()="Registrarse"]`). Evitar los **XPath absolutos** (`/html/body/div[2]/div/form/button`): se rompen con cualquier cambio de estructura.

### 6.4 Localizadores relativos (Selenium 4)

Antes llamados ***Friendly Locators***. Sirven cuando **no es sencillo** construir un localizador para el elemento deseado, pero sí describir **dónde está** respecto de otro elemento fácil de localizar. Selenium usa la función de JavaScript **`getBoundingClientRect()`** para conocer el tamaño y la posición de los elementos. El punto de referencia puede ser un **localizador** o un **elemento** ya encontrado.

**Ejemplo:** un formulario con los campos "Email Address" (arriba) y "Password" (debajo), y los botones **Cancel** (izquierda) y **Submit** (derecha).

| Relación | Ejemplo | JavaScript |
|---|---|---|
| **Arriba** (*above*) | El `input` de email está **arriba** del campo contraseña | `locateWith(By.css('input')).above(By.id('password'))` |
| **Debajo** (*below*) | El `input` de contraseña está **debajo** del email | `locateWith(By.css('input')).below(By.id('email'))` |
| **A la izquierda** (*left of*) | El botón Cancel está a la **izquierda** de Submit | `locateWith(By.css('button')).toLeftOf(By.id('submit'))` |
| **A la derecha** (*right of*) | El botón Submit está a la **derecha** de Cancel | `locateWith(By.css('button')).toRightOf(By.id('cancel'))` |
| **Cerca** (*near*) | Un `input` a **50 px como máximo** de su etiqueta (útil cuando la posición varía con el tamaño de ventana) | `locateWith(By.css('input')).near(By.id('lbl-email'))` |
| **Encadenados** | Un botón **debajo** del email **y a la derecha** de Cancel | `locateWith(By.css('button')).below(By.id('email')).toRightOf(By.id('cancel'))` |

```javascript
const { By, locateWith } = require('selenium-webdriver');
const passwordField = await driver.findElement(
  locateWith(By.css('input')).below(By.id('email')),
);
```

<details>
<summary>Ver versión original del material (C#)</summary>

```csharp
var emailLocator = RelativeBy.WithLocator(By.TagName("input")).Above(By.Id("password"));
var passwordLocator = RelativeBy.WithLocator(By.TagName("input")).Below(By.Id("email"));
var cancelLocator = RelativeBy.WithLocator(By.TagName("button")).LeftOf(By.Id("submit"));
var submitLocator = RelativeBy.WithLocator(By.TagName("button")).RightOf(By.Id("cancel"));
var emailLocator = RelativeBy.WithLocator(By.TagName("input")).Near(By.Id("lbl-email"));
var submitLocator = RelativeBy.WithLocator(By.TagName("button")).Below(By.Id("email")).RightOf(By.Id("cancel"));
```

> Nota: en algunas líneas del material aparece `By.tagName` con minúscula, que es la sintaxis de Java; en C# es `By.TagName`.

</details>

📚 *IFTS S11*

### 6.5 Buscadores (*finders*)

Obtener referencias a elementos es uno de los aspectos fundamentales de Selenium. Para los ejemplos, este HTML:

```html
<ol id="vegetables">
  <li class="potatoes">…</li>
  <li class="onions">…</li>
  <li class="tomatoes"><span>Tomato is a Vegetable</span>…</li>
</ol>
<ul id="fruits">
  <li class="bananas">…</li>
  <li class="apples">…</li>
  <li class="tomatoes"><span>Tomato is a Fruit</span>…</li>
</ul>
```

**Primer elemento coincidente.** `findElement` devuelve el **primer** elemento que coincide en el contexto dado. Con todo el DOM, `tomatoes` devuelve el de **vegetales**:

```javascript
const vegetable = await driver.findElement(By.className('tomatoes')); // "Tomato is a Vegetable"
```

**En un subconjunto del DOM:** para obtener el **segundo**, se busca primero un **ancestro único** del elemento deseado (que no lo sea del no deseado) y se busca **dentro** de él:

```javascript
const fruits = await driver.findElement(By.id('fruits'));
const fruit = await fruits.findElement(By.className('tomatoes')); // "Tomato is a Fruit"
```

**Localizador optimizado:** la búsqueda anidada envía **dos comandos** al navegador; con **un solo selector** CSS (o XPath) es un solo comando, algo más rápido:

```javascript
const fruit = await driver.findElement(By.css('#fruits .tomatoes'));
```

**Todos los elementos coincidentes:** `findElements` (en plural) devuelve una **lista**; si no hay coincidencias, una **lista vacía** (no un error):

```javascript
const plants = await driver.findElements(By.css('li')); // los 6 <li>

// Recorrer la colección
for (const p of await driver.findElements(By.css('p'))) {
  console.log(await p.getText());
}
```

**Elementos dentro de un elemento:** se encadena el elemento padre con `findElements`:

```javascript
const div = await driver.findElement(By.css('div'));
const paragraphs = await div.findElements(By.css('p'));
```

**Elemento activo** (el que tiene el **foco**):

```javascript
await driver.get('https://www.google.com');
await driver.findElement(By.css('[name="q"]')).sendKeys('webElement');
const attr = await driver.switchTo().activeElement().getAttribute('title');
```

<details>
<summary>Ver versión original del material (C#)</summary>

```csharp
var vegetable = driver.FindElement(By.ClassName("tomatoes"));

IWebElement fruits = driver.FindElement(By.Id("fruits"));
IWebElement fruit = fruits.FindElement(By.ClassName("tomatoes"));

var fruit = driver.FindElement(By.CssSelector("#fruits .tomatoes"));

IReadOnlyList<IWebElement> plants = driver.FindElements(By.TagName("li"));

// Recorrer los elementos <p>
IWebDriver driver = new FirefoxDriver();
try {
  driver.Navigate().GoToUrl("https://example.com");
  IList<IWebElement> elements = driver.FindElements(By.TagName("p"));
  foreach (IWebElement e in elements) {
    System.Console.WriteLine(e.Text);
  }
} finally {
  driver.Quit();
}

// Elementos dentro de un elemento
IWebElement element = driver.FindElement(By.TagName("div"));
IList<IWebElement> elements = element.FindElements(By.TagName("p"));

// Elemento activo
driver.Navigate().GoToUrl("https://www.google.com");
driver.FindElement(By.CssSelector("[name='q']")).SendKeys("webElement");
string attr = driver.SwitchTo().ActiveElement().GetAttribute("title");
```

</details>

📚 *IFTS S11*

---

## 7. Interacciones con elementos

Hay **cinco comandos básicos** sobre un elemento:

| Comando | Aplica a | Detalle | JavaScript |
|---|---|---|---|
| **Click** | Cualquier elemento | Se ejecuta en el **centro** del elemento. Si algo lo tapa, devuelve un error de **clic interceptado** (*element click intercepted*) | `await el.click()` |
| **Send keys** (enviar teclas) | Campos de texto y elementos editables (`contenteditable`) | Escribe las teclas indicadas; si el elemento no es editable, error de **estado inválido** (*invalid element state*) | `await el.sendKeys('webdriver', Key.ENTER)` |
| **Clear** (limpiar) | Campos de texto y elementos editables | Restablece el contenido; mismo error si no es editable | `await el.clear()` |
| **Submit** (enviar) | Elementos de formulario | 🔄 En Selenium 4 ya no es un comando propio sino un script; **se recomienda no usarlo** y hacer clic en el botón de envío | — (usar `click()` en el botón) |
| **Select** (seleccionar) | Listas `<select>` | Elegir opciones por texto visible, valor o índice | Clase `Select` (abajo) |

```javascript
const { Builder, Browser, By, Key } = require('selenium-webdriver');
const { Select } = require('selenium-webdriver/lib/select');

// Enviar texto y la tecla ENTER
await driver.get('https://google.com');
await driver.findElement(By.name('q')).sendKeys('webdriver', Key.ENTER);

// Escribir y luego limpiar
const searchInput = await driver.findElement(By.name('q'));
await searchInput.sendKeys('selenium');
await searchInput.clear();

// Seleccionar en un <select> (el material lo enumera pero no lo desarrolla)
await driver.get('https://www.selenium.dev/selenium/web/web-form.html');
const select = new Select(await driver.findElement(By.name('my-select')));
await select.selectByVisibleText('Two');
// también: selectByValue('2'), selectByIndex(1), getFirstSelectedOption()
```

<details>
<summary>Ver versión original del material (C#)</summary>

```csharp
// Send keys
using (var driver = new FirefoxDriver())
{
    driver.Navigate().GoToUrl("https://google.com");
    driver.FindElement(By.Name("q")).SendKeys("webdriver" + Keys.Enter);
}

// Clear
IWebDriver driver = new ChromeDriver();
try
{
    driver.Navigate().GoToUrl(@"https://www.google.com");
    IWebElement searchInput = driver.FindElement(By.Name("q"));
    searchInput.SendKeys("selenium");
    searchInput.Clear();
}
finally
{
    driver.Quit();
}
```

</details>

> 📌 **Acciones avanzadas** (*Actions API*): para pasar el mouse por encima (*hover*), arrastrar y soltar, doble clic, clic derecho o combinaciones de teclas, se usa `driver.actions()`:
>
> ```javascript
> const menu = await driver.findElement(By.id('menu'));
> await driver.actions().move({ origin: menu }).perform();             // hover
> await driver.actions().dragAndDrop(origen, destino).perform();        // arrastrar y soltar
> await driver.actions().doubleClick(elemento).perform();               // doble clic
> ```

📚 *IFTS S11*

---

## 8. Información de los elementos

Lo que se puede consultar sobre un elemento (en el rubro, su *information*):

| Consulta | Qué devuelve | JavaScript | C# (material) |
|---|---|---|---|
| **IsDisplayed** | `true` si el elemento **se muestra** en el contexto actual. No está definido en la especificación W3C (es imposible cubrir todos los casos), así que Selenium ejecuta una gran función de JavaScript con aproximaciones | `await el.isDisplayed()` | `.Displayed` |
| **IsEnabled** | `true` si está **habilitado** | `await el.isEnabled()` | `.Enabled` |
| **IsSelected** | `true` si está **seleccionado** (casillas, botones de opción, `<option>`) | `await el.isSelected()` | `.Selected` |
| **TagName** | El nombre de la **etiqueta** | `await el.getTagName()` | `.TagName` |
| **Size and Position** | Posición X e Y de la esquina superior izquierda, alto y ancho | `await el.getRect()` → `{ x, y, width, height }` | `.Location`, `.Size` |
| **Get CSS Value** | El valor **calculado** de una propiedad de estilo | `await el.getCssValue('color')` | `.GetCssValue("color")` |
| **Text Content** | El texto **renderizado** (visible) | `await el.getText()` | `.Text` |
| **Atributos o propiedades** | El valor en tiempo de ejecución de un atributo o propiedad del DOM | `await el.getAttribute('value')` | `.GetAttribute("value")` |

```javascript
await driver.get('https://www.selenium.dev/selenium/web/inputs.html');
const emailTxt = await driver.findElement(By.name('email_input'));
const isVisible = await emailTxt.isDisplayed();
const value = await emailTxt.getAttribute('value');

await driver.get('https://the-internet.herokuapp.com/checkboxes');
const checked = await driver
  .findElement(By.css("input[type='checkbox']:last-of-type"))
  .isSelected();

await driver.get('https://www.example.com');
const h1 = await driver.findElement(By.css('h1'));
console.log(await h1.getTagName(), await h1.getRect(), await h1.getText());
const color = await driver.findElement(By.linkText('More information...')).getCssValue('color');
```

> 🔄 **Notas sobre el material:** (1) en el último ejemplo C# se declara `emailTxt` pero se usa `eleSelLink.GetAttribute("value")`: es una errata de la documentación original; debería ser `emailTxt`. (2) En Selenium 4, `GetAttribute` combina atributo y propiedad; para ser explícitos existen `GetDomAttribute` (el atributo tal como está en el HTML) y `GetDomProperty` (el valor actual en el DOM). Para leer lo que el usuario escribió en un campo, conviene la **propiedad** `value`. (3) El enlace de example.com hoy dice "Learn more" en lugar de "More information...": los textos de sitios de terceros cambian, otra razón para no depender de ellos.

📚 *IFTS S11*

---

## 9. Interacciones con el navegador

### 9.1 Información y navegación

| Acción | JavaScript | C# (material) |
|---|---|---|
| Obtener el título | `await driver.getTitle()` | `driver.Title` |
| Obtener la URL actual | `await driver.getCurrentUrl()` | `driver.Url` |
| Atrás | `await driver.navigate().back()` | `driver.Navigate().Back()` |
| Adelante | `await driver.navigate().forward()` | `driver.Navigate().Forward()` |
| Actualizar | `await driver.navigate().refresh()` | `driver.Navigate().Refresh()` |

### 9.2 Alertas, confirmaciones y *prompts*

WebDriver tiene una API para los **tres tipos de ventanas emergentes nativas de JavaScript**. Las diseña el navegador y su personalización es limitada.

- **Alerta** (`alert`): muestra un mensaje y **un solo botón** (OK). Cerrarla con la X hace lo mismo que OK. WebDriver puede leer su texto y aceptarla.
- **Confirmación** (`confirm`): como la alerta, pero el usuario también puede **cancelar**.
- ***Prompt***: como la confirmación, pero además tiene un **campo de texto**. Con `sendKeys` se escribe la respuesta (reemplaza por completo el texto de ejemplo); cancelar no envía texto.

```javascript
const { until, By } = require('selenium-webdriver');

// Alerta
await driver.findElement(By.linkText('See an example alert')).click();
await driver.wait(until.alertIsPresent(), 5000);
let alert = await driver.switchTo().alert();
const text = await alert.getText();
await alert.accept(); // OK

// Confirmación
await driver.findElement(By.linkText('See a sample confirm')).click();
await driver.wait(until.alertIsPresent(), 5000);
alert = await driver.switchTo().alert();
await alert.dismiss(); // Cancelar

// Prompt
await driver.findElement(By.linkText('See a sample prompt')).click();
await driver.wait(until.alertIsPresent(), 5000);
alert = await driver.switchTo().alert();
await alert.sendKeys('Selenium');
await alert.accept();
```

<details>
<summary>Ver versión original del material (C#)</summary>

```csharp
// Alerta
driver.FindElement(By.LinkText("See an example alert")).Click();
IAlert alert = wait.Until(ExpectedConditions.AlertIsPresent());
string text = alert.Text;
alert.Accept();

// Confirmación
driver.FindElement(By.LinkText("See a sample confirm")).Click();
wait.Until(ExpectedConditions.AlertIsPresent());
IAlert alert = driver.SwitchTo().Alert();
string text = alert.Text;
alert.Dismiss();

// Prompt
driver.FindElement(By.LinkText("See a sample prompt")).Click();
IAlert alert = wait.Until(ExpectedConditions.AlertIsPresent());
alert.SendKeys("Selenium");
alert.Accept();
```

> 🔄 `ExpectedConditions` ya no forma parte del paquete principal de .NET: está en el paquete aparte **`DotNetSeleniumExtras.WaitHelpers`** (`SeleniumExtras.WaitHelpers.ExpectedConditions`), o se reemplaza por una lambda: `wait.Until(d => { try { return d.SwitchTo().Alert(); } catch (NoAlertPresentException) { return null; } })`.

</details>

### 9.3 *Cookies*

Una ***cookie*** es una pequeña porción de datos que un sitio web envía y se guarda en la computadora; se usa sobre todo para **reconocer al usuario** y recuperar su información. WebDriver permite manipularlas.

**Agregar una cookie:** solo acepta objetos JSON serializables definidos. Primero hay que **estar en el dominio** para el que la cookie será válida. Si la página de inicio es pesada, un truco es navegar antes a una página liviana del mismo sitio (por ejemplo, una página 404: `http://ejemplo.com/some404page`).

```javascript
await driver.get('https://example.com');

// Agregar
await driver.manage().addCookie({ name: 'key', value: 'value' });

// Obtener una cookie por nombre
await driver.manage().addCookie({ name: 'foo', value: 'bar' });
const cookie = await driver.manage().getCookie('foo');

// Obtener todas
const cookies = await driver.manage().getCookies();

// Eliminar una por nombre
await driver.manage().deleteCookie('test1');

// Eliminar todas
await driver.manage().deleteAllCookies();

// Atributo SameSite
await driver.manage().addCookie({ name: 'test1', value: 'cookie1', sameSite: 'Strict' });
await driver.manage().addCookie({ name: 'test2', value: 'cookie2', sameSite: 'Lax' });
```

**Atributo *SameSite*:** indica al navegador si la cookie se envía en peticiones **iniciadas por sitios de terceros**; se introdujo para prevenir ataques **CSRF** (*Cross-Site Request Forgery*).

| Valor | Comportamiento |
|---|---|
| **Strict** | La cookie **no** se envía en peticiones iniciadas por sitios de terceros |
| **Lax** | La cookie **se envía** en peticiones **GET** de navegación iniciadas por terceros |
| **None** 📌 | Se envía en **todas** las peticiones de terceros; exige el atributo `Secure` (HTTPS). Desde 2020, los navegadores tratan como **Lax** a las cookies sin `SameSite` |

> 📌 **Uso típico en pruebas:** inyectar la *cookie* de sesión (obtenida por API) para **saltear el login** en cada prueba y ahorrar tiempo; verificar que el sitio **no cree** cookies de seguimiento antes de que el usuario acepte el banner de cookies.

<details>
<summary>Ver versión original del material (C#)</summary>

```csharp
// Agregar
driver.Navigate().GoToUrl("https://example.com");
driver.Manage().Cookies.AddCookie(new Cookie("key", "value"));

// Obtener por nombre
driver.Manage().Cookies.AddCookie(new Cookie("foo", "bar"));
var cookie = driver.Manage().Cookies.GetCookieNamed("foo");

// Obtener todas
driver.Manage().Cookies.AddCookie(new Cookie("test1", "cookie1"));
driver.Manage().Cookies.AddCookie(new Cookie("test2", "cookie2"));
var cookies = driver.Manage().Cookies.AllCookies;

// Eliminar
driver.Manage().Cookies.DeleteCookieNamed("test1");
driver.Manage().Cookies.DeleteCookie(cookie);   // también por objeto

// Eliminar todas
driver.Manage().Cookies.DeleteAllCookies();

// SameSite
var cookie1Dictionary = new System.Collections.Generic.Dictionary<string, object>() {
  { "name", "test1" }, { "value", "cookie1" }, { "sameSite", "Strict" } };
var cookie1 = Cookie.FromDictionary(cookie1Dictionary);
var cookie2Dictionary = new System.Collections.Generic.Dictionary<string, object>() {
  { "name", "test2" }, { "value", "cookie2" }, { "sameSite", "Lax" } };
var cookie2 = Cookie.FromDictionary(cookie2Dictionary);
driver.Manage().Cookies.AddCookie(cookie1);
driver.Manage().Cookies.AddCookie(cookie2);
```

(En el material, cada ejemplo está envuelto en una clase con `Main`, `try` y `finally { driver.Quit(); }`.)

</details>

### 9.4 Ventanas y pestañas

WebDriver **no distingue** entre ventanas y pestañas. Cada una tiene un **identificador** (*window handle*) único que se mantiene durante la sesión.

**Cambiar de ventana:** al hacer clic en un enlace que abre una ventana nueva, el navegador la muestra, pero **WebDriver no sabe** cuál está activa: hay que **cambiar** explícitamente. Con dos ventanas, se recorre la lista y se cambia a la que **no es la original**:

```javascript
const originalWindow = await driver.getWindowHandle();
expect((await driver.getAllWindowHandles()).length).toBe(1);

await driver.findElement(By.linkText('new window')).click();

// Esperar a que haya 2 ventanas
await driver.wait(async () => (await driver.getAllWindowHandles()).length === 2, 10000);

// Cambiar a la nueva
for (const handle of await driver.getAllWindowHandles()) {
  if (handle !== originalWindow) {
    await driver.switchTo().window(handle);
    break;
  }
}
await driver.wait(until.titleIs('Selenium documentation'), 10000);
```

**Crear una ventana o pestaña nueva** (Selenium 4) — crea y **cambia automáticamente** a ella:

```javascript
await driver.switchTo().newWindow('tab');    // nueva pestaña
await driver.switchTo().newWindow('window'); // nueva ventana
```

**Cerrar una pestaña o ventana** y volver a la anterior:

```javascript
await driver.close();                            // cierra la ventana actual
await driver.switchTo().window(originalWindow);  // volver: si no, NoSuchWindowError
```

Si se olvida volver a una ventana válida después de cerrar, WebDriver queda apuntando a una ventana cerrada y lanza ***NoSuchWindow***.

**`close()` vs. `quit()`** — al terminar la sesión se llama a **`quit()`**, que:

- cierra **todas** las ventanas y pestañas de la sesión;
- cierra el proceso del **navegador**;
- cierra el proceso del **driver** en segundo plano;
- avisa a **Selenium Grid** que el navegador quedó libre para otra sesión.

No llamar a `quit()` deja **procesos y puertos** abiertos que pueden causar problemas más adelante. Los frameworks de prueba ofrecen ganchos de limpieza para hacerlo siempre:

```javascript
afterEach(async () => { await driver.quit(); }); // Jest / Mocha
```

<details>
<summary>Ver versión original del material (C#)</summary>

```csharp
string originalWindow = driver.CurrentWindowHandle;
Assert.AreEqual(driver.WindowHandles.Count, 1);
driver.FindElement(By.LinkText("new window")).Click();
wait.Until(wd => wd.WindowHandles.Count == 2);
foreach (string window in driver.WindowHandles)
{
    if (originalWindow != window)
    {
        driver.SwitchTo().Window(window);
        break;
    }
}
wait.Until(wd => wd.Title == "Selenium documentation");

driver.SwitchTo().NewWindow(WindowType.Tab);
driver.SwitchTo().NewWindow(WindowType.Window);

driver.Close();
driver.SwitchTo().Window(originalWindow);

driver.Quit();

// Con MSTest (Visual Studio UnitTesting)
[TestCleanup]
public void TearDown()
{
    driver.Quit();
}
```

</details>

### 9.5 Manejo del tamaño y la posición de la ventana

La **resolución** puede cambiar cómo se ve el sitio (responsividad, ver [Mobile y responsive](14-testing-mobile-y-responsive.md)), así que WebDriver permite mover y redimensionar la ventana:

```javascript
const { width, height, x, y } = await driver.manage().window().getRect(); // tamaño y posición
await driver.manage().window().setRect({ width: 1024, height: 768 });    // definir tamaño
await driver.manage().window().setRect({ x: 0, y: 0 });                  // mover arriba a la izquierda
await driver.manage().window().maximize();   // llena la pantalla sin tapar las barras del SO
await driver.manage().window().minimize();   // depende del gestor de ventanas; suele ir a la bandeja
await driver.manage().window().fullscreen(); // como presionar F11
```

<details>
<summary>Ver versión original del material (C#)</summary>

```csharp
int width = driver.Manage().Window.Size.Width;
int height = driver.Manage().Window.Size.Height;
System.Drawing.Size size = driver.Manage().Window.Size;

driver.Manage().Window.Size = new Size(1024, 768);

int x = driver.Manage().Window.Position.X;
int y = driver.Manage().Window.Position.Y;
Point position = driver.Manage().Window.Position;

driver.Manage().Window.Position = new Point(0, 0);
driver.Manage().Window.Maximize();
driver.Manage().Window.Minimize();
driver.Manage().Window.FullScreen();
```

</details>

### 9.6 Capturas de pantalla y ejecución de JavaScript

**Captura de pantalla** del contexto actual (WebDriver la devuelve codificada en **Base64**), o de **un elemento**:

```javascript
const fs = require('node:fs');

await driver.get('http://www.example.com');
fs.writeFileSync('screenshot.png', await driver.takeScreenshot(), 'base64');

const h1 = await driver.findElement(By.css('h1'));
fs.writeFileSync('screenshot_of_element.png', await h1.takeScreenshot(), 'base64');
```

> 📌 **Evidencia automática:** lo más útil es tomar una captura **cuando una prueba falla** (en un `afterEach` que revise el resultado) y adjuntarla al **reporte de defecto** ([Gestión de defectos](12-gestion-de-defectos.md), sección 4).

**Ejecutar un script** de JavaScript en el contexto de la página:

```javascript
const button = await driver.findElement(By.name('btnLogin'));
await driver.executeScript('arguments[0].click();', button);                         // clic por JS
const text = await driver.executeScript('return arguments[0].innerText', button);    // obtener un valor
await driver.executeScript("console.log('hello world')");                             // script directo
```

> ⚠️ Hacer **clic por JavaScript** saltea las verificaciones que haría un usuario real (que el elemento esté visible y no tapado). Úsalo solo como último recurso: si el clic normal falla por un elemento superpuesto, **puede ser un defecto real** que vale la pena reportar.

<details>
<summary>Ver versión original del material (C#)</summary>

```csharp
var driver = new ChromeDriver();
driver.Navigate().GoToUrl("http://www.example.com");
Screenshot screenshot = (driver as ITakesScreenshot).GetScreenshot();
screenshot.SaveAsFile("screenshot.png", ScreenshotImageFormat.Png);
// Formatos: Bmp, Gif, Jpeg, Png, Tiff

var webElement = driver.FindElement(By.CssSelector("h1"));
var elementScreenshot = (webElement as ITakesScreenshot).GetScreenshot();
elementScreenshot.SaveAsFile("screenshot_of_element.png");

IWebDriver driver = new ChromeDriver();
IJavaScriptExecutor js = (IJavaScriptExecutor) driver;
IWebElement button = driver.FindElement(By.Name("btnLogin"));
js.ExecuteScript("arguments[0].click();", button);
String text = (String)js.ExecuteScript("return arguments[0].innerText", button);
js.ExecuteScript("console.log('hello world')");
```

> 🔄 En Selenium 4.x para .NET, `SaveAsFile` **ya no recibe el formato** (`ScreenshotImageFormat` fue eliminado): siempre guarda PNG. Se usa `screenshot.SaveAsFile("screenshot.png")`.

</details>

📚 *IFTS S12*

---

## 10. Autenticador virtual (WebAuthn)

Las aplicaciones web pueden autenticar a los usuarios **sin contraseña** con un mecanismo de **clave pública** llamado ***Web Authentication*** (**WebAuthn**). WebAuthn define APIs para que un usuario cree una **credencial de clave pública** y la registre con un **autenticador**: un dispositivo de hardware (por ejemplo, una llave USB) o una entidad de software que guarda las credenciales y las entrega cuando se le piden. El **autenticador virtual** de Selenium **emula** esos autenticadores para poder probar.

> 📌 Hoy es especialmente relevante por las ***passkeys*** (llaves de acceso), basadas en WebAuthn, que muchos sitios ofrecen como reemplazo de la contraseña. Sin un autenticador virtual, no se podría automatizar el registro o el inicio de sesión con passkeys. Funciona en navegadores basados en **Chromium**.

**Opciones del autenticador virtual** (`VirtualAuthenticatorOptions`): protocolo (**CTAP2** o **U2F**), transporte (**USB**, NFC, BLE, interno), si tiene **clave residente**, si tiene **verificación de usuario**, si el usuario está **verificado** y si **consiente**.

**Operaciones:**

| Operación | Qué hace |
|---|---|
| Agregar autenticador | Crea un autenticador virtual con las propiedades dadas |
| Quitar autenticador | Elimina el autenticador agregado |
| Crear credencial **residente** | Credencial **con estado** (*discoverable*: el autenticador guarda también el identificador del usuario) |
| Crear credencial **no residente** | Credencial **sin estado** |
| Agregar credencial | Registra la credencial en el autenticador |
| Obtener credenciales | Lista las credenciales del autenticador |
| Borrar una / todas | Elimina una credencial por su ID, o todas |
| Definir usuario verificado | Simula **éxito o fallo** en la verificación del usuario (por ejemplo, la huella dactilar) |

```javascript
const { VirtualAuthenticatorOptions, Protocol, Transport } =
  require('selenium-webdriver/lib/virtual_authenticator');

const options = new VirtualAuthenticatorOptions();
options.setProtocol(Protocol.CTAP2);
options.setTransport(Transport.USB);
options.setHasResidentKey(true);
options.setHasUserVerification(true);
options.setIsUserVerified(true);

await driver.addVirtualAuthenticator(options);
// ... la prueba registra o usa una passkey en el sitio ...
const credentials = await driver.getCredentials();
expect(credentials.length).toBe(1);

await driver.setUserVerified(false);     // simular que la verificación biométrica falla
await driver.removeAllCredentials();
await driver.removeVirtualAuthenticator();
```

<details>
<summary>Ver versión original del material (C#)</summary>

```csharp
// Opciones
VirtualAuthenticatorOptions options = new VirtualAuthenticatorOptions()
  .SetIsUserVerified(true)
  .SetHasUserVerification(true)
  .SetIsUserConsenting(true)
  .SetTransport(VirtualAuthenticatorOptions.Transport.USB)
  .SetProtocol(VirtualAuthenticatorOptions.Protocol.U2F)
  .SetHasResidentKey(false);

// Agregar autenticador
((WebDriver)driver).AddVirtualAuthenticator(options);
List<Credential> credentialList = ((WebDriver)driver).GetCredentials();

// Quitar autenticador
String virtualAuthenticatorId = ((WebDriver)driver).AddVirtualAuthenticator(options);
((WebDriver)driver).RemoveVirtualAuthenticator(virtualAuthenticatorId);

// Credencial residente
byte[] credentialId = { 1, 2, 3, 4 };
byte[] userHandle = { 1 };
Credential residentCredential = Credential.CreateResidentCredential(
  credentialId, "localhost", base64EncodedPK, userHandle, 0);

// Credencial no residente
Credential nonResidentCredential = Credential.CreateNonResidentCredential(
  credentialId, "localhost", base64EncodedEC256PK, 0);

// Agregar credencial
((WebDriver)driver).AddCredential(nonResidentCredential);

// Obtener credenciales (CTAP2 con clave residente)
VirtualAuthenticatorOptions options = new VirtualAuthenticatorOptions()
  .SetProtocol(Protocol.CTAP2)
  .SetHasResidentKey(true)
  .SetHasUserVerification(true)
  .SetIsUserVerified(true);
((WebDriver)driver).AddVirtualAuthenticator(options);
((WebDriver)driver).AddCredential(residentCredential);
List<Credential> credentialList = ((WebDriver)driver).GetCredentials();

// Borrar una / todas
((WebDriver)driver).RemoveCredential(credentialId);
((WebDriver)driver).RemoveAllCredentials();

// Usuario verificado
VirtualAuthenticatorOptions options = new VirtualAuthenticatorOptions()
  .SetIsUserVerified(true);
```

> Nota: el material describe la credencial no residente como "Crea una credencial **residente** (sin estado)": es una errata; es **no residente**.

</details>

📚 *IFTS S12*

---

## 11. Organizar las pruebas: el patrón *Page Object*

> 📌 **Ampliación.** El material menciona el patrón *Page Object* en la Semana 8 ([TDD, ATDD y BDD](18-tdd-atdd-bdd.md), sección 7.2) como la forma de aplicar diseño orientado a objetos a la interfaz. Es **la** práctica estándar para que las pruebas de Selenium sean **mantenibles**: cada página (o componente) se representa con una clase que **encapsula sus localizadores y acciones**; las pruebas hablan en lenguaje del negocio y no conocen los detalles del HTML. Si cambia un localizador, se corrige **en un solo lugar**.

```javascript
// pages/web-form.page.js — Page Object del formulario de ejemplo de Selenium
const { By, until } = require('selenium-webdriver');
const { Select } = require('selenium-webdriver/lib/select');

class WebFormPage {
  static URL = 'https://www.selenium.dev/selenium/web/web-form.html';

  // Localizadores: el único lugar que conoce el HTML
  #texto = By.id('my-text-id');
  #password = By.name('my-password');
  #select = By.name('my-select');
  #checkbox2 = By.id('my-check-2');
  #enviar = By.css('button[type="submit"]');
  #mensaje = By.id('message');

  constructor(driver) {
    this.driver = driver;
  }

  async abrir() {
    await this.driver.get(WebFormPage.URL);
    return this;
  }

  async completar({ texto, password, opcion, marcarCheck2 }) {
    await this.driver.findElement(this.#texto).sendKeys(texto);
    await this.driver.findElement(this.#password).sendKeys(password);
    await new Select(await this.driver.findElement(this.#select)).selectByVisibleText(opcion);
    if (marcarCheck2) await this.driver.findElement(this.#checkbox2).click();
    return this;
  }

  async enviar() {
    await this.driver.findElement(this.#enviar).click();
    const mensaje = await this.driver.wait(until.elementLocated(this.#mensaje), 5000);
    return mensaje.getText();
  }
}
module.exports = { WebFormPage };
```

```javascript
// web-form.test.js — la prueba se lee como un caso de prueba
const { Builder, Browser } = require('selenium-webdriver');
const { WebFormPage } = require('./pages/web-form.page');

jest.setTimeout(30000);

describe('Formulario web', () => {
  let driver;
  beforeEach(async () => { driver = await new Builder().forBrowser(Browser.CHROME).build(); });
  afterEach(async () => { await driver.quit(); });

  test('envío con datos válidos muestra la confirmación', async () => {
    const pagina = await new WebFormPage(driver).abrir();
    await pagina.completar({ texto: 'Ana', password: 'Segura#2026', opcion: 'Two', marcarCheck2: true });
    expect(await pagina.enviar()).toBe('Received!');
  });
});
```

**Reglas del patrón:** los Page Objects **no contienen aserciones** (las hace la prueba); devuelven datos o el siguiente Page Object; exponen **acciones del usuario** (`completar`, `enviar`), no elementos sueltos.

---

## 12. Ejercicio práctico: automatizar el formulario web de Selenium

> 📌 **Ejercicio de práctica (ampliación).** El encuadre de la Semana 12 menciona un caso de estudio para "el TP2", que no forma parte de las fuentes. (El TP2 que aportó la cátedra —gestión de productos— está resuelto en [Pruebas unitarias](17-pruebas-unitarias-y-dobles.md), sección 12.) Este ejercicio integra los contenidos de las tres semanas sobre una página pública, preparada por el proyecto Selenium para practicar.

**Enunciado.** Sobre `https://www.selenium.dev/selenium/web/web-form.html`, automatizar con `selenium-webdriver` y Jest:

1. Que el título de la página sea "Web form".
2. Que el campo **"Disabled input"** esté **deshabilitado** y el campo **"Readonly input"** tenga el atributo `readonly`.
3. Completar el **texto**, la **contraseña**, el **área de texto**, elegir **"Three"** en el desplegable y marcar el **segundo checkbox**; verificar con `isSelected()` que quedó marcado.
4. Enviar el formulario y verificar el mensaje **"Received!"**, usando una **espera explícita** (no implícita ni fija).
5. Tomar una **captura de pantalla** si alguna prueba falla.

### Resolución modelo

```javascript
// web-form-completo.test.js
const fs = require('node:fs');
const { Builder, Browser, By, until } = require('selenium-webdriver');
const { Select } = require('selenium-webdriver/lib/select');

const URL = 'https://www.selenium.dev/selenium/web/web-form.html';
jest.setTimeout(30000);

describe('Formulario web de Selenium', () => {
  let driver;

  // 5. Evidencia: si el cuerpo de la prueba falla, se guarda una captura y se relanza el error
  async function conEvidencia(nombre, pasos) {
    try {
      await pasos();
    } catch (error) {
      fs.writeFileSync(`fallo-${nombre}.png`, await driver.takeScreenshot(), 'base64');
      throw error; // la prueba sigue fallando, pero queda la evidencia
    }
  }

  beforeAll(async () => {
    driver = await new Builder().forBrowser(Browser.CHROME).build();
  });

  beforeEach(async () => {
    await driver.get(URL); // cada prueba parte de la página limpia
  });

  afterAll(async () => {
    await driver.quit();
  });

  test('1. el título es "Web form"', () => conEvidencia('titulo', async () => {
    expect(await driver.getTitle()).toBe('Web form');
  }));

  test('2. los campos deshabilitado y de solo lectura se comportan como tales', () =>
    conEvidencia('campos-bloqueados', async () => {
      const disabled = await driver.findElement(By.name('my-disabled'));
      expect(await disabled.isEnabled()).toBe(false);

      const readonly = await driver.findElement(By.name('my-readonly'));
      expect(await readonly.getAttribute('readonly')).not.toBeNull();
    }));

  test('3 y 4. completar y enviar muestra "Received!"', () =>
    conEvidencia('enviar-formulario', async () => {
      await driver.findElement(By.id('my-text-id')).sendKeys('Ana Pérez');
      await driver.findElement(By.name('my-password')).sendKeys('Segura#2026');
      await driver.findElement(By.name('my-textarea')).sendKeys('Prueba automatizada');

      const select = new Select(await driver.findElement(By.name('my-select')));
      await select.selectByVisibleText('Three');
      expect(await (await select.getFirstSelectedOption()).getText()).toBe('Three');

      const check2 = await driver.findElement(By.id('my-check-2'));
      if (!(await check2.isSelected())) await check2.click();
      expect(await check2.isSelected()).toBe(true);

      await driver.findElement(By.css('button[type="submit"]')).click();

      const mensaje = await driver.wait(until.elementLocated(By.id('message')), 5000);
      expect(await mensaje.getText()).toBe('Received!');
    }));
});
```

> Por qué `conEvidencia`: Jest **no expone de forma oficial** en `afterEach` si la prueba que acaba de correr falló, así que la forma simple y robusta es capturar en el `catch` y relanzar el error. (Otra opción es un entorno o *reporter* de Jest que escuche el evento de prueba terminada.) **Cypress y Playwright toman la captura automáticamente** al fallar, una de sus ventajas (ver [Comparativa de herramientas](20b-comparativa-selenium-cypress-playwright.md)).

**Criterios de calidad que cumple la resolución:** un navegador por *suite* y una navegación limpia por prueba (**aislamiento**); localizadores por **id/name** (estables); **espera explícita** por condición; `quit()` **siempre** en `afterAll`; aserciones **en las pruebas**, con un objetivo por prueba.

---

## 13. Resumen

- **Selenium:** IDE (grabar), **WebDriver** (código, el más usado), **Grid** (paralelo y remoto). Gratuito, multinavegador y multilenguaje; requiere programar y mantener infraestructura.
- 🔄 **Selenium Manager** resuelve los drivers automáticamente desde Selenium 4.6: no hace falta configurar el PATH.
- **8 comandos básicos:** iniciar sesión, navegar, info del navegador, espera, buscar elemento, actuar, info del elemento, `quit()`.
- **Opciones de sesión:** `browserName`, `browserVersion`, `pageLoadStrategy` (normal / eager / none), `platformName`, `acceptInsecureCerts`; *timeouts* (script 30 s, carga 300 s, implícita 0); *proxy*; **Remote WebDriver**; *LocalFileDetector*.
- **Esperas:** la web es asíncrona → **condiciones de carrera**. Usar **esperas explícitas** por condición (`driver.wait(until...)`); la implícita dura toda la sesión; **no mezclar**; la fluida define frecuencia y excepciones ignoradas; **nunca** `sleep` fijo.
- **Localizadores:** 8 tradicionales (class, CSS, id, name, link text, partial link text, tag, XPath) + **relativos** (above, below, toLeftOf, toRightOf, near). Preferir `data-testid`/id estables.
- **Interacciones:** click, sendKeys, clear, (submit desaconsejado), select. **Información:** displayed, enabled, selected, tag, rect, CSS, text, atributos.
- **Navegador:** título, URL, back/forward/refresh; **alertas/confirmaciones/prompts**; **cookies** (SameSite Strict/Lax); **ventanas y pestañas** (handles, `newWindow`, `close` vs. `quit`); tamaño y posición; **capturas**; `executeScript`; **autenticador virtual** (WebAuthn, passkeys).
- **Page Object** para mantener las pruebas.

---

📚 **Fuentes de este archivo:** IFTS 29 — Semana 10 ("S11", secciones 2 a 4: Selenium, características, tipos de pruebas, elección de componentes, instalación, drivers, primer script, sesiones, opciones, *timeouts*, *proxy*, Remote WebDriver, LocalFileDetector) · Semana 11 ("S12", completa: esperas explícitas, opciones, condiciones esperadas, implícitas y fluidas, subida de archivos, localizadores tradicionales y relativos, buscadores, interacciones, información, bibliografía) · Semana 12 ("S13", completa: información y navegación, alertas, cookies, ventanas y pestañas, manejo de ventanas, capturas y scripts, autenticador virtual y credenciales) · [Documentación de Selenium](https://www.selenium.dev/documentation/) · [Selenium Manager](https://www.selenium.dev/documentation/selenium_manager/) · [Blog de Selenium — Selenium 4.51](https://www.selenium.dev/blog/) · QAlified, *Introducción a Selenium Testing* (bibliografía del material)
