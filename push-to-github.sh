#!/bin/bash

# Script interactivo para subir el código a GitHub

echo "╔══════════════════════════════════════════════════════════════╗"
echo "║  🚀 SUBIR MYGOLOGIN A GITHUB                                 ║"
echo "╚══════════════════════════════════════════════════════════════╝"
echo ""

# Verificar si estamos en el directorio correcto
if [ ! -f "package.json" ]; then
    echo "❌ Error: No estás en el directorio del proyecto"
    exit 1
fi

echo "📋 Verificando estado del repositorio..."
git status --short

echo ""
echo "═══════════════════════════════════════════════════════════════"
echo ""

# Verificar si hay un token configurado
read -p "¿Tienes un Personal Access Token de GitHub? (s/n): " tiene_token

if [[ "$tiene_token" =~ ^[Nn]$ ]]; then
    echo ""
    echo "📝 Necesitas crear un Personal Access Token:"
    echo ""
    echo "1. Ve a: https://github.com/settings/tokens"
    echo "2. Click en 'Generate new token' > 'Generate new token (classic)'"
    echo "3. Nombre: 'MyGoLogin Repo'"
    echo "4. Scope: Marca 'repo' (todos los permisos)"
    echo "5. Genera y COPIA el token"
    echo ""
    read -p "Presiona Enter cuando tengas el token..."
fi

echo ""
read -p "🔑 Ingresa tu Personal Access Token: " -s token
echo ""

if [ -z "$token" ]; then
    echo "❌ Error: El token no puede estar vacío"
    exit 1
fi

echo ""
echo "🔧 Configurando remote con el token..."
git remote set-url origin "https://${token}@github.com/samuel28058/mygologin.git"

echo ""
echo "📤 Intentando hacer push a GitHub..."
echo ""

if git push -u origin main; then
    echo ""
    echo "╔══════════════════════════════════════════════════════════════╗"
    echo "║  ✅ ¡ÉXITO! Código subido correctamente                      ║"
    echo "╚══════════════════════════════════════════════════════════════╝"
    echo ""
    echo "🌐 Verifica en: https://github.com/samuel28058/mygologin"
    echo ""
    echo "⚠️  IMPORTANTE: El token está guardado en la URL del remote."
    echo "   Para mayor seguridad, considera usar SSH en el futuro."
    echo ""
else
    echo ""
    echo "╔══════════════════════════════════════════════════════════════╗"
    echo "║  ❌ Error al hacer push                                      ║"
    echo "╚══════════════════════════════════════════════════════════════╝"
    echo ""
    echo "Posibles causas:"
    echo "  • El repositorio no existe en GitHub (crea uno en https://github.com/new)"
    echo "  • El token no tiene permisos suficientes"
    echo "  • El token es inválido o expiró"
    echo ""
    echo "Verifica:"
    echo "  • Que el repositorio existe: https://github.com/samuel28058/mygologin"
    echo "  • Que el token tiene scope 'repo'"
    echo ""
fi

