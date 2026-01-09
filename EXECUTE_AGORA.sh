#!/bin/bash
# Execute este script: bash EXECUTE_AGORA.sh

# Corrigir problema de segurança WSL
git config --global --add safe.directory "$(pwd)"

# Adicionar arquivos
git add .

# Fazer commit
git commit -m "feat: Landing page Bora Trincar - Projeto de exemplo para portfólio" -m "- Landing page profissional desenvolvida com Next.js 15" -m "- React 18, TypeScript, TailwindCSS e Framer Motion" -m "- Design responsivo e otimizado para SEO" -m "- Sistema de tracking configurável" -m "- Captura de leads via API" -m "- Todos os dados sensíveis protegidos via variáveis de ambiente"

# Renomear branch
git branch -M main

echo "✅ Commit criado com sucesso!"
echo ""
echo "📋 Para fazer push, execute:"
echo "   git remote add origin https://github.com/SEU_USUARIO/bora-trincar.git"
echo "   git push -u origin main"

