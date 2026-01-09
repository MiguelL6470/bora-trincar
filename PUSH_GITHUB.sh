#!/bin/bash

# Script para criar repositório no GitHub e fazer push
# Execute: bash PUSH_GITHUB.sh

set -e

USERNAME="MiguelL6470"
REPO_NAME="bora-trincar"
REMOTE_URL="https://github.com/${USERNAME}/${REPO_NAME}.git"

echo "🚀 Configurando repositório GitHub..."
echo ""

# Verificar se GitHub CLI está disponível
if command -v gh &> /dev/null; then
    echo "✅ GitHub CLI encontrado"
    
    # Verificar autenticação
    if gh auth status &> /dev/null; then
        echo "✅ GitHub CLI autenticado"
        echo ""
        echo "📦 Criando repositório no GitHub..."
        
        # Criar repositório
        gh repo create ${REPO_NAME} \
            --public \
            --description "Landing page profissional desenvolvida com Next.js 15, React, TypeScript e TailwindCSS" \
            --source=. \
            --remote=origin \
            --push 2>&1
        
        if [ $? -eq 0 ]; then
            echo ""
            echo "✅ Repositório criado e código enviado com sucesso!"
            echo "📋 Visualize em: https://github.com/${USERNAME}/${REPO_NAME}"
            exit 0
        else
            echo ""
            echo "⚠️  Erro ao criar via GitHub CLI. Tentando método manual..."
        fi
    else
        echo "⚠️  GitHub CLI não autenticado. Execute: gh auth login"
        echo "   Ou crie o repositório manualmente via web."
    fi
else
    echo "⚠️  GitHub CLI não encontrado. Use método manual."
fi

echo ""
echo "📋 MÉTODO MANUAL:"
echo ""
echo "1. Acesse: https://github.com/new"
echo "2. Preencha:"
echo "   - Repository name: ${REPO_NAME}"
echo "   - Description: Landing page profissional desenvolvida com Next.js 15"
echo "   - Visibility: Public"
echo "   - NÃO marque 'Initialize with README'"
echo "3. Clique em 'Create repository'"
echo ""
echo "Depois execute:"
echo "   git remote remove origin 2>/dev/null || true"
echo "   git remote add origin ${REMOTE_URL}"
echo "   git push -u origin main"
echo ""

# Tentar adicionar remote e fazer push mesmo sem criar
if [ -d .git ]; then
    echo "🔗 Configurando remote..."
    git remote remove origin 2>/dev/null || true
    git remote add origin ${REMOTE_URL} 2>/dev/null || true
    
    echo "📊 Status do remote:"
    git remote -v
    
    echo ""
    echo "⚠️  IMPORTANTE: Crie o repositório no GitHub primeiro!"
    echo "   Depois execute: git push -u origin main"
fi

