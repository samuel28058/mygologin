1. Descripción del Proyecto

MyGoLogin es una aplicación de productividad híbrida diseñada para la gestión centralizada de múltiples perfiles de navegador y sesiones de usuario. Funciona como una aplicación Web (SaaS) y como una aplicación de escritorio nativa (Electron).

El objetivo es permitir a los usuarios crear entornos digitales aislados, gestionando cookies, sesiones y configuraciones de manera independiente.
2. Stack Tecnológico
Core

    Runtime: Node.js (v18+)
    Lenguaje: JavaScript (ES6+)
    Gestor de Paquetes: npm

Frontend (Web)

    Framework: React 18
    Build Tool: Vite
    Routing: React Router DOM
    HTTP Client: Axios (con interceptores)
    Estilos: CSS Modules / Tailwind CSS (según preferencia)
    Estado: React Context API (AuthContext, ProfileContext)

Backend (API)

    Framework: Express.js
    Autenticación: JWT (Access Token + Refresh Token)
    Seguridad: bcryptjs (hashing), cors, helmet
    Base de Datos:
        Actual: Almacenamiento local en archivos JSON (profiles.json).
        Futuro: MongoDB (Mongoose).

Desktop (Electron)

    Framework: Electron
    Comunicación: IPC (Inter-Process Communication) vía preload.js y contextBridge.
    Empaquetado: electron-builder

DevOps

    Contenedores: Docker, Docker Compose
    CI/CD: GitHub Actions

3. Estructura del Proyecto (File Tree)

Esta es la estructura canónica del proyecto. Cualquier archivo nuevo debe respetar esta jerarquía.

text

MyGoLogin/
├── backend/                   # Lógica del servidor API REST
│   ├── config/                # Config DB, CORS, constantes
│   ├── controllers/           # Lógica de respuesta HTTP (req, res)
│   ├── middleware/            # Auth, Error Handling, Validaciones
│   ├── models/                # Definición de esquemas de datos
│   ├── routes/                # Definición de endpoints (/api/...)
│   ├── services/              # Lógica de negocio pura (DB calls, Hashing)
│   ├── utils/                 # Helpers (JWT, Logger)
│   ├── data/                  # Almacenamiento JSON local
│   └── server.js              # Entry point Express
├── frontend/                  # SPA React
│   ├── src/
│   │   ├── api/               # Instancias de Axios y endpoints
│   │   ├── components/        # Componentes UI reutilizables
│   │   ├── context/           # Estado global (Auth, Theme)
│   │   ├── hooks/             # Custom hooks (useAuth, useFetch)
│   │   ├── layouts/           # Plantillas (MainLayout, AuthLayout)
│   │   ├── pages/             # Vistas (Login, Dashboard)
│   │   ├── router/            # Configuración de rutas
│   │   └── utils/             # Funciones auxiliares
│   └── vite.config.js
├── electron/                  # Código específico de Electron
│   ├── main.js                # Proceso principal
│   ├── preload.js             # Puente seguro (Context Isolation)
│   └── ipcHandlers.js         # Manejadores de eventos nativos
├── electron-builder/          # Configuración de empaquetado
├── Dockerfile                 # Imagen Backend
├── docker-compose.yml         # Orquestación
└── .env                       # Variables de entorno

4. Convenciones de Código
General

    Idioma: Código, comentarios y commits en Inglés (preferible) o Español (consistente).
    Formato: Prettier estándar (punto y coma al final, comillas simples).

Backend

    Arquitectura en Capas:
        Route: Recibe la petición y la pasa al Controller.
        Controller: Extrae datos de req, llama al Service y responde con res. No maneja lógica de negocio compleja.
        Service: Realiza la lógica (cálculos, llamadas a DB). Devuelve datos o lanza errores.
    Manejo de Errores: Usar try/catch en Controllers y pasar el error al middleware global con next(error).

Frontend

    Componentes: PascalCase (UserProfile.jsx).
    Hooks: camelCase empezando por use (useAuth.js).
    Importaciones: Usar rutas absolutas (@/components/...) si están configuradas en Vite, si no, relativas ordenadas.
    Lógica: La lógica de llamadas a API debe estar en src/api/, no directamente en los componentes.

Electron

    Seguridad: nodeIntegration: false y contextIsolation: true son obligatorios.
    IPC: Toda comunicación Front-Back en escritorio debe pasar por preload.js usando ipcRenderer.invoke (Front) e ipcMain.handle (Electron).

5. Flujos Clave
Autenticación

    El usuario envía credenciales desde Frontend.
    Backend valida y genera accessToken (corta vida) y refreshToken (larga vida).
    Frontend guarda el token en memoria (o cookie httpOnly) y el refresh token en cookie segura.

Gestión de Perfiles (JSON Mode)

    profileService.js lee backend/data/profiles.json.
    Si es operación de escritura, bloquea el archivo, escribe y libera.
    En modo Electron, puede usar ipcHandlers para guardar archivos directamente en el disco del usuario si es necesario.

6. Comandos Principales

    npm run dev: Inicia Backend, Frontend y Electron simultáneamente (usando concurrently).
    npm run build:web: Compila el frontend para producción.
    npm run build:electron: Genera los instaladores de escritorio.

7. Variables de Entorno (.env)

El proyecto requiere las siguientes claves:

env

PORT=5000
NODE_ENV=development
JWT_SECRET=tu_clave_super_secreta
JWT_EXPIRE=1h
REFRESH_TOKEN_SECRET=otra_clave_secreta
FRONTEND_URL=http://localhost:5173