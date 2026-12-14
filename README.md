# My Chemical Playbook: frontend

Aplicación web para consultar experimentos de química, registrarse, iniciar sesión y publicar experimentos con sus instrucciones, productos químicos e instrumentos. Este repositorio contiene el cliente React; los datos y la autenticación dependen de la API del proyecto [my-chemical-playbook](https://github.com/encordo/my-chemical-playbook).
## Funcionalidades

- Listado público de experimentos y vista detallada de cada experimento.
- Registro e inicio de sesión.
- Perfil con los datos del usuario y sus experimentos.
- Creación de experimentos con productos químicos e instrumentos.
- Acciones de administración disponibles según el usuario devuelto por la API.
- Persistencia local de la sesión entre recargas.

## Tecnologías

- React 19 y JavaScript.
- Vite 8 para desarrollo y compilación.
- React Router para navegación en el cliente.
- Oxlint para análisis estático.
- API REST Node.js/Express y MongoDB, ejecutadas desde el repositorio backend.

## Requisitos

- Node.js compatible con Vite 8 y npm.
- El backend [my-chemical-playbook](https://github.com/encordo/my-chemical-playbook) en ejecución, con su base de datos configurada.

La URL de la API está actualmente fijada en `src/services/apiServices.js` como `http://localhost:3000/api`. El backend debe estar accesible en esa dirección. Para usar otro host o puerto hay que cambiar `API_URL` en ese archivo; el frontend no carga esa dirección desde una variable de entorno.

## Puesta en marcha

1. Clona y arranca el backend siguiendo las instrucciones de su [README](https://github.com/encordo/my-chemical-playbook#readme). Configura MongoDB y las variables de entorno que solicita ese proyecto.
2. Desde la raíz de este repositorio, instala las dependencias y arranca Vite:

	```bash
	npm install
	npm run dev
	```

3. Abre la dirección que indique Vite, normalmente `http://localhost:5173`.

El backend configura CORS para `http://localhost:5173` mediante `FRONTEND_URL`. Si cambias el origen del frontend, actualiza esa configuración y la URL de API que usa el cliente.

## Scripts

```bash
npm run dev      # Servidor local con recarga en caliente
npm run build    # Compilación de producción en dist/
npm run preview  # Sirve localmente la compilación de dist/
npm run lint     # Ejecuta Oxlint
```

## Rutas de la aplicación

| Ruta | Vista |
|---|---|
| `/` | Portada |
| `/list` | Listado de experimentos |
| `/experiment/:id` | Detalle de un experimento |
| `/register` | Registro |
| `/login` | Inicio de sesión |
| `/profile` | Perfil y experimentos del usuario |
| `/experiment/new` | Formulario para crear un experimento |

## Estructura

```text
src/
├── components/   # Cabecera, pie, tarjetas y formularios
├── context/      # Contexto y proveedor de sesión
├── hooks/        # Hooks reutilizables, como persistencia en localStorage
├── pages/        # Vistas asociadas a las rutas
└── services/     # Comunicación con la API, validación y logging
```

La integración con la API y las decisiones técnicas del cliente se describen en [docs/MEMORIA.md](docs/MEMORIA.md). La especificación, configuración y ejecución de la API corresponden al [repositorio backend](https://github.com/encordo/my-chemical-playbook).
