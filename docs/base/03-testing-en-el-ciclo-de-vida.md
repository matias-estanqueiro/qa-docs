# 03 · La prueba en el ciclo de vida del desarrollo de software

> **Capítulo CTFL:** 2.1 — La prueba en el contexto de un ciclo de vida de desarrollo de software (FL-2.1.1 a FL-2.1.6)
> **Fuentes:** Talento Tech Clase 2 (SDLC, modelos, Scrum) y Clase 8 (ambientes y ciclo de una versión) · IFTS 29 Semana 1 (entornos) · Programa de estudio CTFL v4.0 (ES) / v4.0.1 · Guía de Scrum 2020
> **Convenciones:** ver [00-indice-y-guia.md](00-indice-y-guia.md). 📌 = ampliación · 🔄 = actualización · ⚠️ = fuera del CTFL

---

## Objetivos de aprendizaje de esta unidad

**De las cursadas**

- Comprender cómo nos integramos como probadores dentro de las diferentes metodologías y ciclos de vida del desarrollo de software. *(TT C2)*
- Reconocer las fases del SDLC y la importancia de la participación temprana para detectar ambigüedades en los requisitos. *(TT C2)*
- Diferenciar los modelos tradicionales (cascada y modelo en V) frente a la flexibilidad del enfoque ágil y el marco Scrum. *(TT C2)*
- Entender el contexto técnico y los distintos ambientes donde se ejecutan y despliegan las pruebas. *(TT C8)*
- Comprender el ciclo de vida completo de una versión, desde el entorno local del desarrollador hasta producción. *(TT C8)*
- Comprender los diferentes entornos de un ciclo de desarrollo. *(IFTS S1)*

**Del CTFL v4.0.1 cubiertos aquí**

| Código | Nivel | Objetivo |
|---|---|---|
| FL-2.1.1 | K2 | Explicar el impacto del ciclo de vida de desarrollo elegido en la prueba |
| FL-2.1.2 | K1 | Recordar buenas prácticas de prueba aplicables a todos los ciclos de vida |
| FL-2.1.3 | K1 | Recordar ejemplos de enfoques de desarrollo guiados por la prueba |
| FL-2.1.4 | K2 | Resumir cómo DevOps puede afectar la prueba |
| FL-2.1.5 | K2 | Explicar el enfoque de desplazamiento a la izquierda (*shift-left*) |
| FL-2.1.6 | K2 | Explicar cómo las retrospectivas pueden usarse como mecanismo de mejora de procesos |

---

## 1. De la idea al producto: la necesidad de un mapa

La creación de software, desde una app simple hasta un sistema bancario complejo, no es un acto de magia: es un proceso de ingeniería complejo y metódico. Sin un plan claro, un proyecto se convierte rápidamente en un caos de requisitos mal entendidos, plazos incumplidos y costos descontrolados.

Para evitarlo, la industria creó "mapas" o "marcos de trabajo" que guían a los equipos desde la primera conversación sobre una idea hasta el lanzamiento y el mantenimiento posterior. Se los conoce como **ciclos de vida**, y nuestro rol como probadores **no es una ocurrencia tardía, sino una parte integral y estratégica** del recorrido.

📚 *TT C2*

---

## 2. El ciclo de vida del desarrollo de software (CVDS / SDLC)

El **SDLC** (*Software Development Life Cycle*; en el programa en español, **CVDS**, ciclo de vida de desarrollo de software) es el proceso formal y estructurado que define las fases necesarias para construir un producto de software. Es la columna vertebral de cualquier proyecto: su propósito es producir software de alta calidad que cumpla o supere las expectativas del cliente, dentro de los plazos y el presupuesto.

### 2.1 Fases del SDLC

| # | Fase | ¿Qué es? | Actividades | Entregable | Rol del probador |
|---|---|---|---|---|---|
| 1 | **Planificación y análisis de requisitos** | La fase más crítica. Analistas de negocio (*business analysts*) y gerentes de producto (*product managers*) se reúnen con los clientes e interesados (*stakeholders*) para entender sus necesidades. No se habla de tecnología, sino de problemas y objetivos de negocio. | Entrevistas, talleres, análisis de mercado | Documento de especificación de requisitos (**SRS**, *software requirements specification*) que describe en detalle qué debe hacer el sistema | Idealmente participa **revisando los requisitos** para buscar ambigüedades, omisiones o contradicciones. Un requisito claro es un requisito que se puede probar. |
| 2 | **Diseño del sistema y la arquitectura** | Arquitectos y diseñadores toman los requisitos (el "qué") y definen el "cómo" se va a construir. | Definir lenguaje, bases de datos, arquitectura (por ejemplo, microservicios), diseño de interfaz (UI/UX) | Documentos de diseño técnico, diagramas de flujo, prototipos de pantalla (*wireframes*) | 📌 Revisar diseños y prototipos; empezar a pensar condiciones de prueba de integración y de interfaz. |
| 3 | **Implementación o desarrollo (codificación)** | Los desarrolladores escriben el código fuente, traduciendo los planos a un producto funcional. | Escribir código, crear bases de datos, realizar **pruebas unitarias** (las hacen ellos mismos sobre pequeños fragmentos de código) | El código fuente, la primera versión funcional | 📌 Diseñar e implementar casos; colaborar en revisiones de código y en la automatización. |
| 4 | **Prueba** (*testing*) | Nuestra fase principal en modelos secuenciales: el equipo de QA ejecuta un proceso sistemático para encontrar defectos. | Diseñar casos de prueba, ejecutar pruebas funcionales y no funcionales, reportar bugs, verificar correcciones | Casos de prueba, reportes de defectos, informe final de pruebas | Ejecutar, reportar, confirmar correcciones, hacer regresión e informar. |
| 5 | **Despliegue** (*deployment*) | El software, después de pasar los filtros de calidad, se instala en los servidores de producción para que los usuarios finales accedan. | Plan de despliegue, instalación, migración de datos | El software funcionando en producción | 📌 Prueba de humo (*smoke test*) posterior al despliegue; verificación de la migración. |
| 6 | **Mantenimiento y soporte** | El ciclo no termina con el lanzamiento: el software se monitorea, actualiza y mantiene. | Corrección de bugs encontrados por usuarios, actualizaciones de seguridad, pequeñas mejoras | Nuevas versiones | 📌 **Prueba de mantenimiento**: confirmación y regresión de cada cambio (ver [04-niveles-y-tipos-de-prueba.md](04-niveles-y-tipos-de-prueba.md) §7). |

