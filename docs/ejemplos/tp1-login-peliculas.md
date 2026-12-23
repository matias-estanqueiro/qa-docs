# TP1 · Login con intentos y menú de películas (versión JavaScript)

Resolución del **Trabajo Práctico N.° 1** de Metodología de Pruebas de Sistemas (IFTS N.° 29): un algoritmo con inicio de sesión y menú, y sus **pruebas de caja negra** (particiones de equivalencia y valores frontera).

La entrega original se hizo en **pseudocódigo de PSeInt**. Esta versión en **JavaScript (Node.js)** agrega lo que el pseudocódigo no permite: **pruebas automatizadas**. El análisis completo (historias de usuario, particiones, valores frontera, casos y correcciones) está en [`base-conocimiento/07-tecnicas-caja-negra.md`](../base/07-tecnicas-caja-negra.md) §11, junto con el pseudocódigo original.

## Consigna (resumen técnico)

- Pedir **usuario y contraseña**; las credenciales correctas están guardadas de antemano (como si vinieran de una base de datos).
- Si son correctas: dar la bienvenida y mostrar un **menú** con dos opciones: **visualizar listas** o **salir**.
- Al visualizar listas: elegir una de **3 categorías** (3 arreglos predefinidos) y mostrar **solo** las películas de esa categoría.
- **El programa debe volver siempre al menú inicial**, hasta que el usuario elija salir.
- Si las credenciales son incorrectas: mostrar un error y **restar un intento** (3 en total). Al tercer error, informar que no se pudo iniciar sesión y terminar.

## Estructura

```text
tp1-login-peliculas/
├── src/
│   ├── catalogo.js   ← los 3 arreglos de películas
│   ├── login.js      ← control de intentos (lógica pura)
│   ├── menu.js       ← interpretación de opciones y categorías (lógica pura)
│   └── app.js        ← flujo del programa; la consola se "inyecta"
├── tests/
│   ├── login.test.js ← 10 pruebas
│   ├── menu.test.js  ← 26 pruebas
│   └── app.test.js   ← 6 pruebas del flujo completo
└── package.json
```

## Cómo usarlo

Requiere Node.js 20 o superior.

```bash
npm start              # ejecuta el programa en la consola
npm install            # instala Jest (una sola vez)
npm test               # 42 pruebas
npm run test:coverage
```

Credenciales de prueba: usuario `admin`, contraseña `password123`.

También se puede ejecutar con las respuestas en un archivo, para repetir una prueba manual exactamente igual:

```bash
printf 'admin\npassword123\n1\n2\n2\n' | npm start --silent
```

## Decisiones de diseño

### Separar la lógica de la entrada y salida

En el pseudocódigo, leer, decidir y escribir están mezclados: la única forma de probarlo es ejecutarlo a mano. Aquí:

- `login.js` y `menu.js` son **funciones puras**: reciben texto y devuelven un resultado. Se prueban con **pruebas unitarias**.
- `app.js` recibe **cómo leer y cómo escribir** como parámetros (inyección de dependencias, ver `17-pruebas-unitarias-y-dobles.md` §5). En la consola real se usa `readline`; en las pruebas, una entrada simulada con respuestas preparadas. Así se prueba **el flujo completo** sin una persona escribiendo.

### Corrección respecto de la entrega original

La consigna pide que el programa **vuelva siempre al menú**. El pseudocódigo original terminaba después de mostrar una lista, o ante una opción inválida. Esta versión:

- vuelve al menú después de mostrar una categoría;
- ante una opción de menú o de categoría inválida, **informa el error y vuelve al menú** (no termina);
- solo termina cuando el usuario elige "2. Salir" o cuando agota los intentos de inicio de sesión.

### Nota de seguridad

Las credenciales están en texto plano porque así lo pide la consigna (simular una base de datos). En un sistema real **nunca** se guardan contraseñas así: se guarda un *hash* con un algoritmo diseñado para eso (por ejemplo, bcrypt o Argon2) y se compara el *hash* de lo ingresado.

## Relación entre las pruebas y los casos del TP

