# Pruebas unitarias, frameworks y dobles de prueba

> **Capítulo CTFL:** se relaciona con la **prueba de componente** (FL-2.2.1, ver [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 2.3), con el enfoque de **pruebas primero** (FL-2.1.3, ver [TDD, ATDD y BDD](18-tdd-atdd-bdd.md)) y con las herramientas de prueba (FL-6.1.1). ⚠️ El detalle de frameworks, *stubs* y *mocks* excede el nivel básico.
> **Fuentes:** IFTS 29 Semana 6 ("S6. Frameworks para automatizar pruebas unitarias", completa) · IFTS 29 Semana 7 ("S7. Herramientas de pruebas unitarias", completa) · Osherove, *The Art of Unit Testing* · Meszaros, *xUnit Test Patterns* · documentación de Jest y NUnit
> **Convenciones:** ver [Índice y guía](00-indice-y-guia.md). 📌 = ampliación · 🔄 = actualización · ⚠️ = fuera del CTFL

> **Sobre el código.** El material original usa **C# con NUnit y NSubstitute**. Como acordamos, la versión principal está en **JavaScript con Jest**; el código original se conserva, transcripto de las imágenes del PDF, en los bloques desplegables "Ver versión original del material". Los conceptos (estructura AAA, aserciones, parametrización, *stubs*, *mocks*, inyección de dependencias) son idénticos en ambos lenguajes.

---

## Objetivos de aprendizaje de esta unidad

**De las cursadas**

- Repasar los niveles de prueba y reconocer el primero: las pruebas unitarias. *(IFTS S6)*
- Explicar cómo se estructuran las pruebas unitarias en un framework y cómo se realizan las aserciones. *(IFTS S6)*
- Escribir pruebas unitarias efectivas para cubrir distintos escenarios y casos. *(IFTS S6)*
- Diseñar y ejecutar pruebas unitarias con parámetros. *(IFTS S6)*
- Aplicar *stubs* en el contexto de las pruebas unitarias. *(IFTS S7)*
- Realizar interacciones entre objetos usando *mocks*. *(IFTS S7)*
- Describir un framework de *mocking* y sus características. *(IFTS S7: NSubstitute; aquí también las funciones simuladas de Jest)*
- Explicar cómo la refactorización mejora la estructura, la mantenibilidad y la calidad del código. *(IFTS S7)*

**Relación con el CTFL v4.0**

| Código | Objetivo del programa | Nivel K | Dónde |
|---|---|---|---|
| FL-2.2.1 | Distinguir los distintos niveles de prueba (prueba de componente) | K2 | Sección 1 |
| FL-2.1.3 | Recordar los ejemplos de enfoques de "pruebas primero" (TDD) | K1 | Sección 10 · [TDD, ATDD y BDD](18-tdd-atdd-bdd.md) |
| FL-6.1.1 | Explicar cómo distintos tipos de herramientas de prueba apoyan la prueba | K2 | Sección 3 |

---

## 1. Repaso: los niveles de prueba y el lugar de la prueba unitaria

En la Semana 1 vimos que los **niveles de prueba** se asocian a **qué** se prueba, considerando el sistema como un conjunto de partes. Cada nivel se enfoca en un nivel de composición:

**Al nivel de componentes:**

- **Pruebas unitarias** (*unit testing*) — en el CTFL, **prueba de componente** (*component testing*): se enfocan en los componentes **de forma aislada**; la prueba se hace para métodos o funciones individuales. No requieren el sistema terminado: se prueba solo el método bajo análisis.
- **Pruebas de integración:** se enfocan en la **combinación** de componentes y en la interacción entre ellos, buscando errores al unir las partes.

**Al nivel del sistema:**

- **Pruebas de sistema:** ven el sistema como un todo. Pueden hacerse de forma granular (casos de uso o funcionalidades individuales) o combinando flujos completos de punta a punta. Debería hacerlas alguien distinto de quien desarrolló el software. Buscan determinar si el sistema opera satisfactoriamente en cuanto a funcionalidad, recuperación ante fallos, seguridad, estrés y rendimiento.
- **Pruebas de aceptación:** el sistema como un todo, pero **en condiciones reales de uso**. Son las más costosas, es más difícil encontrar el lugar exacto del código donde se originó el error, y en la mayoría de los casos las realizan el cliente o los usuarios.

📚 *IFTS S6* · desarrollo completo de los niveles en [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 2.

> Mientras que las técnicas de las semanas 2 a 5 suelen aplicarse en etapas más tardías y las realizan probadores, la prueba unitaria es una práctica de la **etapa de desarrollo**, implementada normalmente por **los propios desarrolladores**. Para un QA es igual de importante entenderla: le permite **revisar** las pruebas de componente, proponer casos que falten, automatizar y conversar de igual a igual con desarrollo.

---

## 2. ¿Qué es una prueba unitaria?

El concepto no es nuevo: circula en la comunidad desde los primeros días de **Smalltalk**, en los años 70. Es una de las mejores formas en que quien desarrolla puede **mejorar la calidad del código** mientras entiende más a fondo los requisitos funcionales de una clase o un método. Lo que se prueba se llama **sistema bajo prueba** (*SUT, system under test*).

### 2.1 De la definición incompleta a la completa

**Definición incompleta (la más común):** una pieza de código (usualmente un método) que invoca a otra pieza de código y controla qué tan correctas son las suposiciones y los resultados finales. Si son incorrectos, la prueba falla. Una unidad es un método o una función.

**El problema:** no contempla una idea más amplia de "unidad". Expertos como **Roy Osherove** consideran que una **unidad de trabajo** puede ser tan pequeña como un solo método o tan grande como **varias clases y funciones** que cumplen un propósito. No conviene minimizar el tamaño de la unidad: si su resultado final es más **notorio para quien la usa**, las pruebas resultan **más mantenibles** (se atan al comportamiento, no a detalles internos).

**Definición completa:** una prueba unitaria es una pieza de código que invoca a una **unidad de trabajo** y controla un **resultado final específico** de esa unidad. Si las suposiciones sobre el resultado son incorrectas, la prueba falla. Su alcance puede ir de un método a varias clases.

**Definición ampliada:** una prueba unitaria es un fragmento de código **automatizado** que llama a la unidad de trabajo en evaluación y verifica las suposiciones sobre su resultado final. Normalmente se escribe con un **framework de pruebas unitarias**. Es fácil de escribir y rápida de ejecutar, **confiable, legible y mantenible**, y da **resultados coherentes** mientras el código de producción no cambie.

| | Definición completa | Definición ampliada |
|---|---|---|
| Foco | Aspectos técnicos y funcionales | Agrega legibilidad, mantenibilidad, consistencia y eficiencia |
| Herramienta | No la menciona | Normalmente, un framework |

Ambas son válidas y complementarias; la elección depende de qué se quiera destacar.

📚 *IFTS S6*

### 2.2 Criterios de una buena prueba unitaria

Lo más difícil no es definir una prueba unitaria sino definir una **buena** prueba unitaria. Mucha gente que intenta probar su código abandona en algún punto y confía en las pruebas de integración y de sistema (más tardías) o en los métodos estáticos (inspecciones, *walkthroughs*, pruebas de escritorio, ver [Pruebas estáticas](05-pruebas-estaticas.md)). Una buena prueba unitaria debe:

1. Ser **automatizada y repetible**.
2. Ser **fácil de implementar**.
3. Seguir siendo **relevante mañana**.
4. Poder ejecutarla **cualquier persona con solo apretar un botón**.
5. **Correr rápido**.
6. Dar **resultados consistentes** (siempre el mismo resultado si no cambia nada entre ejecuciones).
7. Tener **control total** sobre la unidad que prueba.
8. Estar **completamente aislada** (corre independientemente de otras pruebas).
9. Cuando falla, debe ser **fácil** detectar qué se esperaba y **ubicar el problema** con exactitud.

📚 *IFTS S6*

> 📌 En la industria estos criterios se resumen con el acrónimo **F.I.R.S.T.**: *Fast* (rápida), *Independent* (independiente), *Repeatable* (repetible), *Self-validating* (se valida sola: pasa o falla, sin que alguien interprete la salida) y *Timely* (oportuna: se escribe a tiempo, idealmente antes o junto con el código).

**No confundir "probar software" con "prueba unitaria".** Las técnicas de las semanas 2 a 5 **no son pruebas unitarias**: no son automáticas y no prueban una parte pequeña, sino funcionalidades completas. La gran diferencia con las pruebas de integración es que estas **no tienen control completo** de la unidad (ya deja de serlo) y entran en juego **dependencias** que no controla la prueba: el **tiempo**, la **red**, la **base de datos**, los hilos de procesamiento, los generadores de números aleatorios, las llamadas a **APIs externas**, las bibliotecas de terceros, etc.

📚 *IFTS S6*

> 🔄 **Matiz de terminología.** El material dice que las técnicas de las semanas 2 a 5 "son parte de las pruebas de integración". En el vocabulario del CTFL, las **técnicas** de prueba (caja negra, caja blanca, experiencia) son independientes del **nivel**: las particiones de equivalencia o la cobertura de decisión se aplican tanto en la prueba de componente como en la de sistema. Lo que el material quiere remarcar es que, en la cursada, esas técnicas se aplicaron **manualmente** sobre **funcionalidades completas**, que no es lo mismo que una prueba unitaria automatizada y aislada. De hecho, el propio material recomienda usar **técnicas de caja blanca para decidir qué pruebas unitarias escribir** (sección 2.3).

### 2.3 Una prueba unitaria sin framework

Se puede escribir una prueba unitaria automatizada **sin ningún framework**; de hecho, es lo que hace la mayoría hasta que descubre que existen.

**Ejemplo:** la clase `SimpleParser` tiene un método `parseAndSum` que recibe un *string* de números separados por coma:

- Si el *string* no tiene ningún número, devuelve 0.
- Si tiene un solo número, lo devuelve como entero.
- Si tiene varios, los suma y devuelve la suma.

```javascript
// simple-parser.js — código de producción
class SimpleParser {
  parseAndSum(numbers) {
    if (numbers.length === 0) {
      return 0;
    }
    if (!numbers.includes(',')) {
      return Number.parseInt(numbers, 10);
    }
    throw new Error('Solo puedo manejar 0 o 1 número por ahora.');
  }
}
module.exports = { SimpleParser };
```

La prueba, escrita a mano: la clase de prueba lleva el nombre de la clase probada seguido de `Tests`; el método de prueba invoca la clase real, revisa el valor devuelto e imprime un mensaje **solo si falla**; además atrapa cualquier excepción.

```javascript
// simple-parser.tests.js — prueba sin framework
const { SimpleParser } = require('./simple-parser');

class SimpleParserTests {
  static testReturnsZeroWhenEmptyString() {
    try {
      const p = new SimpleParser();
      const result = p.parseAndSum('');
      if (result !== 0) {
        console.log('***SimpleParserTests.testReturnsZeroWhenEmptyString: -------\n' +
          'El método parseAndSum debería haber retornado 0 con un string vacío.');
      }
    } catch (e) {
      console.log(e);
    }
  }
}

// El "main": un ejecutor de pruebas casero que las invoca una por una
SimpleParserTests.testReturnsZeroWhenEmptyString();
```

**Cómo funciona:** pasa un *string* vacío a `parseAndSum` y compara el resultado con 0 mediante un `if`. Si es distinto, imprime un mensaje que incluye el **nombre del método de prueba**, para saber exactamente cuál falló cuando hay muchas. El nombre describe el **escenario** evaluado: debe devolver cero con una cadena vacía. Si todo está bien, no imprime nada. El programa principal es solo un **ejecutor de pruebas**: invoca todas las pruebas sin intervención humana.

**¿Te recuerda a algo?** Se usa más código para probar que la propia variable que se evalúa... y es exactamente lo que hicimos con las **pruebas de caja blanca** de la Semana 3 ([Caja blanca](08-tecnicas-caja-blanca.md)). Así como antes usamos caja blanca para probar manualmente y reportar con *Bug Advocacy*, ahora la usamos para **armar las pruebas unitarias**: antes de escribirlas, conviene aplicar una técnica de caja blanca para saber **qué pruebas hacer**.

📚 *IFTS S6*

<details>
<summary>Ver versión original del material (C#)</summary>

```csharp
public class SimpleParser
{
    public int ParseAndSum(string numbers)
    {
        if (numbers.Length == 0)
        {
            return 0;
        }
        if (!numbers.Contains(","))
        {
            return int.Parse(numbers);
        }
        else
        {
            throw new InvalidOperationException("Solo puedo manejar 0 o 1 numero por ahora.");
        }
    }
}

class SimpleParserTests
{
    public static void TestReturnsZeroWhenEmptyString()
    {
        try
        {
            SimpleParser p = new SimpleParser();
            int result = p.ParseAndSum(string.Empty);
            if (result != 0)
            {
                Console.WriteLine(@"***SimpleParserTests.TestReturnsZeroWhenEmptyString: -------
El método ParseAndSum debería haber retornado 0 con un String vacío.");
            }
        }
        catch (Exception e)
        {
            Console.WriteLine(e);
        }
    }
}

public static void Main(string[] args)
{
    try
    {
        SimpleParserTests.TestReturnsZeroWhenEmptyString();
    }
    catch (Exception e)
    {
        Console.WriteLine(e);
    }
}
```

> Nota: el texto del material menciona el método como "TestReturnSezoWhenEmptyString" (errata de "Zero"). Y aunque la especificación dice que con varios números "los suma", esta primera versión del código **todavía no lo hace**: lanza una excepción, como indica su mensaje "por ahora". Es un código intencionalmente incompleto (ver el ejercicio de la sección 11).

</details>

---

## 3. ¿Qué es un framework de pruebas?

Las pruebas manuales son necesarias pero laboriosas; verificar funcionalidades nuevas (y sobre todo **la regresión**) consume mucho tiempo, y la repetición y el aburrimiento provocan errores: valores mal cargados y fallos en las propias pruebas. Los frameworks y herramientas de pruebas unitarias **automatizan** el proceso: simplifican la creación de pruebas, las ejecutan automáticamente y dan retroalimentación eficiente.

Las pruebas caseras de la sección 2.3 son limitadas porque:

- **No son estructuradas:** para cada unidad hay que "reinventar la rueda": cómo interactuar, cómo mostrar resultados (¿una consola? ¿una GUI? ¿un formulario web?). Falla el criterio de "fácil de implementar".
- **No son repetibles:** ni nosotros ni el equipo podemos correrlas fácilmente si hay que instalar y conectar varias aplicaciones.
- **No cubren todo lo importante:** el código crítico es el que tiene **lógica** (el más propenso a errores). Los *getters* y *setters* sin lógica no necesitan pruebas propias: se ejercitan al probar los métodos que los usan. Si escribir pruebas fuera más sencillo, escribiríamos más y lograríamos **más cobertura**.

**En definitiva:** se necesita un framework para **escribir, ejecutar y revisar** las pruebas unitarias y sus resultados.

📚 *IFTS S6*

### 3.1 Escribir, ejecutar y revisar

Los frameworks son **bibliotecas y módulos** que ayudan a probar el código con pruebas unitarias, y permiten ejecutarlas automáticamente cada vez que se compila (o se guarda) el código.

| Práctica | Cómo ayuda el framework |
|---|---|
| **Escribir** pruebas de manera fácil y estructurada | Provee una biblioteca con: funciones o clases base; atributos o palabras clave para marcar qué es una prueba; **aserciones** (*assertions*) para verificar el código |
| **Ejecutar** una o todas las pruebas | Provee un **ejecutor** (*runner*, por consola o con interfaz gráfica) que identifica las pruebas, las corre automáticamente, muestra su estado durante la ejecución y puede automatizarse por línea de comandos |
| **Revisar** los resultados | El *runner* informa: cuántas pruebas se corrieron, cuántas no, cuántas fallaron y cuáles; el motivo de cada fallo y el mensaje de la aserción; la ubicación del código que falló; y, probablemente, la **traza completa de la pila** (*stack trace*) de la excepción y la pila de llamadas |

📚 *IFTS S6*

> 📌 **Vocabulario CTFL (FL-6.1.1):** el *runner* junto con los *stubs* y *drivers* necesarios forma un **arnés de prueba** (*test harness*). Los frameworks de prueba unitaria entran en las herramientas de **ejecución de pruebas y cobertura** del programa.

### 3.2 Un framework para cada lenguaje

Cada lenguaje tiene su propio framework de pruebas unitarias, y algunos tienen varios:

| Lenguaje | Frameworks más usados (2026) |
|---|---|
| **JavaScript / TypeScript** | **Jest**, **Vitest**, el *runner* nativo de Node.js (`node:test`), Mocha + Chai |
| **C# / .NET** | **NUnit**, xUnit.net, MSTest |
| **Java** | JUnit 5, TestNG |
| **Python** | pytest, unittest |

El material usa **NUnit** (C#) por ser fácil de aprender y del lenguaje visto en primer año; menciona **MSTest** (integrado en Visual Studio) y lo descarta porque NUnit tenía mejores funcionalidades para escribir pruebas mantenibles y legibles. Una vez aprendidas las bases con un framework, pasar a otro es sencillo: los conceptos son los mismos.

> 🔄 **Actualización del entorno .NET.** El material menciona Visual Studio 2012 y una instalación de NUnit desde un ejecutable con su propia interfaz gráfica (la **NUnit GUI**). Hoy:
> - Las pruebas son un **proyecto** que referencia los paquetes NuGet `NUnit`, `NUnit3TestAdapter` y `Microsoft.NET.Test.Sdk` (se crea con `dotnet new nunit`). **Instalar una extensión de VS Code no instala NUnit** en el proyecto: la extensión (por ejemplo, el **C# Dev Kit**) solo aporta el **explorador de pruebas** del editor.
> - Se ejecutan con **`dotnet test`** (por consola o en CI) o desde el explorador de pruebas de VS Code, Visual Studio o Rider. La NUnit GUI clásica es una herramienta heredada.
> - **NUnit 4** (2023) recomienda el **modelo de restricciones** `Assert.That(resultado, Is.EqualTo(esperado))`; los métodos "clásicos" (`Assert.AreEqual`, `Assert.True`) se movieron a `ClassicAssert`. `Is.StringContaining` (usado en el material) ya no existe: se reemplaza por `Does.Contain`.
> - MSTest y xUnit.net evolucionaron mucho; la elección hoy depende más del equipo que de diferencias de funcionalidad.

### 3.3 La versión JavaScript: Jest

Jest es el framework de pruebas más difundido en JavaScript: trae *runner*, aserciones (`expect`), funciones simuladas (*mocks*), temporizadores falsos y medición de cobertura, sin configuración inicial.

```bash
# En un proyecto Node.js
npm init -y
npm install --save-dev jest
# En package.json: "scripts": { "test": "jest" }
npm test                 # ejecuta todos los archivos *.test.js
npx jest --watch         # vuelve a ejecutar al guardar
npx jest --coverage      # informe de cobertura de sentencias, ramas y funciones
```

| Concepto | NUnit (C#) | Jest (JavaScript) |
|---|---|---|
| Agrupar pruebas | `[TestFixture]` sobre la clase | `describe('...', () => { ... })` |
| Marcar una prueba | `[Test]` sobre el método | `test('...', () => { ... })` (o `it`) |
| Prueba parametrizada | `[TestCase(...)]` | `test.each([...])` |
| Preparación común | `[SetUp]`, `[OneTimeSetUp]` | `beforeEach`, `beforeAll` |
| Aserción de igualdad | `Assert.That(x, Is.EqualTo(y))` / `Assert.AreEqual(y, x)` | `expect(x).toBe(y)` / `toEqual(y)` |
| Excepción esperada | `Assert.Throws<T>(() => ...)` | `expect(() => ...).toThrow()` |
| Ejecutar | `dotnet test` | `npx jest` |
| Dónde se ubican las pruebas | Otro proyecto (`LogAn.UnitTests`) | Archivos `*.test.js` junto al código o en una carpeta `__tests__` |

---

## 4. El ejemplo guía: LogAn

Para aprender a usar el framework, el material usa una aplicación sencilla llamada **LogAn** (*Log and Notification*), tomada del libro de Osherove.

**Escenario ficticio:** trabajamos en una organización con muchos productos internos que monitorean aplicaciones de clientes. Todos escriben **archivos de log** en un directorio especial de su servidor, en un **formato propietario** que ninguna aplicación de terceros puede interpretar. La tarea es construir **LogAn** para analizar esos archivos, encontrar casos y eventos especiales y **alertar** a quien corresponda. Empezamos con algo pequeño: una sola clase.

📚 *IFTS S6* · La versión final y sin defectos del código, publicada como anexo, está en la sección 4.9.

### 4.1 Parte 1: la clase a probar (con un defecto intencional)

`LogAnalyzer` tiene un método `isValidLogFileName` que debe devolver **verdadero si el archivo tiene la extensión `.SLF`** (el formato de log de la organización) y **falso** en cualquier otro caso. El código tiene un error a propósito, para ver qué ocurre cuando una prueba encuentra algo que no funciona:

```javascript
// log-analyzer.js — versión CON DEFECTO
class LogAnalyzer {
  isValidLogFileName(fileName) {
    if (fileName.endsWith('.SLF')) {
      return false; // ← defecto: la lógica está invertida
    }
    return true;
  }
}
module.exports = { LogAnalyzer };
```

Este método no parece complicado, pero **hay que probar todo método que tenga lógica, aunque sea simple**: la lógica puede fallar y necesitamos saber exactamente cuándo.

> 🔄 **Aclaración del texto del material.** La "lectura del código" del PDF dice que "falta el `!` que negará la condición" y que "queremos que el método sólo retorne *true* cuando el archivo **no** es de extensión .SLF". Es contradictorio con todo el resto del ejemplo (y con el libro de Osherove): el comportamiento **esperado** es devolver `true` para `.SLF` y `false` para otras extensiones; el **defecto** es que el código hace exactamente lo contrario. Así lo confirman las pruebas de las partes siguientes.

<details>
<summary>Ver versión original del material (C#)</summary>

```csharp
public class LogAnalyzer
{
    public bool IsValidLogFileName(string fileName)
    {
        if (fileName.EndsWith(".SLF"))
        {
            return false;
        }
        return true;
    }
}
```

</details>

### 4.2 Parte 2: la primera prueba automatizada

La primera prueba envía un archivo con una extensión **inválida** y espera `false`.

**Pasos:**

1. Crear el lugar de las pruebas. En C#, un proyecto nuevo **al lado** del original, llamado `LogAn.UnitTests`. En JavaScript con Jest, un archivo `log-analyzer.test.js`.
2. Crear la clase o el bloque que contiene las pruebas: `LogAnalyzerTests` (en Jest, `describe('LogAnalyzer', ...)`), para mostrar que son las pruebas de `LogAnalyzer`.
3. Agregar una prueba llamada **`IsValidLogFileName_BadExtension_ReturnsFalse`**.

**Convención de nombres: `UnidadDeTrabajo_Escenario_ResultadoEsperado`.**

- **Unidad de trabajo:** el método, grupo de métodos o clases que se prueban: `IsValidLogFileName`.
- **Escenario:** las condiciones bajo las cuales se prueba la unidad (parámetros o estado inicial), lo más breve posible: "usuario inexistente", "sistema sin memoria", "nombre de usuario ya existe". Aquí, `BadExtension`.
- **Comportamiento esperado**, una de tres posibilidades:
  - **devolver un valor** (un valor real o una excepción);
  - **cambiar el estado** del sistema (por ejemplo, agregar un usuario);
  - **llamar a un tercero** (por ejemplo, a una API web).

> 📌 Estas tres posibilidades son la clave de las secciones 6 y 7: cuando el resultado es **un valor** o **un cambio de estado**, la aserción se hace sobre la unidad probada (y, si hay dependencias, se usan *stubs*); cuando el resultado es **una llamada a un tercero**, la aserción se hace sobre un **mock**.

**¿Dónde van las pruebas?** Hay dos posturas: en **otro proyecto**, o en el **mismo proyecto** en una carpeta separada. El material adopta la primera: las pruebas quedan juntas y organizadas, y **no se envían a producción** (si no son código de producción, no deberían estar junto a él). Ambos proyectos van en la misma carpeta y el de pruebas **referencia** al de producción.

> 📌 En JavaScript lo habitual es la segunda postura: los archivos `*.test.js` conviven con el código (o en `__tests__/`), y el empaquetado de producción los **excluye** por configuración. Lo importante en ambos ecosistemas es lo mismo: las pruebas **no se despliegan** en producción.

📚 *IFTS S6*

### 4.3 Parte 3: los primeros atributos (o funciones) del framework

NUnit usa **atributos** para reconocer y cargar las pruebas en memoria, como **marcadores en un libro**. Basta con `using NUnit.Framework;` en el proyecto de prueba (no en el de producción). Necesita al menos dos:

- **`[TestFixture]`** sobre la clase: indica que contiene pruebas automatizadas.
- **`[Test]`** sobre cada método: indica que es una prueba que se debe invocar.

En Jest, el equivalente son las **funciones** `describe` y `test`, disponibles globalmente al ejecutar `jest`:

```javascript
// log-analyzer.test.js — primer esbozo
const { LogAnalyzer } = require('./log-analyzer');

describe('LogAnalyzer', () => {
  test('isValidLogFileName_BadExtension_ReturnsFalse', () => {
    // aún vacía
  });
});
```

<details>
<summary>Ver versión original del material (C#)</summary>

```csharp
using System;
using NUnit.Framework;

namespace LogAn.UnitTests
{
    [TestFixture]
    public class LogAnalyzerTests
    {
        [Test]
        public void IsValidFileName_BadExtension_ReturnsFalse()
        {
        }
    }
}
```

</details>

### 4.4 Parte 4: probar el código — el patrón AAA

Una prueba unitaria suele hacer **tres acciones**:

1. ***Arrange* (preparar):** crear y configurar los objetos que se necesitan.
2. ***Act* (actuar):** ejecutar la acción sobre el objeto que se prueba.
3. ***Assert* (afirmar):** confirmar que el resultado es **exactamente** el esperado.

```javascript
test('isValidLogFileName_BadExtension_ReturnsFalse', () => {
  // Arrange
  const analyzer = new LogAnalyzer();
  // Act
  const result = analyzer.isValidLogFileName('filewithbadextension.foo');
  // Assert
  expect(result).toBe(false);
});
```

> 📌 En BDD (ver [TDD, ATDD y BDD](18-tdd-atdd-bdd.md)) el mismo patrón se llama ***Given–When–Then*** (Dado–Cuando–Entonces).

<details>
<summary>Ver versión original del material (C#)</summary>

```csharp
[Test]
public void IsValidLogFileName_BadExtension_ReturnsFalse()
{
    LogAnalyzer analyzer = new LogAnalyzer();
    bool result = analyzer.IsValidLogFileName("filewithbadextension.foo");
    Assert.False(result);
}
```

</details>

### 4.5 Parte 4.1: las aserciones, el puente entre el código y el framework

La clase **`Assert`** de NUnit (en Jest, la función **`expect`**) es un **puente entre nuestro código y el framework**: declara que un resultado particular es el esperado. Si el resultado difiere, el framework marca la prueba como fallida y avisa. Opcionalmente se puede agregar un **mensaje** para cuando falla.

| Propósito | NUnit (material) | Jest |
|---|---|---|
| Verificar que algo es verdadero | `Assert.True(expresión)` | `expect(expr).toBe(true)` o `toBeTruthy()` |
| Igualdad de valores | `Assert.AreEqual(esperado, real, "mensaje")` → `Assert.AreEqual(2, 1+1, "No suma bien")` | `expect(1 + 1).toBe(2)` (primitivos) · `toEqual` (objetos y arreglos, compara contenido) |
| Misma referencia | `Assert.AreSame(esperado, real, mensaje)` | `expect(real).toBe(esperado)` (para objetos, `toBe` compara referencia) |
| Contiene un texto | `StringAssert.Contains("x", texto)` | `expect(texto).toContain('x')` |
| Lanza una excepción | `Assert.Throws<Exception>(() => ...)` | `expect(() => ...).toThrow()` |

Ejemplo del material con `AreSame`: `Assert.AreSame(int.Parse("1"), int.Parse("1"), "Esta prueba debería fallar")` **falla** porque, aunque los valores son iguales, al convertirse en objetos son **dos referencias distintas**. En Jest: `expect({ a: 1 }).toBe({ a: 1 })` falla y `expect({ a: 1 }).toEqual({ a: 1 })` pasa.

**Sobre los mensajes:** si se usan, deben ser **representativos**. Escribir solo "Esta prueba falló" no ayuda a entender el problema.

> 📌 En Jest no hace falta escribir un mensaje en la mayoría de los casos: el nombre de la prueba y el **diff** automático entre lo esperado y lo recibido suelen ser suficientes. Por eso es tan importante que el **nombre** de la prueba describa el escenario.

📚 *IFTS S6* · [Documentación de NUnit](https://docs.nunit.org/articles/nunit/intro.html) · [Documentación de Jest — Expect](https://jestjs.io/docs/expect)

### 4.6 Parte 5: pruebas que fallan

Con la primera prueba escrita, se ejecuta. El material usaba la NUnit GUI: el árbol de pruebas (agrupadas por *namespace*) se marca con **puntos rojos** (verdes si pasan), la **barra de progreso** se pone **roja** y cada error aparece en el cuadro inferior con su traza.

En Jest, por consola:

```text
$ npx jest
 FAIL  ./log-analyzer.test.js
  LogAnalyzer
    ✕ isValidLogFileName_BadExtension_ReturnsFalse (3 ms)

  ● LogAnalyzer › isValidLogFileName_BadExtension_ReturnsFalse

    expect(received).toBe(expected) // Object.is equality

    Expected: false
    Received: true

      11 |   const result = analyzer.isValidLogFileName('filewithbadextension.foo');
    > 12 |   expect(result).toBe(false);
         |                  ^
Tests:       1 failed, 1 total
```

La prueba **falla**: confirmamos el defecto. Ahora hay que **ir al código y corregirlo** hasta que la prueba pase.

### 4.7 Parte 6: pruebas positivas

Ya tenemos una prueba para una extensión incorrecta, pero no sabemos qué pasa con el archivo **correcto**. Las **pruebas positivas** (el "camino feliz") son tan importantes como las **negativas**: queremos cubrir todos los caminos posibles. Usando caja blanca (cobertura de decisión: la condición `endsWith` verdadera y falsa) y pensando en particiones, agregamos dos pruebas: la extensión en **minúsculas** y en **mayúsculas**.

```javascript
test('isValidLogFileName_GoodExtensionLowercase_ReturnsTrue', () => {
  const analyzer = new LogAnalyzer();
  const result = analyzer.isValidLogFileName('filewithgoodextension.slf');
  expect(result).toBe(true);
});

test('isValidLogFileName_GoodExtensionUppercase_ReturnsTrue', () => {
  const analyzer = new LogAnalyzer();
  const result = analyzer.isValidLogFileName('filewithgoodextension.SLF');
  expect(result).toBe(true);
});
```

> 📌 **Un detalle revelador (verificado ejecutando el código).** Contra la versión con defecto, la prueba de `.slf` en minúsculas **pasa**... por casualidad: `endsWith('.SLF')` es falso para `.slf`, así que el código defectuoso devuelve `true`. Fallan la de `.foo` y la de `.SLF`. Es un buen recordatorio de que **una prueba que pasa no demuestra que el código sea correcto** (principio 1: la prueba muestra la presencia de defectos, no su ausencia) y de por qué conviene cubrir **varias particiones**.
>
> 📌 **La corrección.** Las tres pruebas juntas guían el arreglo: invertir la lógica **y** comparar sin distinguir mayúsculas de minúsculas (si no, la prueba de `.slf` seguiría fallando):
>
> ```javascript
> // log-analyzer.js — versión CORREGIDA
> class LogAnalyzer {
>   isValidLogFileName(fileName) {
>     return fileName.toUpperCase().endsWith('.SLF');
>   }
> }
> ```
>
> En C#: `return fileName.EndsWith(".SLF", StringComparison.CurrentCultureIgnoreCase);`. Con esta versión, las tres pruebas pasan (barra verde).

<details>
<summary>Ver versión original del material (C#)</summary>

```csharp
[Test]
public void IsValidLogFileName_GoodExtensionLowercase_ReturnsTrue()
{
    LogAnalyzer analyzer = new LogAnalyzer();
    bool result = analyzer.IsValidLogFileName("filewithgoodextension.slf");
    Assert.True(result);
}
[Test]
public void IsValidLogFileName_GoodExtensionUppercase_ReturnsTrue()
{
    LogAnalyzer analyzer = new LogAnalyzer();
    bool result = analyzer.IsValidLogFileName("filewithgoodextension.SLF");
    Assert.True(result);
}
```

</details>

### 4.8 Parte 7: parametrizar las pruebas

Estas pruebas tienen un problema de **mantenibilidad**: si agregamos un parámetro al constructor de `LogAnalyzer`, las tres pruebas dejan de compilar y hay que cambiarlas. Con 30 o 100 pruebas, habría que cambiarlas una por una... y, cuando muchas pruebas se rompen, la tendencia es **borrarlas** en lugar de arreglarlas. La solución es **refactorizar las pruebas** usando **pruebas parametrizadas**.

**Pasos (NUnit):**

1. Reemplazar `[Test]` por **`[TestCase]`**.
2. Convertir los valores fijos (*hardcodeados*) en **parámetros** del método.
3. Mover esos valores a los corchetes del atributo: `[TestCase(...)]`.
4. Renombrar el método con un nombre **más genérico**.
5. Agregar un `[TestCase(...)]` por cada caso que se quiera unificar.
6. Eliminar las pruebas que quedaron cubiertas por la versión parametrizada.

**Parte 7.1 — pruebas positivas.** Tras los pasos 1 a 4, la primera prueba positiva queda parametrizada; con los pasos 5 y 6, la segunda se convierte en otro caso del mismo método y se elimina. El primer parámetro del atributo se mapea al primer parámetro del método.

**Parte 7.2 — pruebas negativas.** Agregando un parámetro con el **resultado esperado**, el mismo método prueba caminos verdaderos y falsos: se agrega el resultado esperado al atributo y al método, se cambia el nombre (`..._VariousExtensions_ChecksThem`) y se cambia la aserción por una de **igualdad**.

En Jest, todo esto es `test.each` (`%s` y `%p` se reemplazan por los valores de cada fila en el nombre de la prueba):

```javascript
// log-analyzer.test.js — versión final parametrizada
const { LogAnalyzer } = require('./log-analyzer');

describe('LogAnalyzer.isValidLogFileName', () => {
  test.each([
    ['filewithgoodextension.SLF', true],
    ['filewithgoodextension.slf', true],
    ['filewithbadextension.foo', false],
  ])('con "%s" devuelve %p', (file, expected) => {
    const analyzer = new LogAnalyzer();
    const result = analyzer.isValidLogFileName(file);
    expect(result).toBe(expected);
  });
});
```

📚 *IFTS S6*

<details>
<summary>Ver versión original del material (C#)</summary>

```csharp
// Parte 7.1, pasos 1 a 4
[TestCase("filewithgoodextension.SLF")]
public void IsValidLogFileName_ValidExtensions_ReturnsTrue(string file)
{
    LogAnalyzer analyzer = new LogAnalyzer();
    bool result = analyzer.IsValidLogFileName(file);
    Assert.True(result);
}

// Parte 7.1, pasos 5 y 6
[TestCase("filewithgoodextension.SLF")]
[TestCase("filewithgoodextension.slf")]
public void IsValidLogFileName_ValidExtensions_ReturnsTrue(string file)
{
    LogAnalyzer analyzer = new LogAnalyzer();
    bool result = analyzer.IsValidLogFileName(file);
    Assert.True(result);
}

// Parte 7.2: positivas y negativas en un solo método
[TestCase("filewithgoodextension.SLF", true)]
[TestCase("filewithgoodextension.slf", true)]
[TestCase("filewithbadextension.foo", false)]
public void IsValidLogFileName_VariousExtensions_ChecksThem(string file, bool expected)
{
    LogAnalyzer analyzer = new LogAnalyzer();
    bool result = analyzer.IsValidLogFileName(file);
    Assert.AreEqual(expected, result);
}
```

> En NUnit 4, la última aserción se escribe `Assert.That(result, Is.EqualTo(expected));` (o `ClassicAssert.AreEqual(expected, result);`).

</details>

> 📌 **Más casos que valdría la pena agregar** (pensando en particiones y valores frontera del nombre de archivo): `'archivo.SLF.bak'` (la extensión no está al final → `false`), `'.SLF'` (solo extensión), `'archivoSLF'` (sin punto → `false`), `''` (cadena vacía → `false`) y `'archivo.sLf'` (mayúsculas mixtas → `true`). Y una pregunta para el PO: ¿qué debe pasar con `null` o `undefined`?

### 4.9 El código completo de la cátedra (versión sin defectos)

El anexo "Código de LogAnalyzer" reúne la versión **final y correcta** de la clase y de todas sus pruebas. (El código que se fue mostrando paso a paso en las partes 1 a 7 tenía errores **a propósito**, para que las pruebas los encontraran.) Respecto de lo visto, agrega dos cosas:

- si el nombre está vacío, el método **lanza una excepción** con el mensaje *"filename has to be provided"*;
- una propiedad **`wasLastFileNameValid`** que recuerda si el último nombre analizado fue válido: es un ejemplo de **prueba basada en el estado** (se llama al método y se verifica el estado del objeto, no el valor devuelto).

```javascript
// log-analyzer.js — versión final
class LogAnalyzer {
  wasLastFileNameValid = false;

  isValidLogFileName(fileName) {
    this.wasLastFileNameValid = false;

    if (!fileName) {
      throw new Error('filename has to be provided');
    }
    if (!fileName.toUpperCase().endsWith('.SLF')) {
      return false;
    }

    this.wasLastFileNameValid = true;
    return true;
  }
}
module.exports = { LogAnalyzer };
```

```javascript
// log-analyzer.test.js — versión final
const { LogAnalyzer } = require('./log-analyzer');

// Método de fábrica: si cambia el constructor, se cambia en un solo lugar
const makeAnalyzer = () => new LogAnalyzer();

describe('LogAnalyzer.isValidLogFileName', () => {
  test.each([
    ['filewithgoodextension.SLF', true],
    ['filewithgoodextension.slf', true],
    ['filewithbadextension.foo', false],
  ])('con "%s" devuelve %p', (file, expected) => {
    expect(makeAnalyzer().isValidLogFileName(file)).toBe(expected);
  });

  test('isValidLogFileName_EmptyFileName_Throws', () => {
    const la = makeAnalyzer();

    expect(() => la.isValidLogFileName('')).toThrow('filename has to be provided');
  });

  // Prueba basada en el estado
  test.each([
    ['badfile.foo', false],
    ['goodfile.slf', true],
  ])('después de analizar "%s", wasLastFileNameValid es %p', (file, expected) => {
    const la = makeAnalyzer();

    la.isValidLogFileName(file);

    expect(la.wasLastFileNameValid).toBe(expected);
  });
});
```

📚 *IFTS S7 · anexo "Código de LogAnalyzer"*

<details>
<summary>Ver versión original del material (C#)</summary>

```csharp
// Archivo LogAnalyzer.cs
using System;

namespace LogAn
{
    public class LogAnalyzer
    {
        public bool WasLastFileNameValid { get; set; }

        public bool IsValidLogFileName(string fileName)
        {
            WasLastFileNameValid = false;

            if (string.IsNullOrEmpty(fileName))
            {
                throw new ArgumentException("filename has to be provided");
            }
            if (!fileName.EndsWith(".SLF", StringComparison.CurrentCultureIgnoreCase))
            {
                return false;
            }

            WasLastFileNameValid = true;
            return true;
        }
    }
}
```

```csharp
// Archivo LogAnalyzerTests.cs (extracto: las pruebas de extensión son las de las secciones 4.7 y 4.8)
[Test]
[ExpectedException(typeof(ArgumentException),
    ExpectedMessage = "filename has to be provided")]
public void IsValidLogFileName_EmptyFileName_ThrowsException()
{
    LogAnalyzer la = MakeAnalyzer();
    la.IsValidLogFileName(string.Empty);
}

private LogAnalyzer MakeAnalyzer()
{
    return new LogAnalyzer();
}

[Test]
public void IsValidLogFileName_EmptyFileName_Throws()
{
    LogAnalyzer la = MakeAnalyzer();
    var ex = Assert.Throws<ArgumentException>(() => la.IsValidLogFileName(""));
    StringAssert.Contains("filename has to be provided", ex.Message);
}

[Test]
public void IsValidLogFileName_EmptyFileName_ThrowsFluent()
{
    LogAnalyzer la = MakeAnalyzer();
    var ex = Assert.Throws<ArgumentException>(() => la.IsValidLogFileName(""));
    Assert.That(ex.Message, Is.StringContaining("filename has to be provided"));
}

[Test]
public void IsValidLogFileName_WhenCalled_ChangesWasLastFileNameValid()
{
    LogAnalyzer la = MakeAnalyzer();
    la.IsValidLogFileName("badname.foo");
    Assert.IsFalse(la.WasLastFileNameValid);
}

//Refactorizado de lo anterior
[TestCase("badfile.foo", false)]
[TestCase("goodfile.slf", true)]
public void IsValidLogFileName_WhenCalled_ChangesWasLastFileNameValid(string file, bool expected)
{
    LogAnalyzer la = MakeAnalyzer();
    la.IsValidLogFileName(file);
    Assert.AreEqual(expected, la.WasLastFileNameValid);
}
```

> 🔄 **Actualización del código C#** (el anexo está escrito para NUnit 2, de la época del libro de Osherove):
> - **`[ExpectedException]` ya no existe** desde NUnit 3 (2015): esa prueba no compila. Además era una mala práctica, porque la prueba pasaba si **cualquier** línea lanzaba la excepción. La forma actual es la segunda: `Assert.Throws<T>(...)`, que acota la verificación a una sola llamada.
> - **`Is.StringContaining`** se eliminó en NUnit 3: se escribe `Does.Contain("filename has to be provided")`.
> - En **NUnit 4**, `StringAssert.Contains`, `Assert.IsFalse` y `Assert.AreEqual` pasaron al espacio de nombres `NUnit.Framework.Legacy` (`ClassicAssert`); el estilo recomendado es `Assert.That(...)`.
> - Para comparar extensiones de archivo conviene `StringComparison.OrdinalIgnoreCase` en lugar de `CurrentCultureIgnoreCase`: la comparación "según la cultura" puede dar resultados distintos según el idioma del sistema operativo (el ejemplo clásico es la "i" del turco).

</details>

---

## 5. Dependencias externas y *stubs*

### 5.1 El problema

Las primeras pruebas eran para un sistema simple que devolvía valores. En la vida real, el código se conecta con **sistemas externos**: el resultado de la prueba depende de un objeto **sobre el que no tenemos control** o que **todavía no funciona**: un *web service*, una API externa, la **hora del día**, un servicio que está desarrollando otra persona...

**Definición 1 — dependencia externa:** un objeto del sistema con el que la unidad bajo prueba interactúa, pero sobre el cual **no tiene control alguno** (el sistema de archivos, los hilos, la memoria, el tiempo, etc.).

**Definición 2 — *stub*:** un **reemplazo controlable** de una dependencia existente en el sistema. Con un *stub* se puede probar el código **sin lidiar directamente** con la dependencia.

La diferencia con los *mocks* (sección 6) es que **las aserciones se hacen contra el *mock*, pero nunca contra el *stub***.

📚 *IFTS S7*

**El ejemplo:** `LogAnalyzer` puede configurarse para aceptar distintas extensiones de log, cada una con su adaptador. La lista de extensiones válidas está en un **archivo de configuración** en disco. Una versión simplificada del método:

```javascript
isValidLogFileName(fileName) {
  // Lee el archivo de configuración
  // Devuelve true si la extensión del archivo es aceptada
}
```

En cuanto la prueba depende del **sistema de archivos**, ya es una **prueba de integración**, con todos sus problemas: es **más lenta**, necesita **configuración extra**, prueba **varias cosas a la vez** y puede fallar por motivos **ajenos** al código que se quiere probar (el archivo no existe, no hay permisos).

> **La esencia del "diseño que inhibe pruebas":** el código a probar depende de un recurso externo que puede romper la prueba **aunque la lógica sea perfecta**. En los **sistemas heredados** (*legacy*) es común que cada unidad tenga muchas dependencias de este tipo.

### 5.2 Cómo romper la dependencia

El "arte" de la prueba unitaria está en encontrar el **lugar adecuado para agregar (o aprovechar) una capa de abstracción**. Si hay algo que no se puede probar, se agrega una capa que envuelva las llamadas a ese algo y se **imita** esa capa en las pruebas. El arte también incluye descubrir cuándo **esa capa ya existe** y saber cuándo **no** agregarla porque complica demasiado el código.

**El patrón:**

1. **Encontrar la interfaz** (o la API, la clase u objeto) con la que trabaja el objeto bajo prueba. En LogAn: el acceso al archivo de configuración.
2. Si está conectada **directamente** a la unidad bajo prueba, **agregar una capa de abstracción** que la esconda: una clase `FileExtensionManager` que lee la configuración, detrás de una interfaz `IExtensionManager`.
3. **Reemplazar** la implementación real por algo que **controlemos**: un `StubExtensionManager`.

```mermaid
flowchart LR
  subgraph ANTES [Antes]
    A1["isValidLogFileName()"] --> B1[FileExtensionManager] --> C1[(Sistema de archivos)]
  end
  subgraph DESPUES [Después]
    A2["isValidLogFileName()"] --> I{{"IExtensionManager<br/>(interfaz)"}}
    I -. producción .-> B2[FileExtensionManager] --> C2[(Sistema de archivos)]
    I -. pruebas .-> S[StubExtensionManager]
  end
```

El reemplazo **no se comunica con el sistema de archivos**: rompe la dependencia. Como no estamos probando la clase que habla con el disco (eso será tarea de las **pruebas de integración**) sino el **código que la llama**, está bien que el *stub* no haga nada real y simplemente "responda feliz" lo que le indiquemos.

En JavaScript no hacen falta interfaces formales: cualquier objeto que tenga el método `isValid(fileName)` sirve (*duck typing*). Basta con **inyectar** la dependencia, por ejemplo por el constructor:

```javascript
// extension-manager.js — implementación real (habla con el disco)
const fs = require('node:fs');

class FileExtensionManager {
  constructor(configPath = './logan.config.json') {
    this.configPath = configPath;
  }
  isValid(fileName) {
    const { extensions } = JSON.parse(fs.readFileSync(this.configPath, 'utf8'));
    return extensions.some((ext) => fileName.toUpperCase().endsWith(ext.toUpperCase()));
  }
}
module.exports = { FileExtensionManager };
```

```javascript
// log-analyzer.js — la dependencia se inyecta (costura / seam)
const { FileExtensionManager } = require('./extension-manager');

class LogAnalyzer {
  constructor(extensionManager = new FileExtensionManager()) {
    this.extensionManager = extensionManager;
  }
  isValidLogFileName(fileName) {
    if (!fileName) return false;
    return this.extensionManager.isValid(fileName);
  }
}
module.exports = { LogAnalyzer };
```

```javascript
// log-analyzer.stub.test.js — la prueba usa un stub escrito a mano
const { LogAnalyzer } = require('./log-analyzer');

class StubExtensionManager {
  constructor(willBeValid) {
    this.willBeValid = willBeValid;
  }
  isValid() {
    return this.willBeValid; // responde lo que la prueba le pide, sin tocar el disco
  }
}

describe('LogAnalyzer con stub del gestor de extensiones', () => {
  test('isValidLogFileName_ExtensionIsSupported_ReturnsTrue', () => {
    const analyzer = new LogAnalyzer(new StubExtensionManager(true));
    expect(analyzer.isValidLogFileName('short.ext')).toBe(true);
  });

  test('isValidLogFileName_ExtensionIsNotSupported_ReturnsFalse', () => {
    const analyzer = new LogAnalyzer(new StubExtensionManager(false));
    expect(analyzer.isValidLogFileName('short.ext')).toBe(false);
  });

  test('isValidLogFileName_EmptyName_ReturnsFalseWithoutAskingTheManager', () => {
    const analyzer = new LogAnalyzer(new StubExtensionManager(true));
    expect(analyzer.isValidLogFileName('')).toBe(false);
  });
});
```

Fijate que las aserciones son **siempre sobre `analyzer`** (la unidad bajo prueba), nunca sobre el *stub*: el *stub* **no puede hacer fallar** la prueba.

<details>
<summary>Ver versión original del material (C#)</summary>

```csharp
public bool IsValidLogFileName(string fileName)
{
    //Lee el archivo de configuración
    //Retorna true si la extensión del archivo es aceptada
}
```

El material presenta el diseño con dos figuras (antes: `IsValidFileName(string)` → `FileExtensionManager` → `Filesystem`; después: `IsValidFileName(string)` → `IExtensionManager` ← `FileExtensionManager` y `StubExtensionManager`). El código completo del *stub*, tal como lo desarrolla el anexo "Tipos de refactories que rompen dependencias" (ver la sección 5.4):

```csharp
public interface IExtensionManager
{
    bool IsValid(string fileName);
}

internal class FakeExtensionManager : IExtensionManager
{
    public bool WillBeValid = false;
    public bool IsValid(string fileName)
    {
        return WillBeValid;
    }
}
```

> Nota: las imágenes de código del PDF terminan con una línea `return go(f, seed, [])` que no pertenece a C# ni al ejemplo; es un resto de la herramienta usada para generar las capturas y debe ignorarse.

</details>

### 5.3 Refactorizar para que el código sea testeable

**Definición 1 — refactorización (*refactoring*):** cambiar el código **sin cambiar su funcionalidad**. Hace exactamente lo mismo que antes, ni más ni menos; solo se ve distinto. Ejemplos: renombrar un método con un nombre más representativo, dividir un método largo en otros más pequeños. Se refactoriza para optimizar, para hacer el código más legible o **más testeable**.

**Definición 2 — costuras (*seams*):** lugares del código donde se puede **"enchufar" una funcionalidad diferente**: clases *stub*, un parámetro agregado al constructor, una propiedad pública, un método sin implementación que se pueda sobrescribir. Las costuras son lo que se obtiene al aplicar el **principio abierto/cerrado**: una clase **abierta a la extensión** pero **cerrada a la modificación** directa de su código. Agregar la interfaz `IExtensionManager` fue, justamente, agregar una costura sin cambiar la funcionalidad.

**⚠️ Refactorizar es peligroso sin red:** antes de tocar código existente debe haber **pruebas automatizadas que cuiden la espalda**. Si no las hay, al menos un **plan de escape**: una copia intacta del código para descartar los cambios si algo sale mal.

**Dos tipos de refactorizaciones que rompen dependencias:**

| Tipo | Qué hace | Técnicas comunes |
|---|---|---|
| **A** | **Abstraer** objetos concretos en interfaces o delegados | Extraer una interfaz para poder reemplazar la implementación subyacente |
| **B** | Permitir **inyectar** implementaciones falsas en esas interfaces o delegados | Inyectar un *stub* en la clase de prueba · inyectar un objeto falso **por el constructor** · inyectar un objeto falso **como propiedad** (*get/set*) · inyectar un objeto falso **justo antes de la llamada** a un método |

📚 *IFTS S7* · El detalle de cada técnica, con su código, está en la sección 5.4.

> 📌 **Las técnicas de inyección en JavaScript:**
>
> ```javascript
> // 1. Por el constructor (la más usada y la más clara)
> const analyzer = new LogAnalyzer(new StubExtensionManager(true));
>
> // 2. Por propiedad, después de crear el objeto
> const analyzer2 = new LogAnalyzer();
> analyzer2.extensionManager = new StubExtensionManager(true);
>
> // 3. Por parámetro, justo en la llamada al método
> function isValidLogFileName(fileName, manager = new FileExtensionManager()) { /* ... */ }
> isValidLogFileName('a.slf', new StubExtensionManager(true));
>
> // 4. Reemplazando el módulo completo con jest.mock (sin modificar el código de producción)
> jest.mock('./extension-manager');
> ```
>
> La técnica 4 es una particularidad de JavaScript: Jest puede **sustituir un módulo entero** al importarlo, lo que permite probar código heredado sin agregar costuras. Úsala con moderación: oculta la dependencia en lugar de hacerla explícita en el diseño.

### 5.4 Las técnicas paso a paso

El anexo "Tipos de refactories que rompen dependencias" desarrolla cada técnica con el mismo ejemplo. Aquí, en JavaScript; el código original en C# está al final de la sección.

**Tipo A — extraer una interfaz para reemplazar la implementación subyacente.** Primero se saca de `isValidLogFileName` el código que toca el sistema de archivos y se lo lleva a una clase aparte, `FileExtensionManager`. Después se define el **contrato** (la interfaz `IExtensionManager`: "tiene un método `isValid(fileName)`") para que cualquier implementación, real o falsa, pueda ocupar su lugar. JavaScript no tiene interfaces: el contrato es implícito (cualquier objeto con un método `isValid` sirve), y se documenta con un comentario o, en TypeScript, con una `interface`.

```javascript
// Contrato IExtensionManager: isValid(fileName) → boolean

class FileExtensionManager {          // la implementación real
  isValid(fileName) {
    // lee el archivo de configuración del disco...
  }
}

class AlwaysValidFakeExtensionManager { // el falso: siempre devuelve true
  isValid() {
    return true;
  }
}
```

**El nombre del falso importa.** La cátedra lo llama ***fake*** y no *stub* ni *mock*, porque el mismo objeto falso puede usarse como cualquiera de los dos según la prueba (ver la sección 6.2). Y el nombre dice **qué hace** (`AlwaysValid...`): quien lea la prueba no necesita abrir el *fake* para entenderla. La desventaja de los *fakes* manuales es la **explosión de clases**: una por cada comportamiento que se quiera simular (ver la sección 7.1).

**Inyección de dependencias.** Con la costura creada, falta decirle al código que use el *fake* en lugar de la implementación real. Hay tres lugares para hacerlo (los tres son refactorizaciones de tipo B):

**B1 — por el constructor.** El constructor recibe el objeto y lo guarda en un campo. Un *fake* **configurable** (`willBeValid`) sirve para varias pruebas:

```javascript
class LogAnalyzer {
  constructor(manager) {
    this.manager = manager;
  }
  isValidLogFileName(fileName) {
    return this.manager.isValid(fileName);
  }
}

class FakeExtensionManager {
  willBeValid = false;
  isValid() {
    return this.willBeValid;
  }
}

test('isValidFileName_NameSupportedExtension_ReturnsTrue', () => {
  const myFakeManager = new FakeExtensionManager();
  myFakeManager.willBeValid = true;
  const log = new LogAnalyzer(myFakeManager);

  const result = log.isValidLogFileName('short.ext');

  expect(result).toBe(true);
});
```

Usar el constructor convierte la dependencia en **obligatoria**: es una decisión de diseño. Cuando hay muchas dependencias, el constructor se llena de parámetros; una solución es agruparlas en un único objeto de configuración (*parameter object*). Es la técnica indicada cuando la dependencia **no es opcional**.

**B2 — por una propiedad (*getter/setter*).** El constructor crea la implementación real por defecto, y la prueba la reemplaza después. Indica que la dependencia es **opcional**; no conviene para dependencias obligatorias, porque es fácil olvidarse de asignarlas.

```javascript
class LogAnalyzer {
  extensionManager = new FileExtensionManager(); // valor por defecto

  isValidLogFileName(fileName) {
    return this.extensionManager.isValid(fileName);
  }
}

test('isValidFileName_SupportedExtension_ReturnsTrue', () => {
  const log = new LogAnalyzer();
  log.extensionManager = new AlwaysValidFakeExtensionManager(); // se inyecta el stub

  expect(log.isValidLogFileName('archivo.slf')).toBe(true);
});
```

**B3 — justo antes de la llamada, con una clase fábrica (*factory class*).** El propio objeto bajo prueba **pide** la dependencia a una fábrica, y la prueba configura la fábrica para que entregue el *fake*. Se agrega a la fábrica una costura: un método `setManager`.

```javascript
// extension-manager-factory.js
let customManager = null;

const ExtensionManagerFactory = {
  create() {
    return customManager ?? new FileExtensionManager();
  },
  setManager(manager) { // la costura
    customManager = manager;
  },
};

class LogAnalyzer {
  constructor() {
    this.manager = ExtensionManagerFactory.create();
  }
  isValidLogFileName(fileName) {
    return this.manager.isValid(fileName);
  }
}

describe('LogAnalyzer con fábrica', () => {
  afterEach(() => ExtensionManagerFactory.setManager(null)); // ← imprescindible

  test('isValidFileName_SupportedExtension_ReturnsTrue', () => {
    ExtensionManagerFactory.setManager(new AlwaysValidFakeExtensionManager());
    const log = new LogAnalyzer();

    expect(log.isValidLogFileName('archivo.slf')).toBe(true);
  });
});
```

⚠️ **La fábrica es estado compartido.** Si una prueba configura la fábrica y no la restaura, **todas las pruebas que se ejecuten después** recibirán el *fake*: las pruebas dejan de ser independientes y el resultado depende del orden (criterio de la sección 2.2). Por eso el `afterEach` es parte de la técnica, no un detalle.

📚 *IFTS S7 · anexo "Tipos de refactories que rompen dependencias"*

<details>
<summary>Ver versión original del material (C#)</summary>

```csharp
// Tipo A: extraer una interfaz
public class FileExtensionManager : IExtensionManager
{
    public bool IsValid(string fileName)
    {
        ...
    }
}

public interface IExtensionManager
{
    bool IsValid(string fileName);
}

// La unidad de trabajo que estamos probando:
public bool IsValidLogFileName(string fileName)
{
    IExtensionManager mgr = new FileExtensionManager();
    return mgr.IsValid(fileName);
}

public class AlwaysValidFakeExtensionManager : IExtensionManager
{
    public bool IsValid(string fileName)
    {
        return true;
    }
}
```

```csharp
// Tipo B: inyectar el fake en el constructor
public class LogAnalyzer
{
    private IExtensionManager manager;

    public LogAnalyzer(IExtensionManager mgr)
    {
        manager = mgr;
    }

    public bool IsValidLogFileName(string fileName)
    {
        return manager.IsValid(fileName);
    }
}

[TestFixture]
public class LogAnalyzerTests
{
    [Test]
    public void IsValidFileName_NameSupportedExtension_ReturnsTrue()
    {
        FakeExtensionManager myFakeManager = new FakeExtensionManager();
        myFakeManager.WillBeValid = true;
        LogAnalyzer log = new LogAnalyzer(myFakeManager);
        bool result = log.IsValidLogFileName("short.ext");
        Assert.True(result);
    }
}

internal class FakeExtensionManager : IExtensionManager
{
    public bool WillBeValid = false;
    public bool IsValid(string fileName)
    {
        return WillBeValid;
    }
}
```

```csharp
// Tipo B: inyectar un fake usando getters y setters
public class LogAnalyzer
{
    private IExtensionManager manager;

    public LogAnalyzer()
    {
        manager = new FileExtensionManager();
    }

    public IExtensionManager ExtensionManager
    {
        get { return manager; }
        set { manager = value; }
    }

    public bool IsValidLogFileName(string fileName)
    {
        return manager.IsValid(fileName);
    }
}

[Test]
public void IsValidFileName_SupportedExtension_ReturnsTrue()
{
    //set up the stub to use, make sure it returns true
    ...
    //create analyzer and inject stub
    LogAnalyzer log = new LogAnalyzer();
    log.ExtensionManager = someFakeManagerCreatedEarlier;
    //Assert logic assuming extension is supported
    ...
}
```

```csharp
// Tipo B: inyectar un fake justo antes de la llamada (Factory Class)
public class LogAnalyzer
{
    private IExtensionManager manager;

    public LogAnalyzer()
    {
        manager = ExtensionManagerFactory.Create();
    }

    public bool IsValidLogFileName(string fileName)
    {
        return manager.IsValid(fileName) &&
            Path.GetFileNameWithoutExtension(fileName).Length > 5;
    }
}

[Test]
public void IsValidFileName_SupportedExtension_ReturnsTrue()
{
    //set up the stub to use, make sure it returns true
    ...
    ExtensionManagerFactory.SetManager(myFakeManager);
    //create analyzer and inject stub
    LogAnalyzer log = new LogAnalyzer();
    //Assert logic assuming extension is supported
    ...
}

class ExtensionManagerFactory
{
    private IExtensionManager customManager = null;
    public IExtensionManager Create()
    {
        If (customManager != null)
        {
            return customManager;
        }
        return new FileExtensionManager();
    }

    public void SetManager(IExtensionManager mgr)
    {
        customManager = mgr;
    }
}
```

> 🔄 **Correcciones del código original:**
> 1. **La fábrica no compila tal como está:** la prueba y `LogAnalyzer` la usan como **estática** (`ExtensionManagerFactory.Create()`, `ExtensionManagerFactory.SetManager(...)`), pero la clase declara el campo y los métodos **de instancia**. Hay que declararlos `static` (`private static IExtensionManager customManager;`, `public static IExtensionManager Create()`, `public static void SetManager(...)`).
> 2. **`If`** con mayúscula no es una palabra clave de C#: es `if`. Lo mismo con `Public void` en la prueba de la inyección por propiedad: es `public`.
> 3. En el PDF, el comentario `//create analyzer and inject stub` y la declaración `LogAnalyzer log =` quedaron en la **misma línea**: así, la declaración queda comentada y la prueba no compila. Aquí se separaron.
> 4. **No es una refactorización pura:** en el ejemplo de la fábrica, `IsValidLogFileName` agrega una condición nueva (el nombre sin extensión debe tener **más de 5 caracteres**). Eso **cambia la funcionalidad**, y por definición una refactorización no debe hacerlo (sección 5.3). Para el ejemplo de JavaScript se mantuvo la lógica original; si el negocio quisiera la regla de la longitud, sería un **cambio de requisito** con sus propias pruebas.
> 5. **Falta restaurar la fábrica** después de cada prueba (ver la advertencia sobre el estado compartido). En NUnit se hace con un método `[TearDown]` que llame a `ExtensionManagerFactory.SetManager(null)`.
> 6. Los fragmentos `...` del original son pseudocódigo: indican dónde va el código de preparación y la aserción.

</details>

---

## 6. Interacciones y *mock objects*

### 6.1 Qué es un *mock*

Con los *stubs* resolvimos cómo darle al código **entradas controladas**. Pero a veces el método a probar **no devuelve nada**: su resultado es **llamar a otro objeto** (enviar un correo, registrar un error en un servicio). Para verificar que **hizo la llamada correcta**, se usan los ***mock objects***.

Una **interacción** es, simplemente, que un objeto **envía un mensaje** a otro. Probarla no es una prueba de integración: se examina la interacción cuando **es el resultado** de la unidad de trabajo.

**Definición — *mock object*:** un objeto falso (*fake*) del sistema que **decide si la prueba pasa o falla**, verificando si el objeto bajo prueba le hizo la llamada esperada. No suele haber **más de un *mock* por prueba**.

**Definición — *fake*:** término **genérico** para un *stub* o un *mock*, porque ambos **parecen** el objeto real, pero no lo son. Que un *fake* sea *stub* o *mock* depende de **cómo se usa** en la prueba: si se hace una **aserción contra él**, es un *mock*; si no, es un *stub*.

📚 *IFTS S7*

### 6.2 Diferencia entre *mocks* y *stubs*

La distinción parece mínima, pero es importante (y los frameworks de *mocking* usan estos términos):

- **Un *stub* nunca puede hacer fallar una prueba.** La aserción final siempre es contra la **unidad de trabajo**.
- **Un *mock* sí:** la prueba lo usa para decidir si pasa o falla; la aserción se hace **sobre el *mock***.

```mermaid
flowchart LR
  subgraph "Con stub"
    T1[Prueba] -- "aserción" --> C1[Clase bajo prueba]
    C1 <-- "se comunica" --> S1[Stub]
  end
  subgraph "Con mock"
    T2[Prueba] -- "aserción" --> M2[Mock]
    C2[Clase bajo prueba] <-- "se comunica" --> M2
    T2 -. ejecuta .-> C2
  end
```

> 📌 **La taxonomía de Meszaros (dobles de prueba).** En la industria se usa el término genérico **doble de prueba** (*test double*, como el doble de riesgo en el cine) con cinco variantes:
>
> | Tipo | Qué hace | Ejemplo |
> |---|---|---|
> | ***Dummy*** | Se pasa para completar parámetros, nunca se usa | Un `null` u objeto vacío en un parámetro obligatorio |
> | ***Stub*** | Devuelve respuestas **preprogramadas** | `StubExtensionManager` que siempre responde `true` |
> | ***Spy*** | Un *stub* que además **registra** cómo fue llamado | `FakeWebService` que guarda `lastError` |
> | ***Mock*** | Tiene **expectativas** sobre las llamadas y la prueba **verifica** contra él | `expect(webService.logError).toHaveBeenCalledWith(...)` |
> | ***Fake*** | Una implementación **real pero simplificada** | Una base de datos en memoria |
>
> 🔄 **Ojo con "fake":** el material (siguiendo a Osherove) usa *fake* como **término genérico** (*stub* o *mock*); en la taxonomía de Meszaros, el genérico es **doble de prueba** y *fake* es una implementación liviana que funciona. Ambos usos conviven: conviene aclarar a cuál se refiere uno. El **Glosario ISTQB** define *stub* ("implementación de reemplazo para un componente llamado") y *driver* ("componente que **llama** al componente bajo prueba"), y ambos forman parte del **arnés de prueba**.

### 6.3 Primer ejemplo de *mock*

Un *mock* es como un *stub* que además **guarda el historial de comunicación** para verificarlo después.

**Nuevo requisito:** `LogAnalyzer` debe avisar a un ***web service* externo** cada vez que encuentre un nombre de archivo **demasiado corto** (menos de 8 caracteres). El servicio todavía **no está 100% funcional** y, aunque lo estuviera, usarlo en las pruebas sería lento. Entonces se **refactoriza**: se extrae una interfaz `IWebService` con el método que necesitamos (`logError`), que servirá tanto para *mocks* como para *stubs*.

```javascript
// log-analyzer-ws.js — código de producción
class LogAnalyzer {
  constructor(webService) {
    this.webService = webService; // inyección por constructor
  }
  analyze(fileName) {
    if (fileName.length < 8) {
      this.webService.logError(`Filename too short:${fileName}`);
    }
  }
}
module.exports = { LogAnalyzer };
```

```javascript
// log-analyzer-ws.test.js — mock escrito a mano
const { LogAnalyzer } = require('./log-analyzer-ws');

class FakeWebService {
  constructor() {
    this.lastError = null;
  }
  logError(message) {
    this.lastError = message; // guarda el estado para verificarlo después
  }
}

test('analyze_TooShortFileName_CallsWebService', () => {
  const mockService = new FakeWebService();
  const log = new LogAnalyzer(mockService);
  const tooShortFileName = 'abc.ext';

  log.analyze(tooShortFileName);

  expect(mockService.lastError).toContain('Filename too short:abc.ext'); // aserción contra el MOCK
});
```

`FakeWebService` implementa el mismo "contrato" que un *stub*, pero además **guarda lo que recibió**. Todavía no es un *mock*: **se convierte en uno** cuando la prueba hace la aserción contra él.

**¿Por qué la aserción está en la prueba y no dentro del *mock*?**

- Para **reutilizar** el *mock* en otras pruebas con otras aserciones.
- Si la aserción quedara escondida dentro del *mock*, quien lea la prueba **no sabría qué se compara**: se pierde legibilidad y mantenibilidad.

**Regla:** está bien usar **varios *stubs*** en una prueba, pero es incorrecto usar **más de un *mock***: estaríamos probando más de una cosa, y una prueba unitaria debe probar **una sola cosa**.

📚 *IFTS S7*

<details>
<summary>Ver versión original del material (C#)</summary>

```csharp
public interface IWebService
{
    void LogError(string message);
}

public class FakeWebService : IWebService
{
    public string LastError;

    public void LogError(string message)
    {
        LastError = message;
    }
}

[Test]
public void Analyze_TooShortFileName_CallsWebService()
{
    FakeWebService mockService = new FakeWebService();
    LogAnalyzer log = new LogAnalyzer(mockService);
    string tooShortFileName = "abc.ext";
    log.Analyze(tooShortFileName);
    StringAssert.Contains("Filename too short:abc.ext", mockService.LastError);
}

public class LogAnalyzer
{
    private IWebService service;
    public LogAnalyzer(IWebService service)
    {
        this.service = service;
    }
    public void Analyze(string fileName)
    {
        if (fileName.Length < 8)
        {
            service.LogError("Filename too short:" + fileName);
        }
    }
}
```

</details>

---

## 7. Frameworks de *mocking*: dobles dinámicos

### 7.1 El problema de los *fakes* manuales

Escribir *mocks* y *stubs* a mano tiene muchos problemas:

- Lleva **mucho tiempo**.
- Es difícil para clases e interfaces con **muchos métodos**, propiedades y eventos.
- Guardar el estado de **varias llamadas** requiere mucho código duplicado.
- Verificar **todos los parámetros** de una llamada exige muchas aserciones.
- Es difícil **reutilizarlos**: con más de tres métodos, mantenerlos se vuelve tedioso.
- Que un mismo *fake* sea *stub* a veces y *mock* otras es algo raro (una o dos veces por proyecto).

### 7.2 ¿Por qué usar un framework de *mocking*?

**Definición:** un ***mocking framework*** es un conjunto de APIs programables que hace que crear *fakes* sea **mucho más simple y rápido**, con menos líneas que hacerlo a mano. Bien diseñados, ahorran código repetitivo y hacen que las pruebas **duren años** sin tener que arreglarlas por cada cambio del código de producción. Existen para casi todos los lenguajes: **Mockito** o jMock en Java; **NSubstitute** (NSub), **FakeItEasy** o Moq en .NET. Conviene revisar **qué tan nuevo** es el framework antes de adoptarlo.

**Fake dinámico:** un *stub* o *mock* creado **en tiempo de ejecución**, sin escribirlo a mano. El material usa **NSubstitute** (gratuito, de código abierto, se instala con NuGet; elegido por su excelente documentación; FakeItEasy es otra muy buena opción). NSub respeta el patrón **AAA**: se crean y configuran los *fakes* en *arrange*, se usan en *act* y se verifican en *assert*. Su clase `Substitute` tiene el método genérico `For<T>()`, que **crea y devuelve dinámicamente** un *fake* que cumple con ese tipo o interfaz, sin implementarlo en código.

En **Jest**, el framework de *mocking* viene **incluido**: `jest.fn()` crea una **función simulada** que registra automáticamente todas sus llamadas y argumentos, y a la que se le puede programar un valor de retorno o una excepción.

| Necesidad | NSubstitute (C#) | Jest (JavaScript) |
|---|---|---|
| Crear un doble | `Substitute.For<ILogger>()` | `{ logError: jest.fn() }` · `jest.createMockFromModule(...)` |
| Verificar que se llamó con un argumento | `logger.Received().LogError("...")` | `expect(logger.logError).toHaveBeenCalledWith('...')` |
| Verificar que **no** se llamó | `logger.DidNotReceive().LogError(...)` | `expect(logger.logError).not.toHaveBeenCalled()` |
| Cantidad de llamadas | `logger.Received(2).LogError(...)` | `toHaveBeenCalledTimes(2)` |
| Cualquier argumento (*argument matcher*) | `Arg.Any<string>()` | `expect.any(String)` |
| Argumento que cumple una condición | `Arg.Is<string>(s => s.Contains("x"))` | `expect.stringContaining('x')` |
| Programar un retorno (*stub*) | `.Returns(true)` | `.mockReturnValue(true)` |
| Programar una excepción | `.When(...).Do(ctx => { throw ... })` | `.mockImplementation(() => { throw ... })` |
| Espiar un método real | — (NSub usa `Substitute.ForPartsOf`) | `jest.spyOn(objeto, 'metodo')` |

### 7.3 Del *mock* manual al dinámico

En este ejemplo, `LogAnalyzer` recibe un **logger** (con un método `logError`) en lugar del *web service*, y tiene una propiedad `minNameLength` que define el largo mínimo del nombre (registra `Filename too short: <nombre>` si el nombre es más corto).

Prueba con un *fake* escrito a mano (el `FakeLogger` se usa como *mock*):

```javascript
// Versión con fake manual
class FakeLogger {
  constructor() { this.lastError = null; }
  logError(message) { this.lastError = message; }
}

test('analyze_TooShortFileName_CallLogger (fake manual)', () => {
  const logger = new FakeLogger();
  const analyzer = new LogAnalyzer(logger);
  analyzer.minNameLength = 6;
  analyzer.analyze('a.txt');
  expect(logger.lastError).toContain('too short');
});
```

La misma prueba con un **doble dinámico**:

```javascript
// Versión con jest.fn(): no hace falta escribir FakeLogger
test('analyze_TooShortFileName_CallLogger', () => {
  const logger = { logError: jest.fn() };
  const analyzer = new LogAnalyzer(logger);
  analyzer.minNameLength = 6;

  analyzer.analyze('a.txt');

  expect(logger.logError).toHaveBeenCalledWith('Filename too short: a.txt');
});
```

Con un par de líneas desaparecen los *fakes* escritos a mano. Desde que se crea, **todas las llamadas al doble quedan registradas**; la última línea pregunta si el método recibió esa llamada. En NSub, `Received()` es un método de **extensión** que el propio framework agrega ("algo **recibió** una llamada al método, o esta prueba falla"). Si la llamada no ocurrió, el error es explícito:

```text
NSubstitute.Exceptions.ReceivedCallsException : Expected to receive a call matching:
LogError("Filename too short: a.txt")
Actually received no matching calls.
```

En Jest:

```text
expect(jest.fn()).toHaveBeenCalledWith(...expected)
Expected: "Filename too short: a.txt"
Number of calls: 0
```

📚 *IFTS S7*

<details>
<summary>Ver versión original del material (C#)</summary>

```csharp
[TestFixture]
class LogAnalyzerTests
{
    [Test]
    public void Analyze_TooShortFileName_CallLogger()
    {
        FakeLogger logger = new FakeLogger();
        LogAnalyzer analyzer = new LogAnalyzer(logger);
        analyzer.MinNameLength = 6;
        analyzer.Analyze("a.txt");
        StringAssert.Contains("too short", logger.LastError);
    }
}
class FakeLogger : ILogger
{
    public string LastError;
    public void LogError(string message)
    {
        LastError = message;
    }
}

// Con NSubstitute
[Test]
public void Analyze_TooShortFileName_CallLogger()
{
    ILogger logger = Substitute.For<ILogger>();
    LogAnalyzer analyzer = new LogAnalyzer(logger);
    analyzer.MinNameLength = 6;
    analyzer.Analyze("a.txt");
    logger.Received().LogError("Filename too short: a.txt");
}
```

> Nota: el material escribe "Recieved()" en el texto; el método se llama `Received()`.

</details>

### 7.4 Simular valores de retorno y excepciones (*stubs* dinámicos)

Cuando la interfaz **devuelve un valor**, el doble dinámico se programa para devolver lo que la prueba necesite. Ejemplo: una interfaz `IFileNameRules` que busca en el sistema de archivos las reglas de nombres permitidos.

```javascript
test('returns_ByDefault_WorksForAnyArgument', () => {
  const fakeRules = { isValidLogFileName: jest.fn().mockReturnValue(true) };
  expect(fakeRules.isValidLogFileName('strict.txt')).toBe(true);
});

test('returns_AnyArgument_Throws', () => {
  const fakeRules = {
    isValidLogFileName: jest.fn().mockImplementation(() => {
      throw new Error('fake exception');
    }),
  };
  expect(() => fakeRules.isValidLogFileName('anything')).toThrow('fake exception');
});
```

- Programar el retorno **sin importar el argumento** mejora la **mantenibilidad** (si el código cambia y llama al método varias veces con otros argumentos, sigue funcionando) y la **legibilidad** (si se usara un *string* específico, quien lea podría pensar que ese valor es importante).
- En NSub, la clase `Arg` (`Arg.Any<string>()`) es un ***argument matcher***: indica que **no importa** la entrada. En Jest, `mockReturnValue` ignora los argumentos por defecto; si importan, se usa `mockImplementation((nombre) => ...)` o `expect.any(String)` al verificar.
- Simular excepciones permite probar los **caminos de error** sin provocar el error real (disco lleno, red caída).

> 📌 Estas dos pruebas del material verifican **el propio doble** (sirven para aprender la sintaxis), no código de producción. En una prueba real, el doble se inyecta en la clase bajo prueba, como en la sección 7.5.

📚 *IFTS S7*

<details>
<summary>Ver versión original del material (C#)</summary>

```csharp
[Test]
public void Returns_ByDefault_WorksForHardCodedArgument()
{
    IFileNameRules fakeRules = Substitute.For<IFileNameRules>();
    fakeRules.IsValidLogFileName(Arg.Any<String>()).Returns(true);
    Assert.IsTrue(fakeRules.IsValidLogFileName("strict.txt"));
}

[Test]
public void Returns_ArgAny_Throws()
{
    IFileNameRules fakeRules = Substitute.For<IFileNameRules>();
    fakeRules.When(x => x.IsValidLogFileName(Arg.Any<string>()))
             .Do(context => { throw new Exception("fake exception"); });
    Assert.Throws<Exception>(() => fakeRules.IsValidLogFileName("anything"));
}
```

El material comenta que la sintaxis de NSub para excepciones "no es excelente" y que FakeItEasy es más simple en estos casos. (Desde NSubstitute 4 también existe `.Throws(new Exception(...))` con el paquete `NSubstitute.ExceptionExtensions`.)

</details>

### 7.5 Caso práctico: combinar *stubs* y *mocks*

**Código de producción:** `LogAnalyzer2` recibe un **logger** y un ***web service***. Si el nombre es demasiado corto, registra el error en el logger; si el **logger lanza una excepción**, avisa al *web service*.

```javascript
// log-analyzer2.js
class LogAnalyzer2 {
  constructor(logger, webService) {
    this.logger = logger;
    this.webService = webService;
    this.minNameLength = 8;
  }
  analyze(fileName) {
    if (fileName.length < this.minNameLength) {
      try {
        this.logger.logError(`Filename too short: ${fileName}`);
      } catch (e) {
        this.webService.write(`Error From Logger: ${e}`);
      }
    }
  }
}
module.exports = { LogAnalyzer2 };
```

¿Qué se quiere verificar? Que **si el logger falla, se avisa al *web service***. Entonces:

- el **logger** es un ***stub***: solo se lo programa para **lanzar** una excepción (no se verifica nada sobre él);
- el ***web service*** es el ***mock***: la aserción es que **recibió** un mensaje con el texto de la excepción.

**Con dobles escritos a mano** (código largo):

```javascript
class FakeWebService {
  constructor() { this.messageToWebService = null; }
  write(message) { this.messageToWebService = message; }
}
class FakeLogger2 {
  constructor() { this.willThrow = null; this.loggerGotMessage = null; }
  logError(message) {
    this.loggerGotMessage = message;
    if (this.willThrow) throw this.willThrow;
  }
}

test('analyze_LoggerThrows_CallsWebService (fakes manuales)', () => {
  const mockWebService = new FakeWebService();
  const stubLogger = new FakeLogger2();
  stubLogger.willThrow = new Error('fake exception');
  const analyzer2 = new LogAnalyzer2(stubLogger, mockWebService);
  analyzer2.minNameLength = 8;

  analyzer2.analyze('abc.ext');

  expect(mockWebService.messageToWebService).toContain('fake exception');
});
```

**Con dobles dinámicos** (pocas líneas, ningún *fake* escrito a mano):

```javascript
test('analyze_LoggerThrows_CallsWebService', () => {
  const mockWebService = { write: jest.fn() };
  const stubLogger = {
    logError: jest.fn(() => { throw new Error('fake exception'); }),
  };
  const analyzer = new LogAnalyzer2(stubLogger, mockWebService);
  analyzer.minNameLength = 10;

  analyzer.analyze('Short.txt');

  expect(mockWebService.write).toHaveBeenCalledWith(expect.stringContaining('fake exception'));
});
```

Un solo *mock* (el *web service*) y un *stub* (el logger): la prueba verifica **una sola cosa**.

📚 *IFTS S7* · El anexo "Utilizando mocks y stubs juntos" desarrolla una variante de este caso (sección 7.6).

<details>
<summary>Ver versión original del material (C#)</summary>

```csharp
public class LogAnalyzer2
{
    private ILogger _logger;
    private IWebService _webService;

    public LogAnalyzer2(ILogger logger, IWebService webService)
    {
        _logger = logger;
        _webService = webService;
    }

    public int MinNameLength { get; set; }

    public void Analyze(string filename)
    {
        if (filename.Length < MinNameLength)
        {
            try
            {
                _logger.LogError(string.Format("Filename too short: {0}", filename));
            }
            catch (Exception e)
            {
                _webService.Write("Error From Logger: " + e);
            }
        }
    }
}

// Sin framework de mocking
[Test]
public void Analyze_LoggerThrows_CallsWebService()
{
    FakeWebService mockWebService = new FakeWebService();
    FakeLogger2 stubLogger = new FakeLogger2();
    stubLogger.WillThrow = new Exception("fake exception");
    var analyzer2 = new LogAnalyzer2(stubLogger, mockWebService);
    analyzer2.MinNameLength = 8;
    string tooShortFileName = "abc.ext";
    analyzer2.Analyze(tooShortFileName);
    Assert.That(mockWebService.MessageToWebService, Is.StringContaining("fake exception"));
}
public class FakeWebService : IWebService
{
    public string MessageToWebService;
    public void Write(string message)
    {
        MessageToWebService = message;
    }
}
public class FakeLogger2 : ILogger
{
    public Exception WillThrow = null;
    public string LoggerGotMessage = null;
    public void LogError(string message)
    {
        LoggerGotMessage = message;
        if (WillThrow != null)
        {
            throw WillThrow;
        }
    }
}

// Con NSubstitute
[Test]
public void Analyze_LoggerThrows_CallsWebService()
{
    var mockWebService = Substitute.For<IWebService>();
    var stubLogger = Substitute.For<ILogger>();
    stubLogger.When(logger => logger.LogError(Arg.Any<string>()))
              .Do(info => { throw new Exception("fake exception"); });
    var analyzer = new LogAnalyzer2(stubLogger, mockWebService);
    analyzer.MinNameLength = 10;
    analyzer.Analyze("Short.txt");
    mockWebService.Received().Write(Arg.Is<string>(s => s.Contains("fake exception")));
}
```

> 🔄 **Notas sobre el código original:** (1) en la sección 6.3 la interfaz `IWebService` declara `LogError`, pero aquí se usa `Write`: es otra versión de la interfaz para este ejemplo. (2) `Is.StringContaining` ya no existe en NUnit 3/4; hoy: `Assert.That(..., Does.Contain("fake exception"))`. (3) El material dice que la versión NSub es más difícil de leer "debido a las expresiones regulares": en realidad son **expresiones lambda** (`s => s.Contains(...)`), no expresiones regulares.

</details>

### 7.6 Variante de la cátedra: el *web service* falla y se envía un correo

El anexo "Utilizando mocks y stubs juntos" plantea un problema parecido, con otras dependencias: `LogAnalyzer2` registra el error en un ***web service***, y si el *web service* lanza una excepción, **envía un correo** al administrador.

El método **no devuelve nada ni cambia el estado** del sistema: solo interactúa con objetos externos. Las preguntas son tres:

1. ¿Cómo reemplazar el *web service*? → con un ***stub***.
2. ¿Cómo simular que el *web service* lanza una excepción? → con el mismo ***stub***.
3. ¿Cómo saber si se llamó correctamente al servicio de correo? → con un ***mock***: la aserción se hace **contra él**.

```javascript
// log-analyzer2.js
class LogAnalyzer2 {
  constructor(service, email) {
    this.service = service;
    this.email = email;
  }

  analyze(fileName) {
    if (fileName.length < 8) {
      try {
        this.service.logError(`Filename too short:${fileName}`);
      } catch (e) {
        this.email.sendEmail('someone@somewhere.com', "can't log", e.message);
      }
    }
  }
}
module.exports = { LogAnalyzer2 };
```

**Con *fakes* manuales**, como en el anexo:

```javascript
class FakeWebService {           // stub: solo sirve para lanzar la excepción
  toThrow = null;
  logError() {
    if (this.toThrow) throw this.toThrow;
  }
}

class FakeEmailService {         // mock: guarda lo que recibió para verificarlo
  email = null;
  sendEmail(to, subject, body) {
    this.email = { to, subject, body };
  }
}

test('analyze_WebServiceThrows_SendsEmail', () => {
  const stubService = new FakeWebService();
  stubService.toThrow = new Error('fake exception');
  const mockEmail = new FakeEmailService();
  const log = new LogAnalyzer2(stubService, mockEmail);

  log.analyze('abc.ext');

  expect(mockEmail.email).toEqual({
    to: 'someone@somewhere.com',
    subject: "can't log",
    body: 'fake exception',
  });
});
```

**Con dobles dinámicos de Jest:**

```javascript
test('analyze_WebServiceThrows_SendsEmail', () => {
  const stubService = { logError: jest.fn(() => { throw new Error('fake exception'); }) };
  const mockEmail = { sendEmail: jest.fn() };

  new LogAnalyzer2(stubService, mockEmail).analyze('abc.ext');

  expect(mockEmail.sendEmail).toHaveBeenCalledWith('someone@somewhere.com', "can't log", 'fake exception');
});
```

**¿Una aserción o varias?** El anexo verifica los tres campos del correo con **tres aserciones**. Cuando la primera falla, las siguientes **no se ejecutan**, y no se sabe si también estaban mal. Aquí no importa mucho, porque las tres verifican **lo mismo** (el correo enviado). Si importara, hay dos salidas: separar la prueba en tres, o **comparar un objeto completo** con el esperado, en una sola aserción (es lo que hacen las dos versiones en JavaScript, con `toEqual` y con `toHaveBeenCalledWith`). Cuando falla, Jest muestra la diferencia campo por campo.

📚 *IFTS S7 · anexo "Utilizando mocks y stubs juntos"*

<details>
<summary>Ver versión original del material (C#)</summary>

```csharp
public interface IEmailService
{
    void SendEmail(string to, string subject, string body);
}

public class LogAnalyzer2
{
    public LogAnalyzer2(IWebService service, IEmailService email)
    {
        Email = email,
        Service = service;
    }

    public IWebService Service { get; set; }
    public IEmailService Email { get; set; }

    public void Analyze(string fileName)
    {
        if (fileName.Length < 8)
        {
            try
            {
                Service.LogError("Filename too short:" + fileName);
            }
            catch (Exception e)
            {
                Email.SendEmail("someone@somewhere.com", "can’t log", e.Message);
            }
        }
    }
}

[TestFixture]
public class LogAnalyzer2Tests
{
    [Test]
    public void Analyze_WebServiceThrows_SendsEmail()
    {
        FakeWebService stubService = new FakeWebService();
        stubService.ToThrow = new Exception("fake exception");
        FakeEmailService mockEmail = new FakeEmailService();
        LogAnalyzer2 log = new LogAnalyzer2(stubService, mockEmail);

        string tooShortFileName = "abc.ext";
        log.Analyze(tooShortFileName);

        StringAssert.Contains("someone@somewhere.com", mockEmail.To);
        StringAssert.Contains("fake exception", mockEmail.Body);
        StringAssert.Contains("can’t log", mockEmail.Subject);
    }
}

public class FakeWebService : IWebService
{
    public Exception ToThrow;
    public void LogError(string message)
    {
        if (ToThrow != null)
        {
            throw ToThrow;
        }
    }
}

public class FakeEmailService : IEmailService
{
    public string To;
    public string Subject;
    public string Body;
    public void SendEmail(string to, string subject, string body)
    {
        To = to;
        Subject = subject;
        Body = body;
    }
}
```

```csharp
// Variante con un solo assert
class EmailInfo
{
    public string Body;
    public string To;
    public string Subject;
}

[Test]
public void Analyze_WebServiceThrows_SendsEmail()
{
    FakeWebService stubService = new FakeWebService();
    stubService.ToThrow = new Exception("fake exception");
    FakeEmailService mockEmail = new FakeEmailService();
    LogAnalyzer2 log = new LogAnalyzer2(stubService, mockEmail);

    string tooShortFileName = "abc.ext";
    log.Analyze(tooShortFileName);

    EmailInfo expectedEmail = new EmailInfo { Body = "fake exception", To = "someone@somewhere.com", Subject = "can’t log" }

    Assert.AreEqual(expectedEmail, mockEmail.email);
}

public class FakeEmailService : IEmailService
{
    public EmailInfo email = null;
    public void SendEmail(EmailInfo emailInfo)
    {
        email = emailInfo;
    }
}
```

> 🔄 **Correcciones del código original:**
> 1. **Constructor:** `Email = email,` termina en **coma**: no compila. Debe ser `Email = email;`.
> 2. **Enunciado:** el fragmento del enunciado usa `SendEmail("a", "subject", e.Message)` y tiene una **llave de más**; el código final usa otros valores. Vale el código final.
> 3. **Falta la interfaz `IWebService`** (`void LogError(string message);`), que el código usa pero no declara.
> 4. **Apóstrofo tipográfico:** `"can’t log"` usa el carácter **’** (comilla curva), que el procesador de texto pone automáticamente. Si el código de producción usa la comilla recta **'**, la aserción falla aunque "se vean iguales". Es un defecto típico de copiar código desde un documento: en el ejemplo en JavaScript se usó la comilla recta en ambos lados.
> 5. **La variante con `EmailInfo` no funciona:**
>    - el *fake* cambia la firma a `SendEmail(EmailInfo)`, que **no coincide** con la interfaz (`SendEmail(string, string, string)`), y `LogAnalyzer2` sigue llamando con tres textos: no compila. El *fake* debe mantener la firma de la interfaz y armar el `EmailInfo` adentro: `email = new EmailInfo { To = to, Subject = subject, Body = body };`;
>    - falta el `;` al final de la inicialización de `expectedEmail`;
>    - aunque compilara, **`Assert.AreEqual` compara referencias** de dos objetos distintos: la prueba **fallaría siempre**, salvo que `EmailInfo` redefina `Equals` (o se declare como `record`, que compara por valor). En NUnit también existe `Is.EqualTo(...).UsingPropertiesComparer()` (NUnit 4.1 o posterior). En Jest, `toEqual` ya compara por estructura.
> 6. `StringAssert.Contains` en NUnit 4 se escribe `Assert.That(mockEmail.To, Does.Contain("someone@somewhere.com"));`.

</details>

---

## 8. Más herramientas de Jest para dependencias difíciles

> 📌 **Ampliación.** Dos dependencias externas aparecen en casi todos los proyectos: **el tiempo** y **los módulos de terceros**.

```javascript
// El tiempo: temporizadores y fecha falsos
test('la sesión expira a los 15 minutos', () => {
  jest.useFakeTimers();
  jest.setSystemTime(new Date('2026-11-22T10:00:00Z'));
  const onExpire = jest.fn();
  startSession(onExpire);            // función de ejemplo que usa setTimeout

  jest.advanceTimersByTime(15 * 60 * 1000);

  expect(onExpire).toHaveBeenCalledTimes(1);
  jest.useRealTimers();
});

// Espiar un método real (sin reemplazar su comportamiento) o reemplazarlo temporalmente
test('registra en consola cuando falla', () => {
  const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
  procesar(null);                    // función de ejemplo
  expect(spy).toHaveBeenCalled();
  spy.mockRestore();
});
```

**Buenas prácticas con dobles de prueba:**

- **No simules lo que no te pertenece** sin una capa propia: envolvé la biblioteca externa en una clase tuya y simulá esa clase.
- **No abuses de los *mocks*:** si una prueba verifica cada llamada interna, se rompe con cualquier refactorización aunque el comportamiento no cambie (prueba **frágil**). Preferí verificar **resultados** y usar *mocks* solo cuando la interacción **es** el resultado.
- **Restaurá** los dobles entre pruebas (`jest.restoreAllMocks()` en `afterEach`, o la opción `restoreMocks: true` en la configuración) para mantener el **aislamiento**.

---

## 9. Para seguir pensando (con respuestas sugeridas)

**1. ¿Cuál es el beneficio de automatizar las pruebas unitarias frente a las manuales?** *(IFTS S6)*

> **Velocidad** (cientos de pruebas en segundos), **repetibilidad** (mismo resultado siempre, sin errores humanos por cansancio), **regresión barata** (se ejecutan en cada cambio, incluso en cada guardado o en CI) y **documentación viva** del comportamiento esperado. Además habilitan la **refactorización segura** (sección 5.3): sin ellas, cambiar código existente es arriesgado.

**2. ¿Cómo agilizan las herramientas y los frameworks el proceso de desarrollo?** *(IFTS S6)*

> Dan **estructura** (no hay que reinventar cómo escribir, ejecutar ni informar), un **ejecutor** que se integra al IDE y a la integración continua, **retroalimentación inmediata** (el defecto se detecta minutos después de introducirlo, cuando es más barato corregirlo; principio de **prueba temprana**) y métricas de **cobertura**.

**3. ¿Qué ventajas específicas ofrecen sus APIs para escribir pruebas más eficientemente?** *(IFTS S6)*

> **Aserciones expresivas** con mensajes de diferencia automáticos; **parametrización** (`[TestCase]`, `test.each`) para cubrir muchas particiones y fronteras sin duplicar código; ***setup/teardown*** compartidos (`beforeEach`); **dobles dinámicos** (`jest.fn()`, NSubstitute) que eliminan los *fakes* manuales; **temporizadores falsos**; y filtros para ejecutar una prueba o un grupo.

---

## 10. Relación con el resto de la base de conocimiento

- **Caja blanca → pruebas unitarias:** las técnicas de [Caja blanca](08-tecnicas-caja-blanca.md) (cobertura de sentencias y de decisión, camino básico) dicen **qué** pruebas unitarias escribir; `jest --coverage` mide la cobertura lograda. Ver el ejemplo verificado de [Caja blanca](08-tecnicas-caja-blanca.md), sección 5.
- **Caja negra → parametrización:** cada fila de un `test.each` puede ser una partición o un valor frontera ([Caja negra](07-tecnicas-caja-negra.md)).
- **TDD:** escribir la prueba **antes** del código (prueba que falla → código mínimo → refactorizar) se desarrolla en [TDD, ATDD y BDD](18-tdd-atdd-bdd.md).
- **Integración:** lo que aquí se reemplaza con *stubs* (sistema de archivos, *web service*) se prueba de verdad en la **prueba de integración** ([Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 2.4). Los *stubs* y *drivers* también son la base de las estrategias **descendente** y **ascendente**.
- **Automatización en general:** beneficios, riesgos y pirámide en [Fundamentos de automatización](16-fundamentos-automatizacion.md).

---

## 11. Ejercicio práctico: completar `SimpleParser`

> 📌 **Ejercicio de práctica (ampliación).** El material no trae una consigna formal para estas semanas; este ejercicio aplica sus contenidos al ejemplo `SimpleParser` de la sección 2.3, cuyo código quedó "incompleto a propósito".

**Enunciado:** según la especificación, `parseAndSum` debe devolver 0 con un *string* vacío, el número si hay uno solo y **la suma** si hay varios separados por coma.

1. Diseñá las pruebas con **particiones de equivalencia y valores frontera** (cantidad de números: 0, 1, más de 1).
2. Escribilas en Jest con una **prueba parametrizada**, con nombres según la convención `Unidad_Escenario_Resultado`.
3. Ejecutalas contra el código actual: ¿cuáles fallan?
4. Corregí el código y volvé a ejecutarlas.

### Resolución modelo

**1. Diseño**

| Partición (cantidad de números) | Valor representativo / frontera | Entrada | Esperado |
|---|---|---|---|
| 0 números | Cadena vacía | `''` | `0` |
| 1 número | Un dígito | `'5'` | `5` |
| 1 número | Varios dígitos | `'42'` | `42` |
| Más de 1 | Frontera: exactamente 2 | `'1,2'` | `3` |
| Más de 1 | Varios | `'10,20,30'` | `60` |
| Más de 1 | Con espacios | `'1, 2'` | `3` (pregunta para el PO: ¿se aceptan espacios?) |

**2. Pruebas**

```javascript
// simple-parser.test.js
const { SimpleParser } = require('./simple-parser');

describe('SimpleParser.parseAndSum', () => {
  test.each([
    ['', 0],
    ['5', 5],
    ['42', 42],
    ['1,2', 3],
    ['10,20,30', 60],
    ['1, 2', 3],
  ])('parseAndSum("%s") devuelve %p', (input, expected) => {
    const parser = new SimpleParser();
    expect(parser.parseAndSum(input)).toBe(expected);
  });
});
```

**3. Resultado contra el código original:** pasan los tres primeros casos; los tres últimos **fallan** con `Error: Solo puedo manejar 0 o 1 número por ahora.` Las pruebas documentan exactamente qué falta implementar.

**4. Código corregido**

```javascript
class SimpleParser {
  parseAndSum(numbers) {
    if (numbers.trim().length === 0) {
      return 0;
    }
    return numbers
      .split(',')
      .map((n) => Number.parseInt(n.trim(), 10))
      .reduce((sum, n) => sum + n, 0);
  }
}
module.exports = { SimpleParser };
```

Con esta versión, los seis casos pasan. **Siguiente paso** (nuevas particiones inválidas para discutir con el PO y agregar como pruebas): `'a,1'`, `'1,,2'`, `'1,'` y números negativos. ¿Debe lanzar un error, ignorar el valor o devolver `NaN`? Hoy `'a,1'` devolvería `NaN`: un comportamiento **no especificado** que conviene definir.

---

## 12. Ejercicio resuelto: TP2 — Sistema de gestión de productos

Trabajo práctico de la cátedra, con una resolución real revisada y llevada a JavaScript.

### 12.1 Consigna

Implementar pruebas unitarias para un sistema simple de gestión de productos, con las clases en una carpeta aparte.

- **`Product`** con las propiedades `id`, `name`, `price` y `category` ("Electrónica" o "Alimentos").
- **`ProductManager`** con los métodos:
  - `addProduct`: agrega un producto nuevo al sistema (una lista inicialmente vacía);
  - `calculateTotalPrice`: calcula el precio total de un producto, impuestos incluidos;
  - `findProductByName`: busca un producto por su nombre y devuelve su información.
- **Reglas de negocio:**
  - el precio base de un producto no puede ser negativo;
  - el precio total agrega un impuesto del **10 %** si la categoría es "Electrónica" y del **5 %** si es "Alimentos".
- **Pruebas pedidas:**
  1. un producto se crea correctamente con `id`, `name`, `price` y `category` válidos;
  2. `addProduct` agrega correctamente un producto a la lista interna;
  3. con varios productos agregados, `findProductByName` los encuentra por nombre;
  4. `calculateTotalPrice` calcula bien el total para "Electrónica";
  5. `calculateTotalPrice` calcula bien el total para "Alimentos".

> 🔄 **Aclaraciones de la consigna:**
> - **Precio 0.** "No puede ser negativo" deja el 0 como válido, pero ningún producto real cuesta 0. Se aclaró la regla: el precio debe ser **mayor a 0** (la resolución original ya lo implementaba así). Los valores frontera son entonces **0** (inválido) y **0,01** (el mínimo válido, con precisión de centavos).
> - **Búsqueda.** La consigna dice que `findProductByName` busca "a partir de su id": es una confusión de redacción. Busca **por nombre**, como indica su propio nombre y el resto de la consigna.
> - **Categoría desconocida.** La consigna no dice qué hacer con una categoría que no sea ninguna de las dos. Como el impuesto depende de ella, se decidió **rechazarla**: es una pregunta para el PO que hay que hacer siempre que una regla enumera casos.

### 12.2 Revisión de la resolución original

La resolución original (C#, Windows Forms y NUnit) **cumple la consigna**: tiene las dos clases, las cinco pruebas pedidas, una interfaz que permite agregar, buscar y listar, y un README. Algunas decisiones son muy buenas y se mantuvieron: validar en `addProduct` y **juntar todos los errores** en un solo mensaje, rechazar **nombres duplicados** sin distinguir mayúsculas, usar el tipo `decimal` para dinero, `[SetUp]` para que cada prueba parta de una lista vacía y `Assert.Multiple` para ver todas las diferencias de una vez.

La revisión encontró estos problemas (el código original está al final de la sección):

| # | Dónde | Problema | Cómo se resolvió en JavaScript |
|---|---|---|---|
| 1 | `CalculateTotalPrice` | Toda categoría que **no** sea "Electrónica" paga 5 %: "Indumentaria" o "electrónica" (en minúscula) se aceptan en silencio con el impuesto de Alimentos. | Tabla de tasas por categoría; una categoría desconocida lanza un error. |
| 2 | `CalculateTotalPrice` / `AddProduct` | El redondeo se hace en `AddProduct`, pero **no** en `CalculateTotalPrice`: el mismo cálculo devuelve 109,989 en un lugar y 109,99 en otro. Además, `Math.Round` redondea por defecto **al par** (*banker's rounding*): 0,15 + 10 % = 0,165 → **0,16**, cuando lo habitual en precios es 0,17. | Un solo cálculo, en **centavos enteros**, redondeando el medio centavo hacia arriba. Hay pruebas con 99,99, 19,99, 0,1 y 0,15. |
| 3 | `AddProduct` | No valida el **nombre**: acepta un nombre vacío, y con un nombre `null` la siguiente búsqueda lanza `NullReferenceException` (`p.Name.Equals(...)` sobre `null`). Tampoco ignora los espacios: "Tablet " y "Tablet" son productos distintos. | "El nombre es obligatorio."; nombres comparados sin espacios extremos ni mayúsculas. |
| 4 | `Product` | Todas las propiedades tienen `set` público: se puede cambiar `Price` después del alta **sin recalcular** `TotalPrice`. Y el constructor recibe el total desde afuera, así que se puede crear un producto con un total incoherente. | El producto es **inmutable** (`Object.freeze`) y el total lo calcula siempre `ProductManager`. |
| 5 | `GetAllProducts` | Devuelve la **lista interna**: cualquiera puede agregar o borrar productos sin pasar por las validaciones. | Devuelve una **copia**; una prueba lo verifica. |
| 6 | Pruebas de `CalculateTotalPrice` | El resultado esperado se calcula con **la misma fórmula** que el código de producción (`price + price * 0.10m`): si la fórmula está mal, la prueba también, y pasa igual. Es el **problema del oráculo**. | Resultados esperados **literales** (1100, 1050, 109,99...), calculados a mano. |
| 7 | Todas las pruebas | `Assert.That(id, Is.EqualTo(product.Id))` invierte **valor real y esperado**. La prueba pasa o falla igual, pero cuando falla el mensaje dice al revés qué se esperaba y qué se obtuvo. | `expect(real).toBe(esperado)`. |
| 8 | Cobertura de las pruebas | La regla de negocio del precio **no tiene ninguna prueba**: ni un precio negativo, ni la frontera 0. Tampoco se prueban el duplicado ni la búsqueda sin resultado. Las cinco pruebas pedidas son el mínimo, no el total. | Partición de equivalencia y valores frontera del precio (−0,01, 0, 0,01, texto, `NaN`), duplicados, búsqueda sin resultado, varios errores juntos. |
| 9 | Proyecto de pruebas | La referencia al proyecto principal es una **ruta absoluta** (`C:\Users\...\source\repos\...`): en cualquier otra computadora la solución no compila. Además, la entrega incluía las carpetas `bin/` y `obj/` (archivos compilados que no se versionan). | Ruta relativa y un `.gitignore`. |
| 10 | `MainForm` | `decimal.TryParse` usa la **configuración regional** del sistema: en una PC configurada en español de Argentina, "1000.50" no es 1000,50, porque el punto es el separador de miles. | La página acepta la coma decimal, rechaza lo que no es un número y lo documenta como pregunta para el negocio. |

> 📌 La clase `Tests` que **envuelve** a `ProductManagerTests` no hace falta (NUnit encuentra la clase anidada igual, pero la estructura confunde), y el README pide referenciar `ProductManagementSystem` cuando el proyecto se llama `ProductManagmentSystem`: son detalles, pero un README que no coincide con el código hace perder tiempo a quien lo sigue.

### 12.3 Resolución en JavaScript

La lógica de negocio queda separada de la interfaz, y por eso se prueba sin abrir el navegador. El cálculo del precio:

```javascript
// src/product-manager.js (extracto)
const TASAS_DE_IMPUESTO = Object.freeze({
  [CATEGORIAS.ELECTRONICA]: 10, // porcentaje
  [CATEGORIAS.ALIMENTOS]: 5,
});

const aCentavos = (importe) => Math.round(importe * 100);
const aPesos = (centavos) => centavos / 100;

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
```

¿Por qué centavos? Porque JavaScript solo tiene números de punto flotante: `1000 * 1.1` da `1100.0000000000002`. Con importes, siempre hay que probar decimales "incómodos" (adivinación de errores, ver [Basadas en la experiencia](09-tecnicas-basadas-en-experiencia.md)).

Las cinco pruebas pedidas y las agregadas:

| Prueba de la consigna | En `tests/product-manager.test.js` |
|---|---|
| 1. Crear un producto válido | `constructor_ValidParameters_ProductCreatedSuccessfully` (+ `ProductCannotBeModified`) |
| 2. `addProduct` agrega a la lista | `addProduct_ValidProduct_ProductAddedSuccessfully` (+ ids consecutivos) |
| 3. `findProductByName` entre varios | `findProductByName_ProductExists_ProductFound` (+ mayúsculas distintas, inexistente → `null`) |
| 4 y 5. Total con impuestos | `calculateTotalPrice(%p, %p) = %p`, parametrizada: 1000 en ambas categorías, 99,99, 0,1, 19,99 y 0,15 |
| **Agregadas** | Precio inválido (−0,01, 0, `NaN`, texto), precio mínimo 0,01, nombre vacío, duplicado, categoría desconocida, varios errores a la vez, `getAllProducts` devuelve una copia |

```javascript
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
```

La interfaz (`index.html` y `app.js`) reemplaza al formulario de Windows Forms y conserva su comportamiento: alta con mensaje de éxito o con la lista de errores, búsqueda que filtra la tabla, botón "Mostrar todos". Todos los elementos tienen atributos `data-testid`, así que la página sirve también para practicar automatización de la interfaz (archivos 19, 20 y 20b). El README del proyecto incluye una tabla de **pruebas manuales** sugeridas y una prueba de ejemplo en Cypress.

📚 *IFTS · TP2 (consigna y resolución)*

<details>
<summary>Ver versión original del material (C#, Windows Forms y NUnit)</summary>

Código entregado (sin los archivos generados por Visual Studio). El proyecto apuntaba a **.NET 8** (`net8.0-windows`) con NUnit 3.14.

```csharp
// Models/Product.cs
namespace ProductManagmentSystem.Models
{
    public class Product
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public decimal Price { get; set; }
        public string Category { get; set; }
        public decimal TotalPrice { get; private set; }

        public Product(int id, string name, decimal price, string category, decimal totalPrice)
        {
            Id = id;
            Name = name;
            Price = price;
            Category = category;
            TotalPrice = totalPrice;
        }
    }
}
```

```csharp
// Services/ProductManager.cs
using ProductManagmentSystem.Models;

namespace ProductManagmentSystem.Services
{
    public class ProductManager
    {
        private List<Product> products = new List<Product>();
        private int currentId = 1;

        public decimal CalculateTotalPrice(decimal price, string category)
        {
            decimal tax = category == "Electrónica" ? 0.10m : 0.05m;
            return price + (price * tax);
        }

        public void AddProduct(string name, decimal price, string category)
        {
            var errors = new List<string>();

            if (FindProductByName(name) != null) errors.Add("El producto ya existe.");
            if (price <= 0) errors.Add("El precio debe ser mayor a 0.");
            if (errors.Any()) throw new ArgumentException(string.Join(Environment.NewLine, errors));

            var totalPrice = this.CalculateTotalPrice(price, category);
            Product newProduct = new Product(currentId++, name, price, category, Math.Round(totalPrice, 2));
            products.Add(newProduct);
        }

        public Product FindProductByName(string name)
        {
            return products.FirstOrDefault(p => p.Name.Equals(name, StringComparison.OrdinalIgnoreCase));
        }

        public List<Product> GetAllProducts()
        {
            return products;
        }
    }
}
```

```csharp
// MainForm.cs (los manejadores de eventos)
private void btnAddProduct_Click(object sender, EventArgs e)
{
    string name = nameTextBox.Text;
    if (decimal.TryParse(priceTextBox.Text, out decimal price) && categoryComboBox.SelectedItem != null)
    {
        string category = categoryComboBox.SelectedItem.ToString();
        try
        {
            productManager.AddProduct(name, price, category);
            MessageBox.Show("El producto fue registrado exitosamente", "REGISTRO EXITOSO", MessageBoxButtons.OK, MessageBoxIcon.Information);
            UpdateProductGrid();
            nameTextBox.Clear();
            priceTextBox.Clear();
        }
        catch (ArgumentException ex)
        {
            MessageBox.Show(ex.Message, "ERROR EN REGISTRO", MessageBoxButtons.OK, MessageBoxIcon.Error);
        }
    }
    else
    {
        MessageBox.Show("Los valores ingresados no son correctos", "ERROR EN REGISTRO", MessageBoxButtons.OK, MessageBoxIcon.Error);
    }
}

private void btnSearchProduct_Click(object sender, EventArgs e)
{
    string searchName = Microsoft.VisualBasic.Interaction.InputBox("Ingrese el nombre del producto a buscar:", "BUSCAR PRODUCTO");
    if (searchName == string.Empty) return;

    Product product = productManager.FindProductByName(searchName);
    if (product != null)
    {
        dataGridViewProducts.DataSource = new List<Product> { product };
    }
    else
    {
        MessageBox.Show("El producto no se encuentra registrado.", "ERROR EN BÚSQUEDA", MessageBoxButtons.OK, MessageBoxIcon.Error);
    }
}
```

```csharp
// UnitTest1.cs
using ProductManagmentSystem.Models;
using ProductManagmentSystem.Services;

namespace ProductManagmentSystemTest
{
    public class Tests
    {
        [TestFixture]
        public class ProductManagerTests
        {
            private ProductManager productManager;

            [SetUp]
            public void Setup()
            {
                productManager = new ProductManager();
            }

            [Test]
            public void CreateProduct_ValidParameters_ProductCreatedSuccessfully()
            {
                int id = 1;
                string name = "Laptop";
                decimal price = 1000.00m;
                string category = "Electrónica";
                decimal totalPrice = price + (price * 0.10m);

                var product = new Product(id, name, price, category, Math.Round(totalPrice, 2));

                Assert.Multiple(() =>
                {
                    Assert.That(id, Is.EqualTo(product.Id));
                    Assert.That(name, Is.EqualTo(product.Name));
                    Assert.That(price, Is.EqualTo(product.Price));
                    Assert.That(category, Is.EqualTo(product.Category));
                    Assert.That(Math.Round(totalPrice, 2), Is.EqualTo(product.TotalPrice));
                });
            }

            [Test]
            public void AddProduct_ValidProduct_ProductAddedSuccessfully()
            {
                string name = "Smartphone";
                decimal price = 500.00m;
                string category = "Electrónica";

                int initialCount = productManager.GetAllProducts().Count;
                productManager.AddProduct(name, price, category);
                int newCount = productManager.GetAllProducts().Count;
                Assert.That(newCount, Is.EqualTo(initialCount + 1), "La cantidad de productos no aumentó como se esperaba.");
                Product addedProduct = productManager.GetAllProducts().Last();

                Assert.Multiple(() =>
                {
                    Assert.That(addedProduct.Name, Is.EqualTo(name));
                    Assert.That(addedProduct.Price, Is.EqualTo(price));
                    Assert.That(addedProduct.Category, Is.EqualTo(category));
                });
            }

            [Test]
            public void FindProductByName_ProductExists_ProductFound()
            {
                productManager.AddProduct("Tablet", 300.00m, "Electrónica");
                productManager.AddProduct("Headphones", 150.00m, "Electrónica");

                Product product = productManager.FindProductByName("Tablet");

                Assert.That(product, Is.Not.Null);
                Assert.That(product.Name, Is.EqualTo("Tablet"));
            }

            [Test]
            public void CalculateTotalPrice_ElectronicsCategory_CorrectTotalPrice()
            {
                decimal price = 1000.00m;
                string category = "Electrónica";
                decimal expectedTotalPrice = price + (price * 0.10m);

                decimal actualTotalPrice = productManager.CalculateTotalPrice(price, category);

                Assert.That(Math.Round(expectedTotalPrice, 2), Is.EqualTo(actualTotalPrice));
            }

            [Test]
            public void CalculateTotalPrice_FoodCategory_CorrectTotalPrice()
            {
                decimal price = 100.00m;
                string category = "Alimentos";
                decimal expectedTotalPrice = price + (price * 0.05m);

                decimal actualTotalPrice = productManager.CalculateTotalPrice(price, category);

                Assert.That(Math.Round(expectedTotalPrice, 2), Is.EqualTo(actualTotalPrice));
            }
        }
    }
}
```

> 🔄 **Notas sobre el código original** (además de la tabla de la sección 12.2):
> - Para corregir los puntos 1 y 2 en C#: un `Dictionary<string, decimal>` con las tasas (y `ArgumentException` si la categoría no está) y `Math.Round(total, 2, MidpointRounding.AwayFromZero)` dentro de `CalculateTotalPrice`.
> - Para el punto 7: `Assert.That(product.Id, Is.EqualTo(id))` — primero el valor **real**, después la restricción con el **esperado**.
> - Para el punto 10: `decimal.TryParse(texto, NumberStyles.Number, CultureInfo.GetCultureInfo("es-AR"), out decimal price)`, o validar el formato antes de convertir.
> - La prueba `CreateProduct_...` solo verifica que el constructor **asigna** los valores que recibe: es lo que pide la consigna, pero aporta poco, porque el producto no tiene lógica propia. En la versión JavaScript se agregó la prueba de que el producto **no se puede modificar**, que sí es un comportamiento.

</details>

---

## 13. Resumen

- **Prueba unitaria** (en el CTFL, **prueba de componente**): código **automatizado** que invoca una **unidad de trabajo** (de un método a varias clases) y verifica su resultado final. Debe ser rápida, aislada, repetible, legible y mantenible (**F.I.R.S.T.**).
- Un **framework** (Jest, NUnit, xUnit, JUnit, pytest) ayuda a **escribir, ejecutar y revisar** pruebas: estructura, *runner*, aserciones, parametrización.
- **Nombre:** `Unidad_Escenario_ResultadoEsperado`. **Estructura:** **AAA** (*Arrange–Act–Assert*).
- Resultado esperado: **un valor**, **un cambio de estado** o **una llamada a un tercero**.
- **Dependencia externa** → se rompe con una **capa de abstracción** (interfaz) y **costuras** donde inyectar un doble. Refactorizar solo con pruebas que cuiden la espalda.
- ***Stub***: reemplazo controlable que da entradas; **nunca** hace fallar la prueba. ***Mock***: verifica la **interacción**; la aserción va contra él; **uno por prueba**. ***Fake***: término genérico (en Osherove) — en Meszaros, el genérico es **doble de prueba**.
- **Frameworks de *mocking***: NSubstitute, FakeItEasy, Moq, Mockito... y en JavaScript, `jest.fn()` incluido.

---

📚 **Fuentes de este archivo:** IFTS 29 — Semana 6 (completa: repaso de niveles, definiciones de prueba unitaria, criterios, prueba sin framework, qué es un framework, NUnit, LogAn partes 1 a 7, bibliografía) · Semana 7 (completa: *stubs*, refactorización y costuras, *mocks*, diferencias, problema de los *fakes* manuales, *mocking frameworks*, NSubstitute, combinación de *stubs* y *mocks*) · Osherove, R. (2014). *The Art of Unit Testing* (2.ª ed.). Manning · Meszaros, G. (2007). *xUnit Test Patterns*. Addison-Wesley · [Documentación de NUnit](https://docs.nunit.org/articles/nunit/intro.html) · [Documentación de Jest](https://jestjs.io/docs/getting-started) · [NSubstitute](https://nsubstitute.github.io/help/getting-started/) · Glosario ISTQB (*stub*, *driver*, *test harness*)
