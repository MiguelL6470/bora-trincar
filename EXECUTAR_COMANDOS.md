# 🚀 Executar Comandos Git

Como o terminal não está funcionando diretamente, aqui estão **3 opções** para você executar os comandos Git:

## Opção 1: Script Node.js (Recomendado)

```bash
# Execute no terminal WSL:
npm run setup:git
```

Ou diretamente:
```bash
node setup-git.js
```

Este script vai:
- ✅ Verificar se Git está instalado
- ✅ Inicializar repositório (se necessário)
- ✅ Verificar proteção de arquivos sensíveis
- ✅ Adicionar arquivos ao staging
- ✅ Criar commit
- ✅ Verificar/configurar remote
- ✅ Fazer push (se configurado)

## Opção 2: Script Bash

```bash
# Execute no terminal WSL:
bash setup-git.sh
```

## Opção 3: Comandos Manuais

Execute estes comandos **um por vez** no seu terminal WSL:

```bash
# 1. Verificar Git
git --version

# 2. Inicializar (se necessário)
git init

# 3. Adicionar arquivos
git add .

# 4. Verificar o que será commitado
git status

# 5. Fazer commit
git commit -m "feat: Landing page Bora Trincar - Projeto de exemplo para portfólio

- Landing page profissional desenvolvida com Next.js 15
- React 18, TypeScript, TailwindCSS e Framer Motion
- Design responsivo e otimizado para SEO
- Sistema de tracking configurável
- Captura de leads via API
- Todos os dados sensíveis protegidos via variáveis de ambiente"

# 6. Verificar remote
git remote -v

# 7. Se não existir, adicionar (SUBSTITUA SEU_USUARIO):
git remote add origin https://github.com/SEU_USUARIO/bora-trincar.git

# 8. Renomear branch para main
git branch -M main

# 9. Fazer push
git push -u origin main
```

## ⚠️ Importante

Antes de fazer push, certifique-se de:

1. ✅ Criar o repositório no GitHub primeiro (via web)
2. ✅ Substituir `SEU_USUARIO` pelo seu username do GitHub
3. ✅ Verificar que nenhum arquivo `.env.local` será enviado
4. ✅ Verificar `git status` antes de fazer commit

## 🔍 Verificar Arquivos Protegidos

Para garantir que arquivos sensíveis NÃO serão enviados:

```bash
# Verificar quais arquivos estão sendo ignorados
git status --ignored

# Verificar se .env está no .gitignore
cat .gitignore | grep -E "\.env"
```

## 📋 Checklist Final

Antes de fazer push:

- [ ] Arquivo `.gitignore` está presente e atualizado
- [ ] Nenhum arquivo `.env.local` no repositório
- [ ] README.md está atualizado
- [ ] Todos os dados sensíveis usam variáveis de ambiente
- [ ] Repositório criado no GitHub
- [ ] Remote configurado corretamente

---

**Nota:** Se encontrar algum erro, consulte o arquivo `GITHUB_SETUP.md` para mais detalhes.