| Caso del TP | Prueba automatizada |
|---|---|
| CP01 Login exitoso | `login.test.js` → `intentar_CredencialesCorrectas_Exito` |
| CP02 Usuario incorrecto | `login.test.js` → `intentar('wrongUser', ...)` |
| CP03 Contraseña incorrecta | `login.test.js` → `intentar('admin', 'wrongPassword')` |
| CP04 Intentos agotados | `login.test.js` → `intentar_TresFallos_Bloquea` · `app.test.js` → tres logins fallidos |
| CP05 / CP08 Ver películas de cada categoría | `menu.test.js` → `categoría '1' / '2' / '3'` · `app.test.js` |
| CP06 Salir | `menu.test.js` → `opción 2 → salir` |
| CP07 Categoría inválida | `menu.test.js` → `categoría '4'` · `app.test.js` → vuelve al menú |
| CP11 Acierta en el último intento (valor frontera) | `login.test.js` → `intentar_DosFallosYLuegoCorrecto_Exito` · `app.test.js` |
| CP09 Opción de menú inválida vuelve al menú | `menu.test.js` → `opción '3' → inválida` · `app.test.js` |
| CP10 Entradas no numéricas (y otras fronteras: `0`, `4`, `1.5`, vacío) | `menu.test.js` |

## Código fuente

### `package.json`

````json
{
  "name": "tp1-login-peliculas",
  "version": "1.0.0",
  "description": "TP1 de Metodología de Pruebas de Sistemas: login con intentos y menú de películas (versión JavaScript de consola)",
  "private": true,
  "scripts": {
    "start": "node src/app.js",
    "test": "jest",
    "test:coverage": "jest --coverage"
  },
  "devDependencies": {
    "jest": "^30.0.0"
  }
}
````

### `src/app.js`

````javascript
/**
 * Programa de consola. Ejecutar con: npm start (o node src/app.js)
 *
 * La función ejecutarPrograma recibe cómo leer y cómo escribir (entrada/salida
 * "inyectadas"). En la consola real se usa readline; en las pruebas se usan
 * respuestas preparadas de antemano. Así se puede probar el flujo completo
 * sin una persona escribiendo.
 */
const { crearControlDeLogin, ESTADOS } = require('./login');
const {
  ACCIONES, TEXTO_MENU, TEXTO_CATEGORIAS, procesarOpcionMenu, obtenerPeliculas,
} = require('./menu');

/**
 * @param {object} io
 * @param {(pregunta: string) => Promise<string>} io.leer
 * @param {(texto: string) => void} io.escribir
 * @returns {Promise<'SALIDA_NORMAL'|'BLOQUEADO'>}
 */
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

  // 2. Menú: SIEMPRE se vuelve a él, hasta que el usuario elige "Salir" (consigna)
  for (;;) {
    const { accion, mensaje } = procesarOpcionMenu(await leer(`${TEXTO_MENU}\n> `));

    if (accion === ACCIONES.SALIR) {
      escribir(mensaje);
      return 'SALIDA_NORMAL';
    }
    if (accion === ACCIONES.INVALIDA) {
      escribir(mensaje);
      continue;
    }

    const resultado = obtenerPeliculas(await leer(`${TEXTO_CATEGORIAS}\n> `));
    if (resultado.ok) {
      escribir([`Películas de ${resultado.categoria}:`, ...resultado.peliculas.map((p) => `- ${p}`)].join('\n'));
    } else {
      escribir(resultado.mensaje);
    }
  }
}

/* Ejecución real en la consola (solo si se llama directamente a este archivo) */
if (require.main === module) {
  const readline = require('node:readline');
  // Se leen las líneas con un iterador: funciona escribiendo a mano en la terminal
  // y también con la entrada redirigida desde un archivo (pruebas manuales repetibles).
  const rl = readline.createInterface({ input: process.stdin });
  const lineas = rl[Symbol.asyncIterator]();
  const leer = async (pregunta) => {
    process.stdout.write(pregunta);
    const { value, done } = await lineas.next();
    if (done) throw new Error('Se terminó la entrada antes de finalizar el programa.');
    return value;
  };
  ejecutarPrograma({ leer, escribir: (texto) => console.log(texto) })
    .catch((error) => console.error(`\n${error.message}`))
    .finally(() => rl.close());
}

module.exports = { ejecutarPrograma };
````

### `src/catalogo.js`

````javascript
/**
 * Catálogo de películas: los "3 arreglos previamente hechos" que pide la consigna.
 * Se usa Object.freeze para que nadie modifique el catálogo por error.
 */
