# 00 · Índice y guía de uso de la base de conocimiento

Base de conocimiento de **QA manual, calidad de software y automatización de pruebas**, construida a partir de dos cursadas y alineada con el programa **ISTQB Certified Tester Foundation Level (CTFL) v4.0.1**.

---

## 1. Fuentes

| Fuente | Contenido | Identificador en los archivos |
|---|---|---|
| **Talento Tech (CABA)** — Curso de Testing / QA | 16 clases: calidad, SDLC, historias de usuario, casos de prueba, técnicas de caja negra, entornos, defectos, Jira y Zephyr, cobertura y riesgo, métricas, mobile, APIs y Postman, carrera | `TT C1` … `TT C16` |
| **IFTS N.° 29 (CABA)** — Metodología de Pruebas de Sistemas, Tecnicatura en Desarrollo de Software | 13 semanas: principios, caja negra y blanca, reporte de errores y *Bug Advocacy*, pruebas estáticas, pruebas unitarias, *stubs* y *mocks*, TDD/BDD, niveles superiores, Selenium WebDriver, Cypress | `IFTS S1` … `IFTS S13` |
| **ISTQB CTFL v4.0** (programa en español, SSTQB/HASTQB) y **v4.0.1** (errata vigente en inglés, septiembre 2024) | Marco de referencia para terminología, alcance y objetivos de aprendizaje | `CTFL x.y` / `FL-x.y.z` |
| Documentación oficial de herramientas y normas | Selenium, Cypress, Jest, Playwright, Postman, Jira/Zephyr, ISO/IEC 25010, Guía de Scrum, WCAG | Enlace en cada actualización |

> Nota sobre numeración IFTS: los archivos del repositorio se llaman `Semana01` a `Semana13`, pero el aula virtual numeraba algunos libros de forma distinta (por ejemplo, el PDF `Semana09` se titula "S10. Niveles superiores de Testing"). En esta base se usa siempre el **número del archivo** (`IFTS S9` = `Semana09.pdf`).

---

## 2. Convenciones

### 2.1 Marcas

| Marca | Significado |
|---|---|
| 📌 **Ampliación** | Contenido agregado para completar lo que las fuentes no cubren o cubren de forma breve, en general siguiendo el CTFL |
| 🔄 **Actualización** | Algo del material quedó obsoleto o no coincide con el CTFL vigente. Se indica qué decía, qué cambió y la fuente |
| ⚠️ **Fuera del CTFL** | Contenido valioso que no se evalúa en el examen CTFL |
| 📚 | Fuente de la sección |

Todo el texto **sin marca** proviene de las cursadas (reorganizado, fusionado y redactado con fidelidad, sin resumir).

### 2.2 Terminología

Se usa el término del **programa CTFL en español** y, entre paréntesis, el nombre habitual en la industria y el término en inglés. Ejemplo: *prueba de componente (prueba unitaria; component testing)*. Ver [01-glosario.md](01-glosario.md).

### 2.3 Código

