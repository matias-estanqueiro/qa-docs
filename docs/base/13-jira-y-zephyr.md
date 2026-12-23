# Herramientas de gestión: Jira y Zephyr

> **Capítulo CTFL:** 6.1 — Herramientas de apoyo a la prueba (herramientas de gestión) · relacionado con 1.4.4 (trazabilidad) y 5.5 (gestión de defectos)
> **Fuentes:** Talento Tech Clase 10 (completa) · Documentación de Atlassian y SmartBear (verificada en noviembre de 2026)
> **Convenciones:** ver [Índice y guía](00-indice-y-guia.md). 📌 = ampliación · 🔄 = actualización · ⚠️ = fuera del CTFL

---

## Objetivos de aprendizaje de esta unidad

**De las cursadas** *(TT C10)*

- Usar Jira para navegar un proyecto ágil, entender los distintos tipos de tickets y crear un reporte de bug completo y bien estructurado.
- Diseñar, agrupar y ejecutar casos de prueba con Zephyr dentro de Jira.

**Del CTFL v4.0.1 relacionados**

| Código | Nivel | Objetivo |
|---|---|---|
| FL-6.1.1 | K2 | Explicar cómo los distintos tipos de herramientas de prueba apoyan la prueba |
| FL-1.4.4 | K2 | Explicar el valor de mantener la trazabilidad |

> El CTFL **no evalúa herramientas específicas** (no hay preguntas sobre Jira o Zephyr). Sí evalúa los **tipos** de herramientas y para qué sirven (ver la sección 7).

---

## 1. Introducción: el centro de comando digital

Imaginá la sala de control de una misión espacial. En las paredes, pantallas gigantes muestran el estado de cada sistema, las tareas de cada ingeniero y el progreso del cohete. Cada problema, por chico que sea, **se registra**, se le **asigna un responsable** con nombre y apellido y se **rastrea** hasta que se soluciona. No hay lugar para post-its que se vuelan ni mensajes de WhatsApp perdidos: **todo está centralizado**.

**Jira** es exactamente eso: nuestro centro de comando para el desarrollo de software. Es la **única fuente de verdad** donde vive el trabajo del equipo. Reemplaza el caos de mails y planillas de Excel por un sistema organizado y transparente que permite saber en todo momento: ¿qué estamos construyendo?, ¿quién trabaja en qué?, ¿qué bugs encontramos? y ¿cuánto falta para terminar el sprint?

📚 *TT C10*

---

## 2. Qué es Jira y su vocabulario esencial

**Jira**, desarrollado por **Atlassian**, es la herramienta líder a nivel mundial para la **gestión de proyectos** y el **seguimiento de tickets** (incidentes o tareas). Es flexible y se adapta a cualquier forma de trabajo, pero brilla en equipos ágiles que usan Scrum.

| Término | Qué es | Ejemplo |
|---|---|---|
| **Proyecto** (*project*) | La gran caja principal del trabajo: todo lo de un producto vive en un proyecto | "Proyecto App Móvil Vuelos" (siglas **AMV**) |
| **Ticket** (*issue*; hoy *work item*) | La unidad de trabajo fundamental: una funcionalidad, una tarea de diseño, un defecto. Cada uno tiene un **ID único e irrepetible** | `AMV-127` |
| **Tablero** (*board*) | La visualización principal del trabajo diario. En ágil, el más común es el **tablero Scrum**, con los tickets en columnas | Por hacer · En progreso · Listo para QA · Hecho |
| **Flujo de trabajo** (*workflow*) | El camino predefinido que sigue un ticket: sus estados y transiciones | Por hacer → En progreso → Listo para QA → Hecho |
| **Componente** (*component*) | Subsecciones del proyecto, como los pasillos de un supermercado (lácteos, limpieza, carnicería). Agrupan tickets | "Login", "Buscador", "Carrito" |
| **Etiqueta** (*label*) | Palabras clave o "hashtags" para categorizar y buscar tickets rápido | `android`, `regresión`, `urgente` |

📚 *TT C10*

