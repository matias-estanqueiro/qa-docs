# Carrera en QA y certificación ISTQB

> **Capítulo CTFL:** — (orientación profesional). Incluye una **guía de estudio para el examen CTFL v4.0** que remite a cada archivo de esta base.
> **Fuentes:** Talento Tech Clase 16 ("Tu carrera como profesional de QA", completa) · [ISTQB — CTFL v4.0](https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0) · [ISTQB — Exam Structure and Rules Tables v1.18 (mayo de 2026)](https://istqb.org/wp-content/uploads/2026/05/ISTQB_Exam-Structure-and-Rules-Tables_v1.18.pdf)
> **Convenciones:** ver [Índice y guía](00-indice-y-guia.md). 📌 = ampliación · 🔄 = actualización · ⚠️ = fuera del CTFL

---

## Objetivos de aprendizaje de esta unidad

**De las cursadas** *(TT C16)*

- Reconocer las competencias desarrolladas durante el trayecto y su valor para el trabajo profesional en QA.
- Identificar las rutas de carrera de QA manual, automatización y liderazgo para orientar un plan de desarrollo propio.
- Comprender el aporte de la certificación ISTQB y de la automatización dentro de una carrera de calidad de software.
- Construir un portafolio y una marca personal que comuniquen habilidades, evidencias y objetivos profesionales.

---

## 1. El profesional que sos hoy

Al terminar el trayecto, ya no sos la misma persona que empezó: sos un **analista de calidad (QA) en formación**, con habilidades **prácticas, sólidas y demostrables**. El cierre de la cursada no es el final, sino el principio de la primera misión real: **lanzar la carrera al mercado**, en un panorama con muchas oportunidades para quien tiene la preparación adecuada, potenciado por el **trabajo remoto**.

**Las competencias desarrolladas** (con su lugar en esta base):

| Competencia | Qué significa | Dónde repasarla |
|---|---|---|
| **Pensamiento crítico** | Cuestionar el "camino feliz" y buscar los puntos débiles de un sistema | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 13 · [Basadas en la experiencia](09-tecnicas-basadas-en-experiencia.md) |
| **Análisis de requisitos** | Extraer criterios de aceptación para entender qué valor se le da al negocio | [Requisitos e historias](06-requisitos-e-historias-de-usuario.md) |
| **Diseño de pruebas con estrategia** | Usar técnicas del ISTQB (particiones, valores frontera, tablas de decisión) para no probar a ciegas | [Caja negra](07-tecnicas-caja-negra.md) · [Casos de prueba](10-casos-de-prueba.md) |
| **Gestión de defectos** | Reportar bugs de forma impecable en Jira, diferenciando severidad y prioridad | [Gestión de defectos](12-gestion-de-defectos.md) · [Jira y Zephyr](13-jira-y-zephyr.md) |
| **Prueba de APIs** | Ir "detrás de la pantalla" y verificar la lógica con Postman | [APIs y Postman](15-testing-de-apis.md) |
| **Comunicación con datos** | Calcular métricas y presentar un informe de calidad profesional | [Gestión de pruebas](11-gestion-de-pruebas.md), sección 4 |

No son teorías de un libro: son exactamente las competencias prácticas que las empresas piden hoy en las búsquedas laborales.

📚 *TT C16*

---

## 2. Las tres rutas del QA

La carrera en QA no es una línea recta: es una **autopista que se divide** en varias direcciones.

| | **Ruta 1: Especialista funcional / QA manual** | **Ruta 2: QA de automatización (SDET)** | **Ruta 3: Líder de QA (QA Lead / Manager)** |
|---|---|---|---|
| **Apodo** | El maestro del **"qué"** | El **ingeniero de la eficiencia** | El **director de orquesta** |
| **En qué consiste** | Profundizar las habilidades aprendidas hasta ser **experto en el negocio** del cliente: quien entiende la lógica más compleja y **defiende la experiencia del usuario** | Un probador que **aprende a programar** y escribe código para crear pruebas automáticas: "enseñarle a un robot" a ejecutar las pruebas repetitivas | Ya no hace los clics: **gestiona personas**, arma **procesos** y define la **estrategia de calidad** de la empresa |
| **Próximos pasos** | Especializarse en un **rubro** (fintech, comercio electrónico, salud); aprender pruebas de **usabilidad y accesibilidad** | Aprender un **lenguaje** (Python o JavaScript) y herramientas como **Cypress o Selenium**. Es uno de los perfiles **más buscados y mejor pagos** | Desarrollar **habilidades blandas** (comunicación, negociación), aprender **gestión de proyectos** y ser **mentor** de probadores *junior* |

📚 *TT C16*

> 📌 **Ampliación — otras especializaciones y el mercado en 2026:**
> - **Rendimiento** (*performance*): carga, estrés, escalabilidad (JMeter, k6, Gatling). Certificación: ISTQB CT-PT.
> - **Seguridad**: pruebas de seguridad de aplicaciones (OWASP, ZAP, Burp Suite). Certificación: ISTQB CT-SEC.
> - **Accesibilidad**: WCAG 2.2, lectores de pantalla; cada vez más exigida por normas (por ejemplo, la Ley Europea de Accesibilidad, aplicable desde junio de 2025). El ISTQB tiene programas especialistas de **usabilidad** (CT-UT) y de **accesibilidad**.
> - **Móvil**: Appium, granjas de dispositivos ([Mobile y responsive](14-testing-mobile-y-responsive.md)). Certificación: ISTQB CT-MAT.
> - **Datos e IA**: probar sistemas con inteligencia artificial y **usar IA para probar** (generación de casos, análisis de fallos, agentes que ejecutan pruebas). Certificaciones: ISTQB **CT-AI** y **CT-GenAI** (*Testing with Generative AI*).
> - **Calidad en DevOps**: *pipelines*, observabilidad, pruebas en producción.
>
> Las rutas **no son excluyentes**: muchos perfiles combinan conocimiento de negocio (ruta 1) con automatización (ruta 2), y el liderazgo (ruta 3) suele llegar después de años en una de las otras dos. En el mercado actual, incluso los puestos de QA manual valoran **nociones de automatización, API y SQL**, y el uso **crítico** de herramientas de IA: la IA puede proponer casos de prueba, pero **el criterio para decidir qué probar y evaluar si el resultado es correcto sigue siendo humano** (principio de la falacia de la ausencia de defectos, [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 10).

---

## 3. La certificación ISTQB

### 3.1 Qué es y por qué importa

El **ISTQB** (*International Software Testing Qualifications Board*) es la organización mundial que define los **estándares de la profesión** y ofrece la certificación en pruebas de software **más reconocida del mundo**. El primer escalón es el ***Certified Tester Foundation Level*** (**CTFL**, Probador Certificado de Nivel Básico).

**¿Por qué importa?** Todo el contenido teórico de las cursadas está alineado con el programa oficial del ISTQB (y esta base de conocimiento está organizada según el **CTFL v4.0**). Aprobar el examen es el **sello internacional** que demuestra que se dominan los fundamentos. Para el **primer trabajo**, sin experiencia previa en una empresa de tecnología, la certificación en el CV es un **diferenciador muy fuerte**: le muestra al reclutador **seriedad, iniciativa y credibilidad**, ya sea en Buenos Aires, Madrid o Nueva York.

📚 *TT C16*

> ⚠️ **Matiz honesto:** la certificación **no reemplaza la práctica**. Muchos reclutadores la valoran como filtro inicial, pero en las entrevistas técnicas se pide **demostrar**: diseñar casos para un formulario, redactar un reporte de bug, explicar severidad vs. prioridad. La combinación ganadora es **certificación + portafolio** (sección 5).

### 3.2 El examen CTFL v4.0 en datos

| Dato | Valor |
|---|---|
| **Programa vigente** | CTFL **v4.0** (publicado en 2023; corrección **v4.0.1** en 2024). Sigue siendo el vigente a noviembre de 2026 |
| **Preguntas** | **40**, de opción múltiple (una correcta; algunas piden elegir dos) |
| **Puntaje para aprobar** | **26 de 40** (65 %). No se restan puntos por respuestas incorrectas: **no dejes preguntas en blanco** |
| **Duración** | **60 minutos**; **75 minutos** (+25 %) si se rinde en un idioma que no es el materno |
| **Requisitos previos** | Ninguno |
| **Vencimiento** | El CTFL **no vence** |
| **Idiomas** | Entre otros, **español** e inglés |
| **Modalidad** | En centros de examen o **en línea con supervisión remota** |

Fuente: [ISTQB Exam Structure and Rules Tables v1.18](https://istqb.org/wp-content/uploads/2026/05/ISTQB_Exam-Structure-and-Rules-Tables_v1.18.pdf).

**Distribución de las 40 preguntas por capítulo** (según la estructura del examen v4.0):

| Capítulo del programa | Preguntas | Archivos de esta base |
|---|---|---|
| 1. Fundamentos de la prueba | 8 | [Fundamentos](02-fundamentos-calidad-y-testing.md) |
| 2. La prueba a lo largo del ciclo de vida del desarrollo de software | 6 | [Ciclo de vida](03-testing-en-el-ciclo-de-vida.md), [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), [TDD, ATDD y BDD](18-tdd-atdd-bdd.md) |
| 3. Prueba estática | 4 | [Pruebas estáticas](05-pruebas-estaticas.md) |
| 4. Análisis y diseño de la prueba | **11** | [Requisitos e historias](06-requisitos-e-historias-de-usuario.md), [Caja negra](07-tecnicas-caja-negra.md), [Caja blanca](08-tecnicas-caja-blanca.md), [Basadas en la experiencia](09-tecnicas-basadas-en-experiencia.md) |
| 5. Gestión de las actividades de prueba | 9 | [Casos de prueba](10-casos-de-prueba.md), [Gestión de pruebas](11-gestion-de-pruebas.md), [Gestión de defectos](12-gestion-de-defectos.md) |
| 6. Herramientas de prueba | 2 | [Jira y Zephyr](13-jira-y-zephyr.md), sección 7, [Fundamentos de automatización](16-fundamentos-automatizacion.md) |

**Por nivel cognitivo (K):** las preguntas K1 (**recordar**) son las más simples; las K2 (**entender**) piden explicar, comparar o clasificar, y son la mayoría; las K3 (**aplicar**) son **ejercicios**: calcular particiones y fronteras, armar una tabla de decisión, recorrer un diagrama de transición de estados, calcular la cobertura de sentencias o ramas, priorizar casos, clasificar un riesgo, redactar o evaluar un informe de defecto. Los objetivos de cada archivo de esta base indican el **nivel K** de cada tema.

### 3.3 Cómo y dónde rendir desde Argentina

- El ISTQB funciona a través de **comités nacionales o regionales** (*member boards*) y **proveedores de examen** acreditados. Para Hispanoamérica existe el **HASTQB** (*Hispanic America Software Testing Qualifications Board*); en España, el **SSTQB**, que mantiene la traducción oficial del programa y el glosario al español.
- Los exámenes en línea con supervisión remota se compran a **proveedores de examen internacionales** acreditados por el ISTQB (por ejemplo, **iSQI** o **Brightest**, a través de Pearson VUE), que ofrecen el CTFL **en español**.
- El precio **varía según el proveedor y el país** (en Estados Unidos, por ejemplo, ronda los 229 USD): conviene comparar y revisar si hay **paquetes con reintento**.

> Los proveedores y precios cambian: verificá siempre en el sitio oficial del ISTQB ([istqb.org](https://istqb.org)) y en el del proveedor antes de pagar.

### 3.4 El camino de certificaciones del ISTQB

```mermaid
flowchart TB
  CTFL["<b>CTFL</b><br/>Foundation Level<br/>(el punto de partida)"]
  CTFL --> CORE["<b>Core — Advanced Level</b><br/>CTAL-TA (Test Analyst)<br/>CTAL-TTA (Technical Test Analyst)<br/>CTAL-TM (Test Management)"]
  CTFL --> SPEC["<b>Specialist</b><br/>CT-TAE (Automation Engineering)<br/>CT-PT (Performance) · CT-SEC (Security)<br/>CT-MAT (Mobile) · CT-AcT (Acceptance)<br/>CT-AI · CT-GenAI · y otros"]
  CTFL --> AGILE["<b>Agile</b><br/>CTAL-ATT (Agile Technical Tester)<br/>CT-ATLaS (Agile Test Leadership at Scale)"]
  CORE --> EXP["<b>Expert Level</b>"]
```

> 🔄 **Sobre el CTFL Agile Tester (CTFL-AT):** con el CTFL v4.0, los contenidos ágiles se **integraron** al nivel básico, y el ISTQB anunció el **retiro** del CTFL-AT (según los proveedores, los últimos exámenes en inglés serían hasta mayo de 2027). Para un perfil nuevo, el CTFL v4.0 ya cubre los fundamentos ágiles.

**Recomendación según la ruta:** especialista funcional → CTAL-TA; automatización → CT-TAE (y luego CTAL-TTA); liderazgo → CTAL-TM.

### 3.5 Guía de estudio para el CTFL con esta base

> 📌 **Plan sugerido de 6 semanas** (unas 6 a 8 horas por semana):

| Semana | Estudiar | Practicar |
|---|---|---|
| 1 | Capítulo 1: [Fundamentos](02-fundamentos-calidad-y-testing.md) completo (los 7 principios, error/defecto/fallo, proceso de prueba, roles) + [Glosario](01-glosario.md) | Preguntas de reflexión de [Fundamentos](02-fundamentos-calidad-y-testing.md) |
| 2 | Capítulos 2 y 3: [Ciclo de vida](03-testing-en-el-ciclo-de-vida.md), [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), [Pruebas estáticas](05-pruebas-estaticas.md) | Ejercicios de [Niveles y tipos](04-niveles-y-tipos-de-prueba.md) y [Pruebas estáticas](05-pruebas-estaticas.md) |
| 3 | Capítulo 4 (parte 1): [Caja negra](07-tecnicas-caja-negra.md) — particiones, valores frontera (2 y 3 valores), tablas de decisión, transición de estados | **Todos** los ejercicios de [Caja negra](07-tecnicas-caja-negra.md), cronometrando |
| 4 | Capítulo 4 (parte 2): [Caja blanca](08-tecnicas-caja-blanca.md), [Basadas en la experiencia](09-tecnicas-basadas-en-experiencia.md), [Requisitos e historias](06-requisitos-e-historias-de-usuario.md) (colaboración, ATDD) | Cálculo de coberturas; derivar casos de AC |
| 5 | Capítulos 5 y 6: [Gestión de pruebas](11-gestion-de-pruebas.md), [Gestión de defectos](12-gestion-de-defectos.md), [Fundamentos de automatización](16-fundamentos-automatizacion.md), secciones 2 a 3, [Jira y Zephyr](13-jira-y-zephyr.md), sección 7 | Estimación de tres puntos, priorización por riesgo, informe de defecto |
| 6 | Repaso con el glosario y los **exámenes de muestra oficiales** | Exámenes A, B, C y D del ISTQB, en 60 minutos cada uno; revisar **cada** error contra el programa |

**Consejos para el examen:**

1. **Estudiá con el programa oficial** (gratuito en istqb.org y en español en el sitio del SSTQB/HASTQB) y el **Glosario ISTQB**: las preguntas usan **sus** términos y definiciones exactas, que a veces difieren del uso cotidiano de la industria. Esta base nombra cada concepto con el término del programa primero por esa razón.
2. Los **exámenes de muestra oficiales** (Sample Exams A–D, con respuestas justificadas) son la mejor práctica: reflejan la dificultad real.
3. Leé **cada palabra** del enunciado: "**no**", "**más** probable", "**mejor**", "**principal**" cambian la respuesta. Cuando dos opciones parecen correctas, elegí la que coincide con el **programa**, no con tu experiencia en un proyecto.
4. En las K3, **hacé el ejercicio en papel** (dibujá las particiones, la tabla o el diagrama): no lo resuelvas de memoria.
5. Administrá el tiempo: ~1,5 minutos por pregunta; marcá las dudosas y volvé al final. **Respondé todas.**
6. Trampas frecuentes: confundir **error, defecto y fallo**; **verificación** vs. **validación**; **severidad** vs. **prioridad**; **prueba de confirmación** vs. **de regresión**; **riesgo de producto** vs. **de proyecto**; los valores frontera con **2 o 3 valores**; creer que el 100 % de cobertura de sentencias garantiza el 100 % de decisión (es al revés).

---

## 4. La automatización en la carrera

La automatización **no reemplaza** al probador manual: lo potencia, como la procesadora al chef. El desarrollo completo (qué automatizar, beneficios y riesgos, *frameworks*) está en [Fundamentos de automatización](16-fundamentos-automatizacion.md).

**El siguiente salto técnico.** Si te interesa combinar pruebas con programación, el camino natural después de QA manual es avanzar hacia **automation testing**. La ruta sugerida por Talento Tech:

```text
Python → Git/GitHub → Pytest → Selenium → Automatización de APIs → BDD → CI/CD
```

No se trata solo de aprender Selenium o escribir *scripts*: un automatizador primero necesita entender **qué** probar, **por qué** y **cuándo** vale la pena automatizarlo. **Todo lo aprendido en QA manual sigue siendo la base.**

📚 *TT C16*

> 📌 **La misma ruta en JavaScript** (el lenguaje elegido en esta base): **JavaScript moderno** (funciones, promesas, `async/await`) → **Git/GitHub** → **Jest** ([Pruebas unitarias](17-pruebas-unitarias-y-dobles.md)) → **Cypress o Playwright** ([Cypress](20-cypress.md), [Comparativa de herramientas](20b-comparativa-selenium-cypress-playwright.md)) o **Selenium** ([Selenium WebDriver](19-selenium-webdriver.md)) → **API** con Jest/Postman ([APIs y Postman](15-testing-de-apis.md)) → **BDD con Cucumber.js** ([TDD, ATDD y BDD](18-tdd-atdd-bdd.md)) → **CI/CD con GitHub Actions** ([Fundamentos de automatización](16-fundamentos-automatizacion.md), sección 9). Python y JavaScript son igual de válidos; conviene elegir según **las ofertas de tu zona** y el lenguaje que use el equipo de desarrollo donde querés trabajar. Sumá **SQL** básico en cualquier ruta: casi todos los puestos de QA lo piden para verificar datos.

---

## 5. Portafolio y marca personal

### 5.1 Romper la paradoja de la experiencia

"Necesito experiencia para conseguir trabajo, pero necesito un trabajo para tener experiencia." La solución moderna es un **portafolio profesional**.

**Construir el portafolio:**

- Crear una cuenta gratuita en **GitHub** (la "red social de los desarrolladores"), aunque no seas programador.
- Subir los **documentos de casos de prueba** diseñados en el curso, **capturas de los tickets** de bug en Jira y los **archivos exportados** de las colecciones de Postman.
- Elegir una **aplicación conocida** que te guste (por ejemplo, Spotify o Mercado Libre), hacerle una **"auditoría de calidad"** por tu cuenta y subir el reporte. Demuestra **pasión y proactividad**.

**Qué incluir** (lo hecho en el curso ya es evidencia concreta): casos de prueba, reportes de bugs, evidencias de ejecución, pruebas de APIs, informes de cierre y el **Proyecto Integrador Final** ([APIs y Postman](15-testing-de-apis.md), sección 13). El objetivo es poder mostrarle a un reclutador: **"Esto es lo que sé hacer como QA"**.

📚 *TT C16*

> 📌 **Cómo organizar el repositorio del portafolio:**
>
> ```text
> qa-portfolio/
> ├── README.md                    ← quién sos, qué sabés, índice con enlaces (lo primero que se lee)
> ├── 01-analisis-de-requisitos/   ← HU con preguntas al PO y criterios refinados
> ├── 02-diseno-de-casos/          ← EP/BVA/tabla de decisión → casos (PDF o Markdown)
> ├── 03-reportes-de-bugs/         ← 3–5 reportes ejemplares con capturas
> ├── 04-api-postman/              ← colección exportada + entorno + capturas de la ejecución
> ├── 05-informe-de-cierre/        ← métricas y veredicto Go/No-Go
> ├── 06-auditoria-<app>/          ← la auditoría de calidad propia
> └── 07-automatizacion/           ← (cuando llegue) un proyecto pequeño con Cypress o Playwright y CI
> ```
>
> Buenas prácticas: **README claro** con capturas; **nada de datos reales** ni de información confidencial de empresas; reportes de bugs **respetuosos** (sobre una app pública, el foco es mostrar tu método, no "escrachar" a la empresa); y, si encontrás una **vulnerabilidad de seguridad** real, **no la publiques**: reportala por el canal de divulgación responsable de la empresa.

### 5.2 Optimizar el perfil de LinkedIn

- **Titular:** no pongas "En búsqueda activa": poné **lo que ya sos**. Ejemplo: *Analista de Calidad (QA Tester) | Testing Funcional y APIs | Jira | Postman | Metodologías Ágiles*.
- **Resumen ("Acerca de"):** contá una **historia humana** que conecte tu pasado con tu futuro. Ejemplo: *"Tras cinco años trabajando en atención al cliente, desarrollé una gran empatía por el usuario. Hoy decidí canalizar esa habilidad formándome como QA Tester para asegurar que los productos digitales no solo funcionen, sino que ofrezcan un alto nivel de calidad..."*
- **Habilidades:** agregá **todas las palabras clave** aprendidas (*Black-Box Testing*, API, Scrum, casos de prueba), porque así te buscan los reclutadores en sus sistemas.

📚 *TT C16*

> 📌 **Más consejos:** sumá la **certificación** en la sección de licencias y certificaciones (con el enlace de verificación); en la sección **"Destacados"**, enlazá tu portafolio; escribí en el idioma de las búsquedas a las que apuntás (muchas posiciones remotas piden **inglés**: un perfil bilingüe amplía mucho las oportunidades); y publicá de vez en cuando algo que aprendiste (por ejemplo, "3 casos de prueba que siempre hago en un formulario de registro").

---

## 6. ¿Y ahora qué? Próximos pasos después del curso

Terminar el curso no significa tener que aprender diez herramientas nuevas mañana. El objetivo es **consolidar**, sumar **práctica** y elegir **hacia dónde** llevar el perfil.

1. **Consolidar los fundamentos de QA manual** (checklist de autoevaluación, con dónde repasar cada punto):
   - [ ] Análisis de requisitos y criterios de aceptación — [Requisitos e historias](06-requisitos-e-historias-de-usuario.md)
   - [ ] Diseño y ejecución de casos de prueba — [Casos de prueba](10-casos-de-prueba.md)
   - [ ] Técnicas de caja negra — [Caja negra](07-tecnicas-caja-negra.md)
   - [ ] Prueba exploratoria y funcional — [Basadas en la experiencia](09-tecnicas-basadas-en-experiencia.md), [Niveles y tipos](04-niveles-y-tipos-de-prueba.md)
   - [ ] Gestión y reporte profesional de defectos — [Gestión de defectos](12-gestion-de-defectos.md)
   - [ ] Jira y Zephyr — [Jira y Zephyr](13-jira-y-zephyr.md)
   - [ ] Prueba de APIs con Postman — [APIs y Postman](15-testing-de-apis.md)
   - [ ] Métricas e informes de cierre — [Gestión de pruebas](11-gestion-de-pruebas.md), sección 4
2. **Armar el portafolio** (sección 5).
3. **El siguiente salto técnico: automatización** (sección 4), si te interesa combinar pruebas con programación.

📚 *TT C16*

**El cierre del curso.** En la clase 1 empezamos con una pregunta muy simple: **"¿Por qué probamos el software?"**. Hoy no solo sabés la respuesta técnica y de negocio: tenés las herramientas, la mentalidad analítica y la estrategia para construir una carrera asegurando la calidad del mundo digital. El aprendizaje en sistemas nunca termina, pero los cimientos son de **hormigón armado**. El mercado espera gente con atención al detalle, curiosidad para "romper" las cosas y compromiso con la excelencia.

---

## 7. Ejercicio práctico: tu plan de desarrollo y tu marca

> 📌 **Ejercicio de práctica (ampliación)**, que aplica los objetivos de la clase.

**Enunciado.** Elegí una ruta (sección 2) y armá:

1. Un **plan de desarrollo de 90 días** con objetivos concretos y verificables.
2. Tu **titular** y tu **"Acerca de"** de LinkedIn.
3. El **índice** del README de tu portafolio.

### Resolución modelo (perfil de ejemplo: ruta 1 con miras a la ruta 2)

**1. Plan de 90 días**

| Período | Objetivo | Entregable verificable |
|---|---|---|
| Días 1–30 | Consolidar fundamentos y preparar el CTFL | Checklist de la sección 6 completo; 2 exámenes de muestra con ≥ 30/40 |
| Días 31–45 | Rendir el **CTFL v4.0** | Certificado (enlace de verificación en LinkedIn) |
| Días 31–60 | Portafolio: auditoría de calidad de una app pública + reordenar los trabajos del curso | Repositorio `qa-portfolio` con README y 6 carpetas |
| Días 46–75 | SQL básico y API | 10 consultas SQL de práctica; colección de Postman con pruebas `pm.test` y Newman |
| Días 61–90 | Primer proyecto de automatización | 5 pruebas en Cypress o Playwright sobre una app de práctica, ejecutándose en GitHub Actions |
| Todo el período | Búsqueda activa | 5 postulaciones por semana, adaptando el CV a cada búsqueda; registro en una planilla |

**2. LinkedIn**

> **Titular:** Analista QA | Testing funcional y de APIs | Diseño de casos (ISTQB) | Jira · Zephyr · Postman | Scrum
>
> **Acerca de:** Durante seis años trabajé en logística, donde aprendí que un error pequeño en un proceso se multiplica en cada paso. Hoy aplico esa mirada como QA: analizo requisitos para encontrar ambigüedades antes de que se conviertan en defectos, diseño casos de prueba con técnicas del ISTQB (particiones de equivalencia, valores frontera, tablas de decisión) y documento los hallazgos para que el equipo pueda corregirlos rápido. Me formé en Talento Tech y en la Tecnicatura en Desarrollo de Software (IFTS N.° 29), donde además trabajé con Selenium y Cypress. En mi portafolio hay casos de prueba, reportes de bugs, una colección de Postman y una auditoría de calidad propia. Busco sumarme a un equipo ágil donde la calidad sea responsabilidad de todos.

**3. Índice del README:** la estructura de la sección 5.1, con una línea por carpeta que diga **qué problema resolviste** ("Encontré 4 ambigüedades en la HU de registro y las convertí en criterios de aceptación verificables").

---

## 8. Resumen

- Competencias logradas: **pensamiento crítico, análisis de requisitos, diseño de pruebas, gestión de defectos, APIs y métricas**.
- **Tres rutas:** especialista funcional (el "qué"), automatización / SDET (la eficiencia), liderazgo (el director de orquesta); combinables y con especializaciones (rendimiento, seguridad, accesibilidad, móvil, IA).
- **CTFL v4.0:** 40 preguntas, 26 para aprobar, 60 minutos (75 en idioma no materno), no vence; el capítulo 4 (diseño de pruebas) es el de mayor peso. Estudiar con el **programa y el glosario oficiales** y los **exámenes de muestra**.
- **Automatización:** el siguiente salto técnico, siempre sobre la base de QA manual.
- **Portafolio en GitHub** + **LinkedIn** con titular, historia y palabras clave: la forma de romper la paradoja de la experiencia.

---

📚 **Fuentes de este archivo:** Talento Tech — Clase 16 (completa: recapitulación, tres rutas, certificación ISTQB, introducción a la automatización, portafolio, LinkedIn, cierre y próximos pasos; el proyecto integrador final está en [APIs y Postman](15-testing-de-apis.md), sección 13) · [ISTQB — CTFL v4.0](https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0) · [ISTQB — Exam Structure and Rules Tables v1.18](https://istqb.org/wp-content/uploads/2026/05/ISTQB_Exam-Structure-and-Rules-Tables_v1.18.pdf) · [ISTQB — HASTQB](https://www.istqb.org/directory/member-boards/hastqb) · [Pearson VUE — Brightest](https://www.pearsonvue.com/mx/es/brightest.html) · [Pearson VUE — iSQI](https://www.pearsonvue.com/mx/es/isqi.html)
