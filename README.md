# MyGoLogin

Aplicación híbrida de productividad diseñada para la gestión centralizada de múltiples perfiles de navegador y sesiones de usuario. Funciona como aplicación Web (SaaS) y como aplicación de escritorio nativa (Electron).

## 🚀 Características

- Gestión centralizada de múltiples perfiles de navegador
- Entornos digitales aislados
- Gestión independiente de cookies, sesiones y configuraciones
- Aplicación Web (React + Vite)
- Aplicación de Escritorio (Electron)
- API REST con Express.js
- Autenticación JWT (Access Token + Refresh Token)

## 📋 Requisitos Previos

- Node.js v18 o superior
- npm
- Git

## 🛠️ Instalación

1. Clonar el repositorio:
```bash
git clone <repository-url>
cd mygologin
```

2. Instalar dependencias:
```bash
npm install
cd backend && npm install
cd ../frontend && npm install
```

3. Configurar variables de entorno:
```bash
cp .env.example .env
# Editar .env con tus valores
```

4. Iniciar en modo desarrollo:
```bash
npm run dev
```

## 📁 Estructura del Proyecto

Ver [docs/context.md](./docs/context.md) para la documentación completa de la estructura del proyecto.

## 🧪 Scripts Disponibles

- `npm run dev` - Inicia Backend, Frontend y Electron simultáneamente
- `npm run dev:backend` - Solo el servidor backend
- `npm run dev:frontend` - Solo el frontend
- `npm run build:web` - Compila el frontend para producción
- `npm run build:electron` - Genera los instaladores de escritorio
- `npm test` - Ejecuta todas las pruebas

## 🐳 Docker

```bash
docker-compose up -d
```

## 📝 Licencia

MIT