> 🔄 **Actualización — de "issue" a "work item".** Desde 2025, Atlassian reemplazó en **Jira Cloud** el término *issue* por ***work item*** (elemento de trabajo) y *issue type* por ***work type***. La funcionalidad es la misma; en Jira Data Center (instalado en servidores propios) y en mucha documentación y avisos laborales se sigue usando *issue*. En español la interfaz muestra "elemento de trabajo"; en la práctica, todo el mundo sigue diciendo "ticket".
>
> 🔄 **Precisión sobre el flujo de trabajo.** El material dice que el *workflow* de Jira son "exactamente los estados del ciclo de vida del defecto según el ISTQB". El CTFL **no** define un flujo de estados obligatorio: cada organización configura el suyo en Jira. Lo que el CTFL pide es que **exista** un proceso de gestión de defectos (ver [Gestión de defectos](12-gestion-de-defectos.md), sección 2).

### 2.1 Tipos de ticket (*work types*)

> 📌 **Ampliación.** En un proyecto de software de Jira, los tipos estándar son:
>
> | Tipo | Para qué | Ejemplo |
> |---|---|---|
> | **Épica** (*epic*) | Un objetivo grande que agrupa historias | "Registro de postulantes" |
> | **Historia** (*story*) | Una funcionalidad con valor para el usuario | "TL-01 Registro con CV en PDF" |
> | **Tarea** (*task*) | Trabajo técnico o de otro tipo que no es una historia | "Configurar el entorno de QA" |
> | **Subtarea** (*sub-task*) | Parte de una historia o tarea | "Diseñar casos de prueba de TL-01" |
> | **Bug** | Un defecto | "El registro rechaza PDF de 4,8 MB" |
> | **Test** (lo agrega Zephyr u otra app) | Un caso de prueba | "Verificar registro con email válido" |
>
> **Respuesta al mini-desafío del material:** *"Tu Product Owner te pide registrar que hay que cambiar el color de toda la página principal la semana que viene. ¿Qué tipo de ticket elegís?"* → **No es un bug**: el sistema no está funcionando mal respecto de lo acordado, es un **cambio pedido**. Lo correcto es una **historia** (si aporta valor visible al usuario, por ejemplo un rediseño de marca) o una **tarea** (si es un ajuste técnico sin valor de negocio propio). Registrarlo como bug distorsiona las métricas de calidad (densidad de defectos, tasa de defectos por sprint).

### 2.2 ¿Quién usa Jira dentro del equipo?

Jira no es solo para QA:

| Rol | ¿Qué hace en Jira? |
|---|---|
| **Product Owner** | Crea historias de usuario y prioriza el *backlog* |
| **Scrum Master** | Organiza el sprint |
| **Developer** | Programa tareas y corrige bugs |
| **QA** | Ejecuta pruebas, crea bugs y valida correcciones |
| **PM** | Revisa métricas y el estado del proyecto |

📚 *TT C10*

> 🔄 **Precisión.** El material dice que usar herramientas de gestión como Jira "es un estándar oficial del ISTQB". El ISTQB **no** estandariza herramientas ni recomienda productos: describe **tipos** de herramientas y sus beneficios y riesgos (ver la sección 7). Jira es un estándar **de facto** de la industria, no del ISTQB.

---

## 3. Preparar el entorno de práctica

En la cursada, antes de explorar la interfaz, el proyecto se configuraba **importando una plantilla** ya armada (un archivo con tickets, historias y tareas del módulo de registro), siguiendo un video tutorial. Así se evita configurar todo a mano, y la técnica sirve para inicializar proyectos propios en el futuro.

Consejo de la cursada que vale como práctica de QA: si algo falla durante la importación, **no digas "no me anda"**: documentá qué estabas haciendo exactamente y adjuntá capturas como evidencia. Es tu primer reporte de bug.

**La plantilla "Módulo de registro - Jira".** Es un archivo **CSV** (texto separado por comas, que se abre con cualquier planilla de cálculo) con cinco columnas: `Issue ID` (un número interno de la importación), `Issue Type` (tipo de ticket), `Summary` (título), `Description` y `Parent ID` (el `Issue ID` del ticket padre). Así crea una jerarquía de tres niveles:

```mermaid
flowchart TD
    E["Épica 1<br/>Módulo 2: Registro de Postulante"] --> S["Historia 2<br/>TL-01 - Registro de Nuevo Postulante"]
    S --> T1["Subtarea 3 · TC-01.1<br/>Registro exitoso y redirección"]
    S --> T2["Subtarea 4 · TC-01.2<br/>Formato y unicidad del email"]
    S --> T3["Subtarea 5 · TC-01.3<br/>Seguridad de la contraseña"]
    S --> T4["Subtarea 6 · TC-01.4<br/>Restricciones de carga del CV"]
    S --> T5["Subtarea 7 · TC-01.5<br/>Envío con campos vacíos"]
```

