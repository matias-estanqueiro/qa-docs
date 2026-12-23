# Técnicas de prueba de caja blanca

> **Capítulo CTFL:** 4.3 — Técnicas de prueba de caja blanca (FL-4.3.1 a FL-4.3.3)
> **Fuentes:** IFTS 29 Semana 2 (sección 3: estrategia de caja blanca, fallas 1 y 2) · IFTS 29 Semana 3 (secciones 1 a 9: diagramas de flujo, camino básico, coberturas) · Programa de estudio CTFL v4.0 (ES) / v4.0.1
> **Convenciones:** ver [Índice y guía](00-indice-y-guia.md). 📌 = ampliación · 🔄 = actualización · ⚠️ = fuera del CTFL

---

## Objetivos de aprendizaje de esta unidad

**De las cursadas** *(IFTS S2 y S3)*

- Comprender la estrategia de caja blanca y por qué la prueba exhaustiva de caminos es impracticable e insuficiente.
- Representar código con diagramas de flujo y grafos de flujo.
- Calcular la complejidad ciclomática y obtener los caminos independientes (prueba del camino básico).
- Diseñar casos de prueba para cobertura de sentencias, de decisión, de condición, de decisión/condición y de condición múltiple.

**Del CTFL v4.0.1 cubiertos aquí**

| Código | Nivel | Objetivo |
|---|---|---|
| FL-4.3.1 | K2 | Explicar la prueba de sentencia |
| FL-4.3.2 | K2 | Explicar la prueba de rama |
| FL-4.3.3 | K2 | Explicar el valor de la prueba de caja blanca |

> En el CTFL v4.0 de nivel básico, la caja blanca es **K2**: hay que **entender** la prueba de sentencia y de rama, no necesariamente calcularlas. Las coberturas de condición, decisión/condición, condición múltiple y la complejidad ciclomática son ⚠️ **fuera del CTFL de nivel básico**, pero son parte del material IFTS y muy útiles para quien programa o automatiza.

---

## 1. La estrategia de caja blanca

### 1.1 Definición

La estrategia de **caja blanca** ve el programa como una caja transparente: **examina su estructura interna** y deriva casos de prueba **a partir de la lógica del software**, lamentablemente **ignorando la especificación de requisitos**.

El objetivo es establecer una estrategia análoga a la prueba exhaustiva de entradas de la caja negra: **lograr que cada sentencia del programa se ejecute al menos una vez**. Pero no es difícil mostrar que esto, llevado al extremo, es extremadamente complejo e inadecuado. Suele considerarse que **si se ejecutan todos los caminos posibles del flujo de control, el software quedó completamente probado**. Ese razonamiento tiene **dos fallas**.

📚 *IFTS S2*

### 1.2 Falla 1: la cantidad de caminos puede ser astronómica

El número de caminos lógicos de un programa puede ser **astronómicamente grande**. Pensemos en un programa trivial, representado por un **diagrama de flujo de control**:

- Cada **nodo** (círculo) representa sentencias que se ejecutan en secuencia.
- Cada **arco** representa la transferencia de control entre sentencias.
- Supongamos un programa de 10 a 20 sentencias con un ciclo `for` o `while` que puede iterar **hasta 20 veces**, y dentro del ciclo varias sentencias `if`.

Determinar la cantidad de caminos únicos equivale a contar las formas de ir del punto *a* al punto *b* (suponiendo decisiones independientes). Ese número puede superar los **100 billones** de caminos (10¹⁴).

**Para dimensionarlo:** si pudiéramos escribir, ejecutar y verificar cada caso en **5 minutos**, nos llevaría unos **mil millones de años** probar cada camino. Si lo hiciéramos en **1 segundo**, unos **3,2 millones de años**.

> 🔄 **Corrección de cifras.** El material dice "100.000 millones de años" para 5 minutos por caso. Con 10¹⁴ caminos y 1 segundo por caso salen ~3,2 millones de años (la cifra del material es correcta); como 5 minutos son 300 veces más, el resultado es ~950 millones de años, es decir **cerca de mil millones**, no cien mil millones. Las cifras originales provienen de Myers (*The Art of Software Testing*), que habla de "100 trillones" en el sentido anglosajón (10¹⁴). La conclusión no cambia: es imposible.

Por supuesto, en un software real las decisiones **no son independientes**, así que la cantidad de caminos **ejecutables** sería bastante menor. Pero los programas reales son mucho más complejos que este ejemplo trivial. La prueba exhaustiva de caminos, igual que la de entradas, es **impracticable, si no imposible**.

### 1.3 Falla 2: probar todos los caminos no garantiza nada

Aunque se pudieran probar todos los caminos, el software **igual podría tener defectos**. Hay tres motivos:

1. **Una prueba exhaustiva de caminos no garantiza que el programa cumpla con su especificación.**
   *Ejemplo:* una rutina debería ordenar legajos de estudiantes por año de ingreso, **de los más nuevos a los más viejos**. Si por error se programa el orden **inverso**, la prueba de caminos no aporta nada: ordena perfectamente a todos los estudiantes... al revés. Es un error fundamental: **no es el software que se necesita**. La prueba de caminos nunca lo encontrará.
2. **Un programa puede estar mal porque le faltan caminos.** La prueba de caminos no detecta lo que **no existe**.
   *Ejemplo:* en el mismo software académico, buscar un alumno por legajo funciona bien, pero ¿qué pasa cuando **no se encuentra** el alumno? Ese camino de error podría faltar porque el desarrollador no lo consideró, y ninguna prueba de caminos detectaría su ausencia.
3. **Una prueba exhaustiva de caminos puede no descubrir errores que dependen de los datos.**
   *Ejemplo:* un programa de monitoreo verifica que la diferencia entre dos números sea menor a un valor:

```javascript
if ((a - b) < c) {
  console.log('El valor está dentro de los parámetros');
}
```

<details>
<summary>Ver versión original del material (Java)</summary>

```java
if ((a - b) < c) {
    System.out.println("El valor está dentro de los parámetros");
}
```
</details>

El código tiene un error: `c` debería compararse con el **valor absoluto** de la diferencia, `Math.abs(a - b) < c`. Si `b` es mayor que `a` pero la diferencia está dentro del rango para el negocio, el resultado negativo hace que el código acepte valores que **no** debería, o viceversa según el caso. Que el defecto aparezca **depende enteramente de los valores de entrada**, no del camino recorrido: ambos caminos (verdadero y falso) se pueden recorrer sin descubrirlo. Por ejemplo, con `a = 10, b = 3, c = 5` y con `a = 10, b = 9, c = 5` se recorren las dos ramas y todo "funciona"; pero con `a = 3, b = 100, c = 5` el código dice "dentro de los parámetros" aunque la diferencia real es 97.

**Conclusión:** aunque la prueba exhaustiva de entradas es superior a la de caminos, **ninguna alcanza** para asegurar el buen funcionamiento. Para obtener buen software hay que **combinar** caja negra y caja blanca.

📚 *IFTS S2*

---

## 2. Diagramas de flujo

Antes de los métodos de caja blanca, una herramienta muy útil: el **diagrama de flujo**.

Un diagrama de flujo es un esquema que describe un **proceso, sistema o algoritmo**. Se usa en numerosos campos para documentar, estudiar, planificar, mejorar y comunicar procesos complejos mediante diagramas claros. Emplea **rectángulos, óvalos, rombos** y otras figuras para indicar el tipo de paso, unidos por **flechas** que establecen el flujo y la secuencia. Pueden ser simples y dibujados a mano o exhaustivos y hechos por computadora. Son los diagramas más usados por personas con y sin conocimiento técnico.