const CATEGORIAS = Object.freeze([
  Object.freeze({
    opcion: 1,
    nombre: 'Terror',
    peliculas: Object.freeze(['El proyecto Blair Witch', 'El exorcista', 'La masacre de Texas']),
  }),
  Object.freeze({
    opcion: 2,
    nombre: 'Drama',
    peliculas: Object.freeze(['Sueños de fuga', 'La lista de Schindler', 'El padrino']),
  }),
  Object.freeze({
    opcion: 3,
    nombre: 'Comedia',
    peliculas: Object.freeze(['Zoolander', 'Kung Fu Sion', 'Borat']),
  }),
]);

module.exports = { CATEGORIAS };
````

### `src/login.js`

````javascript
/**
 * Control del inicio de sesión con un máximo de intentos.
 *
 * Las credenciales correctas están "previamente guardadas, como si se sacaran
 * de una base de datos" (consigna). En un sistema real nunca se guardan
 * contraseñas en texto plano: se guarda un hash (ver la nota del README).
 */
const CREDENCIALES = Object.freeze({ usuario: 'admin', contrasena: 'password123' });
const MAX_INTENTOS = 3;

const ESTADOS = Object.freeze({
  EXITO: 'EXITO',
  ERROR: 'ERROR',
  BLOQUEADO: 'BLOQUEADO',
});

/**
 * Crea un control de login con su propio contador de intentos.
 * @returns {{ intentar(usuario: string, contrasena: string): {estado: string, intentosRestantes: number, mensaje: string} }}
 */
function crearControlDeLogin({ credenciales = CREDENCIALES, maxIntentos = MAX_INTENTOS } = {}) {
  let intentosRestantes = maxIntentos;

  return {
    intentar(usuario, contrasena) {
      if (intentosRestantes === 0) {
        return {
          estado: ESTADOS.BLOQUEADO,
          intentosRestantes,
          mensaje: 'No se pudo loguear. Fin del programa.',
        };
      }

      const esCorrecto = usuario === credenciales.usuario && contrasena === credenciales.contrasena;
      if (esCorrecto) {
        return { estado: ESTADOS.EXITO, intentosRestantes, mensaje: `¡Bienvenido/a, ${usuario}!` };
      }

      intentosRestantes -= 1;
      if (intentosRestantes === 0) {
        return {
          estado: ESTADOS.BLOQUEADO,
          intentosRestantes,
          mensaje: 'Datos incorrectos. No se pudo loguear. Fin del programa.',
        };
      }
      return {
        estado: ESTADOS.ERROR,
        intentosRestantes,
        mensaje: `Datos incorrectos. Intentos restantes: ${intentosRestantes}`,
      };
    },
  };
}

module.exports = { crearControlDeLogin, CREDENCIALES, MAX_INTENTOS, ESTADOS };
````

### `src/menu.js`

````javascript
/**
 * Lógica del menú principal y de la selección de categorías.
 * Son funciones puras: reciben el texto que escribió el usuario y devuelven
 * qué hacer. No leen ni escriben en la consola (eso lo hace app.js).
 */
const { CATEGORIAS } = require('./catalogo');

const ACCIONES = Object.freeze({
  VER_CATEGORIAS: 'VER_CATEGORIAS',
  SALIR: 'SALIR',
  INVALIDA: 'INVALIDA',
});

const TEXTO_MENU = ['Menú de opciones:', '1. Visualizar listas de películas', '2. Salir'].join('\n');

const TEXTO_CATEGORIAS = [
  'Seleccione una categoría:',
  ...CATEGORIAS.map((c) => `${c.opcion}. ${c.nombre}`),
].join('\n');

/** Convierte el texto en un número entero positivo, o null si no lo es ("1", " 2 " sí; "1.5", "a", "" no). */
function interpretarNumero(texto) {
  const limpio = String(texto ?? '').trim();
  return /^\d+$/.test(limpio) ? Number(limpio) : null;
}

/** Menú principal: 1 = ver categorías, 2 = salir, cualquier otra entrada = inválida. */
function procesarOpcionMenu(texto) {
  const opcion = interpretarNumero(texto);
  if (opcion === 1) return { accion: ACCIONES.VER_CATEGORIAS };
  if (opcion === 2) return { accion: ACCIONES.SALIR, mensaje: 'Fin del programa. ¡Hasta luego!' };
  return {
    accion: ACCIONES.INVALIDA,
    mensaje: 'La opción seleccionada no es válida. Ingresá 1 o 2.',
  };
}