| Issue ID | Issue Type | Summary | Description (resumida) | Parent ID |
|---|---|---|---|---|
| 1 | Epic | Módulo 2: Registro de Postulante | Formulario para crear cuentas de candidatos. | — |
| 2 | Story | TL-01 - Registro de Nuevo Postulante | Historia de usuario y **especificación de campos**: Nombre, Apellido, Email (único), Contraseña (8 a 16 caracteres, 1 mayúscula, 1 minúscula, 1 número), CV (PDF/DOCX, máximo 5 MB) y Términos y condiciones, todos obligatorios. | 1 |
| 3 | Sub-task | TC-01.1: Verificar Registro Exitoso y Redirección | Con los campos válidos, redirige a `login.html`. | 2 |
| 4 | Sub-task | TC-01.2: Verificar Validación de Formato y Unicidad de Email | Muestra el mensaje "Este email ya está en uso". | 2 |
| 5 | Sub-task | TC-01.3: Verificar Criterios de Seguridad de Contraseña | Cambia el borde del campo y muestra un mensaje de ayuda. | 2 |
| 6 | Sub-task | TC-01.4: Verificar Restricciones de Carga de CV | No admite un peso mayor a 5 MB ni un formato no válido. | 2 |
| 7 | Sub-task | TC-01.5: Verificar Prevención de Envío con Campos Vacíos | Validación nativa de HTML5. | 2 |

> 🔄 **Observaciones sobre la plantilla:**
> - Los casos de prueba se importan como **subtareas** de la historia porque un proyecto de Jira sin una app de pruebas no tiene el tipo de ticket *Test*. Con Zephyr instalado, lo habitual es crearlos como **tickets *Test*** y **vincularlos** a la historia (secciones 6 y 8): así cuentan en la cobertura de requisitos y se pueden ejecutar en ciclos.
> - El texto de cada subtarea dice "Criterio de aceptación a probar", pero los títulos son **casos de prueba** (TC = *test case*). Criterio y caso no son lo mismo: el criterio dice **qué** debe cumplirse; el caso, **cómo** se verifica (ver [Casos de prueba](10-casos-de-prueba.md)).
> - La historia dice "CV **máximo** 5 MB" (5 MB incluido) y la PO, en la pre-entrega, respondió "**menor a** 5 MB" (5 MB excluido). Las fuentes se contradicen justo en la frontera: en esta base vale la regla de la PO (ver [Requisitos e historias](06-requisitos-e-historias-de-usuario.md), sección 12.1, la ficha de referencia de TL-01).
> - TC-01.4 dice "no admite peso **mayor** a 5 MB": con la regla de la PO, también debe rechazar **exactamente** 5 MB.

📚 *TT C10* · plantilla "Módulo de registro - Jira" (anexo de la cursada). El video tutorial de importación no forma parte de las fuentes.

> 📌 **Para practicar por tu cuenta (2026):** Atlassian ofrece un **plan gratuito de Jira Cloud** para equipos chicos. Creá un proyecto con la plantilla **Scrum** y, desde el **Atlassian Marketplace**, instalá la prueba gratuita de una app de gestión de pruebas (Zephyr, Xray u otra). Para importar la plantilla, Jira permite cargar un archivo **CSV** desde la configuración del sistema (importación externa de CSV), mapeando cada columna a un campo: `Issue Type` → tipo de ticket, `Summary` → resumen, `Description` → descripción, `Issue ID` → identificador de la importación y `Parent ID` → padre. Las opciones exactas del menú cambian entre versiones de Jira Cloud: conviene seguir la documentación vigente de Atlassian.

---

## 4. Tour por la interfaz desde la perspectiva de QA

Al entrar a un proyecto hay muchos menús, pero el trabajo de QA se concentra en dos áreas: el **tablero** y el ***backlog***.

### 4.1 El tablero Scrum: el campo de juego del sprint

Es la vista principal de todos los días.

- **Columnas:** cada una representa un **estado**. El trabajo de QA vive principalmente en **"Listo para QA"**: tomamos los tickets que los programadores dejaron ahí, los probamos y, si todo está perfecto, los arrastramos a **"Hecho"**. Si encontramos un problema, los devolvemos a **"En progreso"**.
- **Tarjetas:** cada una representa un ticket (historia o bug). De un vistazo se ven el ID, el título y la foto de quien lo trabaja.

