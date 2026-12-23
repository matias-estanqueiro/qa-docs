# Fundamentos de la automatización de pruebas

> **Capítulo CTFL:** 6 — Herramientas de prueba (6.1 apoyo de las herramientas; **6.2 beneficios y riesgos de la automatización**).
> **Fuentes:** IFTS 29 Semana 10 ("S11. Pruebas automatizadas con Selenium", sección 1: introducción y errores comunes) · IFTS 29 Semana 6 (objetivo "Automatización de pruebas: introducción y tipos de frameworks de automatización") · Talento Tech Clase 16 ("El futuro es ahora: una introducción a la automatización") · Programa de estudio CTFL v4.0 (ES) / v4.0.1
> **Convenciones:** ver [Índice y guía](00-indice-y-guia.md). 📌 = ampliación · 🔄 = actualización · ⚠️ = fuera del CTFL

---

## Objetivos de aprendizaje de esta unidad

**De las cursadas**

- Enumerar los beneficios de las pruebas automatizadas, como la mejora de la velocidad de ejecución y la repetibilidad. *(IFTS S10)*
- Reconocer los tipos de frameworks de automatización. *(IFTS S6: figura en los contenidos de la semana, pero no se desarrolla en el PDF; se desarrolla aquí en la sección 5)*
- Comprender el aporte de la automatización dentro de una carrera de calidad de software. *(TT C16)*

**Relación con el CTFL v4.0**

| Código | Objetivo del programa | Nivel K | Dónde |
|---|---|---|---|
| FL-6.1.1 | Explicar cómo los distintos tipos de herramientas de prueba apoyan la prueba | K2 | Sección 6 · [Jira y Zephyr](13-jira-y-zephyr.md), sección 7 |
| FL-6.2.1 | Recordar los beneficios y riesgos de la automatización de la prueba | K1 | Secciones 2, 3 |

---

## 1. Introducción: la procesadora del chef

Existe un **mito** en la industria: que la automatización va a dejar sin trabajo al probador manual. **Es falso: la automatización no viene a reemplazar al probador, viene a potenciarlo.**

**Analogía:** un chef de alta cocina no se pasa cuatro horas picando cien cebollas a mano todos los días; usa una **procesadora de alimentos** (la automatización) para esa tarea repetitiva y tediosa. Usar la máquina no lo hace "menos chef": al contrario, le **libera tiempo** para lo que realmente importa: inventar recetas, probar sabores y cuidar la presentación del plato.

En el software pasa lo mismo:

| Se le deja al "robot" (automatización) | Queda para el humano |
|---|---|
| Pruebas **aburridas, repetitivas y estables** | Pruebas **exploratorias** ([Basadas en la experiencia](09-tecnicas-basadas-en-experiencia.md), sección 3) |
| Pruebas basadas en **cargar miles de datos** | Pruebas de **usabilidad** (y gran parte de la accesibilidad) |
| **Regresión** en cada versión | Funcionalidades **nuevas e inestables**, que todavía cambian |

Esas tareas humanas requieren **creatividad, intuición y empatía**, que ninguna máquina tiene.

📚 *TT C16*

La automatización tiene **amplios beneficios** como parte de una **estrategia de prueba más grande**, pensada para aumentar la calidad **manteniendo la velocidad de entrega**: facilita descubrir errores **antes** en el ciclo de vida. Un aspecto de esa estrategia son las **pruebas unitarias** que se escriben mientras se desarrollan los componentes y que el desarrollador ejecuta dentro del proceso de construcción ([Pruebas unitarias](17-pruebas-unitarias-y-dobles.md)). Otro es integrar pruebas automatizadas **más complejas** en la **integración continua**: a medida que se confirman cambios en el código, la funcionalidad nueva y la existente se **validan continuamente**.

Cuando los problemas se identifican **antes**, suelen ser **menos costosos** de resolver: probablemente vienen de un **cambio reciente** y quien lo hizo puede corregirlo rápido. Hay menos probabilidad de que errores graves lleguen al final del proceso y, por lo tanto, **menos riesgo para el cronograma** de entrega.

📚 *IFTS S10*

---

## 2. Beneficios de la automatización (FL-6.2.1)

El programa CTFL enumera estos **beneficios potenciales**:

