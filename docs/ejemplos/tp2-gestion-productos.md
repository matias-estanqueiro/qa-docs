# TP2 · Sistema de gestión de productos (versión web en JavaScript)

Resolución de la **Práctica Formativa 2** de Metodología de Pruebas de Sistemas (IFTS N.° 29): un sistema simple de gestión de productos con **pruebas unitarias**.

La entrega original se hizo en **C# con Windows Forms y NUnit**. Esta es la versión en **HTML, CSS y JavaScript con Jest**, coherente con el resto de la base de conocimiento. El código C# original, con las observaciones de revisión, está en [`base-conocimiento/17-pruebas-unitarias-y-dobles.md`](../base/17-pruebas-unitarias-y-dobles.md) §12.

## Consigna (resumen técnico)

- **`Product`** con `id`, `name`, `price` y `category` ("Electrónica" o "Alimentos").
- **`ProductManager`** con:
  - `addProduct`: agrega un producto a una lista interna (inicialmente vacía);
  - `calculateTotalPrice`: calcula el precio total con impuestos;
  - `findProductByName`: busca un producto por su nombre.
- **Reglas de negocio:**
  - el precio base **debe ser mayor a 0** (la consigna decía "no puede ser negativo"; se aclaró que un precio de 0 tampoco es válido para un producto);
  - impuesto del **10 %** para "Electrónica" y del **5 %** para "Alimentos".
- **Pruebas pedidas:** creación de un producto válido; `addProduct` agrega a la lista; `findProductByName` encuentra entre varios productos; precio total correcto para "Electrónica" y para "Alimentos".

## Estructura

```text
tp2-gestion-productos/
├── index.html                    ← la página (equivale al MainForm de Windows Forms)
├── styles.css
├── app.js                        ← conecta la página con ProductManager (solo interfaz)
├── src/
│   ├── product.js                ← modelo
│   └── product-manager.js        ← lógica de negocio
├── tests/
│   └── product-manager.test.js   ← 24 pruebas unitarias (Jest)
└── package.json
```

La **lógica de negocio** (`src/`) está separada de la **interfaz** (`app.js`): por eso se puede probar con pruebas unitarias sin abrir un navegador.

## Cómo usarlo

**Abrir la aplicación:** doble clic en `index.html`. No necesita servidor ni instalación.

**Ejecutar las pruebas** (requiere Node.js 20 o superior):

```bash
npm install
npm test               # 24 pruebas
npm run test:coverage  # con informe de cobertura
```

## Decisiones técnicas (y lo que enseñan sobre pruebas)

### Dinero en centavos enteros

C# tiene el tipo `decimal`, exacto para importes. JavaScript solo tiene números de punto flotante, que **no representan exactamente** muchos decimales:

```javascript
1000 * 1.1;   // 1100.0000000000002
0.1 * 1.1;    // 0.11000000000000001
```

Por eso `ProductManager` convierte los importes a **centavos enteros**, calcula y redondea, y recién al final vuelve a pesos. Las pruebas con `0.1`, `19.99` y `99.99` existen justamente para detectar este problema. Es un caso típico de **adivinación de errores** (ver `09-tecnicas-basadas-en-experiencia.md`): con dinero, siempre hay que probar decimales "incómodos".

### ¿Por qué no usamos módulos ES (`import`/`export`)?

Los navegadores **bloquean** los módulos ES cuando la página se abre como archivo (`file://`), por seguridad. Para que `index.html` funcione con doble clic, cada archivo de `src/` se escribe dentro de una función que se exporta con `module.exports` en Node.js (para Jest) o como variable global en el navegador.

### Validaciones

`addProduct` junta **todos** los errores y los informa juntos, un error por línea (igual que el original):

- nombre vacío → "El nombre es obligatorio.";
- nombre repetido, sin distinguir mayúsculas ni espacios → "El producto ya existe.";
- precio ≤ 0 → "El precio debe ser mayor a 0.";
- precio que no es número → "El precio debe ser un número.";
- categoría desconocida → "La categoría debe ser...".

## Prueba manual sugerida de la interfaz

