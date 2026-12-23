# Testing de APIs y Postman

> **Capítulo CTFL:** ⚠️ no tiene un capítulo propio en el CTFL de nivel básico. Se relaciona con la prueba de integración de componentes y de sistemas ([Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 2.4), con el *shift-left* ([Ciclo de vida](03-testing-en-el-ciclo-de-vida.md), sección 8) y con el cuadrante Q2 ([Gestión de pruebas](11-gestion-de-pruebas.md), sección 2.5).
> **Fuentes:** Talento Tech Clase 14 y Clase 15 (completas, incluido el proyecto integrador final) · Documentación de Postman · RFC 9110 (semántica de HTTP)
> **Convenciones:** ver [Índice y guía](00-indice-y-guia.md). 📌 = ampliación · 🔄 = actualización · ⚠️ = fuera del CTFL

---

## Objetivos de aprendizaje de esta unidad

**De las cursadas**

- Entender la función de una API como capa de comunicación, interpretar formatos de datos como JSON y XML, y comprender los conceptos clave de la arquitectura REST y otras tecnologías. *(TT C14)*
- Usar Postman para configurar un entorno de trabajo, construir y ejecutar peticiones GET y POST, e interpretar correctamente las respuestas de la API. *(TT C15)*

---

## 1. Introducción: qué ocurre detrás de la pantalla

Abrís una red social en el teléfono: ves las fotos, el texto, los "me gusta". Todo parece instantáneo. Pero ¿cómo llega esa información desde los servidores de la empresa, en algún lugar del mundo, hasta tu mano?

No hay magia: es una **conversación silenciosa** que ocurre en milisegundos. La aplicación (el **cliente**) le pide información a los servidores (el ***backend***) y estos responden. El intermediario que gestiona toda esa conversación, el mensajero que lleva y trae las peticiones y los datos, es la **API** (*Application Programming Interface*).

Hasta ahora fuimos como críticos de cine evaluando la película desde la butaca (probando la interfaz de usuario). Ahora conseguimos un pase para **entrar detrás de escena** y entender cómo se comunican los sistemas.

📚 *TT C14*

---

## 2. ¿Qué es una API? El intermediario digital

**Definición técnica:** una API (interfaz de programación de aplicaciones) es un **conjunto de reglas, definiciones y protocolos** que permite que dos o más aplicaciones se comuniquen entre sí de forma segura.

**La analogía clásica: el restaurante.**

- **Vos, el cliente (el *frontend* / la pantalla):** estás en tu mesa con un menú (la interfaz visual). Sabés qué querés comer, pero no podés entrar a la cocina: no tenés permiso ni sabés usar esos hornos.
- **La cocina (el *backend* / la base de datos):** donde ocurre la acción pesada. Están los ingredientes (los datos), los chefs (la lógica de negocio) y las herramientas. Es un sistema complejo y protegido.
- **El camarero (la API):** el intermediario crucial.
  1. Le hacés una **petición** (*request*) clara y estructurada: "Quisiera la hamburguesa completa, sin cebolla".
  2. El camarero la traduce a un formato que la cocina entiende y la entrega. Vos no necesitás saber cocinar: solo cómo pedirle al camarero.
  3. La cocina prepara el plato.
  4. El camarero te lo trae en el formato esperado: la **respuesta** (*response*).

La aplicación web funciona igual: al hacer clic en "Ver mi perfil", la pantalla le hace una petición a la API, la API va a la base de datos, busca tus datos y los devuelve para que la pantalla los dibuje.

📚 *TT C14*

---

## 3. ¿Por qué probamos las APIs? El valor de probar el *backend*

Si al final todo se ve en la pantalla, ¿por qué no probar solo con clics? Probar directamente la API (hablar con el camarero en lugar de esperar el plato) da "superpoderes":

- **Velocidad extrema:** una prueba automatizada que abre un navegador, carga la página, llena un formulario y hace clic puede tardar 15 o 30 segundos. Una prueba de API que hace lo mismo (crear un usuario) tarda **menos de medio segundo**, porque no carga colores, imágenes ni botones.
- **Estabilidad y robustez:** las interfaces cambian todo el tiempo (un botón cambia de lugar, "Aceptar" pasa a "Confirmar") y eso rompe las pruebas. Las APIs son como **contratos estrictos**: su estructura cambia mucho menos.
- **Prueba temprana (*shift-left*):** se puede probar la lógica de la API **antes** de que los diseñadores terminen la pantalla: probar la "cocina" aunque el salón del restaurante esté en obra.
- **Aislamiento de defectos:** si en la pantalla "no cargan los postulantes", ¿se rompió el diseño o se cayó la base de datos? Probando la API se **aísla** el problema y se encuentra la **causa raíz** de inmediato.

📚 *TT C14*

> 📌 **En la pirámide de pruebas**, las pruebas de API están en la **capa media** (servicio / integración): más rápidas y estables que las de interfaz, y más cercanas al negocio que las unitarias ([Niveles y tipos](04-niveles-y-tipos-de-prueba.md), sección 5). Por eso muchas estrategias modernas automatizan **la mayor parte de la regresión funcional a nivel de API** y dejan pocas pruebas de punta a punta por la interfaz.

---

## 4. El lenguaje de las APIs: JSON y XML

El camarero y la cocina necesitan un idioma común.

### 4.1 El estándar actual: JSON

**JSON** (*JavaScript Object Notation*) es hoy el rey indiscutido. Es un formato de texto liviano, fácil de leer para humanos y rapidísimo de procesar para las máquinas. Se basa en pares **clave–valor** (`"clave": "valor"`).

```json
{
  "id": 12345,
  "nombreCompleto": "Juan Pérez",
  "emailVerificado": true,
  "tecnologias": ["Java", "SQL"]
}
```

> 📌 **Las reglas de JSON que más errores generan:** las claves van **siempre entre comillas dobles**; los textos también (no se aceptan comillas simples ni comillas tipográficas “ ”); **no** se permite una coma después del último elemento; los tipos son *string*, número, `true`/`false`, `null`, objeto `{}` y arreglo `[]`; no admite comentarios. Un JSON mal formado suele provocar un **400 Bad Request**.

### 4.2 El veterano vigente: XML

**XML** (*eXtensible Markup Language*) es más antiguo, estructurado y "verboso". En lugar de llaves y corchetes usa **etiquetas** de apertura y cierre, parecidas al HTML.

```xml
<usuario>
  <id>12345</id>
  <nombreCompleto>Juan Pérez</nombreCompleto>
  <emailVerificado>true</emailVerificado>
  <tecnologias>
    <tecnologia>Java</tecnologia>
    <tecnologia>SQL</tecnologia>
  </tecnologias>
</usuario>
```

**¿Por qué importa hoy?** Porque muchísimas APIs críticas (bancos, sistemas gubernamentales, aseguradoras, telecomunicaciones) se construyeron con un protocolo llamado **SOAP**, que usa XML obligatoriamente. Como probador, es muy probable que te toque probar integraciones bancarias leyendo y escribiendo XML.

> 📌 Ejemplo argentino: los **servicios web de factura electrónica** del organismo fiscal (ver [Ciclo de vida](03-testing-en-el-ciclo-de-vida.md), sección 10.5) son servicios **SOAP** con XML.

### 4.3 Otras tecnologías en crecimiento

- **GraphQL:** en REST le pedís al camarero el "Menú 1" y te trae el combo armado; GraphQL es un **bufé inteligente**: el cliente le dice a la API **exactamente qué campos** quiere ("solo el nombre y el ID, sin la dirección ni el historial"). Muy eficiente para apps móviles que necesitan ahorrar datos.
- **gRPC / WebSockets:** tecnologías para transmitir datos a **altísima velocidad y en tiempo real** (videojuegos multijugador, chats en vivo).

📚 *TT C14*

---

## 5. Las reglas de comunicación: la arquitectura REST

Si JSON o XML son el idioma, **REST** (*REpresentational State Transfer*) es la **gramática y las normas de etiqueta** de la conversación: un estilo de arquitectura con reglas sobre cómo deben comportarse las APIs.

### 5.1 Conceptos clave

- **Recursos (*endpoints* / URL):** en REST, **todo es un recurso**: un usuario, una oferta de trabajo. Cada recurso tiene una **URL única** (por ejemplo, `https://api.talentolab.com/postulantes`).
- **Verbos HTTP (métodos):** las acciones sobre el recurso. Los cuatro fundamentales (operaciones **CRUD**):

| Verbo | Acción | CRUD |
|---|---|---|
| **GET** | Obtener o leer datos | *Read* |
| **POST** | Crear un recurso nuevo | *Create* |
| **PUT / PATCH** | Actualizar o modificar un recurso existente | *Update* |
| **DELETE** | Borrar un recurso | *Delete* |

### 5.2 La petición completa

Para hablar con una API se envía un "paquete" con:

1. **El verbo** (por ejemplo, POST).
2. **El *endpoint* (URL):** a dónde va el mensaje.
3. **Los encabezados** (*headers*): los **metadatos**, como el sobre de una carta: el formato que enviamos (`Content-Type: application/json` o `application/xml`) o el **token de seguridad**.
4. **El cuerpo** (*body*): los datos propiamente dichos (JSON o XML). Solo se usa al **enviar** información (POST, PUT, PATCH).

📚 *TT C14*

### 5.3 Ampliación: lo que todo probador de APIs debe saber

> 📌 **Anatomía de una URL:**
>
> ```text
> https://api.talentolab.com/api/users/42/postulaciones?estado=activa&page=2
> └─────── URL base ───────┘└ recurso ┘└┘└── subrecurso ─┘└─ parámetros de consulta ─┘
>                                    parámetro de ruta (:id)
> ```
>
> - **Parámetro de ruta** (*path param*): identifica **un** recurso (`/users/42`). En Postman se escribe `/users/:id`.
> - **Parámetros de consulta** (*query params*): filtran, ordenan o paginan (`?estado=activa&page=2`).
>
> **Códigos de estado HTTP** (el "semáforo" de la respuesta):
>
> | Familia | Significado | Códigos más comunes para QA |
> |---|---|---|
> | **1xx** | Informativos | (poco frecuentes en pruebas) |
> | **2xx** | Éxito | **200 OK** (lectura o actualización exitosa) · **201 Created** (recurso creado; suele incluir el encabezado `Location`) · **204 No Content** (éxito sin cuerpo, típico en DELETE) |
> | **3xx** | Redirección | **301/302** (movido) · **304 Not Modified** (caché) |
> | **4xx** | **Error del cliente** (la petición está mal) | **400 Bad Request** (JSON mal formado o datos inválidos) · **401 Unauthorized** (falta autenticación o el token es inválido) · **403 Forbidden** (autenticado pero sin permiso) · **404 Not Found** (el recurso no existe) · **405 Method Not Allowed** · **409 Conflict** (por ejemplo, email duplicado) · **415 Unsupported Media Type** (`Content-Type` incorrecto) · **422 Unprocessable Content** (sintaxis correcta, datos que no cumplen reglas) · **429 Too Many Requests** (límite de uso) |
> | **5xx** | **Error del servidor** | **500 Internal Server Error** · **502 Bad Gateway** · **503 Service Unavailable** · **504 Gateway Timeout** |
>
> **Regla de oro para reportar:** un **5xx ante una entrada inválida** del usuario es casi siempre un **defecto**: el servidor debería validar y responder con un 4xx claro, no "romperse".
>
> **PUT vs. PATCH:** **PUT** reemplaza el recurso **completo** (los campos que no se envían pueden quedar vacíos o con valor por defecto); **PATCH** modifica **solo** los campos enviados. Conviene verificar cuál implementa realmente la API.
>
> **Idempotencia:** una operación es **idempotente** si repetirla produce el mismo estado que hacerla una vez. **GET, PUT y DELETE** deben serlo; **POST no**. Prueba típica: enviar dos veces el mismo POST de pago y verificar que **no** se cobre dos veces (muchas APIs usan una *idempotency key*).
>
> **Autenticación habitual:** *API key* en un encabezado, **token Bearer** (`Authorization: Bearer <token>`, a menudo un **JWT** obtenido al hacer *login*) u **OAuth 2.0**. Probá siempre: sin token (401), con token vencido o adulterado (401), y con token de **otro usuario** intentando acceder a recursos ajenos (debe ser 403 o 404: si devuelve 200, es un defecto grave de seguridad, conocido como **BOLA/IDOR**, el primero del OWASP API Security Top 10).
>
> **Documentación de APIs:** la mayoría se describe con **OpenAPI** (antes Swagger): un archivo que lista *endpoints*, parámetros, esquemas de cuerpos y códigos de respuesta. Es la **base de prueba** de una API: de ahí salen las particiones y fronteras de cada campo. Postman puede importarlo y generar una colección automáticamente.

---

## 6. Postman: de lector a protagonista

### 6.1 Introducción

Hasta ahora fuimos como estudiantes de gastronomía que solo leyeron libros de recetas: conocemos los ingredientes (JSON), las técnicas (REST) y los utensilios (los verbos HTTP). Pero un estudiante no se convierte en chef hasta que **entra a la cocina y prende el fuego**.

**Postman es nuestra cocina:** un entorno de trabajo potente (y el más usado en la industria) para comunicarnos **directamente con cualquier API sin necesidad de una interfaz visual**. Es un "teléfono universal" para llamar al camarero de cualquier restaurante, hacerle un pedido exacto y escuchar su respuesta.

**¿Qué es?** Una plataforma colaborativa para el desarrollo y la prueba de APIs. Para QA, es la herramienta fundamental para enviar peticiones a los *endpoints*, inspeccionar respuestas y verificar que la lógica de negocio del *backend* funciona, sin depender de la pantalla.

📚 *TT C15*

### 6.2 Preparar el entorno (en tres pasos)

1. **Descarga:** desde `postman.com/downloads`, la aplicación de escritorio gratuita (Windows, Mac o Linux).
2. **Instalación:** como cualquier programa.
3. **Registro (recomendado):** una cuenta gratuita permite guardar el trabajo en la nube, no perder las pruebas al cambiar de computadora y colaborar con el equipo.

> 🔄 **Actualización.** Postman también funciona **desde el navegador** (`go.postman.co`, con un agente de escritorio para llamar a APIs locales) y tiene un **modo liviano** sin sesión para peticiones sueltas, sin colecciones en la nube. Alternativas muy usadas: **Bruno** (de código abierto; guarda las colecciones como archivos de texto en el repositorio), **Insomnia**, **Hoppscotch** y extensiones de VS Code como **Thunder Client** o **REST Client**.

### 6.3 Un vistazo al espacio de trabajo

Al abrir Postman la pantalla puede parecer la cabina de un avión, pero hay **tres áreas principales**:

- **La barra lateral izquierda:** ahí viven las **colecciones** (*collections*): carpetas donde se organizan y guardan las peticiones. Fundamental para mantener el trabajo prolijo.
- **El área de petición** (*request*): la pestaña central superior, el lugar de trabajo principal. Se elige el verbo HTTP, se escribe la URL y se agregan datos JSON si hace falta.
- **El área de respuesta** (*response*): la mitad inferior. Después de enviar la petición, la API "contesta": se ve el JSON devuelto, el **código de estado** y el **tiempo** que tardó.

**La API de pruebas del curso:** el equipo de desarrollo desplegó la base de datos en un entorno de pruebas en la nube: `https://testing-qa-app-api.onrender.com`. Se interactúa con información del proyecto, enviando peticiones reales como lo haría la aplicación web.

📚 *TT C15*

> Nota: esa URL pertenece al curso y puede no estar disponible fuera de la cursada (los servicios gratuitos de Render, además, "se duermen" tras un rato sin uso y la primera petición puede tardar). Para practicar por tu cuenta sirven APIs públicas de prueba como `https://jsonplaceholder.typicode.com`, `https://reqres.in` o `https://restful-booker.herokuapp.com`.

---

## 7. Taller parte 1: pedir información con GET

**Objetivo:** obtener datos de los postulantes del sistema.

1. **Crear la primera colección:** en la barra lateral, botón **+** → nueva colección con un nombre descriptivo, como "Taller de APIs - Talento Lab".
2. **Agregar una petición:** en los tres puntos (**…**) de la colección → **Add request**. Nombrarla "Obtener un postulante".
3. **Construir la petición GET:**
   - **Verbo:** en el menú a la izquierda de la URL, **GET** (solo queremos leer).
   - **Endpoint:** `https://testing-qa-app-api.onrender.com/api/users`. La primera parte es el **dominio** del servidor en la nube; `/api/users` es el **recurso** que agrupa a todos los usuarios.
4. **Enviar:** botón azul **Send**. Postman muestra "Sending request..." unos milisegundos.
5. **Analizar la respuesta:**
   - **Código de estado:** a la derecha, en verde, **Status: 200 OK**. Es el "pulgar arriba" universal para un GET exitoso.
   - **Cuerpo:** en la pestaña **Body**, el JSON formateado con los datos de los usuarios registrados. ¡Acabás de consultar la base de datos directamente!

📚 *TT C15*

> 🔄 **Nota de edición.** La petición se llama "Obtener **un** postulante", pero la URL `/api/users` devuelve **la lista** de todos. Para obtener uno solo se usa el parámetro de ruta: `/api/users/:id` (como en el ejercicio de la sección 10).

---

## 8. Taller parte 2: crear datos con POST

**Objetivo:** registrar un postulante nuevo en la base de datos.

1. **Nueva petición** en la colección: "Crear postulante nuevo".
2. **Construir la petición POST:**
   - **Verbo:** **POST** (ahora queremos crear un recurso desde cero).
   - **Endpoint:** la "caja" general de postulantes, **sin ID** (porque todavía no existe): `https://testing-qa-app-api.onrender.com/api/users`.
3. **Escribir el cuerpo:**
   - Debajo de la URL, pestaña **Body**.
   - Opción **raw** (texto sin formato).
   - A la derecha de *raw*, cambiar **Text** por **JSON**. Es vital: le avisa a Postman y al servidor que hablamos el idioma correcto (Postman agrega el encabezado `Content-Type: application/json`).
   - Escribir el objeto JSON respetando llaves y comillas:

```json
{
  "id": 12345,
  "nombre": "Juan",
  "apellido": "Pérez",
  "email": "juan.perez@email.com",
  "cv": "cv_juanperez.pdf"
}
```

4. **Enviar** (Send).
5. **Analizar la respuesta** (requiere ojo analítico):
   - **Código de estado:** ya **no es 200**. El servidor debería devolver **201 Created**: el código de éxito para avisar que recibió los datos y **creó** el recurso. Diferenciar un 200 de un 201 es signo de un profesional detallista.
   - **Cuerpo:** la API devuelve el objeto enviado, ahora con información que **generó el servidor**, como el **id único** asignado y la **fecha de registro**.

📚 *TT C15*

> 🔄 **Correcciones del ejemplo.**
> - **No conviene enviar el `id` en el cuerpo de un POST**: el identificador lo **genera el servidor** (como dice el propio material en el paso 5). Si la API acepta un `id` enviado por el cliente, vale la pena probar qué pasa con un `id` ya existente (¿pisa otro registro? ¿da 409?). El cuerpo recomendado es sin `id`:
>   ```json
>   { "nombre": "Juan", "apellido": "Pérez", "email": "juan.perez@email.com", "cv": "cv_juanperez.pdf" }
>   ```
> - El material dice que la respuesta incluye "el id único asignado a **Carlos**", pero el ejemplo crea a **Juan**: es un resto de otra versión del ejemplo.
> - Enviar un **nombre de archivo** en `"cv"` no sube el archivo. En APIs reales, los archivos se envían con `multipart/form-data` (en Postman: Body → **form-data**, con un campo de tipo *File*).

---

## 9. Automatizar verificaciones en Postman y en código

> 📌 **Ampliación.** Hasta acá miramos las respuestas "a ojo". Postman permite **escribir pruebas en JavaScript** que se ejecutan automáticamente después de cada respuesta.

### 9.1 Scripts de prueba en Postman

En la pestaña **Scripts → Post-response** de una petición (antes se llamaba *Tests*):

```javascript
// Pruebas para "Crear postulante nuevo" (POST /api/users)
pm.test('Devuelve 201 Created', () => {
  pm.response.to.have.status(201);
});

pm.test('Responde en menos de 2 segundos', () => {
  pm.expect(pm.response.responseTime).to.be.below(2000);
});

pm.test('El cuerpo es JSON e incluye un id generado por el servidor', () => {
  const body = pm.response.json();
  pm.expect(body).to.have.property('id');
  pm.expect(body.email).to.eql('juan.perez@email.com');
});

// Guardar el id para usarlo en las peticiones siguientes (GET, PUT, DELETE)
pm.collectionVariables.set('userId', pm.response.json().id);
```

En la petición siguiente se usa la variable con llaves dobles: `{{baseUrl}}/api/users/{{userId}}`.

- **Variables y entornos:** definí `baseUrl` en un **entorno** ("QA", "Staging") y cambiá de entorno con un clic, sin tocar las peticiones. Los secretos (tokens) van en variables marcadas como secretas o en el *Vault* de Postman, no en el texto de la petición.
- **Collection Runner:** ejecuta todas las peticiones de una colección en orden, con sus pruebas, e incluso con un **archivo de datos** (CSV o JSON) para repetir la misma petición con muchos datos distintos (por ejemplo, todas las particiones de un campo).
- **En CI/CD:** las colecciones se ejecutan desde la línea de comandos con **Postman CLI** (`postman collection run`) o con **Newman** (`npx newman run coleccion.json -e qa.json`), la herramienta de código abierto que se sigue usando mucho.

Fuente: [Postman — Write scripts to test API response data](https://learning.postman.com/docs/tests-and-scripts/write-scripts/test-scripts).

### 9.2 La misma prueba en JavaScript puro

Las pruebas de API también se escriben como código, junto al resto de las pruebas automatizadas. Con Jest y el `fetch` que trae Node.js (versión 18 o posterior):

```javascript
// users.api.test.js — ejecutar con: npx jest users.api.test.js
const BASE_URL = process.env.BASE_URL ?? 'https://testing-qa-app-api.onrender.com';

describe('API de usuarios', () => {
  let userId;

  test('POST /api/users crea un usuario y devuelve 201', async () => {
    const res = await fetch(`${BASE_URL}/api/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nombre: 'Juan',
        apellido: 'Pérez',
        email: `juan.${Date.now()}@email.com`, // email único en cada ejecución
      }),
    });
    expect(res.status).toBe(201);
    const body = await res.json();
    expect(body).toHaveProperty('id');
    userId = body.id;
  });

  test('GET /api/users/:id devuelve el usuario creado', async () => {
    const res = await fetch(`${BASE_URL}/api/users/${userId}`);
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.nombre).toBe('Juan');
  });

  test('POST /api/users con cuerpo vacío devuelve 400', async () => {
    const res = await fetch(`${BASE_URL}/api/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{}',
    });
    expect(res.status).toBe(400);
  });
});
```

> Este ejemplo depende de cómo esté implementada la API del curso (nombres de campos, códigos devueltos). Es ilustrativo: ajustalo a la documentación real de la API que pruebes. Otras opciones en JavaScript: **SuperTest** (para APIs Node.js), el cliente `request` de **Playwright** y `cy.request` de **Cypress** (ver [Cypress](20-cypress.md)).

### 9.3 Checklist de pruebas de API

> 📌 **Ampliación (lista de comprobación, ver [Basadas en la experiencia](09-tecnicas-basadas-en-experiencia.md), sección 4):**
>
> | Categoría | Qué verificar |
> |---|---|
> | **Código de estado** | El correcto para cada caso (201 al crear, 204 al borrar, 4xx ante datos inválidos, nunca 5xx por culpa del cliente) |
> | **Cuerpo** | Estructura (esquema), tipos, valores, campos obligatorios presentes, **sin datos sensibles** (por ejemplo, el *hash* de la contraseña) |
> | **Encabezados** | `Content-Type` correcto; `Location` en el 201; encabezados de seguridad y de caché |
> | **Validaciones** | Particiones y fronteras de cada campo (longitudes, formatos, rangos), campos faltantes, tipos equivocados, campos extra no esperados |
> | **Estado del sistema** | Después de un POST/PUT/DELETE, un GET confirma el cambio (y una búsqueda en la interfaz, si aplica) |
> | **Seguridad** | Sin token → 401; token de otro usuario → 403/404; inyección en parámetros; límites de uso (429) |
> | **Idempotencia y concurrencia** | Repetir el mismo POST; dos actualizaciones simultáneas del mismo recurso |
> | **Rendimiento** | Tiempo de respuesta dentro del acuerdo (por ejemplo, p95 < 500 ms); paginación con listas grandes |
> | **Errores** | Mensajes claros y consistentes, sin revelar detalles internos (trazas de la pila, consultas SQL) |

---

## 10. Preguntas para reflexionar (con respuestas sugeridas)

### Sobre APIs y REST *(TT C14)*

**1. ¿Por qué probar la API directamente permite aislar defectos críticos en la base de datos mucho antes de que esté la pantalla?**

> Porque la API expone la **lógica de negocio y los datos** sin depender de la interfaz: se pueden diseñar y ejecutar pruebas apenas el *endpoint* existe (incluso contra su documentación OpenAPI). Si un dato se guarda mal o una regla se aplica mal, la prueba de API lo muestra con el código de estado y el cuerpo, **sin el "ruido"** de la capa visual. Es *shift-left* y, además, **localización precisa** del defecto (capa de servicio vs. capa de presentación).

**2. En el proyecto de un banco con sistemas que usan SOAP, ¿qué formato de datos vas a tener que usar?**

> **XML**. SOAP exige XML (los mensajes van dentro de un "sobre" SOAP, con un esquema definido en un archivo WSDL).

**3. Si un cliente necesita modificar su dirección de envío (actualizar un registro existente), ¿qué verbo usa la petición?**

> **PUT** (si se envía el recurso completo) o **PATCH** (si se envía solo el campo modificado). Ambos son "actualizar" en CRUD; la API documenta cuál acepta.

### Sobre Postman *(TT C15)*

**1. Al no depender de que carguen botones, imágenes y colores, ¿qué beneficio directo obtenemos en la velocidad de las pruebas?**

> Cada prueba tarda **milisegundos** en lugar de segundos: se pueden ejecutar cientos de verificaciones en el tiempo que lleva una sola prueba por interfaz. Eso permite **regresiones rápidas y frecuentes** (por ejemplo, en cada integración de código) y retroalimentación casi inmediata para desarrollo.

**2. Al enviar un POST para registrar un postulante, ¿por qué recibir un 200 en lugar de un 201 debería llamarte la atención?**

> Porque el estándar HTTP indica **201 Created** cuando se crea un recurso. Un 200 puede significar que la API **no sigue la convención** (un defecto menor de diseño, o una desviación de su documentación) o, peor, que **no creó nada** (por ejemplo, devolvió un registro existente). Hay que verificar con un GET si el recurso realmente se creó y consultar la documentación: si dice 201, es un defecto a reportar.

**3. En un POST, ¿en qué pestaña de Postman se pegan los datos y en qué formato hay que configurarla?**

> En la pestaña **Body**, opción **raw** y formato **JSON** (que además agrega el encabezado `Content-Type: application/json`). Para archivos, **form-data**.

---

## 11. Ejercicio práctico 1: diseñar la comunicación de la API

> **Origen:** TT Clase 14. Se conserva el enunciado técnico.

**Tarea:** traducir dos acciones del usuario a sus componentes técnicos de API.

1. **Petición GET (lectura):** un reclutador entra a su panel para ver **la lista de todos los postulantes**.
   - Verbo HTTP.
   - *Endpoint* (una URL coherente con las convenciones REST para el recurso general "postulantes").
2. **Petición POST (creación):** un postulante nuevo hace clic en "Registrarse".
   - Verbo HTTP.
   - *Endpoint*.
   - **Cuerpo** en JSON válido con al menos **cuatro** datos lógicos (por ejemplo: email, nombre, contraseña y edad).

**Se espera** que quede clara la diferencia entre lectura y escritura, que las URL sigan las convenciones REST y que el JSON tenga una sintaxis perfecta.

### Resolución modelo

**1. Listado de postulantes**

```http
GET https://api.talentolab.com/v1/postulantes?page=1&size=20
Authorization: Bearer <token-del-reclutador>
Accept: application/json
```

- **Verbo:** `GET`, porque solo se **leen** datos y no se modifica nada (es seguro e idempotente).
- ***Endpoint*:** `/v1/postulantes`: el recurso en **plural**, como sustantivo (no `/obtenerPostulantes`), con la **versión** de la API en la ruta. Los parámetros de consulta `page` y `size` paginan la lista (si hay miles de postulantes, no conviene traerlos todos juntos).
- **Respuesta esperada:** `200 OK` con un arreglo JSON de postulantes (posiblemente vacío: `[]`). Sin token → `401`; con token de un postulante (no reclutador) → `403`.

**2. Registro de un postulante**

```http
POST https://api.talentolab.com/v1/postulantes
Content-Type: application/json
```

```json
{
  "nombre": "Ana",
  "apellido": "Pérez",
  "email": "ana.perez@ejemplo.com",
  "password": "Segura#2026",
  "edad": 28,
  "tecnologias": ["JavaScript", "SQL"],
  "aceptaTerminos": true
}
```

- **Verbo:** `POST`, porque se **crea** un recurso nuevo.
- ***Endpoint*:** la misma colección `/v1/postulantes`, **sin ID** (lo genera el servidor).
- **Cuerpo:** JSON válido: claves entre comillas dobles, textos entre comillas, número (`28`) y booleano (`true`) **sin** comillas, un arreglo, y sin coma final.
- **Respuesta esperada:** `201 Created`, con el encabezado `Location: /v1/postulantes/{id}` y un cuerpo que incluya el `id` generado y la fecha de alta, **sin** devolver la contraseña. Email duplicado → `409 Conflict`; datos inválidos → `400` o `422` con un mensaje claro.

---

## 12. Ejercicio práctico 2: primeras pruebas funcionales con Postman

> **Origen:** TT Clase 15. Se conserva el enunciado técnico. Los resultados reales dependen de la API del curso; la resolución modelo indica los **resultados esperados** y cómo documentarlos.

**Tarea:** crear una colección "Proyecto Talento Lab" y ejecutar:

1. **GET (lectura):** petición "Obtener usuario por ID", método GET, URL `https://testing-qa-app-api.onrender.com/api/users/:id` (con el `id` de un usuario existente). Anotar el código de estado y capturar la respuesta.
2. **POST (creación):** petición "Crear nuevo usuario", método POST, URL `https://testing-qa-app-api.onrender.com/api/users/`, Body → raw → JSON. **Intentar enviar un JSON vacío o con algún campo faltante.** Anotar si el servidor responde **201 Created** o un error de validación **400 Bad Request**, y capturar la respuesta.
3. **PUT (actualización):** petición "Actualizar usuario", método PUT, URL `.../api/users/:id` con un `id` existente, Body → raw → JSON con datos modificados (por ejemplo, `nombre` y `email`). Repetir con un JSON **inválido** (un campo obligatorio vacío o eliminado). Anotar ambos códigos e indicar si la actualización fue exitosa o hubo error de validación; capturar URL, método, cuerpo, respuesta y código.

**Se espera** construir bien las peticiones e interpretar las respuestas según los códigos de estado HTTP.

### Resolución modelo

**Tabla de resultados esperados (y cómo registrar los reales):**

| # | Petición | Datos | Resultado esperado | Si el resultado real difiere... |
|---|---|---|---|---|
| 1 | `GET /api/users/{id existente}` | — | `200 OK` + JSON de **un** usuario (no una lista) | Si devuelve una lista o 404 con un id existente → defecto |
| 1b | `GET /api/users/999999` (id inexistente) | — | `404 Not Found` con mensaje claro | Si devuelve `200` con `null` o `500` → defecto |
| 2 | `POST /api/users` | `{}` | `400 Bad Request` con los campos obligatorios faltantes | Si devuelve **`201`** → **defecto grave**: se crean usuarios vacíos |
| 2b | `POST /api/users` | sin `email` | `400` indicando `email` obligatorio | Ídem |
| 2c | `POST /api/users` | datos completos y válidos | `201 Created` + `id` generado | Si devuelve `200` → desvío del estándar (ver la sección 10, pregunta 2) |
| 3 | `PUT /api/users/{id}` | `{"nombre": "Juan Actualizado", "email": "juan.actualizado@gmail.com"}` | `200 OK` con los datos nuevos; un GET posterior los confirma | Si el GET muestra los datos viejos → defecto |
| 3b | `PUT /api/users/{id}` | `{"nombre": "", "email": "juan.actualizado@gmail.com"}` | `400` (nombre obligatorio) y **sin cambios** en el registro | Si devuelve `200` y deja el nombre vacío → defecto |

> ⚠️ **Errata del enunciado:** el JSON de ejemplo del PUT empieza con una comilla tipográfica (`“nombre"`), que lo vuelve **JSON inválido**. Si se copia tal cual, la API debería responder `400` aunque los datos sean correctos. Usá siempre comillas rectas (`"`).

**Ejemplo de reporte si el POST vacío devuelve 201:**

> **Título:** `POST /api/users` crea un usuario con cuerpo vacío y devuelve 201.
> **Pasos:** 1. En Postman, `POST https://testing-qa-app-api.onrender.com/api/users`. 2. Body → raw → JSON: `{}`. 3. Send.
> **Esperado:** `400 Bad Request` indicando los campos obligatorios (nombre, apellido, email).
> **Real:** `201 Created`; cuerpo: `{"id": 87, "createdAt": "..."}`. Un `GET /api/users/87` devuelve un usuario sin nombre ni email.
> **Severidad:** Alta (integridad de datos: se pueden crear registros basura en masa). **Prioridad:** Alta (propuesta).
> **Evidencia:** capturas de Postman (petición, respuesta, código) y del GET posterior.

---

## 13. Proyecto integrador final: cierre de ciclo del módulo de registro

> **Origen:** TT Clase 15 (proyecto integrador final; la consigna se repite en la Clase 16) y la plantilla de entrega de la cursada. Se conserva el enunciado técnico, sin las instrucciones administrativas de entrega.

**Contexto:** cierre del primer desafío como QA *trainee*: con los requisitos analizados, la estrategia diseñada y los casos escritos en la pre-entrega, hay que **ejecutar** los casos en el portal de pruebas de Talento Lab, **reportar** los defectos y **dictaminar** si el módulo está apto para producción.

**Entregable:** un único documento (el informe que se le presentaría a la líder de QA) con estas secciones:

1. **La estrategia consolidada:** todo lo de la pre-entrega (preguntas a la PO, criterios de aceptación refinados, alcance, técnicas de caja negra y los casos formales), **con las correcciones de la devolución aplicadas**. Un buen probador sabe iterar y mejorar su trabajo.
2. **Ejecución en Zephyr:** cargar y ejecutar los casos de prueba, con capturas de las ejecuciones (pasos en PASS o FAIL).
3. **Gestión de defectos en Jira:** el portal tiene errores **ocultos a propósito**. Documentar **al menos tres** bugs con la estructura estándar (título descriptivo, pasos para reproducir, resultado esperado, resultado actual y evidencia visual), con severidad y prioridad bien asignadas, y adjuntar capturas de los tickets en el tablero.
4. **Informe de cierre (el veredicto):** un resumen ejecutivo (no más de media página) basado en las métricas de Zephyr que responda:
   - ¿Cuántos casos se ejecutaron? ¿Cuántos pasaron y cuántos fallaron? (con captura del gráfico de Zephyr)
   - ¿Cuántos bugs críticos o altos se encontraron en Jira?
   - **Veredicto profesional:** ¿recomendarías que el módulo salga hoy a producción? ¿Sí, no y por qué?

> La consigna agrupa ejecución y defectos en una sola sección ("Ejecución y gestión de defectos"); la **plantilla de entrega** los separa, y por eso aquí son cuatro secciones.

**Se espera** un documento prolijo que muestre la capacidad de gestionar el ciclo de vida completo de la prueba con Jira y Zephyr, con reportes tan claros que un programador pueda arreglar el problema sin llamarte por teléfono.

### La plantilla de entrega

| Sección de la plantilla | Qué pide |
|---|---|
| Encabezado | Módulo, QA Trainee, comisión y fecha. |
| 1. Estrategia consolidada | Un **enlace** al documento de la pre-entrega **corregida**. |
| 2.1 Resumen de ejecución | Tabla: ID del caso · título · estado final en Zephyr (Pass / Fail). |
| 2.2 Evidencia de ejecución | Captura del tablero de Zephyr con los casos ejecutados y sus estados. |
| 3.1 Resumen de bugs | Tabla: ID del ticket de Jira · título descriptivo · severidad · prioridad (espacio para seis bugs). |
| 3.2 Evidencia de reportes | Captura del tablero Scrum con los tickets, y captura del interior de **un** ticket que muestre pasos, resultado esperado y resultado actual. |
| 4.1 Métricas finales | Total de casos ejecutados · exitosos · fallidos · defectos críticos o altos. |
| 4.2 Veredicto de calidad | **Sí** o **No** a la salida a producción, y una justificación técnica y de negocio de **tres líneas como máximo**, basada en el riesgo y la severidad. |

### Resolución modelo (con resultados de ejemplo)

> En la cursada, cada estudiante ejecutaba sus casos contra el portal y encontraba sus propios defectos. Estos resultados son **de ejemplo**: muestran cómo completar cada sección, no cuáles son los errores sembrados en el portal.

**1. Estrategia consolidada.** Enlace a la pre-entrega corregida: la resolución de [Gestión de pruebas](11-gestion-de-pruebas.md), sección 9, que ya incorpora las cuatro observaciones de la devolución.

**2.1 Resumen de ejecución** (ciclo "Registro — Ciclo 1", entorno QA, Chrome y Firefox con versiones exactas registradas):

| ID del caso | Título | Estado final |
|---|---|---|
| TC-REG-001 | Verificar el registro exitoso con todos los campos válidos | **Fail** (BUG-101) |
| TC-REG-002 | Verificar que no es posible registrarse con "Nombre" vacío | Pass |
| TC-REG-003 | Verificar el mensaje de error con un email ya registrado | **Fail** (BUG-103) |
| TC-REG-004 | Verificar la validación en tiempo real de una contraseña sin mayúscula | **Fail** (BUG-102) |
| TC-REG-005 | Verificar el rechazo de un CV de exactamente 5 MB | Pass |
| TC-REG-006 | Verificar el rechazo de un CV con formato no permitido | Pass |

**3.1 Resumen de bugs:**

| ID | Título | Severidad | Prioridad |
|---|---|---|---|
| BUG-101 | El registro rechaza un CV en PDF de 2 MB con el error "Formato no soportado" | Alta | Alta |
| BUG-102 | El registro acepta la contraseña `abcde1234`, que no tiene mayúscula | Alta | Alta |
| BUG-103 | El mensaje de email duplicado no incluye el enlace a `login.html` | Baja | Media |

Cada ticket sigue la estructura de [Gestión de defectos](12-gestion-de-defectos.md), sección 10 (el BUG-101 es el mismo defecto que se reporta allí, reproducido con un PDF de 2 MB) y está **vinculado** al caso que falló y a la historia TL-01.

**4.1 Métricas finales:** 6 casos ejecutados · 3 exitosos · 3 fallidos (tasa de aprobación: 50 %) · **2** defectos altos, ningún crítico.

**4.2 Veredicto:** **NO**, rechazo la salida a producción.

> *Justificación:* el registro falla con la mayoría de los CV reales (más de ~1 MB) y acepta contraseñas que no cumplen la política de seguridad: el módulo no cumple su objetivo y expone cuentas con datos personales. Con BUG-101 y BUG-102 corregidos y verificados, el BUG-103 no impediría el lanzamiento.

Son tres líneas: el **impacto en el negocio** (no se registran postulantes), el **riesgo** (seguridad de datos personales) y la **condición** para cambiar el veredicto. El veredicto se apoya en la **severidad** de lo abierto, no solo en el 50 %: con los mismos números y tres defectos cosméticos, la respuesta podría ser **sí** (ver la escala Go / Go condicional / No-Go en [Gestión de pruebas](11-gestion-de-pruebas.md), sección 4.5; la plantilla solo admite sí o no, así que la condición va en la justificación).

### Dónde está cada modelo en la base

| Sección | Dónde está el modelo |
|---|---|
| 1. Estrategia (preguntas, HU, AC, alcance, EP/BVA, casos) | [Gestión de pruebas](11-gestion-de-pruebas.md), sección 9 (pre-entrega real, corregida) |
| 2. Casos cargados y ejecutados en Zephyr | [Jira y Zephyr](13-jira-y-zephyr.md), secciones 6.1 y 8 |
| 3. Reportes de bug | [Gestión de defectos](12-gestion-de-defectos.md), secciones 10 y 4.4; [Mobile y responsive](14-testing-mobile-y-responsive.md), sección 7 (responsividad); sección 12 de este archivo (API) |
| 4. Informe de cierre y veredicto | [Gestión de pruebas](11-gestion-de-pruebas.md), secciones 4.5 y 8 |

**Checklist de calidad antes de entregar:**
- [ ] La estrategia enlazada tiene **aplicadas** las correcciones de la devolución.
- [ ] Cada caso de Zephyr está **vinculado** a la historia TL-01 (trazabilidad).
- [ ] Cada bug está **vinculado** al caso que falló y tiene evidencia, entorno y versión.
- [ ] Severidad y prioridad están **justificadas por separado**.
- [ ] La tasa de aprobación está calculada sobre los casos **ejecutados**.
- [ ] El veredicto se apoya en la **severidad** de lo abierto, no solo en el porcentaje, y la justificación no pasa de tres líneas.
- [ ] El documento indica **qué no se probó** y por qué.

📚 *TT C15–C16 · consigna y plantilla del proyecto final (anexos de la cursada)*

---

## 14. Resumen

- La **API** es el camarero entre el cliente (*frontend*) y la cocina (*backend*): recibe **peticiones** y devuelve **respuestas**.
- Probar APIs es más **rápido, estable y temprano**, y **aísla** defectos.
- **JSON** (clave–valor, el estándar actual) y **XML** (etiquetas; obligatorio en **SOAP**, común en bancos y organismos). También **GraphQL**, **gRPC** y **WebSockets**.
- **REST:** recursos con URL, verbos **GET / POST / PUT-PATCH / DELETE** (CRUD), encabezados y cuerpo.
- **Códigos:** **200** OK, **201** Created, **204** No Content, **400** Bad Request, **401** Unauthorized, **403** Forbidden, **404** Not Found, **409** Conflict, **500** Internal Server Error. Un 5xx ante una entrada inválida es un defecto.
- **Postman:** colecciones, petición, respuesta; **Body → raw → JSON**; scripts **Post-response** con `pm.test`; variables y entornos; Postman CLI / Newman en CI.

---

📚 **Fuentes de este archivo:** Talento Tech — Clase 14 (completa: detrás de la pantalla, API y restaurante, por qué probar APIs, JSON, XML, SOAP, GraphQL, gRPC, REST, petición, preguntas, ejercicio) y Clase 15 (completa: Postman, preparación, espacio de trabajo, talleres GET y POST, preguntas, ejercicio, proyecto integrador final) · [Postman — Write scripts to test API response data](https://learning.postman.com/docs/tests-and-scripts/write-scripts/test-scripts) · RFC 9110 *HTTP Semantics* · OWASP API Security Top 10 · Especificación OpenAPI
