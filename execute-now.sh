#!/bin/bash

# Script automático para configurar Git - Execute sem perguntas
set -e

echo "🚀 Configurando Git automaticamente..."
echo ""

# Corrigir permissões WSL
CURRENT_DIR=$(pwd)
echo "🔒 Corrigindo permissões..."
git config --global --add safe.directory "$CURRENT_DIR" 2>/dev/null || true

# Inicializar Git
if [ ! -d .git ]; then
    echo "📦 Inicializando repositório..."
    git init
fi

# Adicionar arquivos
echo "📝 Adicionando arquivos..."
git add . || {
    git config --global --add safe.directory "$(pwd)"
    git add .
}

# Verificar se há algo para commitar
if git diff --cached --quiet; then
    echo "⚠️  Nenhuma mudança para commitar."
    git status
    exit 0
fi

# Fazer commit
echo ""
echo "💾 Criando commit..."
COMMIT_MSG="feat: Landing page Bora Trincar - Projeto de exemplo para portfólio

- Landing page profissional desenvolvida com Next.js 15
- React 18, TypeScript, TailwindCSS e Framer Motion  
- Design responsivo e otimizado para SEO
- Sistema de tracking configurável
- Captura de leads via API
- Todos os dados sensíveis protegidos via variáveis de ambiente"

git commit -m "$COMMIT_MSG"

# Renomear branch
git branch -M main 2>/dev/null || true

echo ""
echo "✅ Commit criado com sucesso!"
echo ""
echo "📋 Próximos passos:"
echo "   1. Crie um repositório no GitHub"
echo "   2. Execute:"
echo "      git remote add origin https://github.com/SEU_USUARIO/bora-trincar.git"
echo "      git push -u origin main"
echo ""
echo "📊 Status:"
git status --short | head -10
echo ""