📚 *TT C2* (las celdas marcadas con 📌 son ampliación)

---

## 3. Modelos de desarrollo: las estrategias para recorrer el camino

Existen diferentes estrategias o "modelos" para organizar las fases del SDLC. Cada uno tiene ventajas y desventajas.

> 📌 **Ampliación — familias de modelos según el CTFL.** El programa menciona como ejemplos:
> - **Secuenciales:** cascada, modelo en V.
> - **Iterativos:** modelo en espiral, prototipado.
> - **Incrementales:** Proceso Unificado (RUP).
> - **Ágiles** (métodos y prácticas): Scrum, Kanban, Programación Extrema (XP), Lean IT.
> - **Prácticas de desarrollo guiadas por la prueba:** TDD, ATDD, BDD (ver §5).
> - **Otros enfoques:** diseño guiado por el dominio (DDD), desarrollo guiado por características (FDD).

### 3.1 Modelo en cascada (*waterfall*)

- **Concepto:** es el modelo más antiguo, **lineal y secuencial**. Cada fase del SDLC debe completarse al 100% antes de pasar a la siguiente. No hay vuelta atrás, como el agua en una cascada.
- **Ventajas:** muy simple de entender y de gestionar. La documentación es exhaustiva. Es ideal para proyectos pequeños con requisitos extremadamente claros que no van a cambiar.
- **Desventajas:** extremadamente rígido. Un cambio de requisitos a mitad de proyecto es catastrófico. **La prueba ocurre muy tarde**, lo que hace muy costosa la corrección de errores. El cliente no ve el producto hasta el final, lo que puede llevar a grandes sorpresas si lo construido no era lo que realmente quería.

```mermaid
flowchart LR
    R[Requisitos] --> D[Diseño] --> I[Implementación] --> P[Prueba] --> DE[Despliegue] --> M[Mantenimiento]
```

### 3.2 Modelo en V (verificación y validación)

- **Concepto:** es una evolución de la cascada que intenta resolver el problema de "probar al final". Vincula **cada fase de desarrollo con una fase de prueba correspondiente**, formando una "V".
- **Fases de desarrollo (bajando por la V):** análisis de requisitos → diseño de arquitectura → diseño de módulos → codificación.
- **Fases de prueba (subiendo por la V):** pruebas unitarias → pruebas de integración → pruebas de sistema → pruebas de aceptación (verifican los requisitos del negocio).
- **Ventaja clave:** enfatiza la **planificación de las pruebas desde el inicio**. Por cada cosa que se diseña, se planifica cómo se va a probar. Sin embargo, **la ejecución de las pruebas sigue ocurriendo tarde**.

```mermaid
flowchart TB
    subgraph izq["Desarrollo (bajando)"]
      direction TB
      RN["Requisitos de negocio<br/>(necesidades del usuario)"] --> RS["Especificación de<br/>requisitos del sistema"] --> AR["Diseño de arquitectura"] --> DM["Diseño de módulos /<br/>componentes"] --> CO["Codificación"]
    end
    subgraph der["Prueba (subiendo)"]
      direction BT
      PU["Prueba de componente<br/>(unitaria)"] --> PI["Prueba de integración"] --> PS["Prueba de sistema"] --> PA["Prueba de aceptación"]
    end
    CO --> PU
    DM -. "se planifica y verifica con" .-> PU
    AR -.-> PI
    RS -.-> PS
    RN -.-> PA
```

> 🔄 **Corrección de emparejamiento.** El material de Talento Tech indica que las pruebas de sistema "verifican el diseño de arquitectura". En la versión más difundida del modelo en V, la correspondencia es:
>
> | Lado izquierdo (base de prueba) | Lado derecho (nivel que la verifica o valida) |
> |---|---|
> | Requisitos de negocio / necesidades del usuario | Prueba de **aceptación** |
> | Especificación de requisitos del sistema | Prueba de **sistema** |
> | Diseño de arquitectura (de alto nivel) | Prueba de **integración** |
> | Diseño detallado de módulos | Prueba de **componente** (unitaria) |
>
> Con solo cuatro fases de desarrollo (como en el material) la prueba de sistema queda sin par; por eso aquí se agrega la especificación de requisitos del sistema. La idea de fondo no cambia: **cada nivel de prueba tiene su base de prueba en una fase de desarrollo**.

### 3.3 El modelo moderno: la filosofía ágil y el marco Scrum

El mundo del software cambia muy rápido y los modelos tradicionales resultan demasiado lentos. La filosofía **ágil** nació como respuesta a esta necesidad de flexibilidad. Se basa en cuatro valores clave del **Manifiesto Ágil** (2001), que valoran:

