# Gestión de defectos, reportes y *Bug Advocacy*

> **Capítulo CTFL:** 5.5 — Gestión de defectos (FL-5.5.1)
> **Fuentes:** Talento Tech Clase 9 (completa) y Clase 4 (prioridad y severidad) · IFTS 29 Semana 3 (sección 10: registro y seguimiento de fallas) · IFTS 29 Semana 4 (completa: reporte de errores y *Bug Advocacy*) · Programa de estudio CTFL v4.0 (ES) / v4.0.1
> **Convenciones:** ver [Índice y guía](00-indice-y-guia.md). 📌 = ampliación · 🔄 = actualización · ⚠️ = fuera del CTFL

---

## Objetivos de aprendizaje de esta unidad

**De las cursadas**

- Documentar defectos de manera clara y profesional, comprender cómo se gestionan en un equipo de desarrollo y usar correctamente los atributos de un reporte, incluyendo severidad y prioridad. *(TT C9)*
- Conocer el ciclo de vida de los defectos, sus niveles de gravedad y los elementos básicos de un reporte. *(IFTS S3)*
- Aplicar la filosofía *Bug Advocacy*: motivar la corrección de errores, superar objeciones, reportar errores no reproducibles y escribir reportes claros y concisos. *(IFTS S4)*

**Del CTFL v4.0.1 cubiertos aquí**

| Código | Nivel | Objetivo |
|---|---|---|
| FL-5.5.1 | **K3** | Preparar un informe de defecto |

---

## 1. Introducción: el diagnóstico del mecánico

Imaginá que tu auto empieza a fallar y lo llevás al taller. Si le decís al mecánico "hacé algo, el auto hace un ruido raro", te va a mirar con frustración: no sabe por dónde empezar. ¿Es el motor? ¿Los frenos? ¿Pasa a la mañana o a la noche?

En cambio, si le presentás un diagnóstico detallado: *"Cuando voy a más de 80 km/h en cuarta, la rueda delantera derecha hace un ruido metálico repetitivo; te grabé un video para que escuches el sonido exacto"*, el mecánico sabe qué repuesto buscar y lo arregla en un par de horas.

En nuestro mundo, un **reporte de bug** es ese diagnóstico: el documento formal que le entregamos al desarrollador (el mecánico) para que pueda arreglar el código. **La calidad del reporte determina directamente la velocidad, la empatía y la eficacia con que se mejora el software.** Podés ser el mejor encontrando errores, pero si no sabés explicarlos, tu trabajo pierde todo su valor.

📚 *TT C9*

> 📌 **Ampliación — la gestión de defectos según el CTFL.** Encontrar defectos es uno de los objetivos de la prueba, así que hay que **gestionarlos** hasta su resolución. El proceso incluye un **flujo de trabajo** desde que se descubre una **anomalía** hasta que se cierra, y reglas para clasificarlas. Ojo: una anomalía reportada puede resultar ser un **defecto real** o **no** (un falso positivo, un cambio de requisito, un problema de datos o de entorno). Por eso se habla de "informe de defecto" o "informe de incidencia".
>
> **Objetivos típicos de un informe de defecto:**
> - dar a los responsables **información suficiente** para resolver el problema;
> - dar un **medio para rastrear** la calidad del producto;
> - dar **ideas para mejorar** el proceso de desarrollo y de prueba.

---

## 2. El ciclo de vida del defecto

### 2.1 El viaje de un bug (Talento Tech)

Un bug no es un mail que mandás y te olvidás. En herramientas como Jira, el bug pasa por un **flujo de estados** (como el seguimiento de un paquete del correo) que permite saber exactamente en qué escritorio está.

```mermaid
stateDiagram-v2
    [*] --> Nuevo: QA reporta
    Nuevo --> AbiertoAsignado: se confirma, prioriza y asigna
    Nuevo --> Rechazado: no es un defecto
    AbiertoAsignado --> EnProgreso: desarrollo lo toma
    EnProgreso --> Corregido: corrección subida a QA
    Corregido --> ListoParaQA
    ListoParaQA --> Cerrado: QA confirma la corrección
    ListoParaQA --> Reabierto: sigue fallando
    Reabierto --> EnProgreso
    Cerrado --> [*]
    Rechazado --> [*]
```

1. **Nuevo** (*New*): acabás de reportar el bug. Entró a la bandeja, esperando que el Product Owner lo lea.
2. **Abierto / Asignado** (*Open / Assigned*): el equipo confirmó que el bug es real, le asignó una prioridad y un desarrollador con nombre y apellido.
3. **En progreso** (*In progress*): el programador está revisando el código y buscando la solución.
4. **Corregido** (*Fixed / Resolved*): el desarrollador dice "listo, ya lo arreglé y subí la nueva versión a QA".
5. **Listo para QA / En verificación** (*Ready for QA*): **nos devuelven la pelota**. Hay que repetir los pasos exactos para comprobar que el arreglo funcionó (**prueba de confirmación**).
6. **Cerrado** (*Closed*): verificamos que el arreglo funciona y que el programador **no rompió otra cosa de rebote** (**regresión**). El ticket termina acá.
7. **Reabierto** (*Reopened*): probamos el arreglo, pero el bug sigue ahí. El ticket vuelve al desarrollador con un comentario: *"Sigue fallando en Chrome, revisalo de nuevo"*.
8. **Rechazado** (*Rejected*): el líder técnico dice "esto no es un defecto, el sistema está diseñado para funcionar así a propósito" (el famoso **"no es bug, es *feature*"**). El ticket se cancela.

📚 *TT C9*

### 2.2 Los estados según el material IFTS

Los defectos pasan por varias etapas a lo largo de su vida:

- **Activo:** los desarrolladores lo están investigando para encontrar la causa y arreglarlo.
- **En prueba:** vuelve a etapa de pruebas para ver si se corrigió.
- **Cerrado:** después de las nuevas pruebas se cierra, si se comprobó que está arreglado.
- **Reabierto:** el mismo error volvió a aparecer, encontrado por un usuario o un desarrollador.

El ciclo de vida **puede variar de una organización a otra**.

📚 *IFTS S3 · IFTS S4*