| # | Acción | Resultado esperado |
|---|---|---|
| 1 | Agregar "Notebook", `1000`, Electrónica | Mensaje de éxito; la tabla muestra $ 1.000,00 y $ 1.100,00 |
| 2 | Agregar "Yerba", `2500,50` (con coma), Alimentos | Se acepta; precio final $ 2.625,53 |
| 3 | Agregar "notebook" otra vez | "El producto ya existe."; la tabla no cambia |
| 4 | Agregar con precio `0` | "El precio debe ser mayor a 0." |
| 5 | Agregar sin nombre y con precio `abc` | Dos errores, uno por línea |
| 6 | Buscar "YERBA" | La tabla muestra solo Yerba |
| 7 | Buscar "Café" | "El producto no se encuentra registrado." |
| 8 | Clic en "Mostrar todos" | Vuelven a verse todos los productos |
| 9 | Achicar la ventana a 360 px de ancho | La página no tiene desplazamiento horizontal; solo la tabla se desplaza dentro de su recuadro |

**Limitación conocida:** el campo de precio no acepta separador de miles (`1.500,50` se informa como "no es un número"). Es una buena pregunta para el negocio: ¿hay que aceptarlo?

## Próximo paso: automatizar la interfaz

Todos los elementos tienen atributos `data-testid`, así que esta página sirve para practicar **Selenium, Cypress o Playwright** (`19-selenium-webdriver.md`, `20-cypress.md`, `20b-comparativa-selenium-cypress-playwright.md`). Por ejemplo, con Cypress:

```javascript
it('agrega un producto de Electrónica con 10 % de impuesto', () => {
  cy.visit('index.html');
  cy.get('[data-testid="input-nombre"]').type('Notebook');
  cy.get('[data-testid="input-precio"]').type('1000');
  cy.get('[data-testid="select-categoria"]').select('Electrónica');
  cy.get('[data-testid="btn-agregar"]').click();
  cy.get('[data-testid="fila-producto-1"]').should('contain', '1.100,00');
});
```

## Código fuente

### `package.json`

````json
{
  "name": "tp2-gestion-productos",
  "version": "1.0.0",
  "description": "TP2 de Metodología de Pruebas de Sistemas: gestión de productos con pruebas unitarias (versión web en JavaScript)",
  "private": true,
  "scripts": {
    "test": "jest",
    "test:coverage": "jest --coverage"
  },
  "devDependencies": {
    "jest": "^30.0.0"
  }
}
````

### `index.html`

````html
<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Gestión de Productos</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <main class="contenedor">
    <h1>Gestión de Productos</h1>

    <!-- Alta de producto -->
    <form id="form-producto" class="tarjeta" novalidate data-testid="form-producto">
      <h2>Agregar producto</h2>

      <label for="nombre">Nombre del producto</label>
      <input id="nombre" name="nombre" type="text" autocomplete="off" required
             data-testid="input-nombre">

      <label for="precio">Precio base (sin impuestos)</label>
      <input id="precio" name="precio" type="text" inputmode="decimal" placeholder="Ej.: 1500,50" required
             aria-describedby="ayuda-precio" data-testid="input-precio">
      <small id="ayuda-precio">Debe ser mayor a 0. Podés usar coma o punto para los decimales.</small>

      <label for="categoria">Categoría</label>
      <select id="categoria" name="categoria" data-testid="select-categoria">
        <option value="Electrónica">Electrónica (impuesto 10 %)</option>
        <option value="Alimentos" selected>Alimentos (impuesto 5 %)</option>
      </select>

      <button type="submit" data-testid="btn-agregar">Agregar producto</button>
    </form>

    <!-- Búsqueda -->
    <form id="form-busqueda" class="tarjeta busqueda" role="search" data-testid="form-busqueda">
      <label for="busqueda">Buscar por nombre</label>
      <div class="fila">
        <input id="busqueda" name="busqueda" type="search" data-testid="input-busqueda">
        <button type="submit" data-testid="btn-buscar">Buscar</button>
        <button type="button" id="btn-mostrar-todos" class="secundario" data-testid="btn-mostrar-todos">Mostrar todos</button>
      </div>
    </form>

    <!-- Mensajes: role="status" hace que los lectores de pantalla los anuncien -->
    <p id="mensaje" class="mensaje" role="status" aria-live="polite" data-testid="mensaje"></p>

    <!-- Listado -->
    <div class="tabla-contenedor">
      <table data-testid="tabla-productos">
        <caption>Productos registrados</caption>
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Nombre</th>
            <th scope="col">Categoría</th>
            <th scope="col" class="numero">Precio base</th>
            <th scope="col" class="numero">Precio final</th>
          </tr>
        </thead>
        <tbody id="cuerpo-tabla"></tbody>
      </table>
    </div>
  </main>

  <!-- Scripts clásicos (no módulos ES), para que funcione abriendo el archivo sin servidor -->
  <script src="src/product.js"></script>
  <script src="src/product-manager.js"></script>
  <script src="app.js"></script>
