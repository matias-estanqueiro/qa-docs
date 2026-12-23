# Glosario

> Términos ordenados alfabéticamente por el nombre del **programa de estudio CTFL v4.0 en español** (SSTQB/HASTQB). La segunda columna da los nombres habituales en la industria hispanohablante y la tercera, el término en inglés.
> Las definiciones están redactadas con palabras propias a partir del Glosario ISTQB y del programa de estudio; para el examen, la referencia oficial es el [Glosario ISTQB](https://glossary.istqb.org).
> ⚠️ = término de la industria o de las cursadas que no forma parte del CTFL.
>
> **Estado:** este glosario cubre todas las páginas de la documentación.

| Término (CTFL, ES) | Industria / otros nombres | Inglés | Definición breve | Ver |
|---|---|---|---|---|
| Aceptación contractual, prueba de | CAT | contractual acceptance testing | Verifica que el sistema cumpla los criterios de aceptación definidos en un contrato. | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 2.6 |
| Aceptación de negocio, prueba de ⚠️ | BAT | business acceptance testing | Evalúa si el producto cumple los objetivos comerciales y económicos. | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 2.6 |
| Aceptación del usuario, prueba de | UAT, prueba de usuario final | user acceptance testing | Los usuarios finales validan que el sistema sirve para su uso real. | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 2.6 |
| Aceptación operativa, prueba de | OAT | operational acceptance testing | Valida la disponibilidad operativa: backups, recuperación, instalación, mantenimiento, rendimiento. | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 2.6 |
| Aceptación regulatoria, prueba de | RAT, prueba de cumplimiento | regulatory acceptance testing | Verifica el cumplimiento de leyes y normas del país o del sector. | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 2.6 |
| Aceptación, prueba de | Pruebas de aceptación | acceptance testing | Nivel de prueba que busca generar confianza y validar que el sistema satisface las necesidades del negocio y de los usuarios. | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 2.6 |
| Ágil | Agile | agile software development | Familia de enfoques iterativos e incrementales basados en el Manifiesto Ágil. | [Ciclo de vida](03-testing-en-el-ciclo-de-vida.md), sección 3.3 |
| Alfa, prueba | Alpha testing | alpha testing | Prueba de aceptación en las instalaciones del desarrollador, en un entorno controlado. | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 2.6 |
| Análisis de la prueba | — | test analysis | Actividad que analiza la base de prueba para decidir **qué** probar (condiciones de prueba). | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 12 |
| Análisis de valores frontera | Valores límite, BVA | boundary value analysis | Técnica de caja negra que prueba los valores mínimo y máximo de particiones ordenadas y sus vecinos (2 o 3 valores). | [Caja negra](07-tecnicas-caja-negra.md), sección 3 |
| Análisis estático | Linting, SAST | static analysis | Evaluación de un producto (normalmente código) con una herramienta, sin ejecutarlo. | [Pruebas estáticas](05-pruebas-estaticas.md), sección 9 |
| API ⚠️ | Interfaz de programación de aplicaciones | application programming interface | Conjunto de reglas y protocolos que permite que dos aplicaciones se comuniquen. | [APIs y Postman](15-testing-de-apis.md), sección 2 |
| Aplicación híbrida ⚠️ | *Hybrid app* | hybrid app | App construida con tecnologías web dentro de un contenedor nativo. | [Mobile y responsive](14-testing-mobile-y-responsive.md), sección 3.3 |
| Aplicación nativa ⚠️ | *Native app* | native app | App desarrollada para un sistema operativo con su lenguaje nativo; se instala desde la tienda. | [Mobile y responsive](14-testing-mobile-y-responsive.md), sección 3.2 |
| Arnés de prueba | Test harness | test harness | Conjunto de stubs, drivers y herramientas necesarios para ejecutar una prueba. | [Pruebas unitarias](17-pruebas-unitarias-y-dobles.md), sección 3.1 |
| Ascendente, integración ⚠️ | Bottom-up | bottom-up integration | Estrategia de integración que empieza por los componentes de bajo nivel, usando *drivers*. | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 2.4.6 |
| Aseguramiento de la calidad | QA | quality assurance | Enfoque orientado al proceso y preventivo; busca que un buen proceso produzca un buen producto. | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 6 |
| Aserción ⚠️ | Assert, expect | assertion | Instrucción de una prueba automatizada que verifica que un resultado sea el esperado; si no lo es, la prueba falla. | [Pruebas unitarias](17-pruebas-unitarias-y-dobles.md), sección 4.5 |
| Ataque a defectos | Fault attack | fault attack | Aplicación metódica de la predicción de errores a partir de una lista de defectos posibles. | [Basadas en la experiencia](09-tecnicas-basadas-en-experiencia.md), sección 2.3 |
| ATDD | Desarrollo guiado por pruebas de aceptación | acceptance test-driven development | Enfoque en que los casos de aceptación se escriben antes del código, en colaboración. | [Requisitos e historias](06-requisitos-e-historias-de-usuario.md), sección 9 |
| Automatización de la prueba | Test automation | test automation | Uso de software para realizar o apoyar actividades de prueba. | [Fundamentos de automatización](16-fundamentos-automatizacion.md), sección 2 |
| Base de prueba | Fuente de requisitos | test basis | Conocimiento usado para el análisis y diseño de la prueba (requisitos, historias, diseños, código). | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 12 |
| Beta, prueba | Beta testing, prueba de campo | beta testing | Prueba de aceptación hecha por usuarios reales en su propio entorno. | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 2.6 |
| Big Bang, integración ⚠️ | — | big-bang integration | Se integran todos los componentes a la vez y se prueba el conjunto. | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 2.4.6 |
| Bug Advocacy ⚠️ | Defensa del bug | bug advocacy | Enfoque (Kaner) para redactar y defender reportes de modo que se corrijan los defectos importantes. | [Gestión de defectos](12-gestion-de-defectos.md), sección 6 |
| Build ⚠️ | Compilación, versión construida | build | Artefacto instalable generado al compilar y empaquetar el código, con un número único. | [Ciclo de vida](03-testing-en-el-ciclo-de-vida.md), sección 11 |
| Caja blanca, prueba de | White-box, prueba estructural, caja de cristal | white-box testing | Prueba basada en la estructura interna del objeto de prueba (el código). | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 4.2 |
| Caja gris, prueba de ⚠️ | Gray-box | gray-box testing | Combina la vista externa con conocimiento parcial de la estructura interna (BD, APIs). | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 4.3 |
| Caja negra, prueba de | Black-box, prueba basada en la especificación | black-box testing | Prueba basada en la especificación, sin referencia a la estructura interna. | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 4.1 |
| Calidad | — | quality | Grado en que un producto satisface las necesidades explícitas e implícitas de sus implicados. | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 3 |
| Camino básico, prueba del ⚠️ | Basis path testing, McCabe | basis path testing | Técnica que deriva V(G) caminos independientes del grafo de flujo. | [Caja blanca](08-tecnicas-caja-blanca.md), sección 4 |
| Caso de prueba | Test case, CP | test case | Conjunto de precondiciones, entradas, acciones, resultados esperados y postcondiciones, basado en condiciones de prueba. | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 2.3 |
| Causa raíz | Root cause | root cause | Razón fundamental por la que ocurre un problema (por ejemplo, lo que llevó a cometer el error). | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 7 |
| Ciclo de vida de desarrollo de software (CVDS) | SDLC | software development lifecycle | Representación abstracta de alto nivel del proceso de desarrollo y sus fases. | [Ciclo de vida](03-testing-en-el-ciclo-de-vida.md), sección 2 |
| Cobertura | Coverage | coverage | Grado, en porcentaje, en que los elementos de cobertura fueron ejercitados por un juego de pruebas. | [Gestión de pruebas](11-gestion-de-pruebas.md) |
| Cobertura de condición ⚠️ | Condition coverage | condition coverage | Cada condición atómica de una decisión toma valor verdadero y falso. | [Caja blanca](08-tecnicas-caja-blanca.md), sección 8.1 |
| Cobertura de condición múltiple ⚠️ | Multiple condition coverage | multiple condition coverage | Se ejercitan todas las combinaciones de valores de las condiciones de una decisión. | [Caja blanca](08-tecnicas-caja-blanca.md), sección 8.3 |
| Cobertura de decisión/condición ⚠️ | Decision/condition coverage | decision/condition coverage | Cada condición y cada decisión toman ambos valores. | [Caja blanca](08-tecnicas-caja-blanca.md), sección 8.2 |
| Cobertura de rama | Cobertura de decisión | branch coverage | Porcentaje de ramas (condicionales e incondicionales) ejercitadas. Subsume a la de sentencia. | [Caja blanca](08-tecnicas-caja-blanca.md), sección 7 |
| Cobertura de sentencia | Statement coverage, cobertura de líneas | statement coverage | Porcentaje de sentencias ejecutables ejercitadas por los casos de prueba. | [Caja blanca](08-tecnicas-caja-blanca.md), sección 6 |
| Código de estado HTTP ⚠️ | Status code | HTTP status code | Número de tres dígitos que indica el resultado de una petición (2xx éxito, 4xx error del cliente, 5xx error del servidor). | [APIs y Postman](15-testing-de-apis.md), sección 5.3 |
| Compleción de la prueba | Cierre de pruebas | test completion | Actividad que cierra un hito: archiva productos, informa y registra lecciones aprendidas. | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 12 |
| Complejidad ciclomática ⚠️ | V(G), McCabe | cyclomatic complexity | Métrica de complejidad lógica: regiones = aristas − nodos + 2 = nodos predicado + 1. | [Caja blanca](08-tecnicas-caja-blanca.md), sección 4.2 |
| Componente, prueba de | Prueba unitaria, unit test | component testing | Nivel de prueba centrado en un componente aislado (función, método, clase, módulo). | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 2.3 |
| Condición de prueba | Escenario a probar | test condition | Aspecto que se puede probar de un componente o sistema, identificado como base para la prueba. | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 12 |
| Confirmación, prueba de | Re-test, re-prueba | confirmation testing | Prueba que verifica que un defecto fue corregido. | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 6.1 |
| Contrato de prueba | Charter | test charter | Objetivo de una sesión de prueba exploratoria. | [Basadas en la experiencia](09-tecnicas-basadas-en-experiencia.md), sección 3.2 |
| Control de la calidad | QC | quality control | Enfoque orientado al producto y correctivo; la prueba es una de sus formas. | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 6 |
| Control de la prueba | — | test control | Acciones para lograr los objetivos de prueba cuando hay desvíos respecto del plan. | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 12 |
| Controlador (driver) | Driver | driver | Componente que llama al componente bajo prueba y le entrega datos (en integración ascendente). | [Pruebas unitarias](17-pruebas-unitarias-y-dobles.md), sección 6.2 |
| Costura ⚠️ | Seam | seam | Lugar del código donde se puede enchufar otra implementación (por ejemplo, un doble) sin modificar el código. | [Pruebas unitarias](17-pruebas-unitarias-y-dobles.md), sección 5.3 |
| Criterios de aceptación | AC | acceptance criteria | Condiciones que un producto debe cumplir para ser aceptado por los implicados. | [Requisitos e historias](06-requisitos-e-historias-de-usuario.md), sección 8 |
| Criterios de entrada | Criterios de inicio | entry criteria | Precondiciones que deben cumplirse para comenzar una actividad de prueba. | [Gestión de pruebas](11-gestion-de-pruebas.md), sección 1.3 |
| Criterios de salida | Criterios de finalización | exit criteria | Condiciones que deben cumplirse para dar por terminada una actividad de prueba. | [Gestión de pruebas](11-gestion-de-pruebas.md), sección 1.3 |
| Cuadrantes de prueba | Cuadrantes ágiles (Marick/Crispin) | testing quadrants | Modelo que agrupa los tipos de prueba según estén orientados al negocio o a la tecnología y apoyen al equipo o critiquen el producto. | [Gestión de pruebas](11-gestion-de-pruebas.md), sección 2.5 |
| Cypress ⚠️ | — | Cypress | Herramienta de automatización web en JavaScript que se ejecuta dentro del navegador. | [Cypress](20-cypress.md), sección 1 |
| Datos de prueba | Test data | test data | Datos necesarios para ejecutar la prueba. | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 12 |
| Defecto | Bug, falta, *defect* | defect, bug, fault | Imperfección o deficiencia en un producto de trabajo que no cumple sus requisitos. | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 7 |
| Definición de preparado | DoR, *Definition of Ready* | definition of ready | Criterios que debe cumplir un elemento del *backlog* para entrar en un sprint. | [Gestión de pruebas](11-gestion-de-pruebas.md), sección 1.5 |
| Definición de terminado | DoD, *Definition of Done* | definition of done | Criterios compartidos por el equipo para considerar terminado un incremento o elemento. | [Gestión de pruebas](11-gestion-de-pruebas.md), sección 1.4 |
| Densidad de defectos | — | defect density | Cantidad de defectos por unidad de tamaño (KLOC, puntos de función, módulo). | [Gestión de pruebas](11-gestion-de-pruebas.md), sección 4.4 |
| Depurar | Debugging | debugging | Encontrar, analizar y eliminar las causas de los fallos. | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 5 |
| Desarrollo guiado por el comportamiento | BDD | behavior-driven development | Enfoque que expresa el comportamiento deseado en lenguaje de dominio (Given–When–Then) convertible en pruebas ejecutables. | [TDD, ATDD y BDD](18-tdd-atdd-bdd.md), sección 4 |
| Desarrollo guiado por pruebas | TDD | test-driven development | Enfoque en que las pruebas se escriben antes del código: rojo, verde, refactorizar. | [TDD, ATDD y BDD](18-tdd-atdd-bdd.md), sección 1 |
| Descendente, integración ⚠️ | Top-down | top-down integration | Estrategia de integración que empieza por los componentes de alto nivel, usando *stubs*. | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 2.4.6 |
| Desplazamiento a la izquierda | Shift-left | shift-left | Enfoque de realizar las pruebas lo antes posible en el ciclo de vida. | [Ciclo de vida](03-testing-en-el-ciclo-de-vida.md), sección 8 |
| Despliegue ⚠️ | Deploy | deployment | Instalar un build en un ambiente determinado. | [Ciclo de vida](03-testing-en-el-ciclo-de-vida.md), sección 11 |
| DevOps | — | DevOps | Enfoque organizativo que integra desarrollo (incluida la prueba) y operaciones, con CI/CD. | [Ciclo de vida](03-testing-en-el-ciclo-de-vida.md), sección 7 |
| Diseño de la prueba | — | test design | Actividad que deriva casos de prueba de las condiciones; responde **cómo** probar. | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 12 |
| Doble de prueba ⚠️ | Test double, fake | test double | Objeto que reemplaza a una dependencia real en una prueba: dummy, stub, spy, mock o fake. | [Pruebas unitarias](17-pruebas-unitarias-y-dobles.md), sección 6.2 |
| Driver | Controlador | driver | Componente que simula a quien llama a un componente bajo prueba. | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 2.4.6 |
| Each choice ⚠️ | Cada opción | each choice coverage | Cobertura en que cada partición de cada conjunto se ejercita al menos una vez. | [Caja negra](07-tecnicas-caja-negra.md), sección 2.8 |
| Ejecución de prueba | — | test execution | Actividad de correr las pruebas y comparar resultados reales con esperados. | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 12 |
| Elemento de cobertura | Coverage item | coverage item | Atributo o combinación de atributos derivados de condiciones de prueba, usado para medir la cobertura. | [Caja negra](07-tecnicas-caja-negra.md), sección 1.5 |
| Enfoque de equipo completo | Whole team | whole-team approach | Todos los miembros del equipo son responsables de la calidad. | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 13.4 |
| Entorno de prueba | Ambiente de QA | test environment | Entorno con hardware, software, datos y herramientas necesarios para probar. | [Ciclo de vida](03-testing-en-el-ciclo-de-vida.md), sección 10 |
| Épica ⚠️ | Epic | epic | Historia de usuario demasiado grande que debe dividirse. | [Requisitos e historias](06-requisitos-e-historias-de-usuario.md), sección 7 |
| Error | Equivocación, *mistake* | error, mistake | Acción humana que produce un resultado incorrecto. | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 7 |
| Escriba | Registrador, secretario | scribe, recorder | Rol de revisión que registra anomalías y decisiones. | [Pruebas estáticas](05-pruebas-estaticas.md), sección 3.3 |
| Especificación mediante ejemplos ⚠️ | STDD, Specification by Example | specification by example | Práctica que expresa requisitos con ejemplos concretos que todos los roles comparten y que sirven como pruebas de aceptación. | [TDD, ATDD y BDD](18-tdd-atdd-bdd.md), sección 5 |
| Espera explícita ⚠️ | Explicit wait | explicit wait | Espera de automatización que aguarda hasta que se cumpla una condición o se agote un tiempo máximo. | [Selenium WebDriver](19-selenium-webdriver.md), sección 5.2 |
| Espera implícita ⚠️ | Implicit wait | implicit wait | Tiempo que el driver reintenta cualquier búsqueda de elementos durante toda la sesión. | [Selenium WebDriver](19-selenium-webdriver.md), sección 5.4 |
| Estimación de tres puntos | PERT | three-point estimation | Estimación con valores optimista, más probable y pesimista: E = (a + 4m + b) / 6. | [Gestión de pruebas](11-gestion-de-pruebas.md), sección 2.3 |
| Estrés, prueba de | Stress test, sobrecarga | stress testing | Prueba de rendimiento más allá de la carga máxima prevista. | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 3.3 |
| Fallo | Falla, *failure* | failure | Evento en el que un componente o sistema no hace lo que debe (o hace lo que no debe). | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 7 |
| Fragmentación ⚠️ | — | device fragmentation | Diversidad de dispositivos, versiones de SO y pantallas que multiplica las combinaciones a probar. | [Mobile y responsive](14-testing-mobile-y-responsive.md), sección 2.1 |
| Framework de pruebas ⚠️ | xUnit, test runner | test framework | Biblioteca que ayuda a escribir, ejecutar y revisar pruebas automatizadas (Jest, NUnit, JUnit, pytest). | [Pruebas unitarias](17-pruebas-unitarias-y-dobles.md), sección 3 |
| Fuga de defectos ⚠️ | *Defect leakage* | defect leakage | Defectos que escapan a una fase de prueba y se descubren en una posterior o en producción. | [Gestión de pruebas](11-gestion-de-pruebas.md), sección 4.4 |
| Funcional, prueba | Functional testing | functional testing | Prueba de las funciones del sistema: **qué** hace. | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 3.1 |
| Gestión de defectos | Gestión de bugs, *bug tracking* | defect management | Proceso de reconocer, registrar, clasificar, investigar, resolver y cerrar defectos. | [Gestión de defectos](12-gestion-de-defectos.md), sección 2 |
| Gestión de la configuración | Control de versiones | configuration management | Disciplina que identifica, controla y registra los elementos de configuración y sus versiones. | [Gestión de pruebas](11-gestion-de-pruebas.md), sección 5 |
| Gherkin ⚠️ | Dado / Cuando / Entonces | Given / When / Then | Lenguaje estructurado para escribir escenarios de comportamiento. | [Requisitos e historias](06-requisitos-e-historias-de-usuario.md), sección 8.3 |
| Grafo causa-efecto ⚠️ | — | cause-effect graph | Representación booleana de causas y efectos que deriva en una tabla de decisión. Fuera del CTFL v4.0. | [Caja negra](07-tecnicas-caja-negra.md), sección 6 |
| Grafo de flujo ⚠️ | Grafo de control | control flow graph | Grafo de nodos y aristas que representa el flujo de control de un programa. | [Caja blanca](08-tecnicas-caja-blanca.md), sección 4.1 |
| Herramienta de gestión de pruebas | Jira + Zephyr, TestRail, Xray | test management tool | Herramienta que soporta la planificación, el diseño, la ejecución y el informe de las pruebas. | [Jira y Zephyr](13-jira-y-zephyr.md), secciones 6, 7 |
| Historia de usuario | User story, HU | user story | Requisito breve con el formato Como &lt;rol> quiero &lt;objetivo> para &lt;beneficio>. | [Requisitos e historias](06-requisitos-e-historias-de-usuario.md), sección 2 |
| Idempotencia ⚠️ | — | idempotency | Propiedad de una operación que, repetida, deja el mismo estado que ejecutada una vez. | [APIs y Postman](15-testing-de-apis.md), sección 5.3 |
| Implementación de prueba | Preparación | test implementation | Actividad que prepara lo necesario para ejecutar: datos, procedimientos, juegos, entorno. | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 12 |
| Independencia de la prueba | — | independence of testing | Separación de responsabilidades que favorece una evaluación objetiva. | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 13.5 |
| Informe de avance de la prueba | Reporte de estado | test progress report | Informe periódico sobre el avance de la prueba y sus impedimentos. | [Gestión de pruebas](11-gestion-de-pruebas.md), sección 4.5 |
| Informe de compleción de la prueba | Informe de cierre, *test summary report* | test completion report | Informe que resume la prueba al finalizar una etapa o proyecto y apoya la decisión de liberar. | [Gestión de pruebas](11-gestion-de-pruebas.md), sección 4.5 |
| Informe de defecto | Reporte de bug, ticket | defect report | Documentación de la ocurrencia, naturaleza y estado de un defecto. | [Gestión de defectos](12-gestion-de-defectos.md), sección 4 |
| Inspección | Inspección de código | inspection | El tipo de revisión más formal, con roles, checklist y métricas. | [Pruebas estáticas](05-pruebas-estaticas.md), sección 4 |
| Integración continua | CI | continuous integration | Práctica de integrar el código con frecuencia, con build y pruebas automatizadas en cada integración. | [Ciclo de vida](03-testing-en-el-ciclo-de-vida.md), sección 7 |
| Integración de componentes, prueba de | Integración, *integration test* | component integration testing | Prueba de interfaces e interacciones entre componentes. | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 2.4 |
| Integración de sistemas, prueba de | Integración con terceros | system integration testing | Prueba de interfaces e interacciones con otros sistemas y servicios externos. | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 2.4 |
| Inyección de dependencias ⚠️ | Dependency injection, DI | dependency injection | Técnica de diseño en la que un objeto recibe sus dependencias desde afuera (por el constructor, una propiedad o un parámetro) en lugar de crearlas; permite reemplazarlas por dobles en las pruebas. | [Pruebas unitarias](17-pruebas-unitarias-y-dobles.md), sección 5.4 |
| INVEST ⚠️ | — | INVEST | Independiente, Negociable, Valiosa, Estimable, Pequeña, Testeable. | [Requisitos e historias](06-requisitos-e-historias-de-usuario.md), sección 5 |
| Juego de prueba | Test suite, set de pruebas | test suite | Conjunto de casos o procedimientos de prueba que se ejecutan juntos (el *test set* de TT). | [Casos de prueba](10-casos-de-prueba.md), sección 6 |
| Lanzamiento ⚠️ | Release | release | Puesta a disposición de una versión a los usuarios, normalmente en producción. | [Ciclo de vida](03-testing-en-el-ciclo-de-vida.md), sección 11 |
| Lista de comprobación, prueba basada en | Checklist | checklist-based testing | Técnica de experiencia que cubre las condiciones de una lista. | [Basadas en la experiencia](09-tecnicas-basadas-en-experiencia.md), sección 4 |
| Localizador ⚠️ | Locator, selector | locator | Expresión que identifica uno o más elementos de una página (id, CSS, XPath, rol, etc.). | [Selenium WebDriver](19-selenium-webdriver.md), sección 6.2 |
| Mantenimiento, prueba de | — | maintenance testing | Prueba de cambios en un sistema en operación (correcciones, migraciones, retiro). | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 7 |
| Migración, prueba de ⚠️ | Prueba de conversión de datos | migration testing | Verifica el paso de un sistema o datos heredados a uno nuevo, sin pérdidas. | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 3.5 |
| Mock ⚠️ | Objeto simulado | mock object | Doble de prueba que verifica que el objeto bajo prueba lo llamó como se esperaba; la aserción se hace contra él. | [Pruebas unitarias](17-pruebas-unitarias-y-dobles.md), sección 6 |
| Moderador | Facilitador | moderator, facilitator | Rol que conduce las reuniones de revisión. | [Pruebas estáticas](05-pruebas-estaticas.md), sección 3.3 |
| Monitorización de la prueba | Seguimiento | test monitoring | Comparación continua del avance real contra el plan. | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 12 |
| NDD ⚠️ | Need-Driven Development, TDD estilo Londres | need-driven development | Variante de TDD que define el comportamiento por los mensajes que un objeto envía a sus vecinos, usando mocks. | [TDD, ATDD y BDD](18-tdd-atdd-bdd.md), sección 6 |
| Nivel de prueba | Test level | test level | Grupo de actividades de prueba asociadas a una etapa del desarrollo (componente, integración, sistema, aceptación). | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 2 |
| No funcional, prueba | Non-functional testing | non-functional testing | Prueba de características de calidad: **cómo** funciona (rendimiento, usabilidad, seguridad…). | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 3.2 |
| Objetivo de prueba | Propósito | test objective | Razón para diseñar y ejecutar una prueba. | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 4 |
| Objeto de prueba | Sistema bajo prueba (SUT) | test object | Producto de trabajo que se prueba. | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 2.1 |
| Oráculo de prueba | Oráculo | test oracle | Fuente que determina el resultado esperado de una prueba para compararlo con el real; calcularlo con la misma fórmula que el código bajo prueba no sirve como oráculo. | [Pruebas unitarias](17-pruebas-unitarias-y-dobles.md), sección 12.2 |
| Page Object ⚠️ | Objeto de página, POM | page object model | Patrón que encapsula los localizadores y acciones de una página en una clase reutilizable. | [Selenium WebDriver](19-selenium-webdriver.md), sección 11 |
| Partición de equivalencia | Clases de equivalencia, EP | equivalence partitioning | Técnica de caja negra que divide los datos en particiones que el sistema trata igual. | [Caja negra](07-tecnicas-caja-negra.md), sección 2 |
| Pirámide de pruebas | Test pyramid | test pyramid | Modelo que distribuye el esfuerzo de automatización: muchas pruebas pequeñas abajo, pocas grandes arriba. | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 5 |
| Plan de prueba | Plan de pruebas | test plan | Documento que describe objetivos, recursos y procesos de un proyecto de prueba: alcance, enfoque, criterios, riesgos, calendario. | [Gestión de pruebas](11-gestion-de-pruebas.md), sección 1.1 |
| Planificación de prueba | — | test planning | Actividad que define objetivos y enfoque de la prueba. | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 12 |
| Playwright ⚠️ | — | Playwright | Herramienta de automatización web multilenguaje con esperas automáticas y soporte de Chromium, Firefox y WebKit. | [Comparativa de herramientas](20b-comparativa-selenium-cypress-playwright.md), sección 5 |
| Porcentaje de detección de defectos | DDP, eficacia de detección | defect detection percentage | Proporción de defectos encontrados por la prueba sobre el total (incluidos los hallados después). | [Gestión de pruebas](11-gestion-de-pruebas.md), sección 4.4 |
| Predicción de errores | Adivinación de defectos | error guessing | Técnica de experiencia que anticipa errores probables y diseña pruebas para provocarlos. | [Basadas en la experiencia](09-tecnicas-basadas-en-experiencia.md), sección 2 |
| Principios de la prueba | 7 principios | testing principles | Pautas generales del CTFL: presencia no ausencia, exhaustiva imposible, temprana, agrupación, desgaste, contexto, falacia. | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 10 |
| Prioridad | Priority | priority | Urgencia de negocio para ejecutar un caso o corregir un defecto. | [Casos de prueba](10-casos-de-prueba.md), sección 4 |
| Probador | Tester, QA, analista de calidad | tester | Persona que realiza pruebas. | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 13 |
| Procedimiento de prueba | Script de prueba | test procedure | Secuencia de casos de prueba en orden de ejecución, con acciones de preparación y cierre. | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 12 |
| Producto de prueba | Testware | testware | Productos de trabajo generados por el proceso de prueba (planes, casos, datos, guiones, informes). | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 12.4 |
| Prueba | Testing, QA, pruebas | testing | Conjunto de actividades para descubrir defectos y evaluar la calidad de los artefactos de software. | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 2 |
| Prueba basada en el riesgo | RBT | risk-based testing | Enfoque que usa el análisis de riesgo para seleccionar, priorizar y dimensionar las pruebas. | [Gestión de pruebas](11-gestion-de-pruebas.md), sección 3 |
| Prueba de escritorio ⚠️ | Desk checking | desk checking | Revisión individual del código con ejecución mental. | [Pruebas estáticas](05-pruebas-estaticas.md), sección 8.1 |
| Prueba de humo ⚠️ | Smoke test | smoke test | Verificación rápida (5 a 10 casos) de las funciones críticas para decidir si un build merece más prueba. | [Ciclo de vida](03-testing-en-el-ciclo-de-vida.md), sección 11 · [Casos de prueba](10-casos-de-prueba.md), sección 6 |
| Prueba dinámica | — | dynamic testing | Prueba que implica ejecutar el software. | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 9 |
| Prueba estática | Revisiones, análisis estático | static testing | Prueba sin ejecutar el software: revisiones y análisis estático. | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 9 |
| Prueba exploratoria | Exploratory testing | exploratory testing | Diseño, ejecución y evaluación simultáneos mientras se aprende del objeto de prueba. | [Basadas en la experiencia](09-tecnicas-basadas-en-experiencia.md), sección 3 |
| Prueba guiada por datos | Data-driven | data-driven testing | Enfoque de automatización que separa la lógica de la prueba de los datos, que se leen de tablas o archivos. | [Fundamentos de automatización](16-fundamentos-automatizacion.md), sección 5 |
| Prueba guiada por palabras clave | Keyword-driven | keyword-driven testing | Enfoque de automatización en el que las pruebas se escriben con palabras clave que representan acciones. | [Fundamentos de automatización](16-fundamentos-automatizacion.md), sección 5 |
| Prueba intermitente ⚠️ | Flaky test | flaky test | Prueba que a veces pasa y a veces falla sin cambios en el código. | [Fundamentos de automatización](16-fundamentos-automatizacion.md), sección 8 |
| Prueba unitaria ⚠️ | Unit test (en el CTFL: prueba de componente) | unit test | Prueba automatizada que invoca una unidad de trabajo y verifica su resultado final de forma aislada. | [Pruebas unitarias](17-pruebas-unitarias-y-dobles.md), sección 2 |
| Recuperación, prueba de ⚠️ | Recovery testing | recovery testing | Verifica la capacidad del sistema de recuperarse de fallos. | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 3.4 |
| Refactorización | Refactoring | refactoring | Cambio del código que mejora su estructura sin cambiar su comportamiento. | [Pruebas unitarias](17-pruebas-unitarias-y-dobles.md), sección 5.3 |
| Regresión, prueba de | Regression testing | regression testing | Prueba que detecta si un cambio introdujo defectos en áreas no modificadas. | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 6.2 |
| Rendimiento, prueba de | Performance, carga | performance testing | Prueba de la eficiencia de desempeño: tiempos, capacidad, uso de recursos. | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 3.3 |
| Responsividad ⚠️ | Diseño responsivo, *responsive* | responsive design | Capacidad de una interfaz web de adaptarse al tamaño y la orientación de la pantalla. | [Mobile y responsive](14-testing-mobile-y-responsive.md), sección 4 |
| REST ⚠️ | API RESTful | representational state transfer | Estilo de arquitectura basado en recursos con URL y verbos HTTP. | [APIs y Postman](15-testing-de-apis.md), sección 5 |
| Resultado de prueba | — | test result | Consecuencia de ejecutar una prueba (pasó, falló, bloqueada…). | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 12 |
| Retrospectiva | Lecciones aprendidas | retrospective | Reunión para analizar qué salió bien, qué mejorar y cómo. | [Ciclo de vida](03-testing-en-el-ciclo-de-vida.md), sección 9 |
| Revisión | Review | review | Prueba estática en que personas examinan un producto de trabajo. | [Pruebas estáticas](05-pruebas-estaticas.md), sección 3 |
| Revisión guiada | Walkthrough, recorrido | walkthrough | Revisión dirigida por el autor en la que se recorre el producto. | [Pruebas estáticas](05-pruebas-estaticas.md), sección 6 |
| Revisión informal | Revisión entre pares | informal review | Revisión sin proceso definido ni resultado formal. | [Pruebas estáticas](05-pruebas-estaticas.md), sección 7.1 |
| Revisión técnica | — | technical review | Revisión por pares técnicos para lograr consenso y decidir sobre un problema técnico. | [Pruebas estáticas](05-pruebas-estaticas.md), sección 7.1 |
| Riesgo | — | risk | Factor que podría tener una consecuencia negativa futura; se caracteriza por su probabilidad e impacto. | [Gestión de pruebas](11-gestion-de-pruebas.md), sección 3.2 |
| Riesgo de producto | Riesgo de calidad | product risk | Riesgo relacionado con las características de calidad del producto. | [Gestión de pruebas](11-gestion-de-pruebas.md), sección 3.2 |
| Riesgo de proyecto | — | project risk | Riesgo que afecta la gestión y el control del proyecto (plazos, personas, proveedores). | [Gestión de pruebas](11-gestion-de-pruebas.md), sección 3.2 |
| Sándwich, integración ⚠️ | Híbrida | sandwich integration | Combina integración descendente y ascendente. | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 2.4.6 |
| Scrum | — | Scrum | Marco ágil con sprints, Product Owner, Scrum Master y Developers. | [Ciclo de vida](03-testing-en-el-ciclo-de-vida.md), sección 3.3 |
| Selenium WebDriver ⚠️ | Selenium | Selenium WebDriver | Biblioteca de automatización de navegadores basada en el protocolo estándar W3C WebDriver. | [Selenium WebDriver](19-selenium-webdriver.md), sección 1 |
| Severidad | Gravedad | severity | Grado de impacto de un defecto en el sistema. | [Casos de prueba](10-casos-de-prueba.md), sección 4 · [Gestión de defectos](12-gestion-de-defectos.md) |
| Sistema, prueba de | System test, E2E | system testing | Nivel de prueba del sistema completo e integrado. | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 2.5 |
| Sprint | Iteración | sprint | Ciclo de trabajo de duración fija (un mes o menos) en Scrum. | [Ciclo de vida](03-testing-en-el-ciclo-de-vida.md), sección 3.3 |
| Staging ⚠️ | Pre-producción, UAT | staging environment | Entorno que emula producción para las validaciones finales. | [Ciclo de vida](03-testing-en-el-ciclo-de-vida.md), sección 10 |
| Stub | Talón, sustituto | stub | Implementación mínima que reemplaza a un componente del que depende el componente bajo prueba. | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 2.4.6 · [Pruebas unitarias](17-pruebas-unitarias-y-dobles.md) |
| Tabla de decisión, prueba de | Decision table | decision table testing | Técnica de caja negra que modela combinaciones de condiciones y sus acciones. | [Caja negra](07-tecnicas-caja-negra.md), sección 4 |
| Tipo de prueba | Test type | test type | Grupo de actividades de prueba relacionadas con características de calidad (funcional, no funcional, caja negra, caja blanca). | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 1.2 |
| Transición de estado, prueba de | Máquina de estados | state transition testing | Técnica de caja negra que prueba estados, eventos y transiciones válidas e inválidas. | [Caja negra](07-tecnicas-caja-negra.md), sección 5 |
| Trazabilidad | Matriz de trazabilidad | traceability | Relación entre elementos de la base de prueba, productos de prueba, resultados y defectos. | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 12.4 |
| Usabilidad, prueba de | Capacidad de interacción | usability testing | Evalúa facilidad de uso, aprendizaje, operabilidad y atractivo. | [Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 3.6 |
| UTDD ⚠️ | Unit TDD | unit test-driven development | TDD aplicado con pruebas unitarias escritas antes del código. | [TDD, ATDD y BDD](18-tdd-atdd-bdd.md), sección 2 |
| Validación | — | validation | Confirmar que se satisfacen las necesidades de los usuarios: ¿construimos **el producto correcto**? | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 8 |
| Verificación | — | verification | Confirmar que se cumplen los requisitos especificados: ¿construimos **correctamente** el producto? | [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 8 |

---

## Siglas frecuentes

| Sigla | Significado |
|---|---|
| AAA | *Arrange–Act–Assert* — preparar, actuar, afirmar (estructura de una prueba) |
| API | *Application Programming Interface* — interfaz de programación de aplicaciones |
| ATDD | *Acceptance Test-Driven Development* — desarrollo guiado por pruebas de aceptación |
| BDD | *Behavior-Driven Development* — desarrollo guiado por el comportamiento |
| BiDi | WebDriver BiDi — protocolo bidireccional estándar del W3C para automatizar navegadores |
| CD | *Continuous Delivery / Deployment* — entrega / despliegue continuo |
| CDP | *Chrome DevTools Protocol* |
| CI | *Continuous Integration* — integración continua |
| CTFL | *Certified Tester Foundation Level* — Probador Certificado de Nivel Básico (ISTQB) |
| CVDS / SDLC | Ciclo de vida de desarrollo de software |
| DDP | *Defect Detection Percentage* — porcentaje de detección de defectos |
| DoD / DoR | *Definition of Done / Ready* — definición de terminado / preparado |
| E2E | *End-to-end* — de punta a punta |
| ISTQB | *International Software Testing Qualifications Board* |
| JSON / XML | *JavaScript Object Notation* / *eXtensible Markup Language* — formatos de intercambio de datos |
| KPI | *Key Performance Indicator* — indicador clave de desempeño |
| POM | *Page Object Model* |
| QA / QC | *Quality Assurance / Quality Control* |
| REST / SOAP | Estilos o protocolos de servicios web (SOAP usa XML obligatoriamente) |
| SDET | *Software Development Engineer in Test* — QA de automatización |
| SLA | *Service Level Agreement* — acuerdo de nivel de servicio |
| SRS | *Software Requirements Specification* — especificación de requisitos de software |
| STLC ⚠️ | *Software Testing Life Cycle* — ciclo de vida de las pruebas (término de la industria; el CTFL habla de "proceso de prueba") |
| SUT | *System Under Test* — sistema (o unidad) bajo prueba |
| TDD | *Test-Driven Development* — desarrollo guiado por pruebas |
| UAT / OAT | Prueba de aceptación del usuario / operativa |