- **Ahorro de tiempo** al reducir el trabajo manual repetitivo (por ejemplo, ejecutar pruebas de regresión, volver a introducir los mismos datos de prueba, comparar resultados esperados y reales, verificar contra estándares de código).
- **Prevención de errores humanos simples** gracias a una mayor **consistencia** y **repetibilidad** (las pruebas se derivan de forma consistente de los requisitos, los datos se crean de forma sistemática y las herramientas ejecutan las pruebas en el mismo orden y con la misma frecuencia).
- **Evaluación más objetiva** (por ejemplo, la cobertura) y medidas que serían demasiado complejas de calcular para un humano.
- **Acceso más fácil a la información** sobre la prueba para apoyar la gestión y los informes (estadísticas, gráficos y datos agregados sobre el avance, las tasas de defectos y la duración de la ejecución).
- **Reducción de los tiempos de ejecución**, para detectar defectos antes, dar retroalimentación más rápida y salir al mercado antes.
- **Más tiempo para que los probadores diseñen pruebas nuevas, más profundas y más eficaces.**

📚 *Programa CTFL v4.0, sección 6.2*

> 📌 **Beneficios que se ven en el día a día:** ejecutar la regresión **en cada cambio** (no solo antes de una versión); ejecutar en **varios navegadores y dispositivos** en paralelo; ejecutar **fuera del horario** laboral; y tener **documentación ejecutable** del comportamiento esperado.

---

## 3. Riesgos de la automatización (FL-6.2.1)

El programa CTFL también enumera **riesgos potenciales**:

- **Expectativas poco realistas** sobre los beneficios de una herramienta (incluidas la funcionalidad y la facilidad de uso).
- **Estimaciones inexactas** del tiempo, los costos y el esfuerzo necesarios para **introducir** una herramienta, **mantener** los *scripts* de prueba y **cambiar** el proceso de prueba manual existente.
- Usar una herramienta de prueba **cuando la prueba manual es más adecuada**.
- **Depender demasiado** de una herramienta (por ejemplo, ignorando la necesidad del **pensamiento crítico** humano).
- **Dependencia del proveedor** de la herramienta, que podría cerrar, retirarla, venderla a otro proveedor o dar un soporte deficiente (respuestas a consultas, actualizaciones, corrección de defectos).
- Usar una herramienta **de código abierto que puede ser abandonada**, sin más actualizaciones, o cuyos componentes internos requieran actualizaciones frecuentes.
- Que la herramienta de automatización **no sea compatible** con la plataforma de desarrollo.
- Elegir una herramienta **inadecuada que no cumple** los requisitos normativos o de seguridad.

📚 *Programa CTFL v4.0, sección 6.2*

> 📌 **Ejemplos reales de esta base:** la dependencia del proveedor y el abandono no son teóricos. **Atlassian Crucible** dejó de venderse en 2025 ([Pruebas estáticas](05-pruebas-estaticas.md)); **SpecFlow** llegó al fin de su vida útil en diciembre de 2024 y la comunidad continuó con **Reqnroll** ([TDD, ATDD y BDD](18-tdd-atdd-bdd.md), sección 4.3); las herramientas de **Zephyr** cambiaron de nombre y de modelo de licencia ([Jira y Zephyr](13-jira-y-zephyr.md)). Elegir herramientas con comunidad amplia y **estándares abiertos** (como el protocolo W3C WebDriver) reduce este riesgo.

---

## 4. Errores comunes al comenzar una estrategia de automatización

Con todos los beneficios de una automatización efectiva, queda claro que **"vale la pena exprimir el jugo"**: el esfuerzo para superar los desafíos de construir un proceso de automatización vale la pena. Estos son los **desafíos más comunes** al empezar:

> Nota de reconstrucción: en el PDF, estos cinco desafíos aparecen solo como **títulos desplegables** ("cliqueá sobre el título para desplegar el texto") y su contenido no se imprimió. Las explicaciones se redactaron a partir de los títulos y de la práctica de la industria.

