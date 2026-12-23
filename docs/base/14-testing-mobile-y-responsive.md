# Testing mobile y responsividad

> **Capítulo CTFL:** ⚠️ no tiene un capítulo propio en el CTFL de nivel básico (existe una certificación especialista: *ISTQB Mobile Application Testing*). Se relaciona con la prueba no funcional ([Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 3) y con las técnicas basadas en la experiencia ([Basadas en la experiencia](09-tecnicas-basadas-en-experiencia.md)).
> **Fuentes:** Talento Tech Clase 13 (completa) · Documentación de Chrome DevTools · W3C WCAG 2.2
> **Convenciones:** ver [Índice y guía](00-indice-y-guia.md). 📌 = ampliación · 🔄 = actualización · ⚠️ = fuera del CTFL

---

## Objetivos de aprendizaje de esta unidad

**De las cursadas** *(TT C13)*

- Comprender los desafíos únicos que presenta la prueba en dispositivos móviles.
- Diferenciar los tipos de aplicaciones: web app, nativa e híbrida.
- Ejecutar pruebas básicas de responsividad con las herramientas de desarrollador del navegador.

---

## 1. Introducción: adaptar la obra de teatro al cine

Imaginá que sos el director de una obra de teatro exitosa: actores brillantes, un guion conmovedor y una escenografía que funciona a la perfección. Un estudio de cine te contrata para convertirla en película.

¿Pondrías una cámara frente al escenario y grabarías la función? Claro que no. El medio es distinto y el público lo consume de otra manera. De repente tenés que preocuparte por cosas que en el teatro no existían:

| En el cine | En el celular |
|---|---|
| Ángulos de cámara y primeros planos | Tamaños de pantalla, resoluciones y zoom |
| Iluminación en exteriores e interiores | Luz ambiental, brillo de la pantalla y modo oscuro/claro |
| Sonido en locaciones ruidosas | Interrupciones de red, pérdida de señal, notificaciones de otras apps |
| Escenas de acción | Uso del hardware: GPS, cámara, acelerómetro |

La prueba en dispositivos móviles es como ser el inspector de calidad de esa película. La "historia" (la funcionalidad principal) puede ser la misma que en escritorio, pero **el contexto de uso y las variables técnicas son un mundo nuevo**, desafiante y mucho más complejo.

📚 *TT C13*

---

## 2. ¿Por qué el testing mobile es un mundo aparte?

Probar en un celular **no es simplemente "probar en una pantalla más chica"**. Es un ecosistema con desafíos propios:

### 2.1 Fragmentación de dispositivos y sistemas operativos

Quizás el mayor dolor de cabeza: existen **miles de combinaciones** posibles.

- **Fabricantes:** Apple, Samsung, Google, Xiaomi, Motorola, etc., cada uno con su propia **capa de personalización** sobre el sistema operativo.
- **Sistemas operativos:** múltiples versiones de iOS y Android conviven. A diferencia de las computadoras, los usuarios **no siempre actualizan** sus teléfonos rápido: una app puede funcionar de maravilla en una versión reciente de Android y fallar estrepitosamente en una de hace tres años.
- **Pantallas:** desde teléfonos económicos con pantallas chicas hasta tablets enormes o **plegables**, cada uno con distintas resoluciones y relaciones de aspecto.

> 🔄 **Versiones de referencia.** El material cita iOS 17–18 y Android 13–15 como ejemplos. A fines de 2026 conviven versiones más nuevas (por ejemplo, iOS 26 —Apple cambió la numeración en 2025 para alinearla con el año— y Android 16 y posteriores) con muchas anteriores. La lección es la misma: **definí la matriz de versiones a partir de los datos de uso reales** de tus clientes (analítica de la app o del sitio), no de las últimas versiones del mercado.

### 2.2 El contexto de uso real

- **Conectividad variable:** los usuarios no están quietos. Pasan de 5G a 4G, entran a un ascensor y pierden señal, o se conectan a un Wi-Fi público de mala calidad. Hay que probar qué pasa con la red **lenta** o, peor, cuando **se corta a mitad de una transacción** importante (como un pago).
- **Interrupciones:** ¿qué pasa si entra una **llamada** justo al confirmar una compra? ¿O una notificación de WhatsApp? ¿La app **guarda tu estado** o perdés todo lo que cargaste?
- **Interacción por gestos:** del clic preciso del mouse a la interacción con los dedos: **toques** (a veces imprecisos), ***swipes*** (deslizar), ***pinch*** (pellizcar para hacer zoom), **doble toque**, **pulsación larga**. El diseño debe **perdonar la imprecisión** del dedo humano.
- **Dependencias del hardware:** las apps interactúan con el "cuerpo" del teléfono: **GPS** para mapas, **cámara** para escanear QR, **micrófono** para comandos de voz, **acelerómetro** (orientación vertical u horizontal), **Bluetooth**, **NFC** (pagos). Cada sensor debe probarse.

📚 *TT C13*

> 📌 **Más factores a considerar:**
> - **Permisos:** la app pide acceso a cámara, ubicación o notificaciones. ¿Qué pasa si el usuario **niega** el permiso? ¿Y si lo revoca después desde la configuración?
> - **Ciclo de vida de la app:** enviar la app a segundo plano y volver horas después; que el sistema la cierre por falta de memoria; rotar la pantalla en medio de un formulario.
> - **Batería y recursos:** consumo de batería, datos móviles, memoria y almacenamiento; comportamiento con **modo ahorro de energía** o con el almacenamiento casi lleno.
> - **Accesibilidad:** lectores de pantalla (**TalkBack** en Android, **VoiceOver** en iOS), tamaño de fuente aumentado por el sistema, alto contraste.
> - **Localización:** idioma, formato de fecha, moneda y separador decimal del dispositivo.
> - **Instalación y actualización** (apps nativas): instalar, actualizar desde una versión vieja **conservando los datos**, desinstalar.
> - **Tiendas:** las políticas de Apple App Store y Google Play pueden rechazar una versión; parte de la prueba es cumplir sus requisitos.

---

## 3. Los tipos de aplicaciones móviles

Cuando abrís una "app" en el teléfono, tecnológicamente puede ser una de tres cosas muy distintas. Hay que saber qué tipo se está probando, porque la estrategia y las herramientas cambian radicalmente.

### 3.1 Web app (sitio web móvil)

- **¿Qué es?** Un sitio web diseñado y optimizado para verse y usarse en un **navegador móvil** (Chrome en Android, Safari en iOS). **No se instala** desde una tienda: se entra por la URL.
- **Analogía:** ver una serie entrando a la plataforma de streaming desde el navegador del teléfono.
- **¿Cómo se prueba?** El foco está en la **compatibilidad entre navegadores móviles** y, sobre todo, en la **responsividad** (que se adapte bien a la pantalla).

### 3.2 Aplicación nativa (*native app*)

- **¿Qué es?** Una aplicación desarrollada específicamente para un sistema operativo, con su lenguaje **nativo** (Swift u Objective-C para iOS; Kotlin o Java para Android). Se descarga e instala **obligatoriamente** desde la App Store o Google Play.
- **Analogía:** la aplicación dedicada de la plataforma de streaming que descargás de la tienda. Ofrece el **mejor rendimiento**, la experiencia más fluida y **acceso completo al hardware**.
- **¿Cómo se prueba?** El foco es más amplio y complejo: pruebas de **instalación, desinstalación y actualización de versión**, rendimiento en el sistema operativo, acceso correcto al **hardware** (cámara, GPS), funcionamiento **sin conexión** (*offline*) y consumo de **batería y memoria**.

### 3.3 Aplicación híbrida (*hybrid app*)

- **¿Qué es?** Un punto medio ingenioso: se construye con **tecnologías web** (HTML, CSS, JavaScript), pero se "envuelve" en un **contenedor nativo**. Así se puede instalar desde las tiendas y acceder a **algunas** funciones del hardware, aunque su "corazón" sigue siendo web.
- **Analogía:** un *food truck*. Por dentro es una cocina (tecnología web), pero está montada sobre el chasis de un camión (el contenedor nativo), lo que le permite circular por calles a las que una cocina fija no llegaría.
- **¿Cómo se prueba?** Requiere más cuidado: hay que probar **la interfaz web** y **la comunicación** entre esa interfaz y las funciones nativas a través del contenedor. El **rendimiento y la fluidez** visual suelen ser puntos clave, porque suelen ser inferiores a los de las nativas.

📚 *TT C13*

> 📌 **Ampliación — el panorama en 2026.**
> - **Multiplataforma con renderizado nativo:** *frameworks* como **React Native** (JavaScript/TypeScript) y **Flutter** (Dart) generan apps que se instalan desde las tiendas y usan componentes nativos o su propio motor de dibujo, con rendimiento cercano al nativo. No encajan del todo en "híbrida": en la industria se las llama **multiplataforma** (*cross-platform*). Para el probador implican probar en **ambas** plataformas, aunque el código sea uno solo.
> - **Híbridas "clásicas":** Ionic con Capacitor (sucesor de Apache Cordova/PhoneGap).
> - **PWA** (*Progressive Web App*): una web app que se puede "instalar" en la pantalla de inicio, funciona sin conexión con *service workers* y puede enviar notificaciones. Se prueba como una web app más los escenarios de instalación, modo sin conexión y notificaciones.
>
> | | Web app / PWA | Híbrida | Multiplataforma (RN, Flutter) | Nativa |
> |---|---|---|---|---|
> | Se instala desde la tienda | No (PWA: opcional desde el navegador) | Sí | Sí | Sí |
> | Acceso al hardware | Limitado | Parcial | Amplio | Total |
> | Rendimiento | Depende del navegador | Menor | Cercano al nativo | El mejor |
> | Foco de prueba | Navegadores y responsividad | Puente web–nativo, rendimiento | Ambas plataformas, componentes | SO, hardware, instalación |
>
> **Respuesta a la pregunta 2 de la sección 6:** para un GPS con máxima velocidad y precisión, la opción más segura es **nativa** (o multiplataforma con módulos nativos), porque una web app accede a la ubicación a través del navegador, con menos control sobre la precisión, la frecuencia de actualización y el funcionamiento en segundo plano.

---

## 4. Responsividad

### 4.1 El concepto

Es vital y se aplica principalmente a las **web apps** y a los sitios web en general (incluido, por ejemplo, el panel de administración que los reclutadores ven en su computadora).

**El diseño responsivo** (*responsive*) es un enfoque que hace que el **contenido y la disposición** (*layout*) de una página web se **adapten fluidamente y de forma automática** al tamaño y la orientación de la pantalla.

**La analogía (sólido vs. líquido):**

- Un sitio **NO responsivo** es como un **bloque de hielo**: mantiene su forma fija y rígida sin importar dónde lo pongas. Si intentás meterlo en un vaso chico, no entra. En un teléfono, el usuario tiene que hacer **zoom** con los dedos y **scroll horizontal** para leer una frase completa.
- Un sitio **responsivo** es como el **agua**: adopta la forma del recipiente. Se ve perfecto y es funcional en un vaso alto y fino (teléfono vertical), en un tazón ancho (tablet) o en una jarra grande (monitor).

📚 *TT C13*

> 📌 **Cómo se logra (para entender lo que se prueba):** la etiqueta `<meta name="viewport" content="width=device-width, initial-scale=1">` (sin ella, el celular muestra la página "achicada" como en escritorio); **CSS Flexbox y Grid**; **media queries** que cambian el diseño a partir de ciertos anchos (*breakpoints*, por ejemplo 480, 768 y 1024 px); unidades relativas (`%`, `rem`, `vw`); e imágenes flexibles (`max-width: 100%`). Los **breakpoints** son **valores frontera**: probá justo antes y justo después de cada uno (por ejemplo, 767 y 768 px).

### 4.2 Checklist básico para probar la responsividad

Al probar un sitio en un celular, verificá:

1. **Sin scroll horizontal:** ¿hay algún texto, imagen o tabla que se salga por los costados y obligue a deslizar a la derecha? **Es el error más grave de responsividad.**
2. **Reorganización del contenido:** ¿los elementos se reubican de forma lógica en pantallas chicas? Por ejemplo, pasar de tres columnas de productos en escritorio a una sola en móvil.
3. **Legibilidad:** ¿el tamaño de letra sigue siendo cómodo sin acercar el teléfono a la cara?
4. **Zonas táctiles** (*hit targets*): ¿los botones y enlaces son lo bastante grandes y tienen espacio alrededor para tocarlos con un dedo sin tocar el elemento vecino? Pensá en un pulgar grande intentando tocar un link diminuto.
5. **Menú de navegación:** ¿el menú principal (una barra horizontal en escritorio) se transforma en un menú desplegable, usualmente con el ícono "hamburguesa" (☰)? ¿Funciona al tocarlo?
6. **Imágenes flexibles:** ¿se redimensionan según el ancho sin distorsionarse (estiradas o pixeladas)?

📚 *TT C13*

> 📌 **Ampliación del checklist (es una lista de comprobación en el sentido del CTFL, ver [Basadas en la experiencia](09-tecnicas-basadas-en-experiencia.md), sección 4):**
>
> 7. **Tamaño de los objetivos táctiles:** WCAG 2.2 (criterio 2.5.8, nivel AA) pide al menos **24 × 24 px CSS** o espacio suficiente alrededor; las guías de Apple recomiendan **44 × 44 pt** y las de Material Design (Google), **48 × 48 dp**.
> 8. **Formularios en móvil:** el **teclado correcto** aparece según el campo (`type="email"` muestra la @, `inputmode="numeric"` muestra números); el teclado **no tapa** el campo activo ni el botón de envío; el autocompletado funciona.
> 9. **Orientación:** el contenido funciona en **vertical y horizontal**, y no se pierden datos al rotar.
> 10. **Zoom:** el usuario puede hacer zoom (el sitio no lo bloquea con `user-scalable=no`) y, al **agrandar el texto al 200%**, no se superponen ni se cortan elementos.
> 11. **Elementos fijos:** encabezados o banners "pegajosos" (*sticky*) y carteles de cookies que **tapan contenido** en pantallas bajas.
> 12. **Tablas:** se transforman en tarjetas o tienen su propio scroll horizontal contenido (no el de toda la página).
> 13. **Áreas seguras:** en teléfonos con "isla" o "muesca", el contenido no queda debajo de la cámara.

---

## 5. Taller práctico: el laboratorio de pruebas en el navegador

No hace falta tener cientos de teléfonos sobre el escritorio para empezar a probar la responsividad. El propio navegador de escritorio (Chrome, Firefox, Edge) tiene una herramienta potente y gratuita.

**Paso 1 — Abrir las herramientas de desarrollador (DevTools).** En cualquier página, clic derecho → **Inspeccionar**, o los atajos **F12** o **Ctrl + Shift + I** (**Cmd + Opt + I** en Mac). Se abre un panel lateral o inferior con mucho código.

**Paso 2 — Activar el modo de simulación de dispositivos.** En DevTools, hacé clic en el ícono de una **tablet y un teléfono superpuestos** (*Toggle device toolbar*, normalmente arriba a la izquierda; atajo **Ctrl + Shift + M**). La página cambia de forma.

**Paso 3 — Experimentar.** La página se muestra dentro de un marco que simula un celular. Arriba aparecen opciones útiles:

- **Selector de dispositivo:** un menú con docenas de dispositivos predefinidos (modelos de iPhone, Samsung Galaxy, iPad, etc.). Elegí uno y mirá cómo se adapta la página.
- **Cambio de orientación:** un ícono para girar entre **vertical** (*portrait*) y **horizontal** (*landscape*).
- **Simulación de red** (*throttling*): en la pestaña **Network** (o en la propia barra del dispositivo) se puede cambiar "No throttling" por un perfil lento para simular una conexión mala y ver cuánto tarda en cargar o si se rompe algo.

📚 *TT C13*

> 🔄 **Actualización — perfiles de red.** El material menciona el perfil "Slow 3G". En las versiones actuales de Chrome DevTools los perfiles predefinidos son **Fast 4G**, **Slow 4G**, **3G** y **Offline** (se pueden crear perfiles propios en *Settings → Throttling*). Desde Chrome 144 también se puede **ralentizar o bloquear peticiones individuales**, útil para simular que falla solo un servicio. Fuentes: [Chrome DevTools — Throttling](https://developer.chrome.com/docs/devtools/settings/throttling) · [Throttle individual network requests](https://developer.chrome.com/blog/throttle-individual-network-requests).
>
> 📌 **Más funciones útiles de DevTools para QA:**
> - **Dimensiones personalizadas** ("Responsive"): arrastrá el borde para encontrar el ancho exacto donde algo se rompe (y reportarlo: "a partir de 359 px el botón 'Registrarse' sale de la pantalla").
> - **Throttling de CPU** (pestaña *Performance*): simula un celular de gama baja.
> - **Sensores** (*More tools → Sensors*): simular **ubicación** GPS, orientación del dispositivo y zona horaria.
> - **Emular modo oscuro** y preferencias de movimiento reducido (*Rendering*).
> - **Capturas** de pantalla completa (menú de la barra del dispositivo → *Capture full size screenshot*).
> - **Lighthouse**: auditoría de rendimiento, accesibilidad y buenas prácticas en modo móvil.
>
> **Limitaciones de la simulación:** el navegador cambia el tamaño, la densidad de píxeles y el *user agent*, pero **sigue siendo Chrome de escritorio**. No reproduce el motor de **Safari en iOS** (WebKit), ni el teclado real, ni los gestos, ni el rendimiento del hardware, ni las interrupciones. Por eso la simulación es un **primer filtro**: después hay que probar en **dispositivos reales** o en **granjas de dispositivos en la nube** (BrowserStack, Sauce Labs, LambdaTest, AWS Device Farm, Firebase Test Lab). Para automatizar en móvil se usa **Appium**, y para web móvil, Playwright o Cypress con *viewports* y emulación de dispositivos (ver [Selenium WebDriver](19-selenium-webdriver.md), [Cypress](20-cypress.md) y [Comparativa de herramientas](20b-comparativa-selenium-cypress-playwright.md)).

---

## 6. Preguntas para reflexionar (con respuestas sugeridas)

**1. Con cientos de fabricantes, tamaños de pantalla y versiones de sistema operativo, ¿por qué es virtualmente imposible garantizar que una app funcionará sin fallos en el 100% de los teléfonos?** *(TT C13)*

> Es el **principio 2** (la prueba exhaustiva es imposible) aplicado al hardware: la cantidad de combinaciones fabricante × modelo × versión de SO × capa de personalización × configuración es inabarcable y cambia todos los meses. La estrategia profesional es una **matriz de cobertura basada en riesgo y en datos de uso** (los dispositivos y versiones que usan realmente los clientes), probar en dispositivos representativos de cada segmento (gama alta, media y baja; pantalla chica y grande) y **monitorear en producción** los fallos por dispositivo.

**2. Una app de mapas necesita el GPS con máxima velocidad y precisión. ¿Por qué el equipo optaría por una app nativa en lugar de una web app?** *(TT C13)*

> Porque la app nativa tiene **acceso directo y completo al hardware** a través de las APIs del sistema operativo: más precisión, más frecuencia de actualización y funcionamiento en **segundo plano**. Una web app accede a la ubicación **a través del navegador**, con permisos y capacidades más limitados, y en general deja de recibir ubicación cuando no está en primer plano. (Una multiplataforma con módulos nativos también sería viable.)

**3. Si un usuario tiene que hacer zoom y deslizar a la derecha para leer la descripción de un producto, ¿qué concepto falla y cómo impacta en el abandono de la compra?** *(TT C13)*

> Falla la **responsividad**: el sitio se comporta como un **bloque de hielo**. El impacto es directo en la **conversión**: cada fricción (zoom, scroll horizontal, botones difíciles de tocar) aumenta la probabilidad de que el usuario abandone, sobre todo en móvil, donde la paciencia es menor. Es un defecto no funcional (usabilidad / capacidad de interacción) con impacto de negocio, y un ejemplo de la falacia de la ausencia de defectos: el sitio "funciona", pero no sirve.

---

## 7. Ejercicio práctico: probar la experiencia móvil del registro

> **Origen:** TT Clase 13. Se conserva el enunciado técnico. En la cursada se probaba un portal con un defecto de responsividad intencional; la resolución modelo describe un defecto de ejemplo.

**Contexto:** más del 70% de los postulantes inician el registro desde el celular, pero la tasa de abandono en móviles es altísima comparada con escritorio. Antes de probar en dispositivos reales, hay que hacer una primera revisión con los simuladores del navegador, buscando cualquier obstáculo que impida registrarse desde el teléfono.

**Tarea:**

1. Abrir el portal de pruebas en el navegador de escritorio.
2. Abrir las DevTools (F12 o clic derecho → Inspeccionar).
3. Activar el modo de simulación de dispositivos.
4. Elegir uno de los modelos **más chicos y antiguos** de la lista (por ejemplo, iPhone SE o Moto G Power), para probar condiciones extremas de pantalla chica.
5. Rotar el dispositivo a **horizontal** (*landscape*).
6. Observar el formulario de registro en esa configuración: hay un defecto de responsividad intencional.
7. Describir el problema de forma **específica y profesional**, como en un reporte real: qué elemento se superpone con cuál, qué texto se corta, qué botón queda fuera de la pantalla obligando a hacer scroll horizontal, o qué campo es difícil de tocar.

### Resolución modelo

| Campo | Contenido |
|---|---|
| **Título** | En iPhone SE horizontal (667 × 375), el botón "Registrarse" queda fuera de la pantalla y obliga a hacer scroll horizontal |
| **Entorno** | QA · Chrome 13x · DevTools en modo dispositivo: **iPhone SE**, orientación **horizontal** (viewport 667 × 375 px, DPR 2) · Windows 11 |
| **Pasos para reproducir** | 1. Abrir `https://<portal-de-pruebas>/register`. 2. Abrir DevTools (F12) y activar el modo dispositivo (Ctrl + Shift + M). 3. Elegir "iPhone SE" en el selector de dispositivos. 4. Rotar a horizontal con el ícono de orientación. 5. Desplazarse verticalmente hasta el final del formulario |
| **Resultado esperado** | El formulario ocupa como máximo el ancho de la pantalla (667 px). Todos los campos y el botón "Registrarse" se ven completos sin scroll horizontal (checklist, punto 1) |
| **Resultado real** | El contenedor del formulario mantiene un ancho fijo de unos 720 px: el botón "Registrarse" se ve cortado a la mitad y hay que deslizar a la derecha para tocarlo. Además, el texto de ayuda de la contraseña se superpone con el borde inferior del campo "Contraseña" |
| **Ancho donde aparece** | Ocurre con cualquier ancho **menor a 720 px** en horizontal; en vertical (375 × 667) el formulario se ve bien |
| **Evidencia** | Captura de pantalla completa (función *Capture full size screenshot*) con el botón cortado resaltado |
| **Severidad** | **Alta**: el botón principal del flujo queda inaccesible sin una acción poco intuitiva; muchos usuarios no lo encontrarán |
| **Prioridad** | **Alta (propuesta)**: el 70% de los registros comienza en móvil y la tasa de abandono ya es alta |
| **Nota** | Validar en un iPhone real o en una granja de dispositivos: la simulación no reproduce el motor de Safari |

**Por qué es una buena descripción:** nombra el **dispositivo, la orientación y el tamaño exacto** del *viewport*; identifica el **elemento afectado** y el **efecto concreto** (cortado, scroll horizontal, superposición); acota **dónde ocurre** (ancho menor a 720 px, solo horizontal), lo que ayuda al desarrollador a encontrar la regla CSS; y vincula el defecto con el **impacto de negocio** que motivó la prueba.

---

## 8. Resumen

- El testing mobile **no es probar en una pantalla más chica**: hay fragmentación de dispositivos y SO, conectividad variable, interrupciones, gestos y hardware.
- **Web app** (navegador; foco en compatibilidad y responsividad), **nativa** (tienda; foco en instalación, hardware, *offline*, batería) e **híbrida** (web dentro de un contenedor nativo; foco en el puente y el rendimiento). Hoy también: **multiplataforma** (React Native, Flutter) y **PWA**.
- **Responsividad:** el sitio como el **agua**, no como un bloque de hielo. Checklist: sin scroll horizontal, reorganización, legibilidad, zonas táctiles, menú, imágenes (más teclado, orientación, zoom, elementos fijos).
- **DevTools:** modo dispositivo, orientación, perfiles de red (**Fast 4G, Slow 4G, 3G, Offline**), CPU, sensores. Es un primer filtro: después, **dispositivos reales**.

---

📚 **Fuentes de este archivo:** Talento Tech — Clase 13 (completa: teatro y cine, por qué mobile es distinto, tipos de apps, responsividad, checklist, taller de DevTools, preguntas, ejercicio) · [Chrome DevTools — Throttling](https://developer.chrome.com/docs/devtools/settings/throttling) · [Chrome DevTools — Throttle individual network requests](https://developer.chrome.com/blog/throttle-individual-network-requests) · W3C, WCAG 2.2 (criterio 2.5.8 *Target Size (Minimum)*) · Apple Human Interface Guidelines · Material Design
