# Índice y guía de uso de la base de conocimiento

Base de conocimiento de **QA manual, calidad de software y automatización de pruebas**, construida a partir de dos cursadas y alineada con el programa **ISTQB Certified Tester Foundation Level (CTFL) v4.0.1**.

---

## 1. Fuentes

| Fuente | Contenido | Identificador en los archivos |
|---|---|---|
| **Talento Tech (CABA)** — Curso de Testing / QA | 16 clases: calidad, SDLC, historias de usuario, casos de prueba, técnicas de caja negra, entornos, defectos, Jira y Zephyr, cobertura y riesgo, métricas, mobile, APIs y Postman, carrera | `TT C1` … `TT C16` |
| **IFTS N.° 29 (CABA)** — Metodología de Pruebas de Sistemas, Tecnicatura en Desarrollo de Software | 13 semanas: principios, caja negra y blanca, reporte de errores y *Bug Advocacy*, pruebas estáticas, pruebas unitarias, *stubs* y *mocks*, TDD/BDD, niveles superiores, Selenium WebDriver, Cypress | `IFTS S1` … `IFTS S13` |
| **ISTQB CTFL v4.0** (programa en español, SSTQB/HASTQB) y **v4.0.1** (errata vigente en inglés, septiembre 2024) | Marco de referencia para terminología, alcance y objetivos de aprendizaje | `CTFL x.y` / `FL-x.y.z` |
| Documentación oficial de herramientas y normas | Selenium, Cypress, Jest, Playwright, Postman, Jira/Zephyr, ISO/IEC 25010, Guía de Scrum, WCAG | Enlace en cada actualización |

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

Se usa el término del **programa CTFL en español** y, entre paréntesis, el nombre habitual en la industria y el término en inglés. Ejemplo: *prueba de componente (prueba unitaria; component testing)*. Ver [Glosario](01-glosario.md).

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

## 3. Recorridos sugeridos

### Preparar el CTFL

- [Fundamentos: calidad, prueba y el rol del probador](02-fundamentos-calidad-y-testing.md)
- [La prueba en el ciclo de vida del desarrollo de software](03-testing-en-el-ciclo-de-vida.md)
- [Niveles y tipos de prueba](04-niveles-y-tipos-de-prueba.md)
- [Pruebas estáticas: revisiones, inspecciones y análisis estático](05-pruebas-estaticas.md)
- [Requisitos, historias de usuario y criterios de aceptación](06-requisitos-e-historias-de-usuario.md)
- [Técnicas de prueba de caja negra](07-tecnicas-caja-negra.md)
- [Técnicas de prueba de caja blanca](08-tecnicas-caja-blanca.md)
- [Técnicas de prueba basadas en la experiencia](09-tecnicas-basadas-en-experiencia.md)
- [Diseño y documentación de casos de prueba](10-casos-de-prueba.md)
- [Gestión de las actividades de prueba](11-gestion-de-pruebas.md)
- [Gestión de defectos, reportes y *Bug Advocacy*](12-gestion-de-defectos.md)
- [Herramientas de gestión: Jira y Zephyr](13-jira-y-zephyr.md)
- [Fundamentos de la automatización de pruebas](16-fundamentos-automatizacion.md)
- [Carrera en QA y certificación ISTQB](21-carrera-y-certificacion.md) (guía del examen)

### QA manual para el trabajo

- [Fundamentos: calidad, prueba y el rol del probador](02-fundamentos-calidad-y-testing.md)
- [La prueba en el ciclo de vida del desarrollo de software](03-testing-en-el-ciclo-de-vida.md)
- [Requisitos, historias de usuario y criterios de aceptación](06-requisitos-e-historias-de-usuario.md)
- [Diseño y documentación de casos de prueba](10-casos-de-prueba.md)
- [Técnicas de prueba de caja negra](07-tecnicas-caja-negra.md)
- [Gestión de defectos, reportes y *Bug Advocacy*](12-gestion-de-defectos.md)
- [Herramientas de gestión: Jira y Zephyr](13-jira-y-zephyr.md)
- [Gestión de las actividades de prueba](11-gestion-de-pruebas.md)
- [Testing mobile y responsividad](14-testing-mobile-y-responsive.md)
- [Testing de APIs y Postman](15-testing-de-apis.md)

### Automatización

- [Niveles y tipos de prueba](04-niveles-y-tipos-de-prueba.md) (sección 5: pirámide)
- [Fundamentos de la automatización de pruebas](16-fundamentos-automatizacion.md)
- [Pruebas unitarias, frameworks y dobles de prueba](17-pruebas-unitarias-y-dobles.md)
- [Desarrollo guiado por pruebas: TDD, ATDD, BDD, STDD y NDD](18-tdd-atdd-bdd.md)
- [Selenium WebDriver](19-selenium-webdriver.md)
- [Cypress](20-cypress.md)
- [Comparativa: Selenium, Cypress y Playwright](20b-comparativa-selenium-cypress-playwright.md)


---

## 4. Política de actualización

- Cada 🔄 indica la fecha de referencia de la verificación (**noviembre de 2026**).
- Si el ISTQB publica una versión nueva del CTFL, revisar primero las páginas de Fundamentos, Diseño de pruebas y Gestión, y el glosario.
- Las versiones de herramientas (Selenium, Cypress, Jest, Playwright, Node.js) se citan como "vigentes a noviembre de 2026"; conviene verificarlas antes de instalar.