### 4.2 El *backlog*: la lista de deseos del producto

Acá vive el **futuro** del producto: la lista completa y priorizada de todo lo que el Product Owner quiere construir. Como probadores entramos al *backlog* para:

- **Mirar el futuro:** ver qué viene y pensar la estrategia de prueba con tiempo.
- **Participar en el refinamiento:** abrir los tickets para ayudar a redactar **criterios de aceptación** claros antes de que se empiece a programar (*shift-left*, ver [Requisitos e historias](06-requisitos-e-historias-de-usuario.md)).

📚 *TT C10*

> 📌 **Ampliación — buscar con JQL.** Jira tiene un lenguaje de consultas, **JQL** (*Jira Query Language*), muy útil para QA. Ejemplos:
>
> ```sql
> -- Mis tickets listos para probar en el sprint actual
> project = TL AND status = "Listo para QA" AND sprint in openSprints()
>
> -- Bugs abiertos de severidad alta o crítica del componente Registro
> project = TL AND type = Bug AND status != Done
>   AND component = "Registro" AND priority in (Highest, High)
>
> -- Bugs reabiertos en los últimos 30 días (para la métrica de reapertura)
> project = TL AND type = Bug AND status CHANGED TO "Reopened" AFTER -30d
> ```
>
> Las búsquedas se guardan como **filtros** y se muestran en **paneles** (*dashboards*) con gráficos: una forma rápida de armar el tablero de instrumentos de [Gestión de pruebas](11-gestion-de-pruebas.md), sección 4.

---

## 5. Taller: crear un reporte de bug en Jira

**Paso 1 — El botón "Crear".** En la barra superior siempre hay un botón grande **Crear** (*Create*). Al hacer clic se abre una ventana en el centro.

**Paso 2 — El esqueleto del ticket.**
- **Proyecto:** asegurate de estar en el correcto (por ejemplo, "Talento Lab Consultora").
- **Tipo de ticket:** **el campo que no podés errar**. Como encontramos un defecto, elegimos **Bug** (suele tener el ícono de un punto o un bicho rojo).

**Paso 3 — Completar el expediente.**
- **Resumen / título** (*summary*): claro y específico. *Ej.: "La pantalla de productos se bloquea al ordenar por precio de mayor a menor".*
- **Componente:** la parte afectada. *Ej.: "Catálogo".*
- **Descripción:** **el corazón del reporte**. Acá va la plantilla de [Gestión de defectos](12-gestion-de-defectos.md), sección 4:
  - *Pasos para reproducir:* 1. Iniciar sesión. 2. Ir al catálogo. 3. Hacer clic en ordenar por mayor a menor.
  - *Resultado esperado:* los productos se ordenan correctamente.
  - *Resultado real:* la página se congela y hay que forzar el reinicio del navegador.
- **Prioridad:** aunque en Jira la suele definir el Product Owner, la plataforma permite poner un valor inicial (Alta, Media, Baja).
- **Adjuntos:** la prueba del delito. Arrastrá la captura con el recuadro rojo o el video corto.

**Paso 4 — Crear.** Revisá que no haya faltas de ortografía y hacé clic en el botón azul **Crear**. Jira asigna un ID automático (por ejemplo, `TL-142`) y el ticket aparece en el tablero para que el equipo lo vea y lo trabaje.

📚 *TT C10*

> 📌 **Campos que conviene agregar en un proyecto real:** **entorno** (*environment*, campo nativo de Jira), **versión afectada** (*affects version*) y **versión de corrección** (*fix version*), **severidad** (no es un campo nativo: suele crearse como campo personalizado, porque *Priority* es otra cosa), **pasos para reproducir** como campo separado (algunas plantillas lo traen) y **vínculos** (*links*) a la historia afectada y al caso de prueba que falló (*"is caused by"*, *"relates to"*, *"blocks"*).
>
> **Plantilla de descripción** que se puede pegar en Jira (soporta formato Markdown simplificado):
>
> ```text
> *Contexto:* (historia / AC / caso de prueba)
> *Pasos para reproducir:*
> # ...
> # ...
> *Resultado esperado:* ...
> *Resultado real:* ...
> *Frecuencia:* x de y intentos
> *Entorno:* QA · build ... · navegador y versión · SO
> *Condiciones adicionales:* ...
> ```

---