### 2.1 Símbolos

> Nota de edición: en el PDF de IFTS la página "Símbolos de los diagramas de flujo" era un recurso interactivo que no se imprimió. Se reconstruye con los símbolos estándar (ISO 5807) que usa el resto del material.

| Símbolo | Forma | Significado |
|---|---|---|
| **Inicio / fin** (terminal) | Óvalo | Comienzo o final del proceso |
| **Proceso** | Rectángulo | Una acción o sentencia ("Mostrar reporte...") |
| **Decisión** | Rombo | Una condición con dos o más salidas (Verdadero / Falso) |
| **Entrada / salida** | Paralelogramo | Ingreso o salida de datos |
| **Documento** | Rectángulo con base ondulada | Un documento o reporte generado (el material lo usa para "Mostrar reporte") |
| **Flecha** (línea de flujo) | Flecha | Orden y dirección del flujo |
| **Conector** | Círculo pequeño | Une partes del diagrama |

### 2.2 Uso de un diagrama de flujo: la empresa potabilizadora de agua

Retomamos el caso de la empresa potabilizadora de agua (ver [Requisitos e historias](06-requisitos-e-historias-de-usuario.md), sección 2.2). La historia "Generar estadística de consumos de agua por período" es la especificación de un requisito; este es parte de su **pseudocódigo**:

```text
 1  If (fecha inicial <= fecha final && fecha inicial <= fecha actual)
 2      If (Localidad IS NOT NULL && Localidad existe)
 3          If (Zona IS NOT NULL && Zona existe)
 4              Mostrar reporte estadístico de consumos para los clientes de la localidad y zona seleccionada
 5          Else
 6              If (Zona is NULL)
 7                  Mostrar reporte estadístico de consumos para TODOS los clientes de la localidad seleccionada
 8              Else
 9                  Mostrar mensaje "La Zona ingresada NO existe"
10              End if
11          End if
12      Else
13          If (Localidad is NULL)
14              Mostrar reporte estadístico de consumos para TODOS los clientes
15          Else
16              Mostrar mensaje "La Localidad ingresada NO existe"
17          End if
18  Else
19      Mostrar mensaje "el período no es válido"
20  End if
```

> Nota de edición: el pseudocódigo original termina con las líneas `21 return go(f, seed, [])` y `22 }`, que no tienen relación con el ejemplo (restos de un copiar y pegar). Se omiten. Además, falta un `End if` para cerrar el `If` de la línea 2 antes del `Else` de la línea 12; la indentación deja clara la intención.

Para armar el diagrama de flujo:

1. Se empieza con un símbolo de **inicio**.
2. La primera sentencia es un `If`: una **decisión** → símbolo de decisión (rombo).
3. Se elige una de las ramas (verdadera o falsa) y se grafica la siguiente decisión. Empezando por la rama verdadera: hay otra decisión, y en su rama verdadera, otra más.
4. Luego aparece una sentencia **"Mostrar"**: se representa con el símbolo de **proceso** (o documento, porque genera un reporte).
5. Se continúa con los símbolos correspondientes hasta graficar **todas las decisiones y sentencias**.

**Diagrama completo:**

```mermaid
flowchart TD
    I([Inicio]) --> D1{"fecha inicial ≤ fecha final<br/>Y fecha inicial ≤ fecha actual"}
    D1 -- FALSE --> M19[/"Mostrar 'el período no es válido'"/]
    D1 -- TRUE --> D2{"Localidad NO NULA<br/>Y Localidad existe"}
    D2 -- TRUE --> D3{"Zona NO NULA<br/>Y Zona existe"}
    D3 -- TRUE --> R4["Mostrar reporte de la<br/>localidad y zona"]
    D3 -- FALSE --> D4{"Zona es NULA"}
    D4 -- TRUE --> R7["Mostrar reporte de TODAS<br/>las zonas de la localidad"]
    D4 -- FALSE --> M9[/"Mostrar 'La Zona ingresada NO existe'"/]
    D2 -- FALSE --> D5{"Localidad es NULA"}
    D5 -- TRUE --> R14["Mostrar reporte de<br/>TODOS los clientes"]
    D5 -- FALSE --> M16[/"Mostrar 'La Localidad ingresada NO existe'"/]
    M19 & R4 & R7 & M9 & R14 & M16 --> F([Fin])
```

📚 *IFTS S3*

---

## 3. Repaso y panorama de los métodos de caja blanca

**Repaso de lo visto:**

- Las **estrategias de prueba** sirven para encontrar casos de prueba que **economicen tiempo y dinero**: la menor cantidad de casos para encontrar la mayor cantidad de errores y defectos.
- En la **caja negra** no importan el comportamiento interno ni la estructura: se buscan las circunstancias en que el software no cumple su especificación. Métodos vistos: partición de equivalencia, valores límite, grafos causa-efecto y adivinación de defectos (ver [Caja negra](07-tecnicas-caja-negra.md) y [Basadas en la experiencia](09-tecnicas-basadas-en-experiencia.md)).
- La **caja blanca** examina la estructura interna y deriva casos de la lógica, ignorando la especificación. Su objetivo es que cada sentencia se ejecute al menos una vez, aunque la cantidad de caminos puede ser astronómica (falla 1) y probarlos todos no garantiza que el software sea correcto (falla 2: no cumple la especificación, faltan caminos o hay errores que dependen de los datos).

**Lo que pretende la estrategia de caja blanca:**

- Investigar la **estructura interna** del código (sin entrar en detalles de datos de entrada o salida) para probar la **lógica** desde el punto de vista algorítmico.
- **Seguir el código fuente** mientras se ejecutan los casos, para determinar concretamente qué instrucciones y bloques se ejecutaron.
- Desarrollar casos que provoquen la ejecución de cada **ruta o camino** posible, entendiendo una ruta como una combinación específica de condiciones.

No todos los errores se descubren verificando todas las rutas: hay errores que aparecen al **integrar** unidades y errores que no tienen relación con el código.

**Métodos de caja blanca del material:**

1. Cobertura de caminos (básicos).
2. Cobertura de sentencias.
3. Cobertura de decisión.
4. Cobertura de condición.
5. Cobertura de decisión/condición.
6. Cobertura de condición múltiple.

📚 *IFTS S3*

---

## 4. Método 1: Cobertura de caminos básicos ⚠️

**Definición.** Se escriben casos de prueba suficientes para ejecutar **todos los caminos básicos** de un programa. Un **camino** es una secuencia de sentencias encadenadas desde la entrada de datos hasta la salida. Este criterio asegura que **todas las sentencias se ejecuten al menos una vez** y que **cada condición se pruebe por verdadero y por falso**.

Una técnica para lograrlo es la **prueba del camino básico** (McCabe), que se basa en una medida de la complejidad lógica del programa: la **complejidad ciclomática**, que representa un **límite superior** de la cantidad de casos necesarios para asegurar que se ejecute cada camino.

**Pasos:**

1. Representar el programa en un **grafo de flujo** (no confundir con un diagrama de flujo).
2. Calcular la **complejidad ciclomática**.
3. Determinar el **conjunto básico de caminos independientes**.
4. Derivar los **casos de prueba** que fuerzan la ejecución de cada camino.

📚 *IFTS S3*

### 4.1 Paso 1: Grafos de flujo

El **grafo de flujo** representa el flujo de control lógico. Sus elementos:

- **Nodos:** representan **cero, una o varias sentencias en secuencia**. Cada nodo contiene **como máximo una decisión**.
- **Aristas:** líneas que unen dos nodos.
- **Regiones:** áreas delimitadas por aristas y nodos. **Al contar las regiones se incluye el área exterior** como una región más.
- **Nodo predicado:** nodo que contiene una condición. Cuando una condición tiene **operadores lógicos** (AND, OR, XOR...), se crea **un nodo distinto por cada condición simple**. Ejemplo: `IF a OR b THEN x ELSE y` genera **dos** nodos predicado (uno para `a` y otro para `b`).

```mermaid
flowchart TD
    A(("a")) -- "False" --> B(("b"))
    A -- "True" --> X(("x"))
    B -- "True" --> X
    B -- "False" --> Y(("y"))
    X --> FIN(( ))
    Y --> FIN
```

*Condición múltiple `IF a OR b THEN x ELSE y ENDIF`: si `a` es verdadera se ejecuta `x` sin evaluar `b`; si es falsa, se evalúa `b`.*

**Representación de las construcciones lógicas** (cada estructura del lenguaje tiene su forma de grafo):

| Construcción | Grafo |
|---|---|
| **Secuencia** | `1 → 2` |
| **If** | `1 → 2` (verdadero) y `1 → 3` (falso), y ambos `→ 4` |
| **While** | `1` (condición) `→ 2` (cuerpo) `→ 1`; `1 → 3` (salida) |
| **Repeat / Until** (do-while) | `1` (cuerpo) `→ 2` (condición); `2 → 1` (repetir) y `2 → 3` (salida) |
| **Case / switch** | `1 → 2, 3, ..., n` (una arista por opción) y todas `→ n+1` |

El material muestra también cómo pasar de un diagrama de flujo a un grafo de flujo: la estructura principal es un `WHILE`, y dentro del ciclo hay dos `IF` anidados. Ese grafo tiene **9 nodos y 11 aristas** y se usa en los pasos siguientes.

### 4.2 Paso 2: Complejidad ciclomática

**Definición.** La **complejidad ciclomática** es una métrica que cuantifica la **complejidad lógica** de un programa. En la prueba del camino básico, representa la **cantidad de caminos independientes** y, por lo tanto, la cantidad de casos de prueba requeridos.

Se calcula de tres formas equivalentes:

| Fórmula | Descripción |
|---|---|
| **V(G) = cantidad de regiones** | Contando el área exterior como una región |
| **V(G) = Aristas − Nodos + 2** | A partir del grafo de flujo |
| **V(G) = Nodos predicado + 1** | Contando cada condición simple |

**Para el grafo del ejemplo del material:**

- V(G) = Número de regiones = **4**
- V(G) = Aristas − Nodos + 2 = 11 − 9 + 2 = **4**
- V(G) = Nodos predicado + 1 = 3 + 1 = **4**

Esta complejidad determina la cantidad de casos de prueba que garantiza que **todas las sentencias se ejecuten al menos una vez** y que **cada condición se ejecute por verdadero y por falso**.

> 📌 **Ampliación — la complejidad ciclomática hoy.** Además de guiar las pruebas, es una métrica de **mantenibilidad**: las funciones con V(G) alta son difíciles de entender, probar y modificar, y concentran defectos (principio 4). Las herramientas de análisis estático la miden automáticamente: la regla `complexity` de ESLint avisa cuando una función supera un umbral (10 es un valor típico), y SonarQube reporta una variante llamada "complejidad cognitiva". Ver [Pruebas estáticas](05-pruebas-estaticas.md), sección 9.

### 4.3 Paso 3: Caminos independientes

**Definición.** Un **camino independiente** es cualquier camino que introduce **al menos un nuevo conjunto de sentencias o una nueva condición** respecto de los caminos existentes. En términos del grafo, tiene **al menos una arista que no se haya recorrido antes**.

Cada camino nuevo debería tener la **mínima cantidad** de sentencias o condiciones nuevas, para que la depuración sea más sencilla. El conjunto de caminos independientes **no es único**. Heurísticas para encontrarlos:

1. Elegir un **camino principal** que represente una **función válida** (no un tratamiento de error), que atraviese la **mayor cantidad de decisiones**.
2. Identificar el **segundo camino** alternando el resultado de la **primera decisión** del camino básico, manteniendo el máximo de decisiones originales.
3. Identificar un **tercer camino** volviendo la primera decisión a su valor original y alterando la **segunda**, manteniendo el resto.
4. **Continuar** hasta tratar todas las decisiones, intentando mantener el resto en su valor original.

Este método permite obtener **V(G) caminos independientes**, que además logran **cobertura de decisión y de sentencias**.

Para el grafo del ejemplo, el material da estos cuatro caminos:

- Camino 1: 1 – 10
- Camino 2: 1 – 2 – 4 – 8 – 1 – 9
- Camino 3: 1 – 2 – 3 – 5 – 7 – 8 – 1 – 9
- Camino 4: 1 – 2 – 5 – 6 – 7 – 8 – 1 – 9

> 🔄 **Nota de edición.** La figura del grafo no se imprimió en el PDF (aparece como imagen rota) y la lista es **inconsistente**: el camino 1 termina en el nodo 10 y los demás en el 9. El ejemplo proviene de Pressman (*Ingeniería del Software*), donde los caminos son 1-11; 1-2-3-4-5-10-1-11; 1-2-3-6-8-9-10-1-11; y 1-2-3-6-7-9-10-1-11 (con los nodos 2-3 y 4-5 agrupados). La idea es la misma: **4 caminos**, uno que sale del ciclo de inmediato y tres que recorren el ciclo por ramas distintas. En la sección 5 hay un ejemplo completo y verificado.

### 4.4 Paso 4: Casos de prueba

El último paso es construir los casos que **fuerzan la ejecución de cada camino**. Son un poco diferentes de los casos de caja negra: como se centran en el código, **no hay una serie de pasos**, sino que se dan **valores directamente a las variables**.

| Número de caso | Precondiciones | Caso de prueba (valores de las variables) | Resultado esperado (si lo hubiera) |
|---|---|---|---|
| … | … | … | … |

📚 *IFTS S3*

---

## 5. Ejemplo completo y verificado: el reporte de consumos de agua

> 📌 **Ampliación.** Este ejemplo aplica el **camino básico** (los cuatro pasos de la sección 4) al pseudocódigo de la sección 2.2 y verifica la cobertura ejecutándolo. Los casos de la cátedra para las demás coberturas (anexo "Ejemplos de caja blanca") están en la sección 5.7, también verificados.

### 5.1 El código

```javascript
// reporte.js — implementación del pseudocódigo de la sección 2.2
function generarReporte({ fechaInicial, fechaFinal, hoy, localidad, zona, existeLocalidad, existeZona }) {
  if (fechaInicial <= fechaFinal && fechaInicial <= hoy) {            // D1
    if (localidad != null && existeLocalidad(localidad)) {            // D2
      if (zona != null && existeZona(localidad, zona)) {              // D3
        return `Reporte de ${localidad} / ${zona}`;
      } else {
        if (zona == null) {                                           // D4
          return `Reporte de TODAS las zonas de ${localidad}`;
        } else {
          return 'La Zona ingresada NO existe';
        }
      }
    } else {
      if (localidad == null) {                                        // D5
        return 'Reporte de TODOS los clientes';
      } else {
        return 'La Localidad ingresada NO existe';
      }
    }
  } else {
    return 'el período no es válido';
  }
}
module.exports = { generarReporte };
```

### 5.2 Paso 1: grafo de flujo (a nivel de decisión)

