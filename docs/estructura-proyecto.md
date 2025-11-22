# Estructura del Proyecto MyGoLogin

Este documento describe la estructura completa del proyecto MyGoLogin.

## Estructura de Directorios

```
MyGoLogin/
├── .github/                   # Workflows para CI/CD (GitHub Actions)
│   └── workflows/
│       ├── build-test.yml
│       └── release.yml
├── backend/                   # Lógica del servidor y API
│   ├── config/                # Configuraciones globales
│   │   ├── db.js              # Conexión a base de datos (si aplica)
│   │   └── corsOptions.js     # Configuración de seguridad CORS
│   ├── controllers/           # Lógica de control de respuestas (req, res)
│   │   ├── authController.js  # Login, Register, Refresh Token
│   │   └── profileController.js
│   ├── middleware/            # Interceptores de peticiones
│   │   ├── authMiddleware.js  # Verifica JWT antes de dar acceso
│   │   ├── errorMiddleware.js # Manejador global de errores
│   │   └── validateRequest.js # Validador de datos de entrada (Joi/Zod)
│   ├── models/                # Modelos de datos (Esquemas)
│   │   ├── User.js
│   │   └── Profile.js
│   ├── routes/                # Definición de endpoints de la API
│   │   ├── authRoutes.js      # /api/auth/*
│   │   └── profileRoutes.js   # /api/profiles/*
│   ├── services/              # Lógica de negocio pura (desacoplada de HTTP)
│   │   ├── authService.js     # Generación de tokens, hashing pass
│   │   └── storageService.js  # Manejo del profiles.json local
│   ├── utils/                 # Herramientas reutilizables
│   │   ├── jwtUtils.js        # Firmar y verificar tokens
│   │   ├── logger.js          # Configuración de logs (Winston/Morgan)
│   │   └── encrypt.js         # Encriptación de datos sensibles
│   ├── data/                  # Almacenamiento local (si no usas DB real)
│   │   └── profiles.json
│   ├── server.js              # Punto de entrada del servidor Express
│   └── package.json
├── frontend/                  # Interfaz de Usuario (React/Vite)
│   ├── public/                # Archivos estáticos públicos
│   │   └── favicon.ico
│   ├── src/
│   │   ├── api/               # Configuración de llamadas al backend
│   │   │   ├── axiosClient.js # Instancia de Axios con interceptores
│   │   │   └── endpoints.js
│   │   ├── assets/            # Recursos multimedia y estilos globales
│   │   │   ├── images/
│   │   │   └── styles/
│   │   ├── components/        # Componentes UI reutilizables
│   │   │   ├── common/        # Botones, Inputs, Modales, Loaders
│   │   │   ├── layout/        # Navbar, Sidebar, Footer
│   │   │   └── forms/         # LoginForm, ProfileForm
│   │   ├── context/           # Estado global (Context API / Redux)
│   │   │   ├── AuthContext.jsx
│   │   │   └── ThemeContext.jsx
│   │   ├── hooks/             # Custom Hooks
│   │   │   ├── useAuth.js
│   │   │   └── useProfile.js
│   │   ├── layouts/           # Plantillas de página
│   │   │   ├── MainLayout.jsx
│   │   │   └── AuthLayout.jsx
│   │   ├── pages/             # Vistas principales
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Settings.jsx
│   │   │   └── NotFound.jsx
│   │   ├── router/            # Configuración de rutas (React Router)
│   │   │   ├── AppRouter.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── utils/             # Helpers del frontend
│   │   │   ├── validators.js
│   │   │   └── formatters.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── vite.config.js         # Configuración de Vite
│   └── package.json
├── electron/                  # Lógica específica de escritorio
│   ├── main.js                # Proceso principal de Electron
│   ├── preload.js             # Puente seguro entre Frontend y Electron
│   └── ipcHandlers.js         # Manejo de eventos (ej: abrir navegador, guardar archivo)
├── electron-builder/          # Configuración avanzada de empaquetado
│   ├── icons/                 # Iconos para .exe, .dmg, .deb
│   └── config.json
├── build-scripts/             # Scripts de automatización
│   ├── build-electron.sh      # Compila React + Empaqueta Electron
│   ├── deploy-vercel.sh       # Despliegue del Backend/Frontend Web
│   └── setup-env.sh           # Script para configurar .env local
├── tests/                     # Pruebas automatizadas (Opcional)
│   ├── e2e/                   # Cypress / Playwright
│   └── unit/                  # Jest / Vitest
├── .env                       # Variables de entorno (NO subir a Git)
├── .env.example               # Plantilla de variables de entorno
├── .gitignore                 # Archivos ignorados por Git
├── .eslintrc.json             # Reglas de calidad de código (Linting)
├── Dockerfile                 # Imagen para el backend
├── docker-compose.yml         # Orquestación de servicios
├── README.md                  # Documentación profesional
└── package.json               # Raíz del monorepo (Workspaces opcional)
```

## Descripción de Componentes Principales

### Backend

- **config/**: Configuraciones globales del servidor
- **controllers/**: Manejan las peticiones HTTP y respuestas
- **middleware/**: Interceptores para autenticación, validación y manejo de errores
- **models/**: Esquemas de datos (User, Profile)
- **routes/**: Definición de endpoints REST
- **services/**: Lógica de negocio desacoplada
- **utils/**: Utilidades reutilizables (JWT, logger, encriptación)

### Frontend

- **api/**: Configuración de Axios y endpoints
- **components/**: Componentes reutilizables organizados por categoría
- **context/**: Estado global con Context API
- **hooks/**: Custom hooks para lógica reutilizable
- **layouts/**: Plantillas de página
- **pages/**: Vistas principales de la aplicación
- **router/**: Configuración de rutas y protección

### Electron

- **main.js**: Proceso principal de Electron
- **preload.js**: Puente seguro entre renderer y main process
- **ipcHandlers.js**: Manejadores de eventos IPC

### DevOps

- **.github/workflows/**: Pipelines de CI/CD
- **build-scripts/**: Scripts de automatización
- **Dockerfile**: Configuración de contenedor
- **docker-compose.yml**: Orquestación de servicios

## Convenciones de Nomenclatura

- **Archivos**: camelCase para JavaScript, PascalCase para componentes React
- **Directorios**: camelCase o kebab-case
- **Componentes React**: PascalCase
- **Funciones/Constantes**: camelCase
- **Clases**: PascalCase

## Flujos de Datos

1. **Autenticación**: Frontend → Backend → JWT → Frontend (localStorage)
2. **Perfiles**: Frontend → API → Service → Storage (JSON/MongoDB)
3. **Electron**: Renderer → IPC → Main Process → Sistema

## Próximos Pasos

1. Configurar variables de entorno en `.env`
2. Instalar dependencias: `npm install` en raíz, backend y frontend
3. Ejecutar en desarrollo: `npm run dev`
4. Configurar base de datos (opcional, actualmente usa JSON)