</body>
</html>
````

### `app.js`

````javascript
/**
 * app.js — conecta la página (index.html) con ProductManager.
 * Equivale al MainForm.cs del proyecto original en Windows Forms.
 * Toda la lógica de negocio está en src/; aquí solo hay interfaz.
 */
(function () {
  'use strict';

  const productManager = new ProductManager();

  const formProducto = document.getElementById('form-producto');
  const inputNombre = document.getElementById('nombre');
  const inputPrecio = document.getElementById('precio');
  const selectCategoria = document.getElementById('categoria');
  const formBusqueda = document.getElementById('form-busqueda');
  const inputBusqueda = document.getElementById('busqueda');
  const btnMostrarTodos = document.getElementById('btn-mostrar-todos');
  const mensaje = document.getElementById('mensaje');
  const cuerpoTabla = document.getElementById('cuerpo-tabla');

  const formatoPesos = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' });

  /**
   * Convierte el texto ingresado en un número. Acepta "1500,50" y "1500.50".
   * Devuelve NaN si el texto no es un número completo (por ejemplo "12abc"):
   * así ProductManager informa "El precio debe ser un número".
   */
  function leerPrecio(texto) {
    const limpio = texto.trim().replace(',', '.');
    if (!/^-?\d+(\.\d+)?$/.test(limpio)) return Number.NaN;
    return Number(limpio);
  }

  function mostrarMensaje(texto, tipo) {
    mensaje.textContent = texto;
    mensaje.className = `mensaje ${tipo}`;
  }

  function renderizarTabla(productos) {
    cuerpoTabla.replaceChildren(
      ...productos.map((p) => {
        const fila = document.createElement('tr');
        fila.dataset.testid = `fila-producto-${p.id}`;
        // textContent (y no innerHTML) evita inyectar HTML con el nombre del producto
        [p.id, p.name, p.category, formatoPesos.format(p.price), formatoPesos.format(p.totalPrice)]
          .forEach((valor, i) => {
            const celda = document.createElement('td');
            celda.textContent = valor;
            if (i >= 3) celda.className = 'numero';
            fila.appendChild(celda);
          });
        return fila;
      }),
    );
  }

  formProducto.addEventListener('submit', (evento) => {
    evento.preventDefault();
    try {
      const producto = productManager.addProduct(
        inputNombre.value,
        leerPrecio(inputPrecio.value),
        selectCategoria.value,
      );
      mostrarMensaje(`El producto "${producto.name}" fue registrado exitosamente.`, 'exito');
      renderizarTabla(productManager.getAllProducts());
      formProducto.reset();
      inputNombre.focus();
    } catch (error) {
      mostrarMensaje(error.message, 'error');
    }
  });

  formBusqueda.addEventListener('submit', (evento) => {
    evento.preventDefault();
    if (inputBusqueda.value.trim() === '') {
      mostrarMensaje('Ingresá un nombre para buscar.', 'error');
      return;
    }
    const producto = productManager.findProductByName(inputBusqueda.value);
    if (producto) {
      renderizarTabla([producto]);
      mostrarMensaje(`Resultado de la búsqueda: "${producto.name}".`, 'exito');
    } else {
      mostrarMensaje('El producto no se encuentra registrado.', 'error');
    }
  });

  btnMostrarTodos.addEventListener('click', () => {
    inputBusqueda.value = '';
    renderizarTabla(productManager.getAllProducts());
    mostrarMensaje('', '');
  });

  renderizarTabla(productManager.getAllProducts());
})();
````

### `styles.css`

````css
:root {
  --color-fondo: #f5f6f8;
  --color-tarjeta: #ffffff;
  --color-texto: #1f2328;
  --color-borde: #d0d7de;
  --color-primario: #0b5cad;
  --color-exito: #116329;
  --color-error: #b3261e;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  color: var(--color-texto);
  background: var(--color-fondo);
}

* { box-sizing: border-box; }

body { margin: 0; }

.contenedor {
  max-width: 760px;
  margin: 0 auto;
  padding: 1rem;
}

h1 { font-size: 1.6rem; }
h2 { font-size: 1.2rem; margin-top: 0; }