```mermaid
flowchart TD
    D1((D1)) -- V --> D2((D2))
    D1 -- F --> S19((19))
    D2 -- V --> D3((D3))
    D2 -- F --> D5((D5))
    D3 -- V --> S4((4))
    D3 -- F --> D4((D4))
    D4 -- V --> S7((7))
    D4 -- F --> S9((9))
    D5 -- V --> S14((14))
    D5 -- F --> S16((16))
    S19 & S4 & S7 & S9 & S14 & S16 --> FIN((Fin))
```

Nodos: D1, D2, D3, D4, D5, 4, 7, 9, 14, 16, 19, Fin = **12**. Aristas: 10 de las decisiones + 6 hacia Fin = **16**.

### 5.3 Paso 2: complejidad ciclomática

- **A nivel de decisión:** V(G) = Aristas − Nodos + 2 = 16 − 12 + 2 = **6**. También: 5 decisiones + 1 = **6**.
- **Con nodos predicado por condición simple** (como pide el material): D1, D2 y D3 tienen **dos** condiciones unidas por AND cada una, así que hay 2 + 2 + 2 + 1 + 1 = **8** nodos predicado → V(G) = 8 + 1 = **9**.

La diferencia muestra por qué conviene precisar **a qué nivel** se cuenta. Con 6 caminos se cubren todas las decisiones; con 9 se fuerza además cada condición simple por separado (por ejemplo, "Localidad no nula pero inexistente" vs. "Localidad nula").

### 5.4 Paso 3: caminos independientes (nivel de decisión)

| Camino | Recorrido | Salida |
|---|---|---|
| C1 | D1(F) → 19 | "el período no es válido" |
| C2 | D1(V) → D2(V) → D3(V) → 4 | Reporte de localidad y zona |
| C3 | D1(V) → D2(V) → D3(F) → D4(V) → 7 | Reporte de todas las zonas de la localidad |
| C4 | D1(V) → D2(V) → D3(F) → D4(F) → 9 | "La Zona ingresada NO existe" |
| C5 | D1(V) → D2(F) → D5(V) → 14 | Reporte de todos los clientes |
| C6 | D1(V) → D2(F) → D5(F) → 16 | "La Localidad ingresada NO existe" |

### 5.5 Paso 4: casos de prueba

Datos comunes: hoy = 15/04/2026; existen la localidad "Quilmes" y su zona "Centro".

| N.° | Precondiciones | Valores de las variables | Resultado esperado |
|---|---|---|---|
| C1 | — | inicial = 01/04/2026, final = 01/03/2026 | "el período no es válido" |
| C2 | Quilmes y Centro existen | inicial = 01/03, final = 31/03, localidad = Quilmes, zona = Centro | "Reporte de Quilmes / Centro" |
| C3 | Quilmes existe | ídem período, localidad = Quilmes, zona = null | "Reporte de TODAS las zonas de Quilmes" |
| C4 | Quilmes existe; "Zona 99" no | ídem período, localidad = Quilmes, zona = "Zona 99" | "La Zona ingresada NO existe" |
| C5 | — | ídem período, localidad = null, zona = null | "Reporte de TODOS los clientes" |
| C6 | "Atlantis" no existe | ídem período, localidad = "Atlantis", zona = null | "La Localidad ingresada NO existe" |

### 5.6 Verificación automática de la cobertura

Los 6 casos se automatizaron con el ejecutor de pruebas que trae Node.js (sin instalar nada) y se midió la cobertura:

```javascript
// reporte.test.js
const test = require('node:test');
const assert = require('node:assert');
const { generarReporte } = require('./reporte');

const base = {
  fechaInicial: '2026-03-01', fechaFinal: '2026-03-31', hoy: '2026-04-15',
  existeLocalidad: (l) => l === 'Quilmes',
  existeZona: (l, z) => l === 'Quilmes' && z === 'Centro',
};

test('C1 período inválido', () =>
  assert.strictEqual(generarReporte({ ...base, fechaInicial: '2026-04-01', fechaFinal: '2026-03-01' }),
    'el período no es válido'));
test('C2 localidad y zona', () =>
  assert.strictEqual(generarReporte({ ...base, localidad: 'Quilmes', zona: 'Centro' }),
    'Reporte de Quilmes / Centro'));
test('C3 zona vacía', () =>
  assert.strictEqual(generarReporte({ ...base, localidad: 'Quilmes', zona: null }),
    'Reporte de TODAS las zonas de Quilmes'));
test('C4 zona inexistente', () =>
  assert.strictEqual(generarReporte({ ...base, localidad: 'Quilmes', zona: 'Zona 99' }),
    'La Zona ingresada NO existe'));
test('C5 localidad vacía', () =>
  assert.strictEqual(generarReporte({ ...base, localidad: null, zona: null }),
    'Reporte de TODOS los clientes'));
test('C6 localidad inexistente', () =>
  assert.strictEqual(generarReporte({ ...base, localidad: 'Atlantis', zona: null }),
    'La Localidad ingresada NO existe'));
```

Comando: `node --test --experimental-test-coverage reporte.test.js`. Resultado obtenido (Node.js 22):

| Casos ejecutados | Líneas | Ramas |
|---|---|---|
| Solo C2 (el camino feliz) | 46,15% | 40,00% |
| C1, C2 y C3 | 69,23% | 77,78% |
| **C1 a C6** | **100%** | **100%** |

Con **Jest** el equivalente es `npx jest --coverage` (ver [Pruebas unitarias](17-pruebas-unitarias-y-dobles.md)). Cada herramienta cuenta líneas y ramas a su manera, así que los porcentajes parciales pueden variar entre herramientas; el 100% con los 6 casos se mantiene.

> **Ojo: 100% de cobertura no significa 0 defectos.** Estos 6 casos no prueban, por ejemplo, la **frontera** `fechaInicial == hoy`, ni qué pasa si `fechaFinal` es posterior a hoy (la especificación no lo dice), ni que el reporte calcule bien los m³. Esos casos vienen de la **caja negra** ([Caja negra](07-tecnicas-caja-negra.md), sección 3.6). Es exactamente la falla 2 de la sección 1.3.

### 5.7 Los casos de la cátedra, verificados

El anexo "Ejemplos de caja blanca" resuelve este mismo pseudocódigo con las coberturas de sentencia, decisión, condición y decisión/condición. Datos de la cátedra:

> **Precondición común:** fecha actual = 01/07/2022. Existe la localidad "Capital" y no existe "Calamuchita". Existe la zona "Nueva Córdoba" y no existe "Villa Belgrano". Período por defecto: 01/01/2022–31/01/2022.

La cátedra identifica en el diagrama **6 sentencias, 6 decisiones y 8 condiciones**, y destaca que las decisiones están **anidadas**: para probar una condición interna hay que pasar por la rama verdadera de la decisión anterior. Además, la misma condición aparece **negada** en distintas decisiones ("Localidad IS NOT NULL" y "Localidad is NULL"), y en la decisión de la localidad no se puede tener a la vez una localidad nula y existente: esas condiciones son **mutuamente excluyentes**.

