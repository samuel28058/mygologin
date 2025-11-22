# Configuración del Repositorio en GitHub

## Pasos para subir el proyecto a GitHub

### 1. Crear el repositorio en GitHub

1. Ve a [https://github.com/new](https://github.com/new)
2. Nombre del repositorio: `mygologin`
3. Descripción: "Aplicación híbrida para gestión centralizada de múltiples perfiles de navegador"
4. **NO** inicialices con README, .gitignore o licencia (ya los tenemos)
5. Haz clic en "Create repository"

### 2. Configurar autenticación

Tienes dos opciones:

#### Opción A: Usar Personal Access Token (Recomendado)

1. Ve a [GitHub Settings > Developer settings > Personal access tokens > Tokens (classic)](https://github.com/settings/tokens)
2. Genera un nuevo token con permisos `repo`
3. Copia el token generado

Luego ejecuta:
```bash
git remote set-url origin https://TU_TOKEN@github.com/samuel28058/mygologin.git
git push -u origin main
```

#### Opción B: Usar SSH (Más seguro a largo plazo)

1. Genera una clave SSH si no tienes una:
```bash
ssh-keygen -t ed25519 -C "tu_email@example.com"
```

2. Agrega la clave a ssh-agent:
```bash
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
```

3. Copia la clave pública:
```bash
cat ~/.ssh/id_ed25519.pub
```

4. Agrega la clave en [GitHub Settings > SSH and GPG keys](https://github.com/settings/keys)

5. Cambia la URL del remoto:
```bash
git remote set-url origin git@github.com:samuel28058/mygologin.git
git push -u origin main
```

### 3. Subir el código

Una vez configurada la autenticación:

```bash
git push -u origin main
```

## Verificación

Después del push, verifica que todo esté correcto visitando:
https://github.com/samuel28058/mygologin

