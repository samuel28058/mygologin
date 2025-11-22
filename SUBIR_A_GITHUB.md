# 🚀 Subir Código a GitHub - Guía Rápida

## ⚡ Método Rápido (3 pasos)

### Paso 1: Crear Personal Access Token

1. Ve a: **https://github.com/settings/tokens**
2. Click en: **"Generate new token"** → **"Generate new token (classic)"**
3. Configuración:
   - **Note**: `MyGoLogin Repo`
   - **Expiration**: Elige una fecha (ej: 90 días)
   - **Scopes**: Marca **`repo`** (todos los permisos de repositorio)
4. Click en: **"Generate token"**
5. **⚠️ COPIA EL TOKEN INMEDIATAMENTE** (solo se muestra una vez)

### Paso 2: Crear el Repositorio en GitHub (si no existe)

1. Ve a: **https://github.com/new**
2. **Repository name**: `mygologin`
3. **Description**: "Aplicación híbrida para gestión centralizada de múltiples perfiles de navegador"
4. **⚠️ NO marques**: README, .gitignore, license (ya los tenemos)
5. Click en: **"Create repository"**

### Paso 3: Subir el Código

Ejecuta estos comandos en tu terminal:

```bash
cd /home/samuel/mygologin

# Opción A: Usar token directamente en la URL (más fácil)
git remote set-url origin https://TU_TOKEN_AQUI@github.com/samuel28058/mygologin.git
git push -u origin main
```

**O** si prefieres ingresar el token de forma interactiva:

```bash
cd /home/samuel/mygologin
git push -u origin main
# Cuando te pida:
#   Username: samuel28058
#   Password: [pega tu TOKEN aquí]
```

## ✅ Verificación

Después del push exitoso, visita:
**https://github.com/samuel28058/mygologin**

Deberías ver todos tus archivos allí.

## 🔧 Si tienes problemas

### Error: "repository not found"
- Verifica que el repositorio existe en GitHub
- Verifica que el nombre es exactamente `mygologin`

### Error: "authentication failed"
- Verifica que el token tiene permisos `repo`
- Verifica que copiaste el token completo
- Intenta generar un nuevo token

### Limpiar credenciales guardadas
```bash
git credential reject <<< "protocol=https
host=github.com"
```

## 📝 Nota Importante

El token es como una contraseña. **Nunca lo compartas** ni lo subas a GitHub.
Si accidentalmente lo compartes, revócalo inmediatamente en:
https://github.com/settings/tokens