/** Devuelve las películas de la categoría elegida, o un error si la opción no existe. */
function obtenerPeliculas(texto) {
  const opcion = interpretarNumero(texto);
  const categoria = CATEGORIAS.find((c) => c.opcion === opcion);
  if (!categoria) {
    return { ok: false, mensaje: 'La categoría seleccionada no es correcta.' };
  }
  return { ok: true, categoria: categoria.nombre, peliculas: [...categoria.peliculas] };
}

module.exports = {
  ACCIONES,
  TEXTO_MENU,
  TEXTO_CATEGORIAS,
  interpretarNumero,
  procesarOpcionMenu,
  obtenerPeliculas,
};
````

### `tests/app.test.js`

````javascript
// Pruebas del flujo completo, con entrada y salida simuladas
const { ejecutarPrograma } = require('../src/app');

/** Crea una E/S falsa: devuelve las respuestas en orden y guarda lo que se escribe. */
function crearIO(respuestas) {
  const pendientes = [...respuestas];
  const salida = [];
  return {
    io: {
      leer: async () => {
        if (pendientes.length === 0) throw new Error('El programa pidió más datos de los previstos');
        return pendientes.shift();
      },
      escribir: (texto) => salida.push(texto),
    },
    salida,
    pendientes,
  };
}

describe('ejecutarPrograma', () => {
  test('login correcto, ver Terror, VUELVE al menú y luego sale', async () => {
    const { io, salida, pendientes } = crearIO(['admin', 'password123', '1', '1', '2']);

    const fin = await ejecutarPrograma(io);

    expect(fin).toBe('SALIDA_NORMAL');
    expect(salida.join('\n')).toContain('El exorcista');
    expect(salida.at(-1)).toContain('Fin del programa');
    expect(pendientes).toHaveLength(0); // consumió exactamente las respuestas previstas
  });

  test('ver dos categorías seguidas: el menú se repite (requisito de la consigna)', async () => {
    const { io, salida } = crearIO(['admin', 'password123', '1', '2', '1', '3', '2']);

    await ejecutarPrograma(io);

    expect(salida.join('\n')).toContain('La lista de Schindler');
    expect(salida.join('\n')).toContain('Zoolander');
  });

  test('opción de menú inválida: informa y vuelve al menú (no termina)', async () => {
    const { io, salida } = crearIO(['admin', 'password123', '9', '2']);

    const fin = await ejecutarPrograma(io);

    expect(fin).toBe('SALIDA_NORMAL');
    expect(salida).toContain('La opción seleccionada no es válida. Ingresá 1 o 2.');
  });

  test('categoría inválida: informa y vuelve al menú (no termina)', async () => {
    const { io, salida } = crearIO(['admin', 'password123', '1', '4', '2']);

    const fin = await ejecutarPrograma(io);

    expect(fin).toBe('SALIDA_NORMAL');
    expect(salida).toContain('La categoría seleccionada no es correcta.');
  });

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

  test('falla dos veces y entra en el tercer intento', async () => {
    const { io } = crearIO(['a', 'a', 'b', 'b', 'admin', 'password123', '2']);

    expect(await ejecutarPrograma(io)).toBe('SALIDA_NORMAL');
  });
});
````

### `tests/login.test.js`

````javascript
// Pruebas del login — clases de equivalencia y valores frontera de los intentos
const { crearControlDeLogin, ESTADOS } = require('../src/login');

