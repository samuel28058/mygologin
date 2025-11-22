#!/bin/bash

# Script para configurar y subir el repositorio a GitHub

echo "🚀 Configuración de GitHub para MyGoLogin"
echo "=========================================="
echo ""

# Verificar si el repositorio remoto está configurado
if ! git remote get-url origin &>/dev/null; then
    echo "❌ No hay repositorio remoto configurado"
    echo "Configurando repositorio remoto..."
    git remote add origin https://github.com/samuel28058/mygologin.git
fi

echo "📋 Pasos para subir el código:"
echo ""
echo "1️⃣  Crea un Personal Access Token en GitHub:"
echo "   👉 https://github.com/settings/tokens"
echo "   👉 Click en 'Generate new token' > 'Generate new token (classic)'"
echo "   👉 Nombre: 'MyGoLogin Repo'"
echo "   👉 Selecciona el scope 'repo' (todos los permisos)"
echo "   👉 Click en 'Generate token'"
echo "   👉 ⚠️  COPIA EL TOKEN (solo se muestra una vez)"
echo ""
echo "2️⃣  Ejecuta uno de estos comandos:"
echo ""
echo "   Opción A - Usar token en la URL (más fácil):"
echo "   git remote set-url origin https://TU_TOKEN@github.com/samuel28058/mygologin.git"
echo "   git push -u origin main"
echo ""
echo "   Opción B - Usar git credential helper:"
echo "   git push -u origin main"
echo "   (cuando te pida usuario: pon 'samuel28058')"
echo "   (cuando te pida contraseña: pega tu TOKEN)"
echo ""
echo "3️⃣  Verifica en: https://github.com/samuel28058/mygologin"
echo ""

# Intentar hacer push
echo "¿Quieres intentar hacer push ahora? (s/n)"
read -r respuesta

if [[ "$respuesta" =~ ^[Ss]$ ]]; then
    echo ""
    echo "Intentando hacer push..."
    echo "Si te pide credenciales:"
    echo "  Usuario: samuel28058"
    echo "  Contraseña: [pega tu Personal Access Token aquí]"
    echo ""
    git push -u origin main
else
    echo ""
    echo "✅ Cuando tengas tu token, ejecuta:"
    echo "   git push -u origin main"
fi