1. **Individuos e interacciones** sobre procesos y herramientas.
2. **Software funcionando** sobre documentación exhaustiva.
3. **Colaboración con el cliente** sobre negociación contractual.
4. **Respuesta ante el cambio** sobre seguir un plan.

> 📌 El Manifiesto aclara que **lo de la derecha también tiene valor**, pero se valora más lo de la izquierda. En ágil **sí** hay documentación y planificación: la necesaria, no más.

**Scrum** es el marco de trabajo más popular para implementar ágil:

- **Concepto:** en lugar de un gran proyecto largo, Scrum divide el trabajo en ciclos cortos de duración fija llamados **sprints** (en la práctica, de 1 a 4 semanas). Al final de cada sprint, el equipo entrega un **incremento** de software funcional.
- **Roles clave:**
  - **Product Owner:** la voz del cliente. Decide qué se construye y en qué orden.
  - **Scrum Master:** el facilitador. Elimina obstáculos y asegura que el equipo siga las reglas de Scrum.
  - **Equipo de desarrollo:** grupo auto-organizado de profesionales (desarrolladores, probadores, diseñadores, etc.) que construyen el producto. **El probador es parte del equipo, no una entidad externa.**
- **Ventajas:**
  - **Flexibilidad:** los cambios se incorporan al inicio de cada nuevo sprint.
  - **Retroalimentación temprana:** el cliente ve partes funcionales cada pocas semanas.
  - **Prueba continua:** la prueba no es una fase, es una actividad continua que ocurre todos los días dentro del sprint. Los bugs se encuentran y se corrigen casi de inmediato, reduciendo drásticamente los costos.

📚 *TT C1 (roles en Talento Lab), TT C2*