## 6. Potenciar Jira: herramientas exclusivas para pruebas (Zephyr)

Jira es como un celular recién comprado: trae herramientas básicas muy útiles (calendario, notas, reloj), pero si querés editar videos profesionales tenés que descargar una aplicación específica.

Con Jira pasa lo mismo: por defecto es genial para seguir tareas y bugs, pero **no trae un tipo nativo para casos de prueba**. Por eso las empresas instalan aplicaciones (*apps* o *plugins*) de QA. En el mercado hay varias, como **Xray**, **Agile Test** y **Zephyr Essential**.

En el proyecto del curso se usa **Zephyr**: una herramienta muy intuitiva que agrega dentro de Jira todo lo necesario para el proceso de prueba y permite aplicar la gestión del proceso de prueba sin salir de la plataforma.

📚 *TT C10*

> 🔄 **Actualización — la familia Zephyr (SmartBear).** Los nombres cambiaron varias veces:
>
> | Nombre anterior | Nombre actual (2026) | Notas |
> |---|---|---|
> | Zephyr for Jira | **Zephyr Essential** | Renombrado *Zephyr Squad* en 2021, y *Zephyr Essential* en 2025 |
> | TM4J (*Test Management for Jira*) | **Zephyr** (ediciones *Standard* y *Advanced*) | Renombrado *Zephyr Scale* en 2020; luego integrado como edición de la familia Zephyr |
> | Zephyr Enterprise | Zephyr Enterprise | Producto independiente de Jira |
>
> Lo que el material llama "Zephyr Essentials" es **Zephyr Essential**. Las ediciones superiores agregan automatización sin código, sugerencias con IA e integraciones con CI/CD. Las alternativas más usadas siguen siendo **Xray** (Xblend) y **QMetry**, y fuera de Jira, **TestRail**.
>
> Fuentes: [Documentación de Zephyr (SmartBear)](https://support.smartbear.com/zephyr/docs/en/welcome.html) · [Guía de actualización de Squad a Zephyr Essential](https://support.smartbear.com/zephyr-squad-cloud-v1/docs/en/zephyr-squad-to-zephyr-essential-upgrade-guide.html) · [Zephyr Essential en Atlassian Marketplace](https://marketplace.atlassian.com/apps/1014681/zephyr-essential-test-management-for-jira?tab=overview).

### 6.1 Guía rápida: crear y ejecutar casos de prueba con Zephyr

Al instalar Zephyr, Jira gana un **nuevo tipo de ticket: Test** (caso de prueba). El flujo se divide en dos momentos:

**A. El diseño (escribir el guion)**

1. **Crear el ticket:** botón **Crear**, tipo **Test**, con un título claro (*"Verificar el registro con email válido"*).
2. **La sección *Test Details*:** al abrir el ticket aparece una sección especial con **tres columnas**, donde se vuelca lo de [Casos de prueba](10-casos-de-prueba.md):
   - ***Test step*** (paso): "1. Ingresar el email `test@test.com`".
   - ***Test data*** (datos): `test@test.com`.
   - ***Expected result*** (resultado esperado): "El campo se marca en verde, sin errores".

   Se agrega un paso debajo del otro hasta armar el guion completo.

**B. La ejecución (correr la prueba)**

1. **Crear un ciclo de prueba** (*test cycle*): como una **playlist** (¿te acordás de los *test sets*?). Agrupa los tests que se quieren probar hoy.
2. **Ejecutar** (*Execute*): Zephyr muestra el caso paso a paso y, al lado de cada uno, botones de colores:
   - 🟢 **PASS** (pasó): el sistema hizo lo esperado.
   - 🔴 **FAIL** (falló): el sistema hizo otra cosa. **Acá frenás y creás el reporte de bug.**
   - ⚪ **BLOCKED** (bloqueado): no pudiste probarlo porque algo lo impidió (por ejemplo, se cayó internet).

Con Zephyr se dejan atrás las planillas de Excel y se obtienen **métricas automáticas**: cuántas pruebas se hicieron y cuántas fallaron, en tiempo real.

📚 *TT C10*

> 📌 **Ampliación — buenas prácticas en Zephyr (y en cualquier herramienta de gestión de pruebas).**
> - **Vincular cada test a su historia** (*Link issue* → *"tests"* / *"is tested by"*). Es lo que habilita los informes de **trazabilidad** y de **cobertura de requisitos** ([Gestión de pruebas](11-gestion-de-pruebas.md), sección 2.2).
> - **Crear el bug desde la ejecución fallida**: Zephyr ofrece crear el defecto desde el paso que falló, y queda vinculado automáticamente a la ejecución, al test y (si existe) a la historia.
> - **Organizar en carpetas** por módulo y usar etiquetas (`smoke`, `regresion`, `p1`) para armar ciclos rápido.
> - **Un ciclo por build o por sprint** (por ejemplo, "Sprint 12 — Regresión — build 1.8.0-112"): así el historial muestra qué pasó en cada versión.
> - **Registrar el resultado real** en el paso que falló y adjuntar evidencia en la ejecución, no solo en el bug.
> - **Estados extra** habituales: *In progress* (en ejecución), *Not executed*, *Skipped / N/A*.
> - **Automatización:** los resultados de pruebas automatizadas (por ejemplo, de Cypress o Playwright en CI) se pueden **importar** a Zephyr o Xray mediante su API, para tener manuales y automatizadas en el mismo tablero.

---

## 7. Tipos de herramientas de prueba según el CTFL (FL-6.1.1)

> 📌 **Ampliación.** El CTFL clasifica las herramientas por la actividad que apoyan (no por marca):
>
> | Tipo | Apoya a | Ejemplos (2026) |
> |---|---|---|
> | **Herramientas de gestión** | Gestión del proceso, requisitos, pruebas, defectos, configuración | Jira + Zephyr/Xray, TestRail, Azure DevOps, Git |
> | **Herramientas de prueba estática** | Revisiones y análisis estático | Revisión en *pull requests*, ESLint, SonarQube |
> | **Herramientas de diseño e implementación** | Generar casos, datos y procedimientos | Generadores de datos (Faker), PICT (pares), asistentes con IA |
> | **Herramientas de ejecución y cobertura** | Ejecutar pruebas automatizadas y medir cobertura | Jest, Selenium, Cypress, Playwright, Postman/Newman |
> | **Herramientas de prueba no funcional** | Rendimiento, seguridad, accesibilidad | k6, JMeter, OWASP ZAP, axe |
> | **Herramientas DevOps** | *Pipeline* de entrega, *builds*, despliegue | GitHub Actions, GitLab CI, Jenkins, Docker |
> | **Herramientas de colaboración** | Comunicación | Slack, Teams, Confluence |
> | **Herramientas de escalabilidad y estandarización del despliegue** | Entornos | Máquinas virtuales, contenedores |
> | **Cualquier otra** que ayude a probar | — | Una planilla de cálculo, en algunos contextos |
>
> Beneficios y riesgos de la automatización: ver [Fundamentos de automatización](16-fundamentos-automatizacion.md).

---

## 8. Ejercicio práctico: diseñar casos de prueba en Jira con Zephyr

> **Origen:** TT Clase 10. Se conserva el enunciado técnico.

**Tarea:** analizar un requisito del tablero (la historia TL-01 importada con la plantilla de la sección 3) y documentar sus casos de prueba en Jira con Zephyr.

1. **Completar el guion en Zephyr:** abrir los tickets de tipo Test del sprint (si no están en el sprint activo, asignarlos) y, en la sección *Test details*, cargar paso a paso:
   - ***Test step***: qué acción hacer (ej.: *Ingresar contraseña inválida*).
   - ***Test data***: qué dato exacto usar (ej.: `1234`).
   - ***Expected result***: qué debe pasar (ej.: *Aparece un cartel rojo de "Contraseña insegura"*).
2. **Trazabilidad:** con la opción **Vincular** (*Link issue*), conectar cada test con la historia de usuario que cubre.
3. **Entregable:** una captura de un ticket Test terminado, con los pasos de Zephyr visibles.

**Se espera** pasar de un requisito general a un plan concreto y medible, con pasos tan claros como las instrucciones de un mueble: cualquier compañero nuevo debería poder ejecutar el test y marcar sin dudar PASS o FAIL.

### Resolución modelo

**Test `TL-T3` — Verificar la validación de la longitud mínima de la contraseña**
*Vinculado a:* `TL-01` (historia "Registro de Nuevo Postulante") con el vínculo **"tests"**; reemplaza a la subtarea TC-01.3 de la plantilla.
*Etiquetas:* `registro`, `bva`, `negativo` · *Prioridad:* Alta · *Precondición (campo de Zephyr):* el usuario está en el formulario de registro sin sesión iniciada; el email `qa.t3+001@ejemplo.com` no está registrado; el archivo `cv_valido.pdf` (2 MB) está disponible.

| # | *Test step* | *Test data* | *Expected result* |
|---|---|---|---|
| 1 | Completar "Nombre", "Apellido" y "Email" | `Ana` · `Pérez` · `qa.t3+001@ejemplo.com` | Los campos aceptan el texto sin errores |
| 2 | Adjuntar el CV y marcar la casilla de términos | `cv_valido.pdf` (2 MB) | El archivo queda cargado y la casilla, marcada |
| 3 | Escribir una contraseña de 7 caracteres en "Contraseña" | `Abcde12` | Mientras se escribe, el borde del campo indica error y se muestra el mensaje de ayuda de la longitud mínima |
| 4 | Hacer clic en "Registrarse" | — | El formulario no se envía; no se crea la cuenta |
| 5 | Agregar un carácter a la contraseña (8 en total) | `Abcde123` | El borde vuelve al estado normal y el mensaje de ayuda desaparece |
| 6 | Hacer clic en "Registrarse" | — | Se crea la cuenta y se redirige a `login.html` |

**Por qué está bien armado:**
- Los pasos 3 y 5 aplican **valores frontera** (7 inválido, 8 válido) sobre la regla de longitud ([Caja negra](07-tecnicas-caja-negra.md), sección 3), y ambas contraseñas cumplen las **demás** reglas (mayúscula, minúscula y número): si el sistema las rechaza o acepta, es por la longitud y nada más.
- Los pasos 1 y 2 dejan **todos** los demás campos obligatorios válidos, para que el resultado no dependa de otro campo (la misma observación que hizo la cátedra en la devolución de la pre-entrega, [Gestión de pruebas](11-gestion-de-pruebas.md), sección 9).
- Cada paso tiene **un dato exacto** y un **resultado observable**, así que cada uno se puede marcar PASS o FAIL por separado.
- El vínculo **"tests"** con `TL-01` hace que el test aparezca en el informe de trazabilidad y cuente en la **cobertura de requisitos**.
- *Variante:* también es válido dividirlo en dos tests (uno negativo y otro positivo); en ese caso, el positivo ya lo cubre el camino feliz `TL-T1`, y este test queda solo con los pasos 1 a 4.

**Ciclo de ejecución sugerido:** "Sprint 12 — Registro — build 1.8.0-112", con un test por subtarea de la plantilla: `TL-T1` (registro exitoso), `TL-T2` (email duplicado), `TL-T3` (longitud de la contraseña), `TL-T4` (CV de exactamente 5 MB) y `TL-T5` (campos vacíos).

---

## 9. Resumen

- **Jira** es el centro de comando del equipo: proyectos, tickets (*work items*) con ID único, tableros, flujos de trabajo, componentes y etiquetas.
- QA trabaja sobre todo en el **tablero** (columna "Listo para QA") y en el ***backlog*** (refinamiento y planificación anticipada).
- Un **bug** en Jira lleva título específico, componente, descripción con pasos/esperado/real, prioridad inicial y adjuntos; conviene sumar entorno, versión, severidad y vínculos.
- **Zephyr** agrega el tipo **Test** con pasos (*step / data / expected*), **ciclos de prueba** y ejecución con **PASS / FAIL / BLOCKED**, y genera métricas y trazabilidad si se vinculan los tests a las historias.
- Nombres actuales: **Zephyr Essential** (ex Squad) y **Zephyr Standard/Advanced** (ex Scale). Alternativas: Xray, QMetry, TestRail.
- El CTFL no evalúa marcas, sino **tipos** de herramientas.

---

📚 **Fuentes de este archivo:** Talento Tech — Clase 10 (completa: centro de comando, vocabulario, roles, preparación, tour, mini-desafío, taller de bug, Zephyr, guía rápida, ejercicio; sus preguntas para reflexionar están en [Gestión de pruebas](11-gestion-de-pruebas.md), sección 6) · ISTQB CTFL v4.0 Programa de Estudio (ES) / v4.0.1, sección 6.1 · [Atlassian Community — "Work" is the new collective term for all items you track in Jira (2025)](https://community.atlassian.com/forums/Jira-articles/It-s-here-Work-is-the-new-collective-term-for-all-items-you/ba-p/2954892) · Documentación de Zephyr (SmartBear)