describe('crearControlDeLogin', () => {
  let login;

  beforeEach(() => {
    login = crearControlDeLogin(); // intentos = 3 (precondición de los casos)
  });

  // CP01 — clase válida de usuario y de contraseña
  test('intentar_CredencialesCorrectas_Exito', () => {
    const r = login.intentar('admin', 'password123');

    expect(r.estado).toBe(ESTADOS.EXITO);
    expect(r.intentosRestantes).toBe(3);
  });

  // CP02, CP03 y entradas vacías — clases inválidas (una por caso)
  test.each([
    ['wrongUser', 'password123', 'usuario incorrecto'],
    ['admin', 'wrongPassword', 'contraseña incorrecta'],
    ['', '', 'campos vacíos'],
    ['Admin', 'password123', 'usuario con distinta mayúscula'],
    ['admin ', 'password123', 'usuario con espacio final'],
  ])('intentar(%p, %p)_%s_ErrorYRestaUnIntento', (usuario, contrasena) => {
    const r = login.intentar(usuario, contrasena);

    expect(r.estado).toBe(ESTADOS.ERROR);
    expect(r.intentosRestantes).toBe(2);
    expect(r.mensaje).toBe('Datos incorrectos. Intentos restantes: 2');
  });

  // Valor frontera: el TERCER intento fallido bloquea (CP04)
  test('intentar_TresFallos_Bloquea', () => {
    login.intentar('x', 'x');
    login.intentar('x', 'x');
    const r = login.intentar('x', 'x');

    expect(r.estado).toBe(ESTADOS.BLOQUEADO);
    expect(r.intentosRestantes).toBe(0);
    expect(r.mensaje).toContain('No se pudo loguear');
  });

  // Valor frontera: con 1 intento restante, todavía se puede entrar
  test('intentar_DosFallosYLuegoCorrecto_Exito', () => {
    login.intentar('x', 'x');
    login.intentar('x', 'x');
    const r = login.intentar('admin', 'password123');

    expect(r.estado).toBe(ESTADOS.EXITO);
    expect(r.intentosRestantes).toBe(1);
  });

  test('intentar_YaBloqueado_NoPermiteNiConCredencialesCorrectas', () => {
    for (let i = 0; i < 3; i += 1) login.intentar('x', 'x');

    const r = login.intentar('admin', 'password123');

    expect(r.estado).toBe(ESTADOS.BLOQUEADO);
    expect(r.intentosRestantes).toBe(0);
  });

  test('crearControlDeLogin_CadaControlTieneSuPropioContador', () => {
    login.intentar('x', 'x');
    const otro = crearControlDeLogin();

    expect(otro.intentar('x', 'x').intentosRestantes).toBe(2);
  });
});
````

### `tests/menu.test.js`

````javascript
// Pruebas del menú y de las categorías — particiones y valores frontera de las opciones
const {
  ACCIONES, interpretarNumero, procesarOpcionMenu, obtenerPeliculas,
} = require('../src/menu');

describe('interpretarNumero', () => {
  test.each([
    ['1', 1], [' 2 ', 2], ['10', 10],
    ['', null], ['a', null], ['1.5', null], ['-1', null], ['1a', null], [undefined, null],
  ])('interpretarNumero(%p) = %p', (texto, esperado) => {
    expect(interpretarNumero(texto)).toBe(esperado);
  });
});

describe('procesarOpcionMenu', () => {
  test('opción 1 → ver categorías', () => {
    expect(procesarOpcionMenu('1').accion).toBe(ACCIONES.VER_CATEGORIAS);
  });

  test('opción 2 → salir', () => {
    expect(procesarOpcionMenu('2').accion).toBe(ACCIONES.SALIR);
  });

  // Fronteras inválidas (0 y 3) y otras clases inválidas (negativo, letras, vacío)
  test.each(['0', '3', '-1', 'a', '', '1.0'])('opción %p → inválida', (texto) => {
    const r = procesarOpcionMenu(texto);

    expect(r.accion).toBe(ACCIONES.INVALIDA);
    expect(r.mensaje).toContain('no es válida');
  });
});

describe('obtenerPeliculas', () => {
  test.each([
    ['1', 'Terror', ['El proyecto Blair Witch', 'El exorcista', 'La masacre de Texas']],
    ['2', 'Drama', ['Sueños de fuga', 'La lista de Schindler', 'El padrino']],
    ['3', 'Comedia', ['Zoolander', 'Kung Fu Sion', 'Borat']],
  ])('categoría %p → %p', (texto, categoria, peliculas) => {
    expect(obtenerPeliculas(texto)).toEqual({ ok: true, categoria, peliculas });
  });

  // Fronteras inválidas (0 y 4) y otras clases inválidas
  test.each(['0', '4', '-1', 'Terror', ''])('categoría %p → error', (texto) => {
    expect(obtenerPeliculas(texto)).toEqual({
      ok: false,
      mensaje: 'La categoría seleccionada no es correcta.',
    });
  });

  test('la lista devuelta es una copia: modificarla no altera el catálogo', () => {
    obtenerPeliculas('1').peliculas.push('Intrusa');

    expect(obtenerPeliculas('1').peliculas).toHaveLength(3);
  });
});
````
