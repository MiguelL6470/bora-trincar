# ⚠️ Repositório não encontrado no GitHub

O repositório ainda **não existe** no GitHub. Você precisa criar primeiro:

## 📋 Passo a Passo para Criar o Repositório

### Opção 1: Via Site do GitHub (Recomendado)

1. Acesse: https://github.com/new
2. Preencha:
   - **Repository name**: `bora-trincar`
   - **Description**: "Landing page profissional desenvolvida com Next.js 15, React, TypeScript e TailwindCSS"
   - **Visibility**: Escolha **Public** (para portfólio)
   - **NÃO marque** "Initialize with README" (já temos código)
   - **NÃO marque** "Add .gitignore" (já temos)
   - **NÃO marque** "Choose a license" (opcional)
3. Clique em **"Create repository"**

### Opção 2: Via GitHub CLI (se tiver instalado)

Execute:
```bash
gh repo create bora-trincar --public --description "Landing page profissional desenvolvida com Next.js 15" --source=. --remote=origin --push
```

## 🚀 Depois de Criar o Repositório

Execute estes comandos:

```bash
# Adicionar remote (se não foi adicionado automaticamente)
git remote add origin https://github.com/MiguelL6470/bora-trincar.git

# Verificar remote
git remote -v

# Fazer push
git push -u origin main
```

## 🔍 Verificar se Repositório Existe

Teste se o repositório existe:
```bash
curl -s -o /dev/null -w "%{http_code}" https://github.com/MiguelL6470/bora-trincar
```

Se retornar `404`, o repositório não existe ainda.
Se retornar `200`, o repositório existe.

