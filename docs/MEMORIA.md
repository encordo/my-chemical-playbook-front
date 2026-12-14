# Memoria técnica del frontend

## 1. Propósito y alcance

My Chemical Playbook es una aplicación web para consultar y compartir experimentos de química. Este repositorio implementa la interfaz de usuario como una SPA (Single-Page Application) con React. No contiene la API ni la persistencia: esas responsabilidades pertenecen al repositorio backend [encordo/my-chemical-playbook](https://github.com/encordo/my-chemical-playbook).

El navegador consume la API REST bajo `http://localhost:3000/api`. La aplicación ofrece navegación pública de experimentos, registro, inicio de sesión, consulta del perfil y creación de experimentos. Las operaciones que requieren permisos se vuelven a validar en el servidor; ocultar o mostrar controles en React no sustituye esa autorización.

## 2. Tecnologías y ejecución

- React 19 para vistas y estado de interfaz.
- React Router para rutas del cliente.
- Vite 8 para desarrollo y build.
- JavaScript con módulos ES.
- CSS propio y Oxlint.
- API backend basada en Express, MongoDB y JWT.

Comandos disponibles desde la raíz del frontend:

```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
```

El backend debe ejecutarse por separado y conectarse a su base de datos. Consulta sus instrucciones de configuración en el [README del backend](https://github.com/encordo/my-chemical-playbook#readme). En desarrollo, Vite suele usar el origen `http://localhost:5173`, permitido por el backend mediante `FRONTEND_URL`.

## 3. Arquitectura del cliente

```mermaid
flowchart TD
	Browser[React Router y páginas] --> Components[Componentes y formularios]
	Pages[Pages] --> Context[UserProvider y UserContext]
	Components --> Context
	Pages --> ApiService[services/apiServices.js]
	Context --> ApiService
	ApiService -->|HTTP JSON y Bearer token| API[API Express /api]
	API --> Database[(MongoDB)]
```

Organización de `src/`:

| Directorio/archivo | Responsabilidad |
|---|---|
| `main.jsx`, `router.jsx` | Punto de entrada y definición de rutas. |
| `pages/` | Portada, autenticación, listado, detalle, perfil y creación. |
| `components/` | Navegación, tarjetas, pie de página y formularios reutilizables. |
| `context/UserContext.js` | Contexto y hook `useUser`. |
| `context/UserProvider.jsx` | Sesión, login, logout local y verificación del token. |
| `hooks/useLocalStorage.js` | Estado sincronizado con almacenamiento local. |
| `services/apiServices.js` | URL base, cabeceras, fetch, normalización de errores y operaciones API. |
| `services/validatorService.js` | Validación de campos de formularios. |
| `services/logService.js` | Registro de errores del cliente. |

## 4. Navegación y vistas

Las rutas están definidas en `src/router.jsx` y comparten el layout `Root`, que incluye `UserProvider`, cabecera, contenido de la ruta y pie de página.

| Ruta | Vista y comportamiento |
|---|---|
| `/` | Portada. |
| `/list` | Consulta y listado de experimentos públicos. |
| `/experiment/:id` | Instrucciones, productos químicos e instrumentos de un experimento. |
| `/register` | Registro; si ya existe usuario en sesión, redirige a la portada. |
| `/login` | Inicio de sesión; si ya existe usuario en sesión, redirige al destino correspondiente. |
| `/profile` | Datos del usuario y experimentos asociados a su identificador. |
| `/experiment/new` | Creación de un experimento con sus productos e instrumentos. |

La cabecera adapta sus enlaces a la sesión. Esta adaptación es de interfaz, no una barrera de seguridad: la API debe seguir rechazando operaciones sin autenticación o permisos. Las rutas de perfil y creación no implementan actualmente una protección centralizada de navegación.

## 5. Sesión y autenticación

`UserProvider` guarda `{ token, user }` con la clave `session` de `localStorage`. Al iniciar la aplicación, si hay token, solicita `GET /api/auth/me` para verificarlo y refrescar los datos del usuario. Si el servidor devuelve `401` o `404`, elimina la sesión; ante otros errores de red conserva los datos locales.

El login envía username y contraseña, y guarda `data.token` junto con `data.user`. `apiServices.js` envía el token como `Authorization: Bearer <token>` en las llamadas protegidas. El backend también establece una cookie al iniciar sesión, pero este cliente utiliza el token del cuerpo y no configura `credentials` en `fetch`.

El logout de la interfaz elimina la sesión local y navega a `/`. Aunque el backend dispone de `POST /api/auth/logout` para borrar su cookie, el frontend no llama actualmente a ese endpoint.

## 6. Integración con la API

### URL base y formato de petición

La constante `API_URL` en `src/services/apiServices.js` vale `http://localhost:3000/api`. No se lee de `.env`; para cambiar entorno o puerto hay que modificar esa constante o implementar configuración por entorno.

El helper interno `request`:

- Envía `Content-Type: application/json` y serializa los cuerpos JSON.
- Añade la cabecera Bearer cuando recibe un token.
- Devuelve la respuesta JSON de éxito, habitualmente con forma `{ data: ... }`.
- Devuelve `{ error, status, details? }` cuando la API responde con error.
- Normaliza los fallos de conexión como estado `503` y una respuesta que no sea JSON como `502`.

### Operaciones consumidas

Todas las rutas siguientes se concatenan a `/api` y reflejan los métodos definidos por el cliente y las rutas backend actuales.

| Método | Ruta | Uso en el frontend | Acceso aplicado por backend |
|---|---|---|---|
| `POST` | `/auth/register` | Registro de usuario. | Público. |
| `POST` | `/auth/login` | Inicio de sesión; respuesta con token y usuario. | Público. |
| `GET` | `/auth/me` | Validación y actualización de la sesión. | Autenticado. |
| `GET` | `/experiment` | Listado público. | Público. |
| `GET` | `/experiment/:id` | Detalle del experimento. | Público. |
| `GET` | `/experiment/author/:id` | Experimentos del perfil. | Público. |
| `POST` | `/experiment` | Crear experimento; el usuario autenticado queda como autor. | Autenticado. |
| `PATCH` | `/experiment/:id` | Método disponible en el servicio para editar título, descripción o instrucciones. | Autenticado; el backend comprueba autoría o rol admin. |
| `DELETE` | `/experiment/:id` | Eliminar experimento desde la tarjeta cuando corresponde. | Autenticado y admin según el middleware de ruta. |
| `POST` | `/experiment/:id/chemicalProduct` | Añadir producto químico durante la creación. | Autenticado; el backend comprueba autoría o rol admin. |
| `DELETE` | `/experiment/:id/chemicalProduct/:cProductId` | Método disponible en el servicio; no hay control expuesto en las vistas actuales. | Autenticado y admin según el middleware de ruta. |
| `POST` | `/experiment/:id/instrument` | Añadir instrumento durante la creación. | Autenticado; el backend comprueba autoría o rol admin. |
| `DELETE` | `/experiment/:id/instrument/:instrumentId` | Método disponible en el servicio; no hay control expuesto en las vistas actuales. | Autenticado y admin según el middleware de ruta. |

La portada y los componentes consumen campos como `title`, `description`, `instructions`, `chemical_products` e `instruments`. El formulario de creación envía title, description e instructions al crear el experimento y luego añade cada producto e instrumento mediante peticiones separadas. Los datos deben contrastarse con el esquema actual del backend si este evoluciona.

### Datos de formulario

- Usuario: `username`, `email`, `password` y `passwordRepeat` durante el registro. `passwordRepeat` se usa para la validación del backend, no como dato de cuenta persistente.
- Experimento: `title`, `description`, `instructions`.
- Producto químico: `name`, `formula`, `cas`, `ce`, `molecularWeight`, `quantity`.
- Instrumento: `name`, `quantity`.

## 7. Seguridad y responsabilidades

- Las credenciales y permisos se validan en la API; el frontend no debe considerarse autoridad de acceso.
- El token se almacena en `localStorage`, por lo que queda accesible al JavaScript del origen. Este comportamiento debe tenerse en cuenta en las decisiones de seguridad del despliegue.
- El cliente no debe contener secretos del backend ni credenciales de MongoDB.
- El backend controla CORS mediante `FRONTEND_URL`, autenticación Bearer y autorización por autor/administrador.
- Al desplegar, el frontend y el backend necesitan orígenes permitidos y URLs coherentes. La URL de API no es configurable por entorno en el estado actual.

## 8. Límites conocidos

- La URL de la API está fijada a localhost.
- La interfaz no implementa edición de experimentos ni eliminación de productos o instrumentos, aunque el servicio ya exporta parte de esas operaciones.
- La protección de algunas rutas se basa en los enlaces mostrados por la cabecera y no en un guard de navegación común. La autorización efectiva debe permanecer en el backend.
- El build de producción genera `dist/`; la configuración de hosting debe redirigir las rutas de la SPA a `index.html`.

## 9. Repositorio backend

La API, modelos, reglas de negocio, persistencia, configuración de entorno y pruebas de servidor se mantienen en el repositorio independiente [github.com/encordo/my-chemical-playbook](https://github.com/encordo/my-chemical-playbook). Su README y documentación técnica son la referencia para instalar y operar el backend; esta memoria describe únicamente cómo lo consume el frontend.

## 10. Funcionalidades por implementar

Debido al breve tiempo disponible y los problemas al codificar el presente proyecto quedarían por implementar:

-Un botón de Edición en el ExperimentCard que permitiría en este caso sólo a un administrador editar el experimento, editando los campos principales y borrando e insertarndo productos químicos o instrumentos según disponga. Las respectivas llamadas estarían disponibles en el backend como se especifica en el apartado 6.
-Un sistema de marcado y guardado de experimentos favoritos.