| Desafío | Qué significa | Cómo mitigarlo |
|---|---|---|
| **Falta de experiencia** en el equipo | Automatizar requiere saber **programar**, diseñar *frameworks* mantenibles y conocer la herramienta. Sin esa experiencia se escriben *scripts* frágiles que nadie puede mantener | Capacitación; empezar con un piloto pequeño; programación en pareja entre QA y desarrollo; buenas prácticas desde el inicio (Page Object, localizadores estables) |
| **Generar tiempo de desarrollo** para la automatización | La automatización es **desarrollo de software**: lleva tiempo escribirla y **mantenerla**. Si se la trata como tarea "de relleno", nunca se termina | Planificarla como trabajo del *sprint*; incluirla en la **definición de terminado** ([Gestión de pruebas](11-gestion-de-pruebas.md), sección 1.4); medir el tiempo ahorrado para justificarla |
| **Falta de infraestructura** adecuada | Faltan ambientes estables, servidores de integración continua, navegadores o dispositivos, datos de prueba | Ambientes de prueba dedicados ([Ciclo de vida](03-testing-en-el-ciclo-de-vida.md), sección 10); CI/CD; contenedores (Docker); granjas de dispositivos en la nube |
| **Metas poco realistas** | "Automatizar el 100%", "eliminar la prueba manual", esperar resultados en semanas | Fijar objetivos medibles y graduales; seguir la **pirámide**; aceptar que lo exploratorio y la usabilidad siguen siendo manuales |
| **Dependencia de los datos** | Las pruebas fallan porque los datos cambiaron, se compartieron entre pruebas o quedaron "sucios" de una ejecución anterior | Cada prueba **crea sus propios datos** (por API o *seeding*) o usa datos **únicos** por ejecución; restablecer el ambiente; simular respuestas cuando corresponde ([Cypress](20-cypress.md), sección 8.4) |

📚 *IFTS S10 (títulos)*

---

## 5. Tipos de frameworks de automatización

> 📌 **Desarrollo de un contenido listado en la Semana 6** ("Automatización de pruebas: introducción y tipos de frameworks de automatización"), que el PDF de esa semana no incluye.

Un **framework de automatización** es el conjunto de **pautas, estructura de código, bibliotecas y convenciones** que organiza cómo se escriben, ejecutan e informan las pruebas automatizadas. No es lo mismo que la herramienta: Selenium o Cypress son herramientas; el *framework* es **cómo se las usa** en un proyecto.

| Tipo | Idea | Ventajas | Desventajas | Ejemplo |
|---|---|---|---|---|
| **Lineal** (grabar y reproducir, *record & playback*) | Se graba una secuencia de pasos y se reproduce tal cual | Muy rápido para empezar; no requiere programar | **Frágil**, datos fijos, código duplicado, casi imposible de mantener | Selenium IDE, grabadores ([TDD, ATDD y BDD](18-tdd-atdd-bdd.md), sección 7.3) |
| **Modular** | La aplicación se divide en módulos (pantallas, funciones) con funciones o clases reutilizables | Menos duplicación; un cambio se corrige en un lugar | Requiere diseño inicial | **Page Object** ([Selenium WebDriver](19-selenium-webdriver.md), sección 11) |
| **Guiado por datos** (*data-driven*) | La **lógica** de la prueba se separa de los **datos**, que vienen de tablas, CSV, JSON o bases | Una prueba cubre muchas particiones y fronteras | Los datos hay que mantenerlos | `test.each` ([Pruebas unitarias](17-pruebas-unitarias-y-dobles.md), sección 4.8), Postman con archivo de datos ([APIs y Postman](15-testing-de-apis.md), sección 9) |
| **Guiado por palabras clave** (*keyword-driven*) | Las pruebas se escriben como tablas de **palabras clave** ("Abrir navegador", "Ingresar texto", "Verificar mensaje") implementadas en código | Personas sin conocimientos de programación pueden escribir pruebas | Implementar y mantener las palabras clave es costoso | Robot Framework |
| **Guiado por el comportamiento** (BDD) | Escenarios en lenguaje del negocio (Gherkin) vinculados a código | Comunicación con el negocio; especificación ejecutable | Una capa más que mantener | Cucumber ([TDD, ATDD y BDD](18-tdd-atdd-bdd.md), sección 4.3) |
| **Híbrido** | Combinación de los anteriores | Lo mejor de cada uno; es lo **habitual** en la práctica | Más complejo de diseñar | Page Object + datos en JSON + Gherkin |

