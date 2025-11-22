# 🚀 Guía Rápida: Subir Proyecto a GitHub

## ✅ Estado Actual

El repositorio Git está inicializado y todos los archivos están commiteados. Solo falta:

1. **Crear el repositorio en GitHub**
2. **Configurar autenticación**
3. **Hacer push**

## 📋 Pasos Detallados

### Paso 1: Crear Repositorio en GitHub

1. Abre tu navegador y ve a: https://github.com/new
2. **Repository name**: `mygologin`
3. **Description**: "Aplicación híbrida para gestión centralizada de múltiples perfiles de navegador"
4. **Visibilidad**: Público o Privado (tu elección)
5. **⚠️ IMPORTANTE**: NO marques ninguna opción (README, .gitignore, license) - ya los tenemos
6. Haz clic en **"Create repository"**

### Paso 2: Configurar Autenticación

#### Método Recomendado: Personal Access Token

1. Ve a: https://github.com/settings/tokens
2. Haz clic en **"Generate new token"** > **"Generate new token (classic)"**
3. Dale un nombre (ej: "MyGoLogin Repo")
4. Selecciona el scope **`repo`** (todos los permisos de repositorio)
5. Haz clic en **"Generate token"**
6. **⚠️ COPIA EL TOKEN INMEDIATAMENTE** (solo se muestra una vez)

Luego ejecuta estos comandos (reemplaza `TU_TOKEN` con el token que copiaste):

```bash
cd /home/samuel/mygologin
git remote set-url origin https://TU_TOKEN@github.com/samuel28058/mygologin.git
git push -u origin main
```

#### Método Alternativo: SSH (Más seguro)

Si prefieres usar SSH, primero configura una clave SSH:

```bash
# Generar clave SSH (si no tienes una)
ssh-keygen -t ed25519 -C "tu_email@example.com"
# Presiona Enter para usar la ubicación por defecto
# Opcional: agrega una contraseña

# Iniciar ssh-agent
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519

# Mostrar la clave pública (cópiala)
cat ~/.ssh/id_ed25519.pub
```

Luego:
1. Ve a: https://github.com/settings/keys
2. Haz clic en **"New SSH key"**
3. Pega la clave pública que copiaste
4. Guarda

Finalmente:
```bash
cd /home/samuel/mygologin
git remote set-url origin git@github.com:samuel28058/mygologin.git
git push -u origin main
```

### Paso 3: Verificar

Después del push exitoso, visita:
**https://github.com/samuel28058/mygologin**

Deberías ver todos tus archivos allí.

## 🔧 Comandos Útiles

```bash
# Ver el estado del repositorio
git status

# Ver los commits
git log --oneline

# Ver la configuración del remoto
git remote -v

# Si necesitas cambiar la URL del remoto
git remote set-url origin https://github.com/samuel28058/mygologin.git
```

## ❓ Problemas Comunes

### Error: "repository not found"
- Verifica que el repositorio existe en GitHub
- Verifica que el nombre del repositorio es exactamente `mygologin`
- Verifica que tienes permisos de escritura

### Error: "authentication failed"
- Verifica que el token/SSH está configurado correctamente
- Para tokens: asegúrate de incluir el token en la URL
- Para SSH: verifica que la clave está agregada en GitHub

### Error: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/samuel28058/mygologin.git
```

## 📝 Notas

- El repositorio local ya está configurado con:
  - ✅ Git inicializado
  - ✅ Todos los archivos commiteados
  - ✅ Rama principal: `main`
  - ✅ Remote configurado: `origin`

Solo falta crear el repositorio en GitHub y hacer push.

