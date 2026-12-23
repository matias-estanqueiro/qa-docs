# Comparativa: Selenium, Cypress y Playwright

> **Capítulo CTFL:** ⚠️ fuera del CTFL (herramientas concretas). Se relaciona con la **selección de herramientas** y los beneficios y riesgos de la automatización (FL-6.2.1, ver [Fundamentos de automatización](16-fundamentos-automatizacion.md)).
> **Fuentes:** 📌 **ampliación** (no proviene de las cursadas): documentación oficial de [Selenium](https://www.selenium.dev/documentation/), [Cypress](https://docs.cypress.io) y [Playwright](https://playwright.dev). Complementa [Selenium WebDriver](19-selenium-webdriver.md) y [Cypress](20-cypress.md).
> **Convenciones:** ver [Índice y guía](00-indice-y-guia.md).

---

## 1. Por qué este archivo

El material del IFTS enseña **Selenium** y **Cypress**, y compara ambos desde el punto de vista de Cypress ([Cypress](20-cypress.md), sección 2). Desde 2020 se sumó con fuerza un tercer protagonista, **Playwright** (creado por Microsoft por parte del equipo que antes hizo Puppeteer en Google), que hoy es una de las herramientas de automatización web más elegidas para proyectos nuevos. Conocer las tres permite **elegir con criterio** y entender las ofertas laborales, donde aparecen las tres.

---

## 2. Tabla comparativa

| Criterio | **Selenium WebDriver** | **Cypress** | **Playwright** |
|---|---|---|---|
| **Arquitectura** | Fuera del navegador; comandos por el protocolo estándar **W3C WebDriver** (y **WebDriver BiDi**) a través de un driver | **Dentro** del navegador, en el mismo ciclo que la app, con un proceso Node detrás | Fuera del navegador; controla los motores por **protocolos propios** (CDP y equivalentes para Firefox y WebKit) sobre una conexión persistente |
| **Lenguajes** | Java, C#, Python, Ruby, **JavaScript** (y más por la comunidad) | **JavaScript / TypeScript** | **JavaScript / TypeScript**, Python, Java, C# |
| **Navegadores** | Chrome, Edge, Firefox, **Safari real**, otros | Chromium (Chrome, Edge, Electron), Firefox; **WebKit experimental** | Chromium, Firefox, **WebKit** (motor de Safari) incluidos y versionados con la herramienta |
| **Esperas** | **Manuales**: esperas explícitas que escribe quien prueba | **Automáticas**: reintento de consultas y aserciones | **Automáticas** (*auto-wait*) en acciones y en aserciones web (`expect(locator)...`) |
| **Varias pestañas / ventanas / dominios** | ✅ Sí | ❌ Una pestaña; varios dominios con `cy.origin()` | ✅ Sí (pestañas, ventanas, contextos aislados) |
| **Ejecución en paralelo** | Con **Selenium Grid** o el *runner* (JUnit, TestNG, Jest) | De pago con **Cypress Cloud** (o soluciones de la comunidad) | **Incluida y gratuita** (*workers* del propio *runner*) |
| **Depuración** | La del lenguaje/IDE; capturas a mano | ***Time travel*** en el *Command Log*, capturas y video | **Trace Viewer** (línea de tiempo con DOM, red y consola de cada paso), modo UI, capturas y video |
| **Control de red** | Con BiDi / CDP (más trabajo) | `cy.intercept()` (muy simple) | `page.route()` (muy simple) |
| **Móvil** | Con **Appium** (apps nativas e híbridas) | Solo *viewports* (emulación de tamaño) | **Emulación de dispositivos** (tamaño, *user agent*, táctil); no apps nativas |
| **Pruebas de API** | No incluidas (otra biblioteca) | `cy.request()` | `request` (*APIRequestContext*) |
| **Pruebas de componentes** | No | ✅ Sí | Experimental |
| **Grabador** | Selenium IDE | Cypress Studio | `npx playwright codegen` |
| **Comunidad y antigüedad** | La más grande y antigua (desde 2004); estándar W3C | Muy grande en el mundo JavaScript (desde 2017) | Crecimiento muy rápido (desde 2020) |
| **Licencia** | Apache 2.0, gratuita | MIT, gratuita (Cloud pago) | Apache 2.0, gratuita |

---

## 3. ¿Cuál elegir?

| Situación | Elección razonable | Por qué |
|---|---|---|
| El equipo programa en **Java, C# o Python** y quiere que QA y desarrollo compartan el lenguaje | **Selenium** o **Playwright** | Cypress es solo JS/TS |
| Hay que probar en **Safari real** o en una **matriz grande** de navegadores, sistemas operativos y versiones (incluidas nubes como BrowserStack) | **Selenium** | Es el estándar W3C que soportan todos los proveedores |
| Se automatizan también **apps móviles nativas** | **Selenium + Appium** | Comparten el protocolo WebDriver |
| Equipo **JavaScript**, aplicación moderna (React, Vue, Angular) y se valora la **experiencia de desarrollo** y la depuración visual | **Cypress** | *Time travel*, recarga en vivo, pruebas de componentes |
| Proyecto **nuevo**, se busca velocidad, paralelismo gratuito, **varias pestañas** o dominios, y cobertura de **WebKit** | **Playwright** | Esperas automáticas, *workers*, Trace Viewer, tres motores |
| Ya hay una *suite* grande y estable en una herramienta | **La que ya está** | Migrar tiene un costo alto; se migra solo si hay un problema concreto que la herramienta actual no resuelve |

> **Lo que no cambia con la herramienta:** el **diseño de las pruebas** (técnicas de [Caja negra](07-tecnicas-caja-negra.md)–[Basadas en la experiencia](09-tecnicas-basadas-en-experiencia.md)), la **pirámide** (pocas pruebas de interfaz, muchas de API y unitarias), los **localizadores estables**, el patrón **Page Object**, los **datos controlados** y la gestión de la **intermitencia**. Quien domina esos principios con una herramienta aprende otra en semanas.

---

## 4. La misma prueba en las tres herramientas

El caso: en el formulario de ejemplo de Selenium (`https://www.selenium.dev/selenium/web/web-form.html`), escribir un texto, enviar y verificar el mensaje "Received!".

**Selenium WebDriver (JavaScript + Jest)** — ver [Selenium WebDriver](19-selenium-webdriver.md), sección 3.1:

```javascript
const { Builder, Browser, By, until } = require('selenium-webdriver');

test('enviar el formulario muestra "Received!"', async () => {
  const driver = await new Builder().forBrowser(Browser.CHROME).build();
  try {
    await driver.get('https://www.selenium.dev/selenium/web/web-form.html');
    await driver.findElement(By.name('my-text')).sendKeys('Selenium');
    await driver.findElement(By.css('button')).click();
    const message = await driver.wait(until.elementLocated(By.id('message')), 5000); // espera explícita
    expect(await message.getText()).toBe('Received!');
  } finally {
    await driver.quit();
  }
}, 30000);
```

**Cypress** — ver [Cypress](20-cypress.md):

```javascript
it('enviar el formulario muestra "Received!"', () => {
  cy.visit('https://www.selenium.dev/selenium/web/web-form.html');
  cy.get('[name="my-text"]').type('Cypress');
  cy.get('button').click();
  cy.get('#message').should('have.text', 'Received!'); // espera automática
});
```

**Playwright Test:**

```javascript
// tests/web-form.spec.js
const { test, expect } = require('@playwright/test');

test('enviar el formulario muestra "Received!"', async ({ page }) => {
  await page.goto('https://www.selenium.dev/selenium/web/web-form.html');
  await page.getByLabel('Text input').fill('Playwright');
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.locator('#message')).toHaveText('Received!'); // espera automática
});
```

**Diferencias visibles:**

- **Selenium** necesita crear y cerrar el driver y escribir la **espera explícita**.
- **Cypress** no usa `async/await` (cola de comandos) y espera solo.
- **Playwright** usa `async/await` **y** espera solo; el *fixture* `page` se crea y se cierra automáticamente; y promueve los **localizadores orientados al usuario** (`getByRole`, `getByLabel`, `getByText`), que además verifican indirectamente la **accesibilidad** (si un botón no tiene nombre accesible, `getByRole` no lo encuentra).

---

## 5. Ejemplo mínimo de Playwright

### 5.1 Instalación y ejecución

```bash
npm init playwright@latest        # asistente: crea la configuración, una carpeta tests/ y descarga los navegadores
npx playwright test               # ejecuta todo, en paralelo y headless, en los 3 motores configurados
npx playwright test --ui          # modo UI interactivo (similar a cypress open)
npx playwright test --project=webkit --headed   # un solo navegador, viendo la ventana
npx playwright show-report        # informe HTML de la última ejecución
npx playwright codegen https://www.selenium.dev/selenium/web/web-form.html   # grabador
```

### 5.2 Configuración

```javascript
// playwright.config.js
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:8080',
    trace: 'on-first-retry',          // guarda un trace cuando una prueba se reintenta
    screenshot: 'only-on-failure',    // evidencia automática
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'mobile-safari', use: { ...devices['iPhone 13'] } }, // emulación móvil (ver 14)
  ],
});
```

### 5.3 Una prueba con red simulada, varias pestañas y API

```javascript
// tests/registro.spec.js
const { test, expect } = require('@playwright/test');

test.describe('Registro de postulantes', () => {
  test('muestra el error de email duplicado (respuesta simulada)', async ({ page }) => {
    // equivalente a cy.intercept
    await page.route('**/api/users', (route) =>
      route.fulfill({ status: 409, json: { error: 'EMAIL_DUPLICADO' } }),
    );

    await page.goto('/register');
    await page.getByTestId('nombre').fill('Ana');
    await page.getByTestId('apellido').fill('Pérez');
    await page.getByTestId('email').fill('ya.existe@ejemplo.com');
    await page.getByTestId('password').fill('Segura2026');
    await page.getByTestId('cv').setInputFiles('fixtures/cv_valido.pdf');
    await page.getByTestId('terminos').check();
    await page.getByTestId('btn-registrar').click();

    const error = page.getByTestId('error-email');
    await expect(error).toContainText('Este email ya está en uso. ¿Deseas iniciar sesión?');
    await expect(error.getByRole('link')).toHaveAttribute('href', /login\.html/);
  });

  test('los términos se abren en una pestaña nueva', async ({ page, context }) => {
    await page.goto('/register');
    const [nuevaPestana] = await Promise.all([
      context.waitForEvent('page'),                       // esperar la pestaña nueva
      page.getByRole('link', { name: 'Términos y condiciones' }).click(),
    ]);
    await expect(nuevaPestana).toHaveTitle(/Términos/);
  });

  test('la API crea el usuario (prueba de API, sin navegador)', async ({ request }) => {
    const res = await request.post('/api/users', {
      data: { nombre: 'Ana', email: `ana.${Date.now()}@ejemplo.com` },
    });
    expect(res.status()).toBe(201);
    expect(await res.json()).toHaveProperty('id');
  });
});
```

> `getByTestId` busca por el atributo `data-testid` por defecto (configurable con `testIdAttribute`).

---

## 6. Resumen

- **Selenium:** estándar W3C, multilenguaje, la mayor cobertura de navegadores y la base de Appium; más código propio (esperas, infraestructura).
- **Cypress:** dentro del navegador, solo JS/TS, excelente experiencia de desarrollo y depuración; una pestaña; paralelismo pago.
- **Playwright:** multilenguaje, tres motores (incluido WebKit), esperas automáticas, varias pestañas, paralelismo gratuito y Trace Viewer.
- La herramienta importa menos que los **principios**: diseño de casos, pirámide, localizadores estables, Page Object, datos controlados y cero esperas fijas.

---

📚 **Fuentes de este archivo:** ampliación propia a partir de la documentación oficial de [Selenium](https://www.selenium.dev/documentation/), [Cypress](https://docs.cypress.io) y [Playwright](https://playwright.dev/docs/intro) (*Installation*, *Writing tests*, *Locators*, *Network*, *API testing*, *Trace viewer*).