> 📌 **En el ISTQB.** La versión anterior del programa (CTFL v3.1) mencionaba explícitamente las técnicas de automatización **guiadas por datos** y **guiadas por palabras clave**; en la v4.0 el nivel básico se limita a beneficios y riesgos (secciones 2 y 3). El diseño de *frameworks* y la **arquitectura de automatización de pruebas** (TAA, *Test Automation Architecture*) se estudian en la certificación especialista **ISTQB Test Automation Engineering** (CT-TAE).

---

## 6. Cómo apoyan las herramientas a la prueba (FL-6.1.1)

Las herramientas de prueba apoyan y facilitan muchas actividades. El CTFL las agrupa así (ver también [Jira y Zephyr](13-jira-y-zephyr.md), sección 7):

| Tipo de herramienta | Apoya a... | Ejemplos de esta base |
|---|---|---|
| **De gestión** | La gestión del proceso, la documentación, los requisitos, los defectos y la trazabilidad | Jira, Zephyr ([Jira y Zephyr](13-jira-y-zephyr.md)) |
| **De prueba estática** | Revisiones y análisis estático | ESLint, SonarQube ([Pruebas estáticas](05-pruebas-estaticas.md)) |
| **De diseño e implementación** | La generación de casos, datos y procedimientos | Generadores de datos, *test.each*, Gherkin |
| **De ejecución y cobertura** | La ejecución automatizada y la medición de la cobertura | Jest, NUnit, Selenium, Cypress, Playwright, Postman/Newman |
| **De prueba no funcional** | Pruebas difíciles o imposibles a mano (rendimiento, carga, seguridad, accesibilidad) | JMeter, k6, OWASP ZAP, Lighthouse |
| **De DevOps** | El *pipeline* de entrega, el seguimiento del flujo de trabajo, la construcción automatizada, CI/CD | GitHub Actions, GitLab CI, Jenkins |
| **De colaboración** | La comunicación | Slack, Teams, Confluence |
| **De escalabilidad y estandarización del despliegue** | Ambientes reproducibles | Máquinas virtuales, contenedores (Docker) |
| **Cualquier otra herramienta** que ayude a la prueba | — | Una hoja de cálculo también es una herramienta de prueba |

📚 *Programa CTFL v4.0, sección 6.1*

---

## 7. ¿Qué automatizar? Criterios prácticos

> 📌 **Ampliación.** La pregunta clave del automatizador, como dice el cierre de Talento Tech, no es *cómo* escribir un *script* sino **qué probar, por qué y cuándo vale la pena automatizarlo**.

**Buenos candidatos:**

- Pruebas de **regresión** de funcionalidades **estables** que se ejecutan **seguido**.
- **Pruebas de humo** (*smoke*) que validan cada *build*.
- Flujos **críticos para el negocio** (registro, login, pago).
- Pruebas con **muchas combinaciones de datos** (guiadas por datos).
- Pruebas **en varios navegadores o dispositivos**.
- Pruebas **difíciles o imposibles a mano** (carga con 1.000 usuarios simultáneos).
- Verificaciones a nivel de **API** (rápidas y estables, [APIs y Postman](15-testing-de-apis.md)).

**Malos candidatos:**

- Funcionalidades **nuevas o que cambian** todas las semanas.
- Pruebas que se ejecutan **una sola vez**.
- Evaluaciones **subjetivas**: usabilidad, diseño visual, "¿se entiende?".
- Pruebas **exploratorias**.
- Casos que requieren **hardware o interacciones** muy difíciles de simular, cuando el costo supera el beneficio.

**Una regla simple de retorno de la inversión (ROI):** automatizar conviene cuando

```text
(tiempo de ejecución manual × cantidad de ejecuciones previstas)
   >  (tiempo de automatizar + tiempo de mantenimiento previsto)
```

**Ejemplo:** una regresión manual de 4 horas que se ejecuta cada dos semanas (26 veces por año) cuesta 104 horas por año. Si automatizarla lleva 40 horas y mantenerla, 20 horas por año, el primer año ya se ahorran 44 horas, y cada año siguiente, alrededor de 84. Si la misma prueba se ejecutara solo 2 veces por año (8 horas), **no** convendría automatizarla.