- La versión **principal** de cada ejemplo está en **JavaScript** (Jest, selenium-webdriver para Node.js, Cypress, Playwright).
- El código **original** de las cursadas (C#, NUnit, NSubstitute, Python o pseudocódigo) se conserva en un bloque desplegable **"Ver versión original del material"** debajo de cada ejemplo.

### 2.4 Ejercicios

Cada ejercicio conserva el **enunciado técnico** (sin narrativa ni fechas de entrega) y agrega una **resolución modelo**. Las "Preguntas para reflexionar" de las clases incluyen **respuestas sugeridas**.

### 2.5 Estructura de cada archivo

1. Encabezado con capítulo CTFL y fuentes.
2. Objetivos de aprendizaje (de las cursadas y del CTFL).
3. Desarrollo por temas, fusionando ambas fuentes.
4. Preguntas para reflexionar y ejercicios con resolución.
5. Resumen.
6. Lista de fuentes.

---

## 3. Mapa de archivos

| # | Archivo | Tema | Capítulo CTFL | Fuentes principales | Estado |
|---|---|---|---|---|---|
| 00 | [00-indice-y-guia.md](00-indice-y-guia.md) | Este índice | — | — | ✅ |
| 01 | [01-glosario.md](01-glosario.md) | Glosario ES / industria / EN | Todos | Todas | ✅ |
| 02 | [02-fundamentos-calidad-y-testing.md](02-fundamentos-calidad-y-testing.md) | Calidad, QA/QC, error/defecto/fallo, V&V, principios (ISTQB y Myers), proceso de prueba, rol del probador | 1 | TT C1, C2 · IFTS S1 | ✅ |
| 03 | [03-testing-en-el-ciclo-de-vida.md](03-testing-en-el-ciclo-de-vida.md) | SDLC, cascada, V, ágil/Scrum, DevOps, *shift-left*, ambientes, build/deploy/release | 2.1 | TT C2, C8 · IFTS S1 | ✅ |
| 04 | [04-niveles-y-tipos-de-prueba.md](04-niveles-y-tipos-de-prueba.md) | Niveles, integración, sistema, aceptación, funcional/no funcional, caja negra/blanca/gris, pirámide, confirmación y regresión, mantenimiento | 2.2, 2.3 | TT C5 · IFTS S1, S9 | ✅ |
| 05 | [05-pruebas-estaticas.md](05-pruebas-estaticas.md) | Revisiones, inspecciones, *walkthroughs*, pruebas de escritorio, checklist de errores, análisis estático | 3 | IFTS S5 | ✅ |
| 06 | [06-requisitos-e-historias-de-usuario.md](06-requisitos-e-historias-de-usuario.md) | Historias de usuario, INVEST, criterios de aceptación, Gherkin | 4.5 | TT C3 · IFTS S2 | ✅ |
| 07 | [07-tecnicas-caja-negra.md](07-tecnicas-caja-negra.md) | Partición de equivalencia, valores frontera, tablas de decisión, transición de estados, grafos causa-efecto | 4.2 | TT C6, C7 · IFTS S2 | ✅ |
| 08 | [08-tecnicas-caja-blanca.md](08-tecnicas-caja-blanca.md) | Diagramas de flujo, complejidad ciclomática, cobertura de sentencia, rama, condición | 4.3 | IFTS S3 | ✅ |
| 09 | [09-tecnicas-basadas-en-experiencia.md](09-tecnicas-basadas-en-experiencia.md) | Predicción de errores, prueba exploratoria, listas de comprobación | 4.4 | IFTS S2 | ✅ |
| 10 | [10-casos-de-prueba.md](10-casos-de-prueba.md) | Estructura de casos, de la historia al caso, juegos de prueba | 4 | TT C4 | ✅ |
| 11 | [11-gestion-de-pruebas.md](11-gestion-de-pruebas.md) | Plan, criterios de entrada/salida, DoR/DoD, estimación, riesgo, cobertura, métricas, informes | 5 | TT C8, C11, C12 | ✅ |
| 12 | [12-gestion-de-defectos.md](12-gestion-de-defectos.md) | Ciclo de vida del defecto, reporte, severidad y prioridad, *Bug Advocacy* | 5.5 | TT C9 · IFTS S3, S4 | ✅ |
| 13 | [13-jira-y-zephyr.md](13-jira-y-zephyr.md) | Jira, Zephyr, gestión de pruebas en herramientas | 6 | TT C10 | ✅ |
| 14 | [14-testing-mobile-y-responsive.md](14-testing-mobile-y-responsive.md) | Mobile, responsividad, DevTools | ⚠️ | TT C13 | ✅ |
| 15 | [15-testing-de-apis.md](15-testing-de-apis.md) | APIs, REST, JSON, Postman | ⚠️ | TT C14, C15 | ✅ |
| 16 | [16-fundamentos-automatizacion.md](16-fundamentos-automatizacion.md) | Beneficios y riesgos, cuándo automatizar, frameworks | 6.2 | IFTS S6, S10 · TT C16 | ✅ |
| 17 | [17-pruebas-unitarias-y-dobles.md](17-pruebas-unitarias-y-dobles.md) | Pruebas unitarias con Jest (NUnit original), *stubs*, *mocks*, refactorización | ⚠️ | IFTS S6, S7 | ✅ |
| 18 | [18-tdd-atdd-bdd.md](18-tdd-atdd-bdd.md) | TDD, ATDD, BDD, STDD, NDD | 2.1.3 | IFTS S8 · TT C3 | ✅ |
| 19 | [19-selenium-webdriver.md](19-selenium-webdriver.md) | Selenium WebDriver con JavaScript (C# original) | ⚠️ | IFTS S10, S11, S12 | ✅ |
| 20 | [20-cypress.md](20-cypress.md) | Cypress | ⚠️ | IFTS S13 | ✅ |
| 20b | [20b-comparativa-selenium-cypress-playwright.md](20b-comparativa-selenium-cypress-playwright.md) | Comparativa y ejemplo mínimo de Playwright | ⚠️ | Ampliación | ✅ |
| 21 | [21-carrera-y-certificacion.md](21-carrera-y-certificacion.md) | Rutas de carrera, ISTQB, portafolio, guía del examen CTFL | — | TT C16 | ✅ |
| 99 | [99-matriz-trazabilidad.md](99-matriz-trazabilidad.md) | Dónde quedó cada sección de cada fuente y cobertura de objetivos | — | Todas | ✅ |

✅ publicado · 🟡 en crecimiento · ⏳ pendiente

---

## 4. Recorridos sugeridos

- **Preparar el CTFL:** 02 → 03 → 04 → 05 → 06 → 07 → 08 → 09 → 10 → 11 → 12 → 13 → 16 → 21 (guía del examen).
- **QA manual para el trabajo:** 02 → 03 → 06 → 10 → 07 → 12 → 13 → 11 → 14 → 15.
- **Automatización:** 04 (§5 pirámide) → 16 → 17 → 18 → 19 → 20 → 20b.

---

## 5. Instrucciones sugeridas para el Proyecto de Claude

Podés pegar este texto en las instrucciones personalizadas del Proyecto:

```text
Sos un tutor experto en QA y calidad de software, alineado con el ISTQB CTFL v4.0.1.
Respondé en español rioplatense.
Usá como fuente principal los archivos de la base de conocimiento del proyecto. Cuando cites
un concepto, indicá el archivo y la sección (por ejemplo: "ver 04-niveles-y-tipos-de-prueba.md §6.2").
Usá la terminología del programa CTFL en español y, entre paréntesis, el término de la industria
y el inglés.
Distinguí entre lo que pide el examen CTFL y lo que es práctica de la industria (marcado ⚠️ en la base).
Si una pregunta es sobre herramientas (Selenium, Cypress, Playwright, Jest, Postman, Jira),
recordá que las versiones cambian y sugerí verificar en la documentación oficial.
Cuando te pida practicar, generá preguntas tipo examen CTFL (opción múltiple, una correcta)
indicando el objetivo de aprendizaje (FL-x.y.z) y el nivel K.
```

---

## 6. Política de actualización

- Cada 🔄 indica la fecha de referencia de la verificación (**noviembre de 2026**).
- Si el ISTQB publica una versión nueva del CTFL, revisar primero los archivos 02 a 13 y el glosario.
- Las versiones de herramientas (Selenium, Cypress, Jest, Playwright, Node.js) se citan como "vigentes a noviembre de 2026"; conviene verificarlas antes de instalar.

---

## 7. Documentos y recursos mencionados en las cursadas

Algunos PDF remiten a archivos, videos o plantillas que se publicaban aparte en el campus. Los que aportó la cátedra están en las carpetas `ifts-29/anexos/` y `talento-tech/anexos/` del repositorio y se **incorporaron** a la base (con sus errores corregidos y señalados con 🔄). Los que no están disponibles se reemplazaron con ejemplos propios, indicados en cada archivo.

| Fuente | Recurso mencionado | Dónde está en esta base | Estado |
|---|---|---|---|
| IFTS S2 | Caso completo de la empresa potabilizadora de agua | [06](06-requisitos-e-historias-de-usuario.md) §2.2 | ✅ anexo incorporado |
| IFTS S2 | "Ejemplos de metodología de equivalencias" (agua y DIMENSION) | [07](07-tecnicas-caja-negra.md) §2.6 y §2.7 | ✅ anexo incorporado y corregido |
| IFTS S2 | "Ejemplos de metodología de análisis de valores límite" (MTEST y agua) | [07](07-tecnicas-caja-negra.md) §3.6 y §3.7 | ✅ anexo incorporado y corregido |
| IFTS S3 | "Ejemplos de caja blanca" | [08](08-tecnicas-caja-blanca.md) §5.7 y §8.5 | ✅ anexo incorporado, verificado con código y corregido |
| IFTS S4 | Video "MPS - Acerca de las propuestas del Doctor Cem Kaner" | [12](12-gestion-de-defectos.md) §6 | ✂️ no disponible: contenido propio |
| IFTS S5 | Trabajo práctico 1 (login y catálogo de películas) | [07](07-tecnicas-caja-negra.md) §11 y `ejemplos/tp1-login-peliculas/` | ✅ resolución incorporada, corregida y llevada a JavaScript |
| IFTS S6–S7 | "Código de LogAnalyzer" | [17](17-pruebas-unitarias-y-dobles.md) §4.9 | ✅ anexo incorporado y actualizado |
| IFTS S7 | "Tipos de refactories que rompen dependencias" | [17](17-pruebas-unitarias-y-dobles.md) §5.4 | ✅ anexo incorporado y corregido |
| IFTS S7 | "Utilizando mocks y stubs juntos" | [17](17-pruebas-unitarias-y-dobles.md) §7.6 | ✅ anexo incorporado y corregido |
| IFTS | Trabajo práctico 2 (gestión de productos con pruebas unitarias) | [17](17-pruebas-unitarias-y-dobles.md) §12 y `ejemplos/tp2-gestion-productos/` | ✅ resolución revisada y rehecha en HTML, CSS y JavaScript |
| IFTS S8 | Caso de estudio del "TP1" del encuadre | Ejercicio propio en [18](18-tdd-atdd-bdd.md) §10 | ✂️ no disponible: ejercicio propio |
| IFTS S12 | Caso de estudio del "TP2" del encuadre | Ejercicio propio en [19](19-selenium-webdriver.md) §12 | ✂️ no disponible: ejercicio propio |
| IFTS S13 | Video de YouTube "Avoid while loop in Cypress" | [20](20-cypress.md) §5.12 | ✂️ no disponible: contenido propio |
| TT C8 | Pre-entrega 1: consigna, plantilla, un trabajo real y su devolución | [11](11-gestion-de-pruebas.md) §9 | ✅ incorporado (anonimizado y corregido) |
| TT C10 | Plantilla "Módulo de registro - Jira" (CSV) | [13](13-jira-y-zephyr.md) §3 y ficha de TL-01 en [06](06-requisitos-e-historias-de-usuario.md) §12.1 | ✅ incorporada; el video tutorial no está disponible |
| TT C15–C16 | Consigna y plantilla del proyecto final | [15](15-testing-de-apis.md) §13 | ✅ incorporadas |

> **La numeración de los TP.** Los encuadres semanales de IFTS (S8 y S12) mencionan casos de estudio para un "TP1" y un "TP2" que no coinciden con los trabajos prácticos aportados (el TP1 de la Semana 5 y la práctica formativa 2, de pruebas unitarias). La numeración cambió entre cursadas; por eso los ejercicios de 18 §10 y 19 §12 se mantienen como ampliaciones.

### Proyectos ejecutables (`ejemplos/`)

| Carpeta | Qué contiene | Cómo se usa |
|---|---|---|
| `ejemplos/tp1-login-peliculas/` | TP1 en JavaScript (consola): login con 3 intentos y catálogo por categorías; 42 pruebas | `npm install`, `npm test` y `npm start` |
| `ejemplos/tp2-gestion-productos/` | TP2 como página web (HTML, CSS y JavaScript): alta, búsqueda y precio con impuestos; 24 pruebas | Abrir `index.html` con doble clic; `npm install` y `npm test` para las pruebas |