| Cobertura | Casos de la cátedra | Verificación |
|---|---|---|
| **Sentencia** (6 casos) | 1) Capital / Nueva Córdoba · 2) Capital / zona NULL · 3) Capital / zona "XXXX" · 4) localidad NULL · 5) localidad "XXXX" · 6) período 01/01–31/01/2022 | ❌ El caso 6 **no** ejecuta "el período no es válido": usa un período **válido** y, sin localidad, vuelve a ejecutar la sentencia del caso 4. **Corrección:** caso 6 con período **31/01/2022–01/01/2022**. |
| **Decisión** (6 casos) | 1) Capital / Nueva Córdoba · 2) período 31/01–01/01/2022 · 3) localidad NULL · 4) localidad "XXXX" · 5) Capital / zona NULL · 6) Capital / zona "XXXX" | ✅ Las 5 decisiones toman V y F. |
| **Condición** y **decisión/condición** (6 casos) | 1) período **30/08–01/08/2022** · 2) localidad NULL · 3) "Calamuchita" · 4) Capital / zona NULL · 5) Capital / "Villa Belgrano" · 6) Capital / Nueva Córdoba | ✅ **Sin cortocircuito**, las 8 condiciones y las 5 decisiones toman V y F. ⚠️ **Con cortocircuito** (como en JavaScript, C# o Java), en el caso 1 `inicio <= fin` es falsa y `inicio <= hoy` **no se evalúa**: esa condición nunca toma el valor F. Hace falta un séptimo caso: período **01/08–30/08/2022** (empieza después de hoy). |
| **Condición múltiple** | La cátedra la descarta: con este código sería una tarea "titánica" | Correcto en la práctica: se reserva para código muy simple o muy crítico. |

> 🔄 **Correcciones respecto del original:**
> 1. **Cobertura de sentencia:** el caso 6 debía ejecutar la sentencia "el período no es válido" y no lo hace (ver tabla).
> 2. **Recuento de decisiones:** el anexo dice "6 decisiones" al analizar el diagrama y "5 decisiones" en la cobertura de decisión/condición. Son **5** (D1 a D5); lo que hay 6 es de **sentencias** (los seis "Mostrar").
> 3. **Valores poco claros:** "XXXX" como localidad o zona inexistente funciona, pero conviene usar los valores de la precondición ("Calamuchita", "Villa Belgrano"), como hace el propio anexo en la cobertura de condición: así la precondición documenta el dato.
> 4. **Cortocircuito:** la cátedra aclara en el material teórico que la técnica se aplica **considerando el lenguaje**; en este ejemplo, con cortocircuito, falta un caso (ver tabla).
> 5. **Decisión con menos casos:** el anexo anticipa que la cobertura de decisión necesitará **menos** casos que una rama por caso, pero llega a 6, la misma cantidad que la de sentencia. No es un error: con decisiones anidadas, cada camino termina en una sentencia distinta, así que la cantidad mínima de casos coincide.

**Cómo se verificó.** Se tradujo el pseudocódigo a JavaScript con un pequeño registro que anota qué valor tomó cada condición y cada decisión **cuando realmente se evalúa** (es decir, respetando el cortocircuito):

```javascript
// cobertura-condiciones.js — registra los valores evaluados de condiciones y decisiones
function crearRegistro() {
  const vistos = new Map(); // nombre -> Set de resultados (true/false)
  const marcar = (nombre, valor) => {
    if (!vistos.has(nombre)) vistos.set(nombre, new Set());
    vistos.get(nombre).add(valor);
    return valor;
  };
  const faltantes = (nombres) =>
    nombres.flatMap((n) => [true, false]
      .filter((v) => !vistos.get(n)?.has(v))
      .map((v) => `${n}=${v ? 'V' : 'F'}`));
  return { marcar, faltantes };
}

// El pseudocódigo, instrumentado: cada condición y cada decisión pasan por r.marcar
function generarReporte({ inicio, fin, hoy, localidad, zona, existeLocalidad, existeZona }, r) {
  const m = r.marcar;
  if (m('D1', m('inicio<=fin', inicio <= fin) && m('inicio<=hoy', inicio <= hoy))) {
    if (m('D2', m('Localidad!=null', localidad != null) && m('Localidad existe', existeLocalidad(localidad)))) {
      if (m('D3', m('Zona!=null', zona != null) && m('Zona existe', existeZona(zona)))) {
        return 'Reporte de la localidad y zona';
      }
      if (m('D4', m('Zona==null', zona == null))) return 'Reporte de TODAS las zonas de la localidad';
      return 'La Zona ingresada NO existe';
    }
    if (m('D5', m('Localidad==null', localidad == null))) return 'Reporte de TODOS los clientes';
    return 'La Localidad ingresada NO existe';
  }
  return 'el período no es válido';
}
```

Resultado de ejecutar los conjuntos de casos (Node.js 22):

```text
Original sentencias              → sentencias ejecutadas: 5 de 6 | decisión faltante: D1=F
Original decisión                → sentencias: 6 de 6 | decisiones: completas | condición faltante: inicio<=hoy=F
Original condición y dec./cond.  → sentencias: 6 de 6 | decisiones: completas | condición faltante: inicio<=hoy=F
Corregido (+ período futuro)     → sentencias: 6 de 6 | decisiones: completas | condiciones: completas
```

📚 *IFTS S3 · anexo "Ejemplos de caja blanca", ejemplo 2*

---

## 6. Método 2: Cobertura de sentencias (prueba de sentencia)

> Términos: **prueba de sentencia** y **cobertura de sentencia** (CTFL) · *statement coverage* · en herramientas: *statements*, *lines*.

**Objetivo:** ejecutar **todas las sentencias al menos una vez**, de forma que cada línea de código se ejecute al menos una vez. Se diseñan casos que fuercen a pasar por todas las sentencias.

**Ejemplo del material:** un programa que calcula el impuesto a la renta según el ingreso anual:

```text
1. IngresoAnual = 50,000
2. Impuesto = 0
3. Si IngresoAnual > 30,000, entonces
4.     Impuesto = (IngresoAnual - 30,000) * 0.15
5. Fin Si
6. Mostrar "El impuesto a pagar es: " + Impuesto
```

El material explica cómo cubrir cada sentencia:

1. Para la sentencia 1, proporcionar un valor de `IngresoAnual` distinto de 50.000, como 40.000.
2. Para la sentencia 2, asegurar que `Impuesto` se inicialice en 0.
3. Para la sentencia 3, probar con valores mayores **y** menores que 30.000 para evaluar ambas ramas.
4. Para la sentencia 4, probar con la condición `IngresoAnual > 30.000` verdadera.
5. Para la sentencia 5, pasar por el bloque del "Si".
6. Para la sentencia 6, asegurar que `Impuesto` se muestre en la salida.

Así, la cobertura de sentencias garantiza que todas las sentencias se ejecuten al menos una vez, lo que ayuda a identificar errores y aumenta la confiabilidad.

📚 *IFTS S3*

> 🔄 **Aclaración del ejemplo.** La explicación del material mezcla ideas: la línea 1 **asigna un valor fijo** (no es una entrada), y el punto 3 pide probar ambas ramas, lo que corresponde a **cobertura de decisión** (sección 7), no de sentencia. Versión más clara, tomando el ingreso como parámetro:
>
> ```javascript
> function calcularImpuesto(ingresoAnual) {
>   let impuesto = 0;                                  // S1
>   if (ingresoAnual > 30000) {                        // S2 (decisión)
>     impuesto = (ingresoAnual - 30000) * 0.15;        // S3
>   }
>   return `El impuesto a pagar es: ${impuesto}`;      // S4
> }
> ```
>
> - **Un solo caso** con `ingresoAnual = 50000` ejecuta S1, S2, S3 y S4: **100% de cobertura de sentencia**. Resultado: "El impuesto a pagar es: 3000".
> - Pero la rama **falsa** del `if` (ingreso ≤ 30.000) **nunca se ejecutó**. Si hubiera un defecto en ese camino (por ejemplo, que el impuesto quedara indefinido), no se detectaría. Para cubrirla hace falta un segundo caso, `ingresoAnual = 20000` → "El impuesto a pagar es: 0". Eso ya es **cobertura de rama**.
> - Y por **BVA** agregaríamos `30000` (debe dar 0) y `30001` (debe dar 0,15), porque un `>=` en lugar de `>` pasaría desapercibido con los otros dos casos.

> 📌 **La prueba de sentencia según el CTFL (FL-4.3.1).**
> - **Elementos de cobertura:** las **sentencias ejecutables**.
> - **Cobertura de sentencia** = sentencias ejecutadas por los casos / total de sentencias ejecutables × 100%.
> - Con 100% de cobertura de sentencia, cada sentencia ejecutable se ejecutó al menos una vez: si alguna contiene un defecto, **se ejecutó**, aunque eso no asegura que haya provocado un fallo (puede depender de los datos, como en la falla 2).
> - **Limitación:** 100% de sentencia **no garantiza** que se haya probado toda la lógica de decisión. En el ejemplo, un caso alcanzó el 100% sin probar la rama falsa.

---

## 7. Método 3: Cobertura de decisión (prueba de rama)

> Términos: **prueba de rama** y **cobertura de rama** (CTFL v4.0) · **cobertura de decisión** (material IFTS y versiones anteriores del CTFL) · *branch coverage*, *decision coverage*.

**Objetivo:** probar **la rama verdadera y la rama falsa de cada decisión**.

Una **decisión** es la expresión que escribimos en un `IF`, un ciclo `FOR` o un ciclo `WHILE` para controlar el flujo. Generalmente tiene un valor booleano, aunque en un `SWITCH` puede tener más de dos valores. Las decisiones pueden ser **simples** o **complejas** (con `OR` y/o `AND`). Con esta técnica forzamos a que **todas las decisiones** se ejecuten por la rama verdadera y por la falsa.

**Ejemplo:**

```text
Si PuntuaciónDeCliente >= 100, entonces
    ConcederDescuento = Verdadero
Sino
    ConcederDescuento = Falso
Fin Si
```

| Caso | Condición | Valor | Verificación |
|---|---|---|---|
| 1 | Verdadera | `PuntuaciónDeCliente` ≥ 100 (por ejemplo, 150) | `ConcederDescuento` es verdadero |
| 2 | Falsa | `PuntuaciónDeCliente` < 100 (por ejemplo, 50) | `ConcederDescuento` es falso |

Con dos casos se cubren ambas ramas de la decisión, lo que es esencial para identificar problemas lógicos.

📚 *IFTS S3*

> 🔄 **Terminología CTFL v4.0.** El programa vigente habla de **prueba de rama** (*branch testing*) en lugar de "prueba de decisión". Una **rama** es una transferencia de control entre dos nodos del grafo de flujo: puede ser **incondicional** (código secuencial) o **condicional** (las salidas de una decisión: verdadero/falso de un `if`, cada `case` de un `switch`, entrar o salir de un ciclo). En la práctica, para un `if` con ramas verdadera y falsa, cobertura de rama y cobertura de decisión piden lo mismo.

> 📌 **La prueba de rama según el CTFL (FL-4.3.2).**
> - **Elementos de cobertura:** las **ramas**.
> - **Cobertura de rama** = ramas ejercitadas / total de ramas × 100%.
> - Con 100% de cobertura de rama, se ejercitaron todas las ramas, tanto **condicionales** como **incondicionales**.
> - **La cobertura de rama subsume a la de sentencia:** todo conjunto de casos que logra 100% de rama logra también 100% de sentencia. **Lo inverso no es cierto** (lo vimos en la sección 6).
> - **Limitación:** puede no detectar defectos que requieren ejecutar un camino **específico** combinando ramas, o defectos en condiciones compuestas (sección 8).
>
> **Ciclos:** para cubrir las ramas de un `while` hay que probar **entrar** al ciclo y **no entrar** (o salir). Una buena práctica (fuera del CTFL) es probar el ciclo con **0, 1 y muchas** iteraciones, combinando caja blanca con valores frontera.

---

## 8. Coberturas basadas en condiciones ⚠️

> ⚠️ Las técnicas de esta sección (condición, decisión/condición, condición múltiple) **no están en el CTFL v4.0 de nivel básico**. Se estudian en el nivel avanzado *Technical Test Analyst* y son importantes en software crítico.

### 8.1 Método 4: Cobertura de condición

**Objetivo:** probar la rama verdadera y la falsa de **cada condición** de una porción de código. A primera vista suena igual a la anterior, pero solo lo es con decisiones **simples**.

**Definición.** Una **condición** es cada una de las **expresiones atómicas** que forman una decisión, que pueden combinarse con `OR` y/o `AND`. Con esta técnica se prueba **cada condición individualmente**, sin importar el resultado de la decisión.

**El cortocircuito.** En teoría, esta técnica **no considera el cortocircuito** de los operadores lógicos. Pero en la mayoría de los lenguajes, en una decisión como:

```javascript
if (x > 0 && y < 15) { /* ... */ }
```

(una decisión con **2 condiciones** unidas por AND), si `x > 0` es **falsa**, la segunda condición **no se evalúa**: para que la decisión sea verdadera necesitamos que ambas lo sean. Como el cortocircuito depende enteramente del lenguaje, en la práctica la técnica se aplica **considerando el lenguaje** que se use.

**Factibilidad.** Además del cortocircuito, hay que ver **qué tan posible es ejecutar una prueba**. Retomando el validador de un número del 1 al 10 (hay que probar entradas válidas y también un número negativo o mayor a 10), podríamos tener:

```javascript
if (x > 1 && x < 10) { /* ... */ }
```

No se puede lograr con un solo caso, pero no por el cortocircuito, sino porque es **imposible que las dos condiciones sean falsas a la vez**: `x` no puede ser menor a 1 y mayor a 10 al mismo tiempo. Hacen falta más casos.

> 📌 **¿Viste el defecto?** El requisito es "un número **entre 1 y 10**" (inclusive), pero el código dice `x > 1 && x < 10`: **rechaza el 1 y el 10**. Lo correcto sería `x >= 1 && x <= 10`. Ninguna cobertura de condición lo detecta por sí sola si elegimos valores "cómodos" (5, −3, 20); lo detecta el **análisis de valores frontera** (probar 1 y 10). Otro ejemplo de que caja blanca y caja negra se complementan.

**Casos para cobertura de condición** de `x > 0 && y < 15` (sin cortocircuito): cada condición debe tomar ambos valores al menos una vez. Dos casos alcanzan:

| Caso | `x > 0` | `y < 15` | Decisión |
|---|---|---|---|
| A (x = 5, y = 20) | V | F | F |
| B (x = −1, y = 3) | F | V | F |

**Ambas** condiciones tomaron V y F, pero la decisión **nunca fue verdadera**. Por eso la cobertura de condición **no subsume** a la de decisión: puede cumplirse sin ejecutar una de las ramas. Además, con cortocircuito, en el caso B `y < 15` **ni siquiera se evalúa**.

### 8.2 Método 5: Cobertura de decisión/condición

**Objetivo:** que **cada condición** tome todos sus resultados posibles al menos una vez **y** que **cada decisión** tome todos sus resultados posibles al menos una vez. Es la **combinación** de las dos técnicas anteriores, con las mismas consideraciones (cortocircuito y factibilidad).

**Ejemplo del material:** un programa decide si una persona es elegible para un descuento en una tienda en línea:

```text
Si PuntuaciónDeCliente >= 100 y MiembroFrecuente = Verdadero, entonces
    ConcederDescuento = Verdadero
Sino
    ConcederDescuento = Falso
Fin Si
```

El material propone cuatro casos:

| Caso | `Puntuación >= 100` | `MiembroFrecuente` | `ConcederDescuento` |
|---|---|---|---|
| 1 (todas verdaderas) | V | V | Verdadero |
| 2 (todas falsas) | F | F | Falso |
| 3 (primera V, segunda F) | V | F | Falso |
| 4 (primera F, segunda V) | F | V | Falso |

y concluye que así se cubren todas las combinaciones de condiciones verdaderas y falsas.

> 🔄 **Corrección.** Esos cuatro casos son **todas las combinaciones**: corresponden a la **cobertura de condición múltiple** (sección 8.3), no a la de decisión/condición. Para **decisión/condición** alcanzan **dos** casos: el **1** (V, V → decisión verdadera) y el **2** (F, F → decisión falsa). Con ellos cada condición tomó V y F y la decisión tomó V y F. Los casos 3 y 4 son útiles, pero exceden lo que pide el criterio. (Con cortocircuito, en el caso 2 `MiembroFrecuente` no se evalúa; considerando el lenguaje, haría falta reemplazarlo por el caso 3 para que la segunda condición se evalúe como falsa.)

### 8.3 Método 6: Cobertura de condición múltiple

**Objetivo:** probar que **todas las combinaciones posibles de resultados de las condiciones** se invoquen al menos una vez. Se usan **tablas de verdad** para obtener la combinatoria de todos los resultados de todas las condiciones. Si se **eliminan las pruebas imposibles**, se logra la cobertura múltiple de las decisiones.

Para el ejemplo de la sección 8.2 (2 condiciones → 2² = 4 combinaciones), la tabla de verdad son exactamente los **cuatro casos** del material. Para `x > 1 && x < 10`, la combinación (F, F) es **imposible** y se elimina: quedan 3 casos.

📚 *IFTS S3*

### 8.4 Jerarquía de criterios (subsunción)

> 📌 **Ampliación.** Un criterio **subsume** a otro si cualquier conjunto de casos que cumple el primero cumple también el segundo.

```mermaid
flowchart TB
    CM["Condición múltiple<br/>(todas las combinaciones)"] --> MCDC["MC/DC<br/>(condición/decisión modificada)"]
    MCDC --> DC["Decisión/condición"]
    DC --> D["Decisión / rama"]
    DC --> C["Condición"]
    D --> S["Sentencia"]
    CB["Camino básico"] --> D
```

> - **Rama** subsume a **sentencia** (el único par de esta lista que está en el CTFL de nivel básico).
> - **Condición** **no** subsume a decisión (ver la sección 8.1).
> - **MC/DC** (*Modified Condition/Decision Coverage*): cada condición debe demostrar que **afecta por sí sola** el resultado de la decisión. Requiere n + 1 casos para n condiciones, en lugar de 2ⁿ. Es obligatoria en software de aviación de máxima criticidad (norma DO-178C).
> - Más cobertura = más casos = más costo: se elige según el **riesgo**.

### 8.5 Ejemplo integrador de la cátedra: dos decisiones y cuatro condiciones

El primer ejemplo del anexo "Ejemplos de caja blanca" aplica todas las coberturas a un código muy simple:

```text
IF (A>0 && C==1)
    X=X+1
IF (B==3 || D<0)
    Y=0
END
```

```mermaid
flowchart TD
    I([Inicio]) --> D1{"A > 0 Y C == 1"}
    D1 -- V --> S1["X = X + 1"]
    D1 -- F --> D2
    S1 --> D2{"B == 3 O D < 0"}
    D2 -- V --> S2["Y = 0"]
    D2 -- F --> F([Fin])
    S2 --> F
```

Tiene **2 decisiones, 2 sentencias y 4 condiciones**. La cátedra insiste en un punto clave: **cada caso de prueba especifica el valor exacto de cada variable**, no el valor de la condición ("A = 1", no "A > 0 verdadero").

| Cobertura | Casos de la cátedra | Verificación |
|---|---|---|
| **Sentencia** | CP1: A = 1, C = 1, B = 3, D = −5 (las dos decisiones por la rama verdadera) | ✅ |
| **Decisión**, opción 1 | CP1: A = 1, C = 1, B = 3, D = −5 (V, V) · CP2: A = 0, C = 2, B = 5, D = 10 (F, F) | ✅ |
| **Decisión**, opción 2 (caminos cruzados) | CP1: A = 1, C = 1, B = 5, D = 10 (V, F) · CP2: A = 0, C = 2, B = 3, D = −5 (F, V) | ✅ Ambas opciones son correctas: hay muchas formas de cubrir un código, y los valores pueden ser otros mientras cumplan las decisiones. |
| **Condición** | CP1: A = 1, C = 1, B = 3, D = 10 · CP2: A = 0, C = 2, B = 5, D = −5 | ✅ **Sin cortocircuito**, cada condición toma V y F. ⚠️ Con cortocircuito, `C == 1` (en CP2) y `D < 0` (en CP1) **no se evalúan**. |
| **Decisión/condición** | Los mismos dos casos de condición | ❌ La segunda decisión **nunca es falsa**: en CP1 es verdadera por `B == 3` y en CP2 por `D < 0`. |
| **Condición múltiple** | Tabla de verdad de las 4 condiciones: 2⁴ = **16** casos | ❌ Ver corrección 2. |

> 🔄 **Correcciones respecto del original:**
> 1. **Decisión/condición:** los casos de la cobertura de condición **no alcanzan**, porque la decisión 2 nunca toma el valor falso. Casos correctos, **sin cortocircuito**: CP1 con todo verdadero (A = 1, C = 1, B = 3, D = −5) y CP2 con todo falso (A = 0, C = 2, B = 5, D = 10): cada condición y cada decisión toman V y F. **Con cortocircuito** hacen falta **tres** casos: (A = 1, C = 1, B = 3, D = 10), (A = 1, C = 2, B = 5, D = −5) y (A = 0, C = 2, B = 5, D = 10).
> 2. **Condición múltiple:** la cobertura de condición múltiple exige todas las combinaciones de las condiciones **dentro de cada decisión**, no de todas las condiciones del programa juntas. Cada decisión tiene 2 condiciones (4 combinaciones), y las dos decisiones son **independientes**, así que alcanza con **4 casos** que combinen una fila de cada tabla: (V,V | V,V), (V,F | V,F), (F,V | F,V), (F,F | F,F). Los 16 casos serían todas las combinaciones de **las dos decisiones juntas**, algo que ningún criterio exige aquí. (El anexo además dibuja una tabla de verdad con 7 columnas, que no coincide con los 16 casos que anuncia.)
> 3. **La advertencia sobre el crecimiento exponencial sigue siendo válida:** una **sola** decisión con *n* condiciones exige 2ⁿ casos, y por eso la técnica se reserva para código simple o muy crítico.

**Verificación** con el mismo registro de la sección 5.7:

```javascript
function ejemplo1({ A, B, C, D }, r) {
  let X = 0;
  let Y = 1;
  if (r.marcar('D1', r.marcar('A>0', A > 0) && r.marcar('C==1', C === 1))) X += 1;
  if (r.marcar('D2', r.marcar('B==3', B === 3) || r.marcar('D<0', D < 0))) Y = 0;
  return { X, Y };
}
```

```text
Original: decisión/condición (2 casos)      → decisión faltante: D2=F | condiciones faltantes: C==1=F, D<0=F
Corregido, todo V / todo F (2 casos)        → decisiones completas | con cortocircuito faltan: C==1=F, D<0=V
Corregido con cortocircuito (3 casos)       → decisiones y condiciones completas
```

📚 *IFTS S3 · anexo "Ejemplos de caja blanca", ejemplo 1*

---

## 9. El valor de la prueba de caja blanca (FL-4.3.3)

> 📌 **Ampliación.**
>
> **Fortalezas:**
> - Considera **toda la implementación** del software: facilita detectar defectos aun cuando la especificación es vaga, está desactualizada o incompleta.
> - Permite **medir objetivamente** qué parte del código se ejercitó y **diseñar pruebas adicionales** para aumentar la cobertura y la confianza.
> - Puede usarse en **prueba estática**: revisiones de código sin ejecutar, pseudocódigo u otra lógica de alto nivel modelable con un grafo de flujo (como la prueba de escritorio o el *walkthrough* de [Pruebas estáticas](05-pruebas-estaticas.md)).
>
> **Debilidad:** si el software **no implementa** uno o más requisitos, la caja blanca **no puede detectar** esa omisión (falla 2, motivo 2 de la sección 1.3).
>
> **Medir cobertura de caja blanca sirve incluso con pruebas de caja negra:** se ejecutan los casos de caja negra con una herramienta de cobertura y se mira qué código quedó sin ejercitar. Eso indica **huecos en el diseño de pruebas** (o código muerto).
>
> **Cobertura en JavaScript (2026):**
> - **Jest:** `npx jest --coverage` (informe de *Statements*, *Branches*, *Functions* y *Lines*; umbrales mínimos con `coverageThreshold` en la configuración).
> - **Vitest:** `npx vitest run --coverage`.
> - **Node.js:** `node --test --experimental-test-coverage` (sin dependencias, como en la sección 5.6).
> - **Cypress / Playwright:** con instrumentación (Istanbul) también se puede medir cobertura de las pruebas de interfaz.
>
> **Advertencia:** un umbral de cobertura alto es útil como **piso**, pero perseguir el 100% "porque sí" lleva a pruebas sin aserciones valiosas. **La cobertura mide qué se ejecutó, no qué se verificó.**

---

## 10. Ejercicio práctico: caja blanca sobre una función de envíos

> **Origen:** 📌 ejercicio agregado para practicar los métodos de IFTS S3 (el documento de ejemplos del aula no forma parte de las fuentes).

**Código:**

```javascript
function costoEnvio(peso, esPremium, destino) {
  let costo = 1000;                               // S1
  if (peso > 5) {                                 // D1
    costo += (peso - 5) * 200;                    // S2
  }
  if (esPremium || destino === 'CABA') {          // D2
    costo = costo * 0.5;                          // S3
  }
  return costo;                                   // S4
}
```

**Consignas:**

1. ¿Cuántos casos mínimos hacen falta para **100% de cobertura de sentencia**? Proponelos.
2. ¿Y para **100% de cobertura de rama (decisión)**?
3. Calculá la **complejidad ciclomática** a nivel de decisión y contando nodos predicado por condición simple.
4. Proponé casos para **cobertura de condición múltiple** de D2.
5. ¿Qué caso agregarías por **valores frontera**?

### Resolución modelo

**1. Sentencia — 1 caso.** `costoEnvio(10, true, 'Córdoba')`: entra a D1 (S2) y a D2 (S3), ejecuta S1–S4. Resultado: 1000 + 5 × 200 = 2000 → × 0,5 = **1000**. Un solo caso logra el **100%**.

**2. Rama — 2 casos.** Hay que lograr D1 verdadera y falsa, y D2 verdadera y falsa:

| Caso | Entrada | D1 | D2 | Resultado esperado |
|---|---|---|---|---|
| R1 | (10, true, 'Córdoba') | V | V | 1000 |
| R2 | (3, false, 'Córdoba') | F | F | 1000 |

Las 4 ramas condicionales quedan cubiertas con 2 casos. (Curiosidad: ambos dan 1000, así que si el sistema devolviera siempre 1000, estos dos casos **no lo detectarían**. Conviene elegir datos con resultados distintos: por ejemplo R2 = (3, false, 'Córdoba') → 1000 y R1 = (8, true, 'Mendoza') → (1000 + 600) × 0,5 = **800**.)

**3. Complejidad ciclomática.**
- A nivel de decisión: 2 decisiones + 1 = **3**. Caminos básicos: (D1 F, D2 F), (D1 V, D2 F), (D1 F, D2 V).
- Por condición simple: D1 tiene 1 condición y D2 tiene 2 (`esPremium`, `destino === 'CABA'`) → 3 nodos predicado + 1 = **4**.

**4. Condición múltiple de D2** (2 condiciones → 4 combinaciones):

| Caso | `esPremium` | `destino === 'CABA'` | D2 | Entrada (peso 3) | Resultado |
|---|---|---|---|---|---|
| M1 | V | V | V | (3, true, 'CABA') | 500 |
| M2 | V | F | V | (3, true, 'Salta') | 500 |
| M3 | F | V | V | (3, false, 'CABA') | 500 |
| M4 | F | F | F | (3, false, 'Salta') | 1000 |

Con cortocircuito, en M1 y M2 la segunda condición no se evalúa (porque `esPremium` ya es verdadera y es un OR).

**5. Valores frontera.** La decisión D1 tiene frontera en **5**: probar `peso = 5` (no suma recargo → 1000) y `peso = 6` (suma 200 → 1200), sin premium y fuera de CABA. Si el código tuviera `peso >= 5`, el caso de 5 daría 1000 + 0 = 1000 igual (¡no lo detecta por el resultado!), pero si la fórmula fuera `peso * 200` en vez de `(peso - 5) * 200`, sí. Además, por **predicción de errores**: `destino = 'caba'` en minúsculas (¿se considera CABA?) y `peso` negativo o 0 (¿cuesta 1000?): preguntas para la especificación.

---

## 11. Resumen

- La **caja blanca** deriva casos de la **estructura interna**. Probar todos los caminos es impracticable (falla 1) e insuficiente (falla 2: no detecta incumplimientos de especificación, caminos faltantes ni errores que dependen de los datos).
- **Diagramas de flujo** representan algoritmos; **grafos de flujo** (nodos, aristas, regiones, nodos predicado) son la base del camino básico.
- **Complejidad ciclomática:** V(G) = regiones = aristas − nodos + 2 = nodos predicado + 1. Indica cuántos caminos independientes probar.
- **Sentencia:** cada sentencia ejecutada al menos una vez. **Rama/decisión:** cada rama verdadera y falsa. **Rama subsume a sentencia** (CTFL).
- **Condición, decisión/condición, condición múltiple** (⚠️ fuera del CTFL básico): cada condición atómica, ambas a la vez, o todas las combinaciones. Atención al **cortocircuito** y a las combinaciones imposibles.
- **100% de cobertura no es 0 defectos**: la cobertura mide lo ejecutado, no lo verificado. Se combina con caja negra.

---

📚 **Fuentes de este archivo:** IFTS 29 — Semana 2 (sección 3 Estrategia de caja blanca, fallas 1 y 2) · IFTS 29 — Semana 3 (secciones 1 a 9: diagramas de flujo, caso de la empresa potabilizadora de agua, repaso, métodos de caja blanca, camino básico, coberturas de sentencia, decisión, condición, decisión/condición y condición múltiple) · ISTQB CTFL v4.0 Programa de Estudio (ES) / v4.0.1, sección 4.3 · G. Myers, *The Art of Software Testing* · R. Pressman, *Ingeniería del Software* · Documentación de Node.js (`node:test`), Jest y Vitest