**La pirámide manda** ([Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 5, [Gestión de pruebas](11-gestion-de-pruebas.md), sección 2.4): muchas pruebas **unitarias**, bastantes de **API/servicio** y **pocas de interfaz** de punta a punta, que son las más lentas y frágiles. Un antipatrón frecuente es el **"cono de helado"**: casi todo automatizado por la interfaz y casi nada en las capas bajas.

---

## 8. La intermitencia (*flaky tests*)

> 📌 **Ampliación.** Una **prueba intermitente** (*flaky*) es la que **a veces pasa y a veces falla** sin que cambie el código. Es el enemigo número uno de la automatización: si el equipo deja de confiar en los resultados ("seguro es la prueba, volvé a correrla"), los **defectos reales** pasan desapercibidos.

| Causa frecuente | Solución |
|---|---|
| **Esperas fijas** o falta de sincronización con la aplicación | Esperas **por condición** ([Selenium WebDriver](19-selenium-webdriver.md), sección 5) o herramientas con espera automática |
| **Datos compartidos** entre pruebas o que dependen del orden | Cada prueba prepara sus datos; pruebas **independientes** |
| **Localizadores frágiles** (XPath absolutos, textos que cambian) | `data-testid`, id estables, localizadores por rol |
| **Dependencias externas** (APIs de terceros, red) | *Stubs* o simulación de respuestas para la mayoría de los casos |
| **Ambiente inestable** | Ambientes dedicados, contenedores, monitoreo |
| **Concurrencia real** en la aplicación | ¡Puede ser un **defecto**! Investigarlo antes de "arreglar la prueba" |

**Política recomendada:** una prueba intermitente se **aísla** (cuarentena) y se **investiga** de inmediato; los reintentos automáticos se usan como **parche temporal**, no como solución.

---

## 9. Automatización en el *pipeline* (CI/CD)

> 📌 **Ampliación.** La automatización rinde de verdad cuando se ejecuta **sola** en cada cambio. Un *pipeline* típico, conectado con [Ciclo de vida](03-testing-en-el-ciclo-de-vida.md), secciones 8 a 11:

```mermaid
flowchart LR
  A[Commit / Pull Request] --> B[Build]
  B --> C[Análisis estático<br/>ESLint, SonarQube]
  C --> D[Pruebas unitarias<br/>Jest · segundos]
  D --> E[Despliegue a QA]
  E --> F[Pruebas de API<br/>Newman / Jest · minutos]
  F --> G[Pruebas E2E de humo<br/>Cypress / Playwright]
  G --> H{¿Todo verde?}
  H -- sí --> I[Staging → regresión E2E completa<br/>y pruebas no funcionales]
  H -- no --> J[Se bloquea el cambio<br/>y se notifica al equipo]
```

Principios: **lo más rápido primero** (fallar pronto y barato); cada etapa es una **puerta de calidad** (criterio de salida, [Gestión de pruebas](11-gestion-de-pruebas.md), sección 1.3); los resultados y la **evidencia** (capturas, *traces*, videos) quedan publicados para el análisis.

---

## 10. Ejercicio práctico: ¿qué automatizamos del módulo de registro?

> 📌 **Ejercicio de práctica (ampliación)**, sobre el módulo de registro de Talento Lab usado a lo largo de la base.

**Enunciado.** El equipo de Talento Lab tiene estas pruebas para el registro y dispone de **40 horas** en el próximo trimestre para automatizar. Las versiones salen **cada dos semanas**. Decidir qué automatizar, en qué **nivel** (unitario, API o interfaz) y qué queda manual, justificando con los criterios de este archivo.

| # | Prueba | Ejecución manual |
|---|---|---|
| 1 | Validación de la contraseña: 8 a 16 caracteres, con mayúscula, minúscula y número (particiones y fronteras) | 15 min |
| 2 | Registro exitoso de punta a punta (formulario → correo de bienvenida → login) | 10 min |
| 3 | Email duplicado devuelve 409 y muestra el mensaje | 5 min |
| 4 | El formulario se ve bien en 5 dispositivos y 2 orientaciones | 40 min |
| 5 | Prueba exploratoria del nuevo registro con LinkedIn (en desarrollo, cambia cada semana) | 60 min |
| 6 | Revisión de la claridad de los mensajes de error con usuarios | 90 min |
| 7 | Registro bajo carga: 500 registros simultáneos | imposible a mano |
| 8 | Los 30 países del selector muestran el prefijo telefónico correcto | 30 min |

### Resolución modelo

| # | Decisión | Nivel | Justificación |
|---|---|---|---|
| 1 | ✅ **Automatizar** (prioridad 1) | **Unitario** (`test.each`, como en [TDD, ATDD y BDD](18-tdd-atdd-bdd.md), sección 1.3) y una verificación por **API** | Regla estable, muchas combinaciones de datos, se ejecuta en cada cambio; en el nivel unitario tarda milisegundos. Costo: ~2 h |
| 3 | ✅ **Automatizar** | **API** (código de estado y cuerpo) + **un** caso de interfaz con respuesta simulada ([Cypress](20-cypress.md), sección 10) | Estable y crítico; en API es rápido y robusto. Costo: ~3 h |
| 8 | ✅ **Automatizar** | **API** o unitario, **guiado por datos** (tabla de 30 países) | Repetitivo y propenso a errores humanos (30 comparaciones). Costo: ~3 h |
| 2 | ✅ **Automatizar** (una sola prueba E2E) | **Interfaz** E2E, con el correo verificado mediante un buzón de prueba o el *backend* | Flujo crítico de negocio: es la prueba de humo de cada versión. Es la más cara y frágil, por eso **solo una**. Costo: ~12 h |
| 4 | 🟡 **Automatizar parcialmente** | **Interfaz** con *viewports* (sin *scroll* horizontal, botón visible) en 3 tamaños; revisión **visual manual** antes de cada versión mayor | La verificación objetiva se automatiza; el "¿se ve bien?" es subjetivo. Las pruebas de **regresión visual** (comparación de capturas) son una opción futura. Costo: ~6 h |
| 7 | ✅ **Automatizar** (con herramienta no funcional) | **Rendimiento** (k6 o JMeter) contra la API | Imposible a mano; se ejecuta antes de campañas de reclutamiento masivas. Costo: ~10 h |
| 5 | ❌ **Manual** | — | Funcionalidad **nueva e inestable** y prueba **exploratoria**: automatizarla ahora sería tirar el esfuerzo. Se reevalúa cuando se estabilice |
| 6 | ❌ **Manual** | — | Evaluación **subjetiva** con usuarios (usabilidad): requiere empatía y criterio humano |

**Total estimado: ~36 h**, dentro de las 40 h disponibles (con margen para mantenimiento). **Ahorro anual aproximado** solo en ejecución manual de las pruebas 1, 2, 3 y 8: (15 + 10 + 5 + 30) min × 26 versiones = **26 horas por año**, más la ventaja de ejecutarlas en **cada cambio** y no solo en cada versión. La distribución resultante respeta la **pirámide**: la mayor parte en unitario y API, **una** prueba E2E de punta a punta.

---

## 11. Resumen

- La automatización **potencia** al probador, no lo reemplaza: al robot, lo **repetitivo y estable**; al humano, lo **exploratorio, la usabilidad y lo nuevo**.
- **Beneficios** (CTFL 6.2): ahorro de tiempo, consistencia y repetibilidad, evaluación objetiva, mejor información, retroalimentación más rápida, más tiempo para diseñar pruebas.
- **Riesgos** (CTFL 6.2): expectativas irreales, estimaciones inexactas, usarla donde conviene lo manual, dependencia excesiva, del proveedor o de proyectos abandonados, incompatibilidad, incumplimiento normativo.
- **Desafíos al empezar:** experiencia, tiempo, infraestructura, metas realistas, datos.
- **Tipos de *frameworks*:** lineal, modular (Page Object), guiado por datos, por palabras clave, BDD, híbrido.
- **Qué automatizar:** regresión estable y frecuente, humo, flujos críticos, muchas combinaciones; respetando la **pirámide** y el **ROI**.
- **Enemigo número uno:** la **intermitencia**. **Donde rinde:** en el *pipeline* de CI/CD.

---

📚 **Fuentes de este archivo:** IFTS 29 — Semana 10 ("S11", sección 1: introducción a las pruebas automatizadas y títulos de los errores comunes; contenido reconstruido) · Semana 6 (objetivo sobre tipos de *frameworks* de automatización; desarrollado como ampliación) · Talento Tech — Clase 16 ("El futuro es ahora: una introducción a la automatización") · Programa de estudio CTFL v4.0 (ES) / v4.0.1, secciones 6.1 y 6.2