.tarjeta {
  background: var(--color-tarjeta);
  border: 1px solid var(--color-borde);
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
  display: grid;
  gap: 0.4rem;
}

label { font-weight: 600; margin-top: 0.4rem; }
small { color: #57606a; }

input, select, button {
  font: inherit;
  padding: 0.55rem 0.7rem;
  border: 1px solid var(--color-borde);
  border-radius: 6px;
  min-height: 44px; /* objetivo táctil cómodo (ver 14-testing-mobile) */
}

input:focus-visible, select:focus-visible, button:focus-visible {
  outline: 3px solid #80b6f0;
  outline-offset: 1px;
}

button {
  background: var(--color-primario);
  border-color: var(--color-primario);
  color: #fff;
  cursor: pointer;
  margin-top: 0.6rem;
}

button.secundario {
  background: #fff;
  color: var(--color-primario);
}

.fila {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.fila input { flex: 1 1 12rem; }
.fila button { margin-top: 0; }

.mensaje {
  min-height: 1.5rem;
  white-space: pre-line; /* un error por línea */
  font-weight: 600;
}
.mensaje.exito { color: var(--color-exito); }
.mensaje.error { color: var(--color-error); }

/* La tabla tiene su propio desplazamiento horizontal en pantallas chicas,
   en lugar de desbordar la página completa. */
.tabla-contenedor { overflow-x: auto; }

table {
  width: 100%;
  border-collapse: collapse;
  background: var(--color-tarjeta);
}

caption {
  text-align: left;
  font-weight: 600;
  padding: 0.5rem 0;
}

th, td {
  border-bottom: 1px solid var(--color-borde);
  padding: 0.5rem;
  text-align: left;
  white-space: nowrap;
}

.numero { text-align: right; }
````

### `src/product-manager.js`

````javascript
/**
 * ProductManager — alta, búsqueda y cálculo de precios con impuestos.
 *
 * Reglas de negocio (consigna del TP2, con la aclaración del precio):
 *  - El precio base debe ser MAYOR a 0 (la consigna decía "no puede ser negativo";
 *    se aclaró que un precio de 0 tampoco es válido para un producto).
 *  - Impuesto: 10 % para "Electrónica" y 5 % para "Alimentos".
 *  - La categoría debe ser una de esas dos.
 *  - No se permiten dos productos con el mismo nombre (sin distinguir mayúsculas).
 *
 * Los importes se calculan en CENTAVOS ENTEROS para evitar errores de redondeo
 * de los números de punto flotante de JavaScript (por ejemplo, 1000 * 1.1 da
 * 1100.0000000000002). Ver README.md.
 */
(function (global) {
  'use strict';

  const { Product, CATEGORIAS } =
    typeof require === 'function' ? require('./product') : global;

  const TASAS_DE_IMPUESTO = Object.freeze({
    [CATEGORIAS.ELECTRONICA]: 10, // porcentaje
    [CATEGORIAS.ALIMENTOS]: 5,
  });

  const aCentavos = (importe) => Math.round(importe * 100);
  const aPesos = (centavos) => centavos / 100;
  const normalizar = (texto) => String(texto).trim().toLocaleLowerCase('es');

  class ProductManager {
    #products = [];
    #currentId = 1;

    /**
     * Calcula el precio total (base + impuesto), redondeado a centavos.
     * @throws {Error} si la categoría no existe o el precio no es válido
     */
    calculateTotalPrice(price, category) {
      const errores = [
        ...ProductManager.#validarPrecio(price),
        ...ProductManager.#validarCategoria(category),
      ];
      if (errores.length > 0) throw new Error(errores.join('\n'));

      const tasa = TASAS_DE_IMPUESTO[category];
      const baseEnCentavos = aCentavos(price);
      const totalEnCentavos = baseEnCentavos + Math.round((baseEnCentavos * tasa) / 100);
      return aPesos(totalEnCentavos);
    }

    /**
     * Agrega un producto nuevo y lo devuelve.
     * Junta TODOS los errores de validación en un solo mensaje (como el original).
     * @throws {Error} con un error por línea
     */
    addProduct(name, price, category) {
      const errores = [];
      if (typeof name !== 'string' || name.trim() === '') {
        errores.push('El nombre es obligatorio.');
      } else if (this.findProductByName(name) !== null) {
        errores.push('El producto ya existe.');
      }
      errores.push(...ProductManager.#validarPrecio(price));
      errores.push(...ProductManager.#validarCategoria(category));
      if (errores.length > 0) throw new Error(errores.join('\n'));

      const product = new Product({
        id: this.#currentId++,
        name: name.trim(),
        price: aPesos(aCentavos(price)),
        category,
        totalPrice: this.calculateTotalPrice(price, category),
      });
      this.#products.push(product);
      return product;
    }

    /** Busca por nombre sin distinguir mayúsculas ni espacios extremos. Devuelve el producto o null. */
    findProductByName(name) {
      const buscado = normalizar(name);
      return this.#products.find((p) => normalizar(p.name) === buscado) ?? null;
    }

    /** Devuelve una COPIA de la lista, para que nadie modifique la lista interna desde afuera. */
    getAllProducts() {
      return [...this.#products];
    }

    static #validarPrecio(price) {
      if (typeof price !== 'number' || !Number.isFinite(price)) {
        return ['El precio debe ser un número.'];
      }
      if (price <= 0) return ['El precio debe ser mayor a 0.'];
      return [];
    }

    static #validarCategoria(category) {
      return Object.hasOwn(TASAS_DE_IMPUESTO, category)
        ? []
        : [`La categoría debe ser "${CATEGORIAS.ELECTRONICA}" o "${CATEGORIAS.ALIMENTOS}".`];
    }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ProductManager, TASAS_DE_IMPUESTO };
  } else {
    global.ProductManager = ProductManager;
  }
})(typeof window !== 'undefined' ? window : globalThis);
````

### `src/product.js`

````javascript
/**
 * Product — un producto del sistema de gestión.
 *
 * Se escribe dentro de una función autoejecutable para que el mismo archivo
 * funcione en el navegador (abriendo index.html con doble clic, sin servidor)
 * y en Node.js (pruebas con Jest). Ver README.md, "¿Por qué no usamos módulos ES?".
 */
(function (global) {
  'use strict';

  const CATEGORIAS = Object.freeze({
    ELECTRONICA: 'Electrónica',
    ALIMENTOS: 'Alimentos',
  });

  class Product {
    /**
     * @param {object} datos
     * @param {number} datos.id
     * @param {string} datos.name
     * @param {number} datos.price       precio base, sin impuestos
     * @param {string} datos.category    'Electrónica' o 'Alimentos'
     * @param {number} datos.totalPrice  precio con impuestos (lo calcula ProductManager)
     */
    constructor({ id, name, price, category, totalPrice }) {
      this.id = id;
      this.name = name;
      this.price = price;
      this.category = category;
      this.totalPrice = totalPrice;
      Object.freeze(this); // un producto registrado no se modifica desde afuera
    }
  }

  const exportado = { Product, CATEGORIAS };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = exportado;
  } else {
    global.Product = Product;
    global.CATEGORIAS = CATEGORIAS;
  }
})(typeof window !== 'undefined' ? window : globalThis);
````

### `tests/product-manager.test.js`

````javascript
// Pruebas unitarias del TP2 — ejecutar con: npm test
const { Product, CATEGORIAS } = require('../src/product');
const { ProductManager } = require('../src/product-manager');

const { ELECTRONICA, ALIMENTOS } = CATEGORIAS;

describe('Product', () => {
  test('constructor_ValidParameters_ProductCreatedSuccessfully', () => {
    const product = new Product({
      id: 1, name: 'Laptop', price: 1000, category: ELECTRONICA, totalPrice: 1100,
    });

    expect(product).toEqual({
      id: 1, name: 'Laptop', price: 1000, category: ELECTRONICA, totalPrice: 1100,
    });
  });

  test('constructor_AfterCreation_ProductCannotBeModified', () => {
    const product = new Product({
      id: 1, name: 'Laptop', price: 1000, category: ELECTRONICA, totalPrice: 1100,
    });

    expect(() => { 'use strict'; product.price = 1; }).toThrow();
  });
});

describe('ProductManager', () => {
  let productManager;

  beforeEach(() => {
    productManager = new ProductManager(); // cada prueba parte de una lista vacía
  });

  describe('addProduct', () => {
    test('addProduct_ValidProduct_ProductAddedSuccessfully', () => {
      const initialCount = productManager.getAllProducts().length;

      const added = productManager.addProduct('Smartphone', 500, ELECTRONICA);

      expect(productManager.getAllProducts()).toHaveLength(initialCount + 1);
      expect(added).toEqual({
        id: 1, name: 'Smartphone', price: 500, category: ELECTRONICA, totalPrice: 550,
      });
    });

    test('addProduct_SeveralProducts_AssignsConsecutiveIds', () => {
      const a = productManager.addProduct('Tablet', 300, ELECTRONICA);
      const b = productManager.addProduct('Arroz', 1200, ALIMENTOS);

      expect([a.id, b.id]).toEqual([1, 2]);
    });

    // Valores frontera del precio: la regla es "mayor a 0"
    test.each([
      [-0.01, 'El precio debe ser mayor a 0.'],
      [0, 'El precio debe ser mayor a 0.'],
      [Number.NaN, 'El precio debe ser un número.'],
      ['100', 'El precio debe ser un número.'],
    ])('addProduct_InvalidPrice %p_Throws', (price, message) => {
      expect(() => productManager.addProduct('Mouse', price, ELECTRONICA)).toThrow(message);
      expect(productManager.getAllProducts()).toHaveLength(0);
    });

    test('addProduct_MinimumValidPrice_0.01_IsAccepted', () => {
      const product = productManager.addProduct('Caramelo', 0.01, ALIMENTOS);

      expect(product.price).toBe(0.01);
      expect(product.totalPrice).toBe(0.01); // 0,01 + 5 % = 0,0105 → redondeado a 0,01
    });

    test('addProduct_DuplicateName_IgnoringCase_Throws', () => {
      productManager.addProduct('Tablet', 300, ELECTRONICA);

      expect(() => productManager.addProduct('  tablet ', 350, ELECTRONICA))
        .toThrow('El producto ya existe.');
    });

    test('addProduct_EmptyName_Throws', () => {
      expect(() => productManager.addProduct('   ', 100, ALIMENTOS))
        .toThrow('El nombre es obligatorio.');
    });

    test('addProduct_UnknownCategory_Throws', () => {
      expect(() => productManager.addProduct('Remera', 100, 'Indumentaria'))
        .toThrow('La categoría debe ser');
    });

    test('addProduct_SeveralErrors_ReportsAllOfThem', () => {
      expect(() => productManager.addProduct('', -5, 'Otra')).toThrow(
        'El nombre es obligatorio.\nEl precio debe ser mayor a 0.\nLa categoría debe ser',
      );
    });
  });

  describe('findProductByName', () => {
    test('findProductByName_ProductExists_ProductFound', () => {
      productManager.addProduct('Tablet', 300, ELECTRONICA);
      productManager.addProduct('Headphones', 150, ELECTRONICA);

      const product = productManager.findProductByName('Tablet');

      expect(product).not.toBeNull();
      expect(product.name).toBe('Tablet');
    });

    test('findProductByName_DifferentCase_ProductFound', () => {
      productManager.addProduct('Headphones', 150, ELECTRONICA);

      expect(productManager.findProductByName('HEADPHONES').name).toBe('Headphones');
    });

    test('findProductByName_ProductDoesNotExist_ReturnsNull', () => {
      productManager.addProduct('Tablet', 300, ELECTRONICA);

      expect(productManager.findProductByName('Notebook')).toBeNull();
    });
  });

  describe('calculateTotalPrice', () => {
    test.each([
      [1000, ELECTRONICA, 1100],
      [1000, ALIMENTOS, 1050],
      [99.99, ELECTRONICA, 109.99], // 99,99 + 9,999 = 109,989 → 109,99
      [0.1, ELECTRONICA, 0.11],     // con flotantes: 0.1 * 1.1 = 0.11000000000000001
      [19.99, ALIMENTOS, 20.99],    // 19,99 + 0,9995 = 20,9895 → 20,99
      [0.15, ELECTRONICA, 0.17],    // 0,165: el medio centavo redondea hacia arriba (no al par)
    ])('calculateTotalPrice(%p, %p) = %p', (price, category, expected) => {
      expect(productManager.calculateTotalPrice(price, category)).toBe(expected);
    });

    test('calculateTotalPrice_UnknownCategory_Throws', () => {
      expect(() => productManager.calculateTotalPrice(100, 'Indumentaria'))
        .toThrow('La categoría debe ser');
    });
  });

  test('getAllProducts_ReturnsACopy_InternalListCannotBeModified', () => {
    productManager.addProduct('Tablet', 300, ELECTRONICA);

    productManager.getAllProducts().push('intruso');

    expect(productManager.getAllProducts()).toHaveLength(1);
  });
});
````
