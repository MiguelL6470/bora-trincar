#!/bin/bash

# Script para inicializar Git e preparar para GitHub
# Execute: bash setup-git.sh

set -e

echo "🔍 Verificando status do Git..."

# Verificar se git está instalado
if ! command -v git &> /dev/null; then
    echo "❌ Git não está instalado. Por favor, instale o Git primeiro."
    exit 1
fi

# Corrigir problema de segurança do Git com WSL
echo "🔒 Corrigindo permissões do Git para WSL..."
CURRENT_DIR=$(pwd)
git config --global --add safe.directory "$CURRENT_DIR" 2>/dev/null || true

# Verificar se já está em um repositório Git
if [ -d .git ]; then
    echo "✅ Repositório Git já inicializado"
    git status 2>/dev/null || echo "⚠️  Problema de permissões detectado, mas continuando..."
else
    echo "📦 Inicializando repositório Git..."
    git init
    echo "✅ Repositório Git inicializado"
fi

# Verificar se há arquivos .env que não devem ser commitados
if [ -f .env.local ]; then
    echo "⚠️  ATENÇÃO: Arquivo .env.local encontrado!"
    echo "   Este arquivo será protegido pelo .gitignore"
fi

# Adicionar todos os arquivos
echo ""
echo "📝 Adicionando arquivos ao staging..."
git add . 2>&1 || {
    echo "⚠️  Erro ao adicionar arquivos. Tentando corrigir permissões..."
    git config --global --add safe.directory "$(pwd)"
    git add .
}

# Verificar o que será commitado
echo ""
echo "📋 Arquivos que serão commitados:"
git status --short

# Confirmar antes de fazer commit
echo ""
read -p "Deseja fazer o commit agora? (s/n) " -n 1 -r
echo ""

if [[ $REPLY =~ ^[SsYy]$ ]] || [[ -z "$REPLY" ]]; then
    echo ""
    echo "💾 Criando commit..."
    
    COMMIT_MSG="feat: Landing page Bora Trincar - Projeto de exemplo para portfólio

- Landing page profissional desenvolvida com Next.js 15
- React 18, TypeScript, TailwindCSS e Framer Motion
- Design responsivo e otimizado para SEO
- Sistema de tracking configurável
- Captura de leads via API
- Todos os dados sensíveis protegidos via variáveis de ambiente"
    
    git commit -m "$COMMIT_MSG" 2>&1
    
    if [ $? -eq 0 ]; then
        echo ""
        echo "✅ Commit criado com sucesso!"
        echo ""
    else
        echo ""
        echo "⚠️  Erro ao criar commit. Verifique os erros acima."
        exit 1
    fi
    
    # Verificar se já existe remote
    if git remote | grep -q origin; then
        echo "📡 Repositório remoto já configurado:"
        git remote -v
        echo ""
        read -p "Deseja fazer push agora? (s/n) " -n 1 -r
        echo ""
        if [[ $REPLY =~ ^[Ss]$ ]]; then
            echo ""
            echo "🚀 Fazendo push..."
            git branch -M main 2>/dev/null || true
            git push -u origin main || echo "⚠️  Erro ao fazer push. Verifique se o repositório remoto está configurado corretamente."
        else
            echo ""
            echo "📋 Para fazer push manualmente, execute:"
            echo "   git remote add origin https://github.com/SEU_USUARIO/bora-trincar.git"
            echo "   git branch -M main"
            echo "   git push -u origin main"
        fi
    else
        echo "📡 Nenhum repositório remoto configurado."
        echo ""
        echo "📋 Para conectar ao GitHub, execute:"
        echo "   git remote add origin https://github.com/SEU_USUARIO/bora-trincar.git"
        echo "   git branch -M main"
        echo "   git push -u origin main"
        echo ""
        echo "   (Substitua SEU_USUARIO pelo seu username do GitHub)"
    fi
else
    echo ""
    echo "⏸️  Commit cancelado. Você pode fazer manualmente depois com:"
    echo "   git commit -m 'sua mensagem'"
fi

echo ""
echo "✅ Processo concluído!"

