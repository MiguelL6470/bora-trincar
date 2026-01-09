#!/bin/bash

# Script para fazer commit e push das correções
# Execute: bash FIX_AND_PUSH.sh

set -e

echo "🔧 Fazendo commit das correções do build..."

# Adicionar todas as mudanças
git add -A

# Mostrar status
echo ""
echo "📋 Arquivos modificados:"
git status --short

# Fazer commit
echo ""
echo "💾 Criando commit..."
git commit -m "fix: Corrigir imports e remover referências ao HotmartButton" -m "- Atualizar sections/Hero.tsx para usar CheckoutButton" -m "- Atualizar sections/CTA.tsx para usar CheckoutButton" -m "- Remover URLs hardcoded do Hotmart" -m "- Usar variáveis de ambiente para checkout URLs" -m "- Corrigir referências ao nome antigo SimboraFit para Bora Trincar"

echo ""
echo "✅ Commit criado com sucesso!"
echo ""

# Verificar remote
if git remote | grep -q origin; then
    echo "📡 Fazendo push para origin main..."
    git push origin main
    
    if [ $? -eq 0 ]; then
        echo ""
        echo "✅ Push realizado com sucesso!"
        echo "🚀 Build deve funcionar agora na Vercel"
    else
        echo ""
        echo "⚠️  Erro ao fazer push. Verifique se o repositório remoto está configurado."
    fi
else
    echo "⚠️  Nenhum remote configurado. Execute:"
    echo "   git remote add origin https://github.com/MiguelL6470/bora-trincar.git"
    echo "   git push -u origin main"
fi