> 📌 **Ampliación — otros estados y resoluciones comunes.** Muchas herramientas distinguen el **estado** (dónde está el ticket) de la **resolución** (por qué se cerró). Resoluciones habituales: **Corregido**, **Duplicado** (ya existe otro reporte del mismo defecto; se vincula), **No se puede reproducir**, **Funciona según lo diseñado** (*works as designed*), **No se corregirá** (*won't fix*: es real, pero se acepta el riesgo), **Diferido** (se corrige en una versión futura). El CTFL no prescribe un flujo único: cada organización define el suyo.

---

## 3. Severidad y prioridad

### 3.1 Definiciones

- **Severidad** (gravedad; *severity*): el **impacto técnico o funcional** del defecto sobre el sistema.
- **Prioridad** (*priority*): la **urgencia** con que el **negocio** necesita que se resuelva.

| Severidad (TT C9) | Ejemplo |
|---|---|
| **Crítica** | El sistema queda bloqueado o se pierden datos |
| **Alta** | Una funcionalidad principal no funciona |
| **Media** | Una funcionalidad secundaria presenta fallos |
| **Baja** | Errores visuales o cosméticos |

| Prioridad (TT C9) | Ejemplo |
|---|---|
| **Alta** | Debe resolverse inmediatamente |
| **Media** | Puede planificarse para el próximo sprint |
| **Baja** | Puede esperar futuras versiones |

> **Aclaración:** habitualmente **QA propone la severidad**, mientras que la **prioridad** la define el **Product Owner, el Project Manager o los líderes** del proyecto.

📚 *TT C9* · Tablas y ejemplos complementarios en [Casos de prueba](10-casos-de-prueba.md), sección 4

### 3.2 La escala de gravedad del material IFTS

Los errores se gestionan en función de la **prioridad** y la **gravedad**. Los niveles de gravedad ayudan a identificar el impacto relativo de un problema en el lanzamiento de un producto. Las clasificaciones varían, pero suelen incluir algo como:

| Nivel | Descripción |
|---|---|
| **Bloqueante** | Impide continuar con el desarrollo o las pruebas del programa |
| **Crítico** | Caída de la aplicación (*crash*), pérdida de datos o pérdida grave de memoria |
| **Grave** | Pérdida importante de funcionalidad: menús que no funcionan, datos de salida muy incorrectos, dificultades que impiden total o parcialmente el uso |
| **Normal** | Una parte menor de un componente no funciona |
| **Leve** | Pérdida menor de funcionalidad, o un problema con alternativa: un inconveniente para los usuarios, pero pueden seguir usando el software |
| **Cosmético** | Problema estético, como una falta de ortografía o un texto desalineado |
| **Mejora** | Pedido de una nueva característica o funcionalidad |

Se suelen considerar **prioritarios** para su resolución los errores **bloqueantes, críticos y graves**.

📚 *IFTS S3*

> 📌 **Equivalencias.** Esta escala (de origen Bugzilla) se puede mapear a la de Talento Tech: Bloqueante y Crítico → **Crítica**; Grave → **Alta**; Normal y Leve → **Media**; Cosmético → **Baja**. "Mejora" no es un defecto: es un **pedido de cambio** y conviene registrarlo como otro tipo de ticket (historia o tarea).

### 3.3 Severidad ≠ prioridad: las cuatro combinaciones

> 📌 **Ampliación.**
>
> | | **Prioridad alta** | **Prioridad baja** |
> |---|---|---|
> | **Severidad alta** | La app se cierra al pagar. *Arreglar ya* | La app se cierra al exportar un informe anual que se usa una vez por año, y falta un mes. *Grave pero puede planificarse* |
> | **Severidad baja** | El logo de la empresa sale mal escrito en la portada el día del lanzamiento de una campaña. *Cosmético pero urgente* | Un texto de ayuda en una pantalla administrativa tiene un error de tipeo. *Puede esperar* |
>
> La primera pregunta para reflexionar de TT C9 (sección 9) es el caso clásico de **severidad baja y prioridad alta**.

---

## 4. La anatomía de un reporte de bug profesional

### 4.1 Los campos (Talento Tech)

Este es nuestro "diagnóstico final". Si le mandás a un desarrollador por chat "Hola, la página de pagos no anda", te va a detestar. Tenés que darle esto:

- **Título:** resumen breve, específico y fácil de entender.
  - ❌ *"La búsqueda no funciona".*
  - ✅ *"La pantalla de búsqueda se queda en blanco al ingresar más de 50 caracteres".*
- **Pasos para reproducir** (*steps to reproduce*): **la sección más importante**. Es la receta de cocina: una lista numerada y a prueba de errores. No asumas que el desarrollador sabe cómo llegar a esa pantalla.
  - *Ej.:* 1. Entrar a `https://www.ejemplo.com/login`. 2. Iniciar sesión con el usuario `test@test.com`. 3. Hacer clic en "Mi perfil".
- **Resultado esperado** (*expected result*): lo que dictaba el requisito o el sentido común de negocio.
  - *Ej.:* "El sistema debería mostrar mis datos personales en formato lista".
- **Resultado real** (*actual result*): lo que devolvió el sistema.
  - *Ej.:* "El sistema mostró una pantalla blanca con el mensaje 'Error 404'".
- **Evidencia** (*attachments*): **tu prueba irrefutable**. Siempre adjuntá una captura de pantalla (si podés, con un recuadro rojo en la zona del error). Si es un proceso largo, un video de 10 segundos. Una imagen evita horas de discusión.
- **Entorno** (*environment*): ¿dónde pasó? Un bug puede ocurrir en tu celular y funcionarle perfecto al desarrollador en su computadora.
  - *Ej.:* Navegador: Chrome 115. Dispositivo: iPhone 13. Entorno: QA.
- **Severidad** (sección 3).
- **Prioridad** (sección 3).
- **Estado:** en qué parte del ciclo de vida está (Open, In progress, Testing, Closed, Reopened).

📚 *TT C9*

### 4.2 Ejemplo de reporte (Talento Tech)

| Campo | Ejemplo |
|---|---|
| **ID** | BUG-015 |
| **Título** | El sistema rechaza archivos PDF válidos al registrarse |
| **Descripción** | Al intentar registrarse adjuntando un CV en PDF de 2 MB, el sistema muestra un error indicando que el formato no es soportado, aunque los criterios de aceptación establecen que los PDF están permitidos |
| **Pasos para reproducir** | 1. Ingresar al módulo Registro. 2. Completar todos los campos obligatorios. 3. Adjuntar un archivo `CV.pdf` de 2 MB. 4. Presionar "Registrarse" |
| **Resultado esperado** | El sistema acepta el PDF y completa el registro exitosamente |
| **Resultado real** | Aparece el mensaje: "Error: Formato no soportado" |
| **Evidencia** | Captura del mensaje de error y el archivo PDF usado en la prueba |
| **Entorno** | Navegador: Chrome 115 · Sistema operativo: Windows 11 · Ambiente: QA |
| **Severidad** | Alta (la funcionalidad de registro está afectada) |
| **Prioridad** | Media (debe resolverse en el corto plazo para no afectar a nuevos postulantes) |
| **Estado** | Open |

📚 *TT C9*

> 📌 **Comentario sobre el ejemplo.** La prioridad **media** es discutible: si el CV es obligatorio, **ningún** postulante puede registrarse y el módulo está bloqueado; la mayoría de los PO lo pondrían en prioridad **alta**. Es un buen ejemplo de por qué la prioridad la decide el negocio con información completa: en el reporte conviene aclarar el **alcance** ("¿falla con cualquier PDF o solo con algunos?") para que esa decisión sea correcta. Ver *Bug Advocacy* (sección 6).
>
> 🔄 **Versión del navegador.** "Chrome 115" es de 2023. Al reportar, usá la versión **exacta** que figura en `chrome://version` (o en "Acerca de"): los navegadores se actualizan cada pocas semanas y la versión importa para reproducir.

### 4.3 Las partes de un reporte según el material IFTS

**Elementos básicos** (IFTS S3, retomados en S4 para Trello):

- **Nombre:** un nombre representativo del problema.
- **Caso de prueba que lo encontró:** el caso que se estaba ejecutando, si se usó uno.
- **Pasos para reproducirlo:** un listado ordenado de todos los pasos necesarios para llegar al error. Si se repiten esos pasos, hay que llegar al mismo error.
- **Gravedad:** uno de los niveles de la sección 3.2. Los bloqueantes, críticos y graves suelen ser prioritarios.
- **Descripción:** qué ocurre y **por qué es un error**, comparando con lo que debería ser (los resultados esperados del caso). Suele incluir **capturas de pantalla** para ayudar a desarrollo.

**Reporte claro y conciso completo** (IFTS S4):

1. **Descripción del error:** breve pero precisa.
2. **Pasos para reproducirlo:** claros y específicos, incluyendo las acciones previas al error.
3. **Resultado esperado.**
4. **Resultado observado:** lo que sucedió realmente.
5. **Entorno de prueba:** configuración, sistema operativo, versión del software y cualquier otra información relevante.
6. **Comentarios adicionales:** posibles causas, impacto en el usuario, evidencia adicional (capturas, registros).
7. **Prioridad y severidad.**
8. **Responsable asignado**, si aplica.
9. **Fecha y hora del reporte.**
10. **Estado del error:** "Abierto", "En proceso", "Resuelto", "Cerrado".

Además: **número de error** (identificador único) y **errores relacionados** (con su número), y un apartado de **condiciones adicionales** (caminos alternativos que también provocan el error).

📚 *IFTS S3 · IFTS S4*

> 🔄 **Dos contradicciones del material, resueltas.**
> 1. IFTS S3/S4 dice que "**un error que no puede reproducirse no es un error**", pero IFTS S4 también dice "**siempre debemos reportar los errores no reproducibles**" (sección 7). La postura correcta es la segunda: un fallo observado y no reproducido **sigue siendo información valiosa**. Se reporta indicando claramente que no se pudo reproducir y con toda la información disponible.
> 2. IFTS S4 incluye "sugerencias para solucionar el problema" en los comentarios adicionales, pero luego aclara que **el trabajo del tester no es arreglar el error ni sugerir cómo arreglarlo**. La práctica recomendada: el reporte describe **el problema, su impacto y su alcance**; las hipótesis sobre la causa (por ejemplo, "parece que falla solo con nombres de archivo con tildes") **sí** suman, porque acotan la búsqueda; lo que no corresponde es decirle al desarrollador **cómo** escribir el código.

### 4.4 El informe de defecto según el CTFL (FL-5.5.1, K3)

> 📌 **Ampliación.** Contenido típico de un informe de defecto (basado en ISO/IEC/IEEE 29119-3):
>
> | Campo | Ejemplo |
> |---|---|
> | **Identificador único** | QA-231 |
> | **Título** con un resumen breve de la anomalía | El registro acepta un CV de exactamente 5 MB, aunque el límite es "menor a 5 MB" |
> | **Fecha** de observación, **organización** que reporta y **autor** (con su rol) | 23/11/2026 · Equipo QA · QA Trainee (probador) |
> | **Identificación del objeto de prueba y del entorno** | Registro de postulantes · build 1.8.0-112 · QA · Chrome 13x / Windows 11 |
> | **Contexto del defecto** | Caso TC-REG-005 · actividad: ejecución · nivel: sistema · técnica: valores frontera · datos: `cv_5mb_exactos.pdf` (5.242.880 bytes) |
> | **Descripción del fallo** para reproducirlo y resolverlo: pasos, registros, volcados de base de datos, capturas o grabaciones | 1. … 2. … 3. … + captura y nombre del archivo |
> | **Resultados esperados y reales** | Esperado: se rechaza con un mensaje de error específico y el campo queda vacío. Real: se acepta y se crea la cuenta |
> | **Severidad** (grado de impacto en los intereses de los implicados o en los requisitos) | Media |
> | **Prioridad** para corregir | Baja |
> | **Estado** | Abierto |
> | **Referencias** (por ejemplo, al caso de prueba o a la historia) | TL-01 / AC4 / TC-REG-005 (ver [Gestión de pruebas](11-gestion-de-pruebas.md), sección 9) |
>
> Parte de esta información la completan automáticamente las herramientas (ID, fecha, autor, estado). El CTFL espera que sepas **redactar** un informe completo a partir de un escenario (es K3): practicá con el ejercicio de la sección 10.

---

## 5. Escribir bien un reporte

### 5.1 Reglas de escritura (IFTS S4)

Es importante que el reporte se mantenga **lo más simple posible con la mayor cantidad de información posible**. El error debe ser **reproducible**, y eso puede implicar incluir imágenes o grabaciones en los pasos o en la descripción.

**Errores distintos, reportes distintos.**
- Si encontrás **dos errores distintos**, escribí **dos reportes**, aunque parezcan relacionados. Así los reportes se mantienen simples y el trabajo parece menos intimidante: psicológicamente, no es lo mismo arreglar dos errores chicos que uno muy grande.
- El equipo de desarrollo catalogará **un reporte como un error**: es nuestro trabajo separarlos. Si juntás dos errores en un reporte, es probable que se arregle uno y el otro no.
- Referenciá los **errores relacionados** con su número identificador.

**En la descripción, sé explícito.**
- Evitá frases como **"no funciona"**, **"se rompe"** o **"falla"**: no ayudan a replicar el error ni explican por qué es un error. También evitá descripciones extremadamente complicadas.
- Usá **oraciones simples y concisas**, evitando las subordinadas.
- Transmití la información necesaria para **replicar el error y encontrar su origen**.
- **Eliminá los pasos innecesarios:** analizá la secuencia y verificá si cada paso hace falta.
- **Destacá los pasos críticos.**

**Ejemplo — interfaz de venta.** Si al seguir los pasos originales notás que completar un campo obligatorio no afecta el resultado, podés omitirlo. Una vez identificados los pasos y condiciones críticas, se elimina el relleno:

> **Descripción:** error en la interfaz de venta al usar el campo "Con cuánto paga" para calcular el vuelto.
> **Pasos para reproducir:**
> 1. Seleccionar el producto A.
> 2. Ingresar que se paga con $500.
>
> **Resultado esperado:** el cálculo del vuelto es correcto.
> **Comentarios adicionales:** no es necesario describir el proceso de venta completo si el campo "Con cuánto paga" falla. Con estos pasos se visualiza el error (un posible mal cálculo del vuelto) sin incluir la selección de cliente, el tipo de factura u otros medios de pago.

Los pasos para reproducir **no tienen por qué ser los mismos** que los del caso de prueba que encontró el error: si se pueden simplificar, hay que hacerlo.

Si el error también ocurre bajo **condiciones levemente distintas**, incluilas en el reporte, pero no en un párrafo complejo: usá un apartado extra de **condiciones adicionales**.

📚 *IFTS S4*

> 📌 **Mejora del ejemplo.** Al ejemplo del vuelto le falta el dato clave: **el precio del producto A y el vuelto que mostró el sistema**. "El cálculo del vuelto es correcto" no es un resultado esperado verificable. Versión mejorada: *"Precondición: el producto A cuesta $320. Esperado: vuelto $180. Real: vuelto $820 (parece sumar en lugar de restar)."*

### 5.2 Recordatorios sobre el rol del probador (IFTS S4)

- El reporte **no** tiene una sección de "sugerencia" o "cómo arreglarlo".
- El trabajo del probador **no** es arreglar el error **ni sugerir cómo arreglarlo**.
- El trabajo del probador **sí** es reportar el error **llegando a la raíz del problema**.
- El equipo de desarrollo sabe hacer su trabajo: cuando arreglen el error, sabrán cómo.

### 5.3 Ejemplos de reportes del material IFTS

**Ejemplo 1 — Autenticación en la app móvil.**

> **Asunto:** Error en la función de autenticación
> **Descripción:** al intentar iniciar sesión en la aplicación móvil, se produce un error que impide a los usuarios acceder a sus cuentas.
> **Paso a paso:**
> 1. *(Abrir la aplicación.)*
> 2. Ingreso mi nombre de usuario y contraseña.
> 3. Hago clic en "Iniciar sesión".
>
> **Mensaje de error:** "Error de autenticación. Inténtelo de nuevo".
> **Comportamiento esperado:** debería poder iniciar sesión sin problemas.
> **Fecha y hora:** 15 de octubre de 2023, 14:30.
> **Información adicional:** Dispositivo: iPhone X con iOS 15 · Versión de la aplicación: 2.5.0 · Conexión: Wi-Fi estable · Historial de uso: no había experimentado este problema antes · Capturas de pantalla adjuntas.
>
> Este error afecta la experiencia del usuario y debe resolverse lo antes posible. Avísenme si necesitan más detalles o pruebas adicionales.

> Nota de edición: en el PDF, el paso 1 dice "ab" (texto incompleto). Se reconstruye como "Abrir la aplicación".
>
> 📌 **Qué le falta para ser un buen reporte:** qué **usuario** se usó (¿cualquiera? ¿uno en particular?); si las credenciales son **válidas** (si no, ¡el mensaje es correcto!); si ocurre **siempre** o a veces; si ocurre en **otros dispositivos** o solo en iOS 15; y la **severidad**. Con "usuario `qa.ios@ejemplo.com` con contraseña válida (verificada en la web), 5 de 5 intentos, también en iOS 17, no ocurre en Android", el desarrollador sabría por dónde empezar.

**Ejemplo 2 — Error 25 en Trello.** El material muestra un reporte en una tarjeta de Trello, primero incompleto y luego completo:

> **Error 25 – Error al recrear una venta anulada**
> **Persona que lo reporta:** *(nombre)* · **Fecha de reporte:** 12 de julio de 2022 · **Errores asociados:** – · **Caso de prueba que lo encontró:** ninguno; reportado por un cliente.
> **Pasos para reproducir:**
> 1. El cliente fue al informe de ventas anuladas.
> 2. El cliente seleccionó la venta 6835453.
> 3. El cliente seleccionó la opción "Recrear venta".
>
> **Gravedad:** Alta.
> **Descripción:** cuando se recrea una venta anulada, NO trae los datos del cliente. Solo trae los artículos. Falta que traiga los datos de ese cliente, el medio de pago y también la factura asociada.
> **Condiciones adicionales:** este error ocurre sin importar si la venta tiene o no una factura asociada.
> **Adjuntos:** error mostrado desde la consola de Chrome · error que muestra el software.

La primera versión de la tarjeta no tenía **número de error**, **persona que reporta**, **fecha**, **errores asociados** ni **condiciones adicionales**: son justamente los ítems que la sección "Escritura en los reportes" agrega.

📚 *IFTS S4*

---

## 6. *Bug Advocacy*: lograr que los defectos se corrijan

### 6.1 ¿Qué es?

En inglés, *advocacy* significa **abogacía o defensa**. Literalmente sería "defensa de errores", aunque ese término no se usa en español y no hay bibliografía con ese nombre. Igual da una idea de qué implica.

Quien recién aprende podría decir que *Bug Advocacy* es **el arte de defender de forma persuasiva la corrección de errores**. Quienes la practican hace tiempo dirían que va más allá de hacer campaña para que se arreglen: se trata de fomentar y defender:

- **La calidad.** Gerald "Jerry" Weinberg define la calidad como **"valor para alguien"**. *Bug Advocacy* pone el énfasis en el **valor perdido** a causa de los errores.
- **Los clientes.** Las distintas personas interesadas en un software tienen percepciones distintas de qué es valioso. Un cliente externo (un usuario) no necesariamente valora lo mismo que un cliente interno (un desarrollador). Hay que mirar el software desde **todas las perspectivas**.
- **El éxito del producto.** El éxito a largo plazo viene de la aceptación de los usuarios y de decisiones conscientes. *Bug Advocacy* muestra la información de los problemas para que los involucrados **decidan de forma consciente y bien informada**.

**Lo que *Bug Advocacy* NO es:**
- avergonzar a los desarrolladores;
- defender cualquier tema aleatorio y poco importante;
- mostrar una imagen errónea del software con historias "interesantes" pero exageradas.

No se trata de promover la corrección de **cualquier** error, sino de **los errores clave y de más valor**, anticipando las objeciones del equipo. Con esta filosofía queremos evitar pérdidas de valor futuras, promover una calidad consciente, prevenir errores de comunicación y **construir nuestra credibilidad** como probadores.

### 6.2 ¿Cómo usarla?

El Dr. **Cem Kaner** dice que **el mejor probador no es el que encuentra más defectos ni el que avergüenza a más desarrolladores, sino el que logra que se corrijan más defectos**.

Hay consideraciones según la etapa del proyecto:

- **Inicio y mitad del proyecto:** identificar errores temprano da ventaja. Es muy fácil defender la corrección de **problemas de diseño**, de **experiencia de usuario (UX) e interfaz (UI)** y de **usabilidad**.
- **Etapas tardías y finales:** hay que concentrarse en los **problemas grandes y críticos**. Los del punto anterior ya no se priorizarán por la cercanía de las fechas de entrega.

Hay que convencer al equipo de que use su tiempo en corregir **nuestro** error (sí, el error también es nuestro, no solo del desarrollador que lo introdujo) en lugar de desarrollar cosas nuevas o corregir otros. Un producto puede tener miles de errores y el nuestro ser solo uno: hay que hacerlo notar y abogar por su corrección.

Dos objetivos fundamentales:
- **Motivar al "comprador":** que el desarrollador **quiera** arreglar el error, no que lo haga solo "porque tiene que".
- **Superar las objeciones:** las excusas, motivos y explicaciones para no arreglarlo.

### 6.3 Motivar para arreglar errores

Al reportar un error, los propios desarrolladores suelen ser la **primera línea de defensa** contra corregirlo. Suena contradictorio, pero ocurre: por ego, porque no creen que sea grave, porque ya están con otra cosa y no quieren volver a algo viejo. Siempre tienen su motivo, así que hay que lograr que "compren" la idea de arreglarlo.

**El error que encontramos es nuestro.** No es solo del desarrollador ni del analista funcional: es de todos. Es nuestra responsabilidad que reciba la atención necesaria.

**Motivos por los que un desarrollador querrá arreglar un error sin necesidad de convencerlo:**
- El problema **se ve muy mal** ante usuarios y clientes externos.
- **Afecta a muchos usuarios.**
- Encontrar la causa y arreglarlo será **relativamente fácil**.
- Un error similar **avergonzó a un competidor** o a la propia organización.
- Alguien con **poder e influencia** (un jefe) dijo que hay que arreglarlo sí o sí.
- Tenemos una **excelente relación** con el desarrollador y nos "hace el favor". (No nos está haciendo un favor, pero así lo verá, y desde ahí partimos.)

**El seguimiento antes de reportar.** Al encontrar un fallo, a veces vemos un **síntoma** y no el error real. Antes de reportar, hay que investigar para mostrar que el defecto es:
- **más serio** de lo que aparenta a primera vista, o
- **más general** de lo que aparenta a primera vista.

Si el error es serio o grave, el desarrollador estará más dispuesto a arreglarlo. Lo mismo con los errores generales, porque afectan a más personas.

### 6.4 Error 1: en la programación — los tres tipos de seguimiento

Cuando encontramos un error de programación, encontramos al software en un **estado distinto a las intenciones del desarrollador** y que probablemente no esperaba: el programa está en un **estado vulnerable**. Si seguimos probando alrededor de ese error, probablemente descubramos que el impacto real de la falla subyacente es **mayor** de lo que parece: caídas del sistema o información corrupta.

Cem Kaner, experto reconocido en calidad y pruebas de software, propone **tres tipos de seguimiento**:

1. **Variar nuestro comportamiento:** cambiar las condiciones en que se da el error, modificando un poco los **pasos** del caso de prueba.
2. **Variar las opciones y la configuración del programa:** cambiar el entorno del programa, modificando un poco las **precondiciones** del caso.
3. **Variar el entorno de software y hardware:** probar exactamente lo mismo en **otra máquina o servidor**.

> El material complementa este tema con un video ("MPS – Acerca de las propuestas del Doctor Cem Kaner") que no forma parte de las fuentes.
>
> 📌 **Ejemplo de seguimiento.** Encontrás que al subir un CV con tildes en el nombre, el archivo se descarga con caracteres raros. *Variar comportamiento:* ¿pasa también con ñ? ¿con espacios? ¿con nombres en otros alfabetos? *Variar configuración:* ¿pasa si el perfil está en inglés? *Variar entorno:* ¿pasa en Firefox y en la app móvil? Si descubrís que **todos los nombres con caracteres no ASCII** fallan en todos los navegadores, el defecto es **más general** de lo que parecía, y si además las empresas no pueden abrir esos CV, es **más serio**.

### 6.5 Error 2: "en mi máquina funciona"

Un motivo típico para no arreglar un error es **"en mi máquina funciona"** (hay miles de chistes en internet con esta frase).

Los errores que ocurren en el entorno de prueba pero no en la máquina del desarrollador tienen **mucha menos credibilidad** que los que ocurren en todos lados. Credibilidad significa **ser tomados en serio** y que el error se arregle. Si el error **depende de la configuración**, el reporte será mucho más creíble si **identifica la configuración** que lo provoca: el desarrollador sabrá que no aparece en todas las computadoras y estará abierto a probar esas configuraciones para depurarlo.

**La técnica de las dos máquinas.** En un caso ideal, se prueba en dos máquinas:

- **La primera:** el flujo principal de pruebas se hace en la mejor máquina disponible: el mejor procesador, el sistema operativo al día, una gran placa de video, mucho disco y RAM, internet por cable.
- **La segunda:** al encontrar un error, se intenta replicar en una máquina "tortuga": procesador distinto y más viejo, teclado de baja calidad, sin placa de video, apenas la RAM necesaria, lenta y con poco disco.

Esto permite dos cosas:
- **Confirmar si el error ocurre (o no) en configuraciones distintas.** Si ocurre en una y no en la otra, es un error **dependiente de la configuración**.
- **Validar el paso a paso.** Si se puede ejecutar sin problemas en ambas máquinas, la descripción es muy buena.

Replicar en una segunda máquina da muchos beneficios y es muy buena práctica, aunque no siempre es posible.

> 📌 **Equivalentes actuales de la "máquina tortuga":** perfiles de **throttling** de CPU y red en las DevTools del navegador; granjas de dispositivos en la nube (BrowserStack, Sauce Labs, LambdaTest); máquinas virtuales o contenedores con versiones distintas; y celulares de gama baja reales, que siguen siendo insustituibles para la experiencia móvil.

### 6.6 Identificando errores: ampliando los valores límite

En la semana 2 vimos el análisis de valores límite: se enfoca en situaciones límite, donde surgen la mayoría de los problemas. Pero **una vez que encontramos un error en un límite**, hay que preguntarse: **¿también ocurre con valores que no son límite?**

Hay que probar **valores no límite**: valores "fáciles" que no deberían dar problemas.

- **Si el error se replica con valores normales,** hay que reportarlo de inmediato, referenciando principalmente **los valores normales y no límite**. Eso le da **más credibilidad** al reporte (nadie podrá decir "es un caso rebuscado").
- **Si no se replica con valores normales pero sí en los extremos,** hay que explorar un poco más **cerca de los límites**: ¿es un problema de un **valor límite exacto** o de un **rango** cercano al límite?

En cualquier caso, hay que reportar **todos los incidentes** para que el error se tome en serio.

> **En resumen:** la relación entre valores límite y no límite al reportar errores es clave para mejorar la calidad: permite identificar problemas en distintas condiciones y garantiza que los errores se aborden de forma efectiva.

### 6.7 Superando resistencias: las objeciones típicas

Motivos por los que el equipo de desarrollo puede resistirse a arreglar un error:

1. **"En mi máquina funciona".** Si no pueden replicarlo, probablemente se resistan. Suelen pensar que si para ellos no es un problema, no lo es para nadie.
2. **Los pasos son "extraños" o "complicados".** Lo desestiman pensando que nunca afectará al usuario: "es tan difícil de reproducir que el usuario promedio nunca lo haría".
3. **No hay suficiente información para reproducirlo.** Si deben esforzarse mucho para descubrir cómo replicarlo, probablemente lo desestimen: nadie quiere pasar horas adivinando pasos, y sin reproducirlo no pueden depurarlo.
4. **No comprenden el reporte.** Si es muy complejo de leer, desestimarán los errores que contiene.
5. **"Son errores poco realistas".** Ocurre con casos de valores límite muy específicos: "ese valor no se va a dar nunca".
6. **Arreglarlo lleva mucho trabajo y tiempo** y no les parece suficientemente importante.
7. **El arreglo introducirá mucho riesgo** en el código. Si el error no es crítico pero se relaciona con componentes críticos, tienen la objeción "perfecta".
8. **No se percibe impacto en los usuarios.**
9. **"No es importante".** Errores de severidad baja o en funciones poco usadas; muy común con errores **cosméticos** (ortografía, colores, textos).
10. **A la administración no le importa.** Si quienes gestionan el proyecto no tienen interés, el equipo puede decidir no arreglarlo porque nadie lo obliga.
11. **No le caemos bien al equipo.** Es común que desarrolladores y probadores no tengan buena relación, porque el probador busca errores en su trabajo. *Bug Advocacy* intenta evitarlo, pero no todos los probadores la siguen; cuando el equipo no está contento con un probador, se resiste a arreglar sus errores.

> 📌 **Cómo responder a cada objeción (síntesis):**
>
> | Objeción | Respuesta del probador |
> |---|---|
> | 1. "En mi máquina funciona" | Identificar la configuración que lo provoca; dos máquinas; datos del entorno exactos |
> | 2. Pasos extraños | Simplificar los pasos; buscar un camino "normal" que también lo provoque (sección 6.6) |
> | 3. Falta información | Pasos completos, datos exactos, evidencia, registros (*logs*) |
> | 4. No se entiende | Reescribir: título claro, oraciones cortas, un error por reporte (sección 5.1) |
> | 5. Poco realista | Mostrar que también ocurre con valores normales o que hay usuarios reales en esa situación |
> | 6. Mucho trabajo | Mostrar el impacto (cuántos usuarios, cuánto dinero) para que el negocio decida |
> | 7. Mucho riesgo | Aceptarlo como decisión de negocio documentada (riesgo residual), no como excusa |
> | 8 y 9. Sin impacto / no importante | Traducir a impacto de negocio: abandono, reputación, accesibilidad, costo de soporte |
> | 10. A la gestión no le importa | Llevar la información al informe de avance y a la reunión *Go/No-Go* |
> | 11. Mala relación | Comunicación constructiva, centrada en el producto, sin culpas (ver [Fundamentos](02-fundamentos-calidad-y-testing.md), sección 13.2) |

📚 *IFTS S4*

---

## 7. Errores no reproducibles

**Siempre hay que reportar los errores no reproducibles.** Aunque no sepamos reproducirlo de forma consistente, si lo reportamos, el equipo de desarrollo probablemente pueda descubrir el problema subyacente y arreglarlo.

Este apartado ataca las objeciones **1** ("en mi máquina funciona") y **3** (falta de información). No se pueden eliminar del todo, pero se mitiga su impacto **describiendo el fallo lo más precisamente posible**:

- **Copiar textualmente cualquier mensaje** que dé el software: ayudará a encontrar el punto del error. Si el mensaje es poco común, se encuentra fácil en el código.
- **Escribir todo lo que recordamos, en el momento**, para no olvidar más cosas. Al escribir, preguntarse si realmente hicimos los pasos tal cual los escribimos; si no estamos seguros, **dejarlo aclarado**, diferenciando lo que recordamos con certeza de lo que no.
- **Escribir las pruebas que hicimos antes** de encontrar el error: puede ser una **reacción tardía** a algo anterior. Si el equipo conoce esa información, puede buscar esas reacciones en el código.
- **Revisar el sistema de seguimiento de errores** en busca de fallas similares: puede haber un patrón más grande.

El material cita a **Watts Humphrey** (ingeniero estadounidense conocido como "el padre de la calidad del software"):

> *"Los errores no reproducibles son errores del tester; los errores de programación son errores de los desarrolladores."*

> Nota de edición: no se pudo verificar la fuente exacta de esta cita. Interpretala como una invitación a **investigar más** antes de rendirse con un error, no como una culpa. Ver las secciones 7.1 y 7.2.

**En resumen:** para mejorar en la búsqueda de errores, conviene tener un listado de **condiciones y variaciones** a las que no solemos prestar atención o que nos parecen difíciles de manipular (por ejemplo, probar con un procesador lento o una conexión lenta). Ante un error irreproducible, hay que revisar esta lista antes de reportarlo, por si hay alguna condición que no cambiamos.

Una muy buena forma de aprender: **hablar con el desarrollador que arregló un error marcado como no reproducible** y preguntarle cómo lo encontró, cómo lo reprodujo y cómo tenerlo en cuenta en próximas pruebas.

### 7.1 Condiciones y variaciones para reportar errores (parte A)

Antes de reportar, hay que prestar atención a condiciones que pueden afectar el informe, asegurarse de que el error sea **genuino** (no consecuencia de factores externos) y considerar las distintas circunstancias en que aparece. Consideraciones clave:

1. **¿El error puede venir de un problema anterior?** Una pérdida de memoria o una corrupción de la pila pueden no notarse al instante: a veces tardan horas. Si se sospecha, usar **depuradores, grabaciones o medidores de memoria**.
2. **El error puede depender de una variable oculta.** Al definir clases de equivalencia y pasos, nos enfocamos en la información que parece relevante y descuidamos la que no. Si con esa información no podemos replicarlo, probablemente haya **otras variables** en juego: hay que preguntarse cuáles y cómo manipularlas.
3. **Algunas variables son invisibles.** En caja blanca cambiamos valores de variables; muchas son **internas** (contadores, banderas) y no se pueden manipular desde la interfaz. Conviene **hablar con el desarrollador** de esa porción de código para identificarlas y dar un informe más completo.
4. **Algunas condiciones son catalizadoras:** hacen más probable el fallo. Por ejemplo, poca RAM para una pérdida de memoria, o una máquina lenta para algo que depende del tiempo. También pueden ser sutiles, como una funcionalidad con una interacción mínima con otra que le provoca errores.
5. **Información corrupta o dañada.** Algunos fallos aparecen recién cuando hay en la base de datos información "imposible" que el programa nunca debería haber guardado así. La raíz es: **¿qué hicimos para que la información se corrompiera?** El fallo lo produce el dato corrupto, pero el problema real es lo que lo corrompió.
6. **Fecha y hora.** El error puede aparecer a cierta hora del día o un día del mes: prestar atención al **fin del día, los fines de semana, el fin de mes** u otros períodos significativos para el programa.
7. **Acoplamiento de información.** Desarrollo puede usar las mismas funciones o variables en distintos módulos. Si una variable se cambia porque el módulo 1 la necesita de una forma y no se revisa su uso en el módulo 2, aparecerán fallas en el módulo 2 que **parecerán no replicables**, aunque el problema de base no tenga nada que ver con él.

### 7.2 Condiciones y variaciones para reportar errores (parte B)

Más condiciones comúnmente ignoradas (la lista no es exhaustiva y se amplía con la experiencia):

8. **El orden de las tareas.** Si registramos un producto, luego un cliente y luego una venta de ese producto a ese cliente, todo sale bien; pero si registramos primero el cliente y después el producto, hay un error. Estos errores no son fáciles de descubrir y aparecen más en **pruebas exploratorias** que con casos de prueba (ver [Basadas en la experiencia](09-tecnicas-basadas-en-experiencia.md)).
9. **Fallas en el manejo de errores.** Ante un error anterior, el software no lo maneja bien y produce **otra** falla. En ese caso hay que **forzar el primer error** para llegar al segundo.
10. **Problemas de *time-out*** (tiempo de espera agotado), comunes en sistemas de tiempo real. No siempre los considera desarrollo y son difíciles de replicar si no se sabe que esa es la causa. Si el proceso A le envía un mensaje al proceso B y espera respuesta, ¿qué pasa si B no responde? ¿Qué debería hacer A? ¿Y si B responde mucho después de que expiró el tiempo de espera? Son caminos poco pensados y, peor, **relativamente comunes en producción**, sobre todo con mala conexión o máquinas lentas.
11. **Errores de estado inicial.** Ocurren solo **la primera vez** que se usa el programa después de instalarlo, o al cargarlo, y no vuelven hasta cerrar y volver a abrir. Son difíciles de replicar: si no entendemos que esa es la causa, podemos pasar horas intentándolo. Para replicarlos, probablemente haya que **desinstalar y reinstalar**, y a veces usar una máquina nueva.
12. **Librerías viejas** en la máquina de prueba, incompatibles con lo que se prueba. El desarrollador puede tener la última versión y la máquina de prueba no.
13. **Condiciones extremas.** No siempre es fácil replicar las condiciones extremas en que apareció un error, especialmente si viene de producción: no siempre sabemos replicar la máquina del usuario, y menos sus condiciones extremas.
14. **Sistemas cooperativos multitarea** (como un videojuego en línea): la actividad "de fondo" de otros usuarios o probadores puede afectar nuestras pruebas.

📚 *IFTS S4*

> 📌 **Herramientas actuales para cazar no reproducibles en web:** la consola y la pestaña *Network* de las DevTools (exportar un archivo **HAR** con todas las peticiones de la sesión); grabadores de sesión (como el **Recorder** de Chrome DevTools); los **logs** del servidor filtrados por la hora exacta y el usuario; herramientas de monitoreo de errores en producción (Sentry, Datadog) que registran la pila del error y el contexto del navegador. Anotar la **hora exacta** del fallo multiplica la chance de encontrarlo en los logs.

---

## 8. Herramientas para reportar y seguir errores

Para reportar errores se suele usar un software de **reporte y seguimiento de errores** (*bug tracking*). Pueden ser simples, como **Trello** (una herramienta de tableros), o más completos, como **Jira**. Hay software especializado, como **Bugzilla**, uno de los más conocidos en 2022. Estas herramientas permiten escribir un reporte por cada error y seguir su estado.

En la materia IFTS se recomendaba **Trello**, por ser fácil de aprender y útil para gestionar proyectos en general. En Trello, los errores se reportan en **tarjetas** que se acomodan en **columnas** con nombres convenientes (por ejemplo, Reportado, En progreso, Para verificar, Cerrado).

📚 *IFTS S4*

> 🔄 **Actualización (2026).**
> - **Jira** (Atlassian) es la herramienta dominante en la industria para seguir defectos e historias en equipos ágiles; ver [Jira y Zephyr](13-jira-y-zephyr.md).
> - Otras muy usadas: **Azure DevOps Boards**, **GitHub Issues / Projects**, **GitLab Issues**, **YouTrack**, **Linear** y **ClickUp**.
> - **Bugzilla** sigue existiendo como software libre, con uso principalmente en proyectos de código abierto históricos.
> - **Trello** sigue siendo útil para aprender o para equipos chicos, pero no es una herramienta especializada: le faltan campos estructurados (severidad, entorno, versión), flujos de trabajo con validaciones y trazabilidad con casos de prueba.

---

## 9. Preguntas para reflexionar (con respuestas sugeridas)

**1. Un error de ortografía gigante en la pantalla principal de un banco reconocido: la app funciona perfecto (severidad baja), pero daña terriblemente la imagen de la marca. ¿Por qué esto demuestra que la prioridad a veces no tiene nada que ver con la complejidad técnica?** *(TT C9)*

> Porque la **severidad** mide el impacto **técnico** (bajo: nada deja de funcionar) y la **prioridad** mide la urgencia para el **negocio** (alta: cada minuto en línea daña la reputación y la confianza de los clientes en un banco). Es el caso clásico de **severidad baja y prioridad alta**: arreglarlo es trivial y urgente.

**2. Si le mandás a un programador un reporte que solo dice "la app se cierra sola a veces", sin pasos numerados, ¿cómo impacta en el tiempo de resolución y en la relación con el equipo?** *(TT C9)*

> El desarrollador no puede reproducirlo, así que tiene que **adivinar** o volver a preguntarte: se pierden horas (objeciones 3 y 4 de la sección 6.7). Lo más probable es que el ticket quede como "no se puede reproducir" y el defecto llegue a producción. En la relación, erosiona tu **credibilidad**: los próximos reportes tuyos se van a mirar con desconfianza. Aun si el fallo no es reproducible, el reporte debe incluir todo lo que sabés (sección 7).

**3. Si un líder técnico rechaza un bug con el famoso "no es un error, el sistema se diseñó así a propósito", ¿por qué tener el "resultado esperado" respaldado por la documentación o los criterios de aceptación es tu mejor defensa?** *(TT C9)*

> Porque convierte la discusión de **opiniones** en **hechos**: el esperado no es lo que vos creés, es lo que el equipo **acordó** (AC, historia, diseño aprobado). Si el comportamiento contradice un AC, es un defecto. Si **no hay** nada documentado, la discusión no es "bug sí o no", sino una **ambigüedad del requisito** que debe resolver el Product Owner (y puede terminar como un pedido de cambio). En ambos casos, citar la fuente (por ejemplo, "TL-01, AC-2") lleva la decisión a quien corresponde.

---

## 10. Ejercicio práctico: tu primer reporte de bug

> **Origen:** TT Clase 9. Se conserva el enunciado técnico. En la cursada se probaba un portal real con defectos intencionales; la resolución modelo usa un defecto de ejemplo coherente con la consigna (un PDF válido que no se acepta).

**Tarea:** encontrá un defecto en el módulo de registro y redactá el reporte con esta plantilla:

1. **Título** (breve, específico y directo).
2. **Descripción** (un par de líneas de contexto).
3. **Pasos para reproducir** (numerados, como una receta).
4. **Resultado esperado** (¿qué debería haber hecho el sistema al subir el PDF válido?).
5. **Resultado real** (¿qué mostró la pantalla exactamente?).
6. **Entorno** (navegador y sistema operativo).
7. **Severidad** (Crítica, Alta, Media o Baja), **justificada** por el impacto técnico.
8. **Prioridad** (Alta, Media o Baja), **justificada** por la urgencia de negocio.
9. **Estado inicial.**

**Se espera** un reporte profesional y completo, pasos precisos, una diferencia evidente entre esperado y real, severidad y prioridad justificadas, y que lo entienda cualquier integrante del equipo.

### Resolución modelo

| Campo | Contenido |
|---|---|
| **1. Título** | El registro rechaza un CV en PDF de 4,8 MB con el error "Formato no soportado" |
| **2. Descripción** | Al registrarse adjuntando un CV en PDF por debajo del límite de 5 MB, el formulario muestra un error de formato y no permite completar el registro. Según TL-01, se admiten CV en PDF o DOCX de menos de 5 MB (ver [Requisitos e historias](06-requisitos-e-historias-de-usuario.md), sección 12.1). Con PDF de menos de 1 MB el registro funciona, por lo que el problema parece depender del tamaño y no del formato |
| **3. Pasos para reproducir** | 1. Abrir `https://<portal-de-pruebas>/register` sin sesión iniciada. 2. Ingresar `Ana` en "Nombre". 3. Ingresar `Pérez` en "Apellido". 4. Ingresar `qa.bug+001@ejemplo.com` en "Email". 5. Ingresar `Segura2026` en "Contraseña". 6. Adjuntar el archivo `cv_4_8mb.pdf` (4,8 MB, PDF válido; se adjunta al reporte). 7. Marcar la casilla de términos y condiciones. 8. Hacer clic en "Registrarse" |
| **4. Resultado esperado** | El sistema acepta el PDF, crea la cuenta y redirige a `login.html` (TL-01, registro exitoso) |
| **5. Resultado real** | Debajo del campo CV aparece en rojo: **"Error: Formato no soportado"**. El formulario no se envía y no se crea la cuenta |
| **6. Entorno** | Ambiente: QA · Chrome 13x (versión exacta de `chrome://version`) · Windows 11 · Resolución 1920×1080. También ocurre en Firefox 14x |
| **Frecuencia** | 3 de 3 intentos |
| **Condiciones adicionales** | Con `cv_0_9mb.pdf` el registro es exitoso. Con `cv_2mb.pdf` también falla. Hipótesis: el límite real configurado parece ser menor a 2 MB y el mensaje de error no corresponde a la causa |
| **Evidencia** | Captura del mensaje con el campo resaltado · los tres PDF usados · captura de la pestaña *Network* con la respuesta del servidor (HTTP 400) |
| **7. Severidad** | **Alta.** El registro, una funcionalidad principal, no se puede completar para todo postulante con un CV de más de ~1 MB (la mayoría de los CV con foto o diseño). Hay una alternativa parcial (comprimir el PDF), por eso no es Crítica |
| **8. Prioridad** | **Alta (propuesta).** Bloquea la incorporación de nuevos postulantes, que es el objetivo del módulo; además, el mensaje engañoso ("formato") hará que los usuarios abandonen sin saber qué cambiar. La prioridad final la define el PO |
| **9. Estado inicial** | Nuevo (*New*) / Abierto (*Open*), según el flujo de la herramienta |

**Por qué es un buen reporte:** el título dice **qué**, **dónde** y **con qué dato** falla; los pasos son exactos y reproducibles; el seguimiento (probar con 0,9 MB y 2 MB) muestra que el defecto es **más general** que un caso aislado (*Bug Advocacy*); hay evidencia técnica (respuesta HTTP); y la severidad y la prioridad están justificadas por separado.

---

## 11. Resumen

- El **reporte de bug** es el diagnóstico que permite arreglar el defecto: su calidad determina la velocidad de la corrección.
- **Ciclo de vida:** Nuevo → Abierto/Asignado → En progreso → Corregido → Listo para QA → Cerrado (o Reabierto); también Rechazado. Varía por organización.
- **Severidad** (impacto técnico, la propone QA) ≠ **prioridad** (urgencia de negocio, la define el PO o los líderes).
- **Campos:** ID, título específico, descripción, pasos exactos, esperado, real, evidencia, entorno (con versiones), severidad, prioridad, estado, referencias. **Un error por reporte.** Sin "no funciona".
- ***Bug Advocacy*:** el mejor probador logra que se corrijan más defectos. Hacer **seguimiento** (variar comportamiento, configuración y entorno) para mostrar que el defecto es más **serio** o más **general**; probar valores **no límite**; anticipar y responder **objeciones**.
- **No reproducibles:** reportarlos igual, con mensajes textuales, todo lo recordado, las pruebas previas y las condiciones ocultas (variables invisibles, datos corruptos, fechas, orden, *time-outs*, estado inicial).

---

📚 **Fuentes de este archivo:** Talento Tech — Clase 9 (completa: diagnóstico del mecánico, ciclo de vida, anatomía del reporte, severidad, prioridad, ejemplo BUG-015, preguntas, ejercicio) y Clase 4 (prioridad y severidad) · IFTS 29 — Semana 3 (sección 10 Registro y seguimiento de fallas) · IFTS 29 — Semana 4 (completa: introducción, *Bug Advocacy*, cómo usarla, motivar, error 1 y seguimientos de Kaner, error 2 "en mi máquina", valores no límite, objeciones, no reproducibles, condiciones A y B, reportes claros, partes, herramientas, escritura, ejemplos) · ISTQB CTFL v4.0 Programa de Estudio (ES) / v4.0.1, sección 5.5 · ISO/IEC/IEEE 29119-3 · C. Kaner, J. Bach y B. Pettichord, *Lessons Learned in Software Testing* (2002) · Curso BBST *Bug Advocacy* (Kaner)