> 🔄 **Actualización — Guía de Scrum 2020.** La versión vigente de la Guía de Scrum (noviembre de 2020) introdujo cambios de vocabulario que conviene conocer:
> - Ya no habla de "roles" sino de **responsabilidades** (*accountabilities*): **Product Owner**, **Scrum Master** y **Developers** ("desarrolladores", que incluye a cualquier profesional que construya el incremento, también probadores).
> - Eliminó el término **"Equipo de desarrollo"**: existe un solo **Scrum Team** (Equipo Scrum) que incluye las tres responsabilidades, sin subequipos ni jerarquías.
> - El sprint dura **un mes o menos**; la guía no fija un mínimo. Los sprints de 1 a 4 semanas son la práctica habitual.
> - Agregó el **Objetivo del Producto** (*Product Goal*) como compromiso del *Product Backlog*, junto al Objetivo del Sprint y la Definición de Terminado.
>
> Fuente: [Guía de Scrum 2020 (scrumguides.org)](https://scrumguides.org/).

> 📌 **Ampliación — eventos y artefactos de Scrum (para ubicarte en el día a día).**
>
> | Evento | Qué pasa | Qué aporta el probador |
> |---|---|---|
> | **Sprint Planning** | Se elige qué entra al sprint y cómo se hará | Estima el esfuerzo de prueba, señala riesgos y dependencias de datos/entornos |
> | **Daily Scrum** (diaria) | Sincronización diaria de 15 minutos | Avance de pruebas, bloqueos (entorno caído, bug bloqueante) |
> | **Sprint Review** | Se muestra el incremento a los interesados | Estado de calidad, riesgos conocidos |
> | **Sprint Retrospective** | El equipo revisa cómo trabajó y acuerda mejoras | Propone mejoras de proceso de prueba (ver §8) |
> | *Refinamiento del backlog* (actividad continua, no evento formal) | Se aclaran y dividen historias | **Clave para QA:** detectar ambigüedades y acordar criterios de aceptación (ver [06-requisitos-e-historias-de-usuario.md](06-requisitos-e-historias-de-usuario.md)) |
>
> Artefactos: **Product Backlog** (lista priorizada de todo lo que se quiere), **Sprint Backlog** (lo elegido para el sprint) e **Incremento** (lo terminado, que cumple la Definición de Terminado). Ver DoR y DoD en [11-gestion-de-pruebas.md](11-gestion-de-pruebas.md).

---

## 4. Impacto del ciclo de vida en la prueba (FL-2.1.1)

> 📌 **Ampliación.** El modelo elegido cambia **cuándo**, **cuánto** y **cómo** se prueba:
>
> | Aspecto | Modelos secuenciales (cascada, V) | Modelos iterativos/incrementales y ágiles |
> |---|---|---|
> | Alcance y momento de las actividades | En fases tempranas, los probadores participan en **revisiones de requisitos, análisis y diseño de pruebas**. El código ejecutable aparece tarde, así que la **prueba dinámica no puede empezar** hasta etapas avanzadas | Cada iteración entrega un prototipo o incremento funcional: en **cada iteración** puede haber prueba estática y dinámica en todos los niveles |
> | Documentación | Extensa y formal | Más liviana; se privilegia la comunicación directa |
> | Técnicas | Predominan técnicas formales de diseño | Además de las formales, se usan mucho las **basadas en la experiencia** (exploratoria) |
> | Automatización | Útil, pero no imprescindible | **Necesaria**: los cambios frecuentes exigen **regresión rápida** y automatizada |
> | Retroalimentación | Lenta | Rápida |
>
> Además, el ciclo de vida influye en: los **niveles y tipos** de prueba que se aplican, el grado de **documentación**, la elección de **técnicas y enfoques**, el grado de **automatización** y el **rol y responsabilidades** del probador.

## 5. Buenas prácticas de prueba en cualquier ciclo de vida (FL-2.1.2)

> 📌 **Ampliación.** Sea cual sea el modelo, el CTFL recomienda:
> 1. **Cada actividad de desarrollo tiene su actividad de prueba correspondiente**, para que todo producto de trabajo pase por control de calidad.
> 2. **Cada nivel de prueba tiene objetivos específicos y diferentes**, para que la prueba sea lo bastante completa **sin redundancias**.
> 3. **El análisis y el diseño de la prueba de un nivel empiezan durante la fase de desarrollo correspondiente**, respetando el principio de prueba temprana.
> 4. **Los probadores participan en la revisión de los productos de trabajo en cuanto hay borradores disponibles**, para apoyar el *shift-left* (§7).

## 6. Enfoques de desarrollo guiados por la prueba (FL-2.1.3)

> 📌 **Ampliación (resumen; desarrollo completo en [18-tdd-atdd-bdd.md](18-tdd-atdd-bdd.md)).** Son enfoques donde **las pruebas se escriben antes que el código** y guían su desarrollo:
>
> | Enfoque | Qué guía | Quién escribe las pruebas | Formato típico |
> |---|---|---|---|
> | **TDD** (desarrollo guiado por pruebas) | El **código**, mediante casos de prueba de componente | Desarrolladores | Pruebas unitarias (Jest, NUnit, JUnit) |
> | **ATDD** (desarrollo guiado por pruebas de aceptación) | El desarrollo, a partir de **criterios de aceptación** acordados al diseñar el sistema | Todo el equipo, junto con el negocio | Casos de aceptación |
> | **BDD** (desarrollo guiado por el comportamiento) | El **comportamiento deseado**, expresado en lenguaje natural que entienden los implicados | Equipo + negocio | Gherkin: *Dado / Cuando / Entonces* |
>
> En los tres, las pruebas pueden **persistir como pruebas automatizadas** que protegen la calidad del código en futuras adaptaciones y refactorizaciones. Siguen el principio de prueba temprana y el *shift-left*.

## 7. DevOps y la prueba (FL-2.1.4)

> 📌 **Ampliación.** **DevOps** es un enfoque organizativo que busca la **sinergia entre desarrollo (incluida la prueba) y operaciones**, con autonomía de los equipos, retroalimentación rápida, cadenas de herramientas integradas y prácticas técnicas como la **integración continua (CI)** y la **entrega continua (CD)**.

```mermaid
flowchart LR
    C["Commit del<br/>desarrollador"] --> CI["CI: build +<br/>análisis estático +<br/>pruebas de componente"] --> A["Pruebas automatizadas<br/>de integración / API / UI"] --> ST["Despliegue a<br/>staging"] --> P["Despliegue a<br/>producción"] --> MO["Monitorización<br/>en producción"]
    MO -. "retroalimentación" .-> C
```

> **Beneficios para la prueba:**
> - Retroalimentación rápida sobre la calidad del código y sobre si los cambios afectan lo existente.
> - La CI promueve el *shift-left*: los desarrolladores envían código de alta calidad acompañado de pruebas de componente y análisis estático.
> - Procesos automatizados (CI/CD) que facilitan **entornos de prueba estables**.
> - Mayor atención a las **características no funcionales** (rendimiento, fiabilidad).
> - La automatización reduce la necesidad de **regresión manual** repetitiva.
> - Menor riesgo de regresión gracias a la escala y amplitud de las pruebas automatizadas.
>
> **Riesgos y desafíos:**
> - Hay que **definir y montar el pipeline** de entrega.
> - Hay que **introducir y mantener** las herramientas de CI/CD.
> - La automatización de pruebas **requiere recursos adicionales** y puede ser difícil de establecer y mantener.
>
> **Ojo:** aunque DevOps trae mucha automatización, la **prueba manual sigue siendo necesaria**, sobre todo desde la perspectiva del usuario (exploratoria, usabilidad).

## 8. Desplazamiento a la izquierda (*shift-left*) (FL-2.1.5)

> 📌 **Ampliación.** *Shift-left* significa **hacer las pruebas antes en el ciclo de vida** (moverlas "hacia la izquierda" en una línea de tiempo). Es la aplicación práctica del principio 3 (la prueba temprana ahorra tiempo y dinero). Buenas prácticas típicas:
> - **Revisar la especificación desde la perspectiva de la prueba**: estas revisiones suelen encontrar ambigüedades, incompletitudes e inconsistencias.
> - **Escribir los casos de prueba antes que el código** y ejecutar el código en un *harness* de prueba durante la implementación.
> - **Usar CI (y mejor, CD)**, con retroalimentación rápida y pruebas de componente automatizadas acompañando cada envío al repositorio.
> - **Completar el análisis estático** del código fuente antes de la prueba dinámica o como parte de un proceso automatizado.
> - **Hacer prueba no funcional desde el nivel de componente** cuando sea posible (por ejemplo, rendimiento de una función crítica), en lugar de esperar a la prueba de sistema.
>
> El *shift-left* puede requerir **formación, esfuerzo y costos adicionales** al principio, pero se espera que **ahorre esfuerzo y costos** después. Requiere que los implicados estén convencidos y lo apoyen.
>
> *Término relacionado (fuera del CTFL):* **shift-right** son las prácticas de prueba y observación **en producción** (monitorización, pruebas A/B, *feature flags*, *canary releases*), que complementan al shift-left.

## 9. Retrospectivas y mejora de procesos (FL-2.1.6)

> 📌 **Ampliación.** Las **retrospectivas** (o "lecciones aprendidas") se hacen al final de un proyecto, de una iteración, de un hito de entrega o cuando hace falta. Los participantes (no solo probadores: también desarrolladores, arquitectos, el *Product Owner*, analistas de negocio) discuten:
> - ¿Qué salió bien y conviene mantener?
> - ¿Qué no salió bien y podría mejorarse?
> - ¿Cómo incorporar las mejoras y mantener lo que funcionó en el futuro?
>
> Los resultados se registran (normalmente en el informe de compleción de la prueba). **Beneficios para la prueba:** mayor eficacia y eficiencia (implementando sugerencias de mejora de procesos), mejor calidad de los productos de prueba (revisándolos en conjunto), unión y aprendizaje del equipo, mejor calidad de la base de prueba (detectando y corrigiendo deficiencias en requisitos) y mejor cooperación entre desarrollo y prueba.

---

## 10. Los ambientes de trabajo (entornos)

### 10.1 La analogía de la cocina

Imaginá cómo un restaurante de alta cocina crea un plato nuevo. No pasa de la mente del chef a la mesa del cliente en un segundo:

- **La estación del chef (desarrollo):** el chef tiene una idea y experimenta en su mesada personal. Mezcla, prueba, se equivoca y vuelve a empezar. Es un entorno creativo, caótico e inestable. Nadie más prueba la comida en esta fase.
- **La cocina principal (QA):** con una receta base, el resto del equipo replica el plato una y otra vez en una cocina limpia y organizada, siguiendo la receta al pie de la letra para asegurar que se produce de forma consistente. Acá se ajustan los tiempos y se pulen los detalles.
- **La mesa de pase (staging):** antes de sumar el plato al menú, se prepara una versión final y se presenta bajo las luces del comedor, exactamente como la recibirá el cliente. El dueño da el visto bueno. Es el último ensayo general.
- **La mesa del cliente (producción):** el plato está en el menú y se sirve a quienes pagan. Es el entorno "en vivo", donde está en juego la reputación del restaurante.

Estos espacios separados y con propósitos distintos son exactamente análogos a los ambientes que usamos en la industria del software.

📚 *TT C8*

### 10.2 ¿Qué es un ambiente y por qué tener varios?

Un **ambiente** (o **entorno**) es un servidor o conjunto de servidores donde se instala y ejecuta una versión del software. En un sentido más amplio, es el contexto y conjunto de condiciones (hardware, software de base y configuración) bajo los cuales se desarrolla, prueba y usa el software (ver [02-fundamentos-calidad-y-testing.md](02-fundamentos-calidad-y-testing.md) §9.2).

La razón fundamental para tener varios es el **aislamiento**: las pruebas creativas y experimentales de los programadores no deben interferir con la prueba formal de QA, y las pruebas de QA **jamás** deben afectar a los usuarios reales.

### 10.3 Los cuatro entornos

```mermaid
flowchart LR
    DEV["DEV<br/>Desarrollo"] -->|"deploy"| QA["QA / Testing<br/>Prueba"] -->|"deploy"| STG["Staging<br/>Pre-producción / UAT"] -->|"release"| PROD["PROD<br/>Producción"]
```

| | **Desarrollo (DEV)** | **Prueba (QA / Testing)** | **Pre-producción (Staging / UAT)** | **Producción (PROD)** |
|---|---|---|---|---|
| **Propósito** | El "taller" de los desarrolladores: escriben código, depuran y hacen pruebas iniciales | Nuestro lugar de trabajo principal: probar en un ambiente controlado antes de producción | Último entorno antes de producción; "ensayo general" que emula producción | El entorno "en vivo" usado por los usuarios finales |
| **Dónde está** | Computadora del desarrollador o servidor compartido (accesible, por ejemplo, por VPN) | Servidor de pruebas | Infraestructura lo más parecida posible a producción | Infraestructura real |
| **Estabilidad** | Extremadamente inestable: puede que ni arranque porque lo están modificando | Estable y controlado, con una versión que los desarrolladores consideran "lista para probar" | Muy estable | El más crítico, "sagrado" y protegido |
| **Datos** | Locales, de desarrollo | **Datos de prueba**: nombres inventados, tarjetas falsas; nunca datos reales de clientes | Datos y tráfico limitados, lo más realistas posible | Datos y transacciones reales |
| **Qué se prueba** | Programación, depuración, pruebas iniciales y unitarias | Funcionalidad, rendimiento, seguridad; se reportan bugs y se verifican correcciones | Integración, aceptación (UAT por parte del cliente), validación, rendimiento pesado; también capacitación del personal | Solo verificaciones planificadas (por ejemplo, prueba de humo posterior al lanzamiento) |
| **Analogía** | La mesada desordenada del chef | La cocina principal | La mesa de pase | La mesa del cliente |

### 10.4 Detalle de cada entorno (material IFTS)

**Entorno de desarrollo.** Es el espacio donde se desarrolla el código y donde se comprueba que compila y ejecuta. Ventajas para los desarrolladores:

- pueden instalar todos los paquetes que necesiten;
- pueden organizar las carpetas a gusto;
- cualquier cambio queda en ese entorno hasta que el programador decida moverlo;
- las computadoras de desarrollo suelen ser potentes, así que el programa compila y se prueba rápido.

**Entorno de prueba (testing).** Es donde el probador ejecuta las pruebas y busca errores de las funcionalidades desarrolladas. No debería tener ninguna de las librerías y aplicaciones extra del entorno de desarrollo: **solo el software necesario para que el programa funcione**. El movimiento de código de desarrollo a prueba debe ser **muy frecuente**: cuanto antes se pruebe algo, antes se encuentran y arreglan los errores y antes llega a producción.

Su ventaja principal es que permite a administradores de la aplicación, clientes y otros miembros del equipo **conocer el comportamiento de la aplicación**, capacitarse y que el equipo de pruebas haga su trabajo. También permite probar el comportamiento cuando la aplicación **depende de respuestas de otro servidor**.

> **Ejemplo argentino:** si hacemos un software de facturación, debemos conectarnos con el servicio de facturación electrónica del fisco para generar la factura. Si probáramos contra el servicio real, generaríamos ventas que impactarían en nuestra situación impositiva, porque el organismo no puede distinguir ventas reales de pruebas. Por eso el fisco ofrece un **entorno de pruebas (homologación)**, donde se pueden emitir facturas falsas sin impacto real.

**Entorno de pre-producción (staging).** Es el último entorno antes de producción. Su objetivo es **emular producción** para probar el rendimiento y las actualizaciones: queremos ver que la aplicación funcione eficientemente y sin romper nada de lo que ya andaba. Aunque se busca que sea lo más parecido posible a producción, **no siempre hay recursos** para lograrlo; a veces simplemente no es posible.

> **Ejemplo:** en telecomunicaciones no se pueden tener satélites o cables telefónicos solo para pre-producción. Si queremos probar un software que maneja satélites, no podemos tener un "satélite de pre-producción" por el costo que implicaría.

**Entorno de producción.** Se llama así porque el software se usa para algo **productivo**, no solo para probar: es "el mundo real". **"Pasar a producción"** (o "pasaje a producción") es actualizar este entorno con los últimos cambios. Producción es muy difícil de replicar por la cantidad de tráfico, los usos no previstos que le dan los clientes y otros programas instalados en las máquinas de los usuarios que pueden ser incompatibles; por eso muchas veces aparecen defectos que no esperábamos. Debe ser **altamente confiable, escalable y optimizado para el rendimiento**, y **cualquier cambio debe pasar antes por los otros entornos**.

### 10.5 Caso integrador: software de factura electrónica

El material IFTS usa como hilo conductor un software de factura electrónica integrado con el organismo fiscal argentino:

1. **Desarrollo:** no está conectado al sistema en producción; se usa para programar, depurar y hacer pruebas iniciales; puede ser local o un servidor de desarrollo; no está destinado a uso público ni a operaciones reales.
2. **Prueba:** réplica aislada del entorno de producción; se simulan escenarios de uso real con datos de prueba; se hacen pruebas de rendimiento, seguridad y funcionalidad; los errores se identifican y corrigen antes de producción.
3. **Pre-producción:** similar a producción con datos y tráfico limitados; pruebas de integración, aceptación y validación; pueden probar usuarios finales o QA; sirve para capacitar al personal.
4. **Producción:** sistema en vivo que procesa transacciones reales. Allí ocurren, entre otras:
   - **Generación y envío de facturas** electrónicas según la normativa fiscal, en tiempo real, a los destinatarios.
   - **Registro de transacciones**: facturas, notas de crédito y débito y otros comprobantes, almacenados de forma segura para consulta y auditoría.
   - **Procesamiento de impuestos**: cálculo automático de IVA, ingresos brutos, percepciones, retenciones y otros tributos, que se informan al fisco.
   - **Almacenamiento y respaldo**: copias de seguridad de todos los datos fiscales para garantizar integridad y recuperación.
   - **Interacción con el organismo fiscal**: envío de facturación, pagos e informes requeridos.
   - **Soporte a usuarios** ante problemas técnicos o dudas.
   - **Auditorías y cumplimiento**, internas y externas.

Los entornos de prueba y pre-producción permiten identificar errores y garantizar la integridad y la conformidad con las regulaciones fiscales **antes** de operar en producción.

> 🔄 **Actualización.** El material nombra al organismo como **AFIP**. El Decreto 953/2024 (publicado el 25 de octubre de 2024) disolvió la AFIP y creó la **ARCA** (Agencia de Recaudación y Control Aduanero) como su continuadora jurídica, con las mismas funciones. El ejemplo es igual de válido; solo cambia el nombre. Fuente: [Boletín Oficial — Decreto 953/2024](https://www.boletinoficial.gob.ar/detalleAviso/primera/316055/20241025).

📚 *IFTS S1 · TT C8*

### 10.6 Regla de oro

Los probadores **nunca** "prueban" ni rompen cosas libremente en producción. Cualquier actividad allí debe estar cuidadosamente planificada (como una verificación rápida posterior al lanzamiento para confirmar que la página principal carga).

> 📌 **Ampliación — prácticas modernas.**
> - **Entornos efímeros** (*preview environments*): en muchos equipos con CI/CD, cada *pull request* levanta un entorno temporal automático (con contenedores) para probar ese cambio aislado y se destruye al cerrarse.
> - **Contenedores e infraestructura como código** (Docker, Kubernetes, Terraform) reducen la diferencia entre entornos ("en mi máquina funciona").
> - **Datos de prueba:** usar datos sintéticos o **enmascarados/anonimizados**; copiar datos reales de clientes a QA puede violar leyes de protección de datos (en Argentina, la Ley 25.326).
> - **Virtualización de servicios y *mocks*:** cuando un servicio externo no tiene entorno de pruebas, se simula (ver [17-pruebas-unitarias-y-dobles.md](17-pruebas-unitarias-y-dobles.md) y [15-testing-de-apis.md](15-testing-de-apis.md)).
> - La prueba de aceptación operativa y algunas prácticas de *shift-right* (monitorización, *feature flags*) sí ocurren en producción, pero **de forma controlada y planificada**.

---

## 11. El ciclo de una versión: del código al usuario

El software no salta mágicamente de un ambiente a otro. Sigue un proceso técnico claro:

| Paso | ¿Qué es? | Analogía |
|---|---|---|
| **1. Build** (construcción) | Proceso **automatizado** que toma todo el código escrito por los desarrolladores, lo compila, empaqueta y convierte en un único artefacto instalable. Cada build tiene un número único (por ejemplo, `version-2.5.1-build-342`). | Tomar las maderas sueltas, los tornillos y el manual de un mueble para armar y meterlos en una caja de cartón sellada. El build es esa "caja". |
| **2. Deploy** (despliegue) | Tomar un build e **instalarlo en un ambiente específico** (por ejemplo, hacer un deploy en QA para que puedas probar). | Llevar la caja a una habitación, abrirla y armar el mueble ahí. Hiciste un "deploy" en tu cuarto. |
| **3. Release** (lanzamiento) | Término de **negocio**: hacer el despliegue en producción y **abrir las puertas a todos los usuarios reales**. Es un evento importante que requiere coordinación entre desarrollo, QA y marketing. | La gran inauguración del local, con el mueble en la vidriera. |

**El flujo típico del día a día:**

```mermaid
flowchart LR
    B["Build"] --> DQ["Deploy a QA"] --> PQ["Pruebas en QA"] --> DS["Deploy a staging"] --> PF["Pruebas finales"] --> R["Release<br/>(deploy a PROD)"]
```

📚 *TT C8*

> 📌 **Ampliación — vocabulario que vas a escuchar.**
> - **Versionado semántico** (*SemVer*): `MAYOR.MENOR.PARCHE` (por ejemplo `2.5.1`). Cambia **MAYOR** si hay cambios incompatibles, **MENOR** si se agregan funciones compatibles y **PARCHE** si solo se corrigen errores. Te ayuda a estimar el alcance de la regresión.
> - **Release notes / changelog:** lista de cambios de una versión. Es una **base de prueba** valiosa: dice qué cambió y, por lo tanto, qué confirmar y dónde enfocar la regresión.
> - **Hotfix:** corrección urgente que se despliega a producción fuera del ciclo normal. Requiere confirmación y una **regresión acotada pero cuidadosa**.
> - **Rollback:** volver a la versión anterior si el release falla.
> - **Smoke test** (prueba de humo): verificación rápida de las funciones críticas después de cada deploy, para decidir si el build merece pruebas más profundas. Suele ser un **criterio de entrada** (ver [11-gestion-de-pruebas.md](11-gestion-de-pruebas.md)).
> - **Separar deploy de release:** con *feature flags* se puede desplegar código a producción **apagado** y "lanzarlo" (encenderlo) después, incluso para un porcentaje de usuarios.

---

## 12. Preguntas para reflexionar (con respuestas sugeridas)

**1. ¿Qué modelo de desarrollo (cascada o Scrum) elegirías si el cliente necesita ver avances del producto funcionando cada dos semanas?** *(TT C2)*

> **Scrum** (o cualquier modelo ágil/iterativo), con sprints de dos semanas. Cascada solo muestra el producto al final.

**2. Imaginá que una empresa decide ahorrar costos y elimina el entorno de QA, pidiéndote que pruebes directamente en producción. ¿Cuáles serían las consecuencias inmediatas para la reputación de la marca y la confianza del cliente?** *(TT C8)*

> - Los **usuarios reales verían los fallos** antes que nosotros, y algunos los sufrirían (cobros duplicados, datos perdidos, servicio caído).
> - Las **pruebas mismas generarían datos falsos** mezclados con los reales: pedidos de prueba que se despachan, facturas que se emiten, mails que llegan a clientes.
> - Riesgo de **violar normas de protección de datos** al operar con información real.
> - Imposibilidad de **probar casos destructivos** (cargas extremas, datos inválidos) sin dañar el servicio.
> - Resultado: reclamos, pérdida de ventas, daño a la marca y hasta sanciones legales. El "ahorro" sale muchísimo más caro.

**3. Un desarrollador entrega una nueva versión, pero el servidor de pruebas ni siquiera enciende y la página principal arroja error (falla la prueba de humo). Sabiendo que esto incumple un criterio de entrada, ¿por qué rechazar esa versión inmediatamente es una demostración de profesionalismo y no una falta de compañerismo?** *(TT C8)*

> Porque probar un build roto **desperdicia el tiempo de todos**: los casos no se pueden ejecutar, los "bugs" que se reporten serán ruido y la versión correcta se demora más. Rechazarlo rápido, con evidencia clara (captura del error, log, número de build), le da al desarrollador **retroalimentación inmediata** para corregir y protege el cronograma del equipo. Es aplicar un acuerdo del equipo (el criterio de entrada), no una decisión personal.

*(La pregunta de TT C8 sobre la Definición de Terminado está en [11-gestion-de-pruebas.md](11-gestion-de-pruebas.md).)*

---

## 13. Ejercicio práctico: el probador en cascada vs. en Scrum

> **Origen:** TT Clase 2. Se conserva el enunciado técnico.

**Objetivo:** demostrar cómo cambian las actividades, los tiempos y el enfoque de un probador entre un modelo tradicional (cascada) y uno ágil (Scrum).

**Escenario:** un módulo de registro de usuarios se compone de tres funcionalidades:

- **F1:** formulario de registro básico (nombre, email, contraseña).
- **F2:** carga de un archivo de CV.
- **F3:** envío de un email de bienvenida tras un registro exitoso.

**Consigna:** describí, en dos párrafos separados, cómo y cuándo te involucrarías como probador en estas tres funcionalidades si el proyecto siguiera:

1. **Cascada:** ¿en qué fase empezarías a probar? ¿Probarías las tres funcionalidades juntas o por separado? ¿Qué esperarías recibir del equipo de desarrollo antes de empezar?
2. **Scrum:** ¿sería posible probar F1 antes de que F3 esté completamente desarrollada? ¿Qué actividades de prueba (del proceso de prueba) harías durante la primera semana de un sprint en el que se construye solo F1?

**Se espera** que contrastes el "probar al final" de cascada con la "prueba continua e incremental" de ágil, usando el vocabulario de la unidad.

> Nota: la consigna original incluía un tercer punto sobre estructurar un reporte con pasos, resultado esperado y resultado obtenido, que corresponde al ejercicio de la Clase 1 (ver [02-fundamentos-calidad-y-testing.md](02-fundamentos-calidad-y-testing.md) §15).

### Resolución modelo

**En cascada.** Mi participación formal empezaría con la **revisión del documento de requisitos (SRS)** en la fase de análisis: allí puedo detectar ambigüedades, por ejemplo qué formatos y tamaño máximo admite el CV, qué reglas tiene la contraseña, si el email de bienvenida es obligatorio o qué pasa si el envío falla. En la fase de diseño prepararía el **plan de pruebas** y diseñaría los casos a partir de la especificación. Sin embargo, la **ejecución** solo podría empezar en la **fase de prueba**, cuando desarrollo termine **las tres funcionalidades** y entregue un build completo instalado en el entorno de QA. Por eso probaría F1, F2 y F3 **juntas, como un sistema integrado**, ejecutando primero los casos de cada función y luego el flujo completo registro → carga de CV → email. Antes de empezar esperaría recibir: el build desplegado en QA, notas de la versión, la documentación de requisitos y diseño aprobada, datos de prueba (cuentas de email de prueba, archivos de CV de distintos formatos y tamaños) y que se cumplan los criterios de entrada (por ejemplo, que la prueba de humo pase). Cualquier defecto encontrado en esa etapa sería costoso de corregir, porque ya pasó por diseño y codificación, y el cliente vería el módulo recién al final.

**En Scrum.** Sí, es posible y deseable **probar F1 antes de que F3 exista**: cada historia de usuario se construye, prueba y entrega por separado dentro del sprint, de forma incremental. Si F1 depende de F3 en algún punto (por ejemplo, el registro dispara el email), se puede usar un *stub* o simular el servicio de email. Durante la primera semana de un sprint dedicado a F1, sin esperar a tener código terminado, haría: **análisis** de la historia de F1 en el refinamiento, aclarando con el *Product Owner* reglas como la longitud y complejidad de la contraseña o los emails duplicados; acordaría **criterios de aceptación** en formato Dado/Cuando/Entonces; **diseñaría casos** con partición de equivalencia y valores frontera para los campos; prepararía **datos y el entorno** (implementación); y, en cuanto desarrollo suba un primer incremento a QA, haría **pruebas exploratorias tempranas** y ejecutaría los casos, reportando defectos en el día. En los sprints siguientes, al sumar F2 y F3, ejecutaría también la **regresión** de F1 (idealmente automatizada). El resultado: retroalimentación en días y no en meses, defectos más baratos de corregir y el cliente viendo F1 funcionando al final del primer sprint.

**Claves del vocabulario usado:** revisión de requisitos (prueba estática), plan de pruebas, criterios de entrada, build, entorno de QA, historia de usuario, criterios de aceptación, refinamiento, incremento, *stub*, regresión, prueba exploratoria, prueba temprana.

---

## 14. Resumen

- El **SDLC/CVDS** organiza el trabajo en fases: requisitos, diseño, implementación, prueba, despliegue, mantenimiento. El probador aporta valor en **todas**, no solo en "prueba".
- **Cascada** es secuencial y prueba al final. El **modelo en V** empareja cada fase de desarrollo con un nivel de prueba y adelanta la planificación, pero la ejecución sigue siendo tardía. **Ágil/Scrum** entrega incrementos en sprints con prueba continua dentro del equipo.
- El ciclo de vida elegido cambia el momento, la documentación, las técnicas y la automatización de la prueba.
- Buenas prácticas universales: cada actividad de desarrollo tiene su actividad de prueba, cada nivel tiene objetivos propios, el análisis empieza en la fase correspondiente y se revisan los borradores.
- **TDD, ATDD, BDD** escriben las pruebas primero. **DevOps** y **CI/CD** aceleran la retroalimentación. **Shift-left** adelanta la prueba. Las **retrospectivas** mejoran el proceso.
- **Ambientes**: DEV → QA → Staging → PROD, separados para aislar. Nunca se prueba libremente en producción.
- **Build → deploy → release**: armar la caja, instalarla en un ambiente, abrirla al público.

---

📚 **Fuentes de este archivo:** Talento Tech — Clase 2 (SDLC, modelos, ágil/Scrum, ejercicio), Clase 1 (roles Scrum en Talento Lab), Clase 8 (introducción, ambientes, ciclo de una versión, preguntas 1 y 2) · IFTS 29 — Semana 1 (§8: escenario y entornos de desarrollo, prueba, pre-producción y producción) · ISTQB CTFL v4.0 Programa de Estudio (ES) / v4.0.1, sección 2.1 · [Guía de Scrum 2020](https://scrumguides.org/) · Manifiesto Ágil (agilemanifesto.org)
