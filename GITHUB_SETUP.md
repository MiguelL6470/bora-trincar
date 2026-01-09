# 🚀 Como Enviar o Projeto para o GitHub

## ✅ Checklist de Segurança (Já Verificado)

Antes de fazer o push, garantimos que:
- ✅ Nenhum arquivo `.env` será enviado (protegido pelo `.gitignore`)
- ✅ Nenhuma API key ou token está hardcoded no código
- ✅ Todas as URLs sensíveis usam variáveis de ambiente
- ✅ Referências a marcas de e-commerce foram removidas
- ✅ Dados pessoais foram removidos ou substituídos

## 📋 Passo a Passo

### 1. Verificar Status do Git

```bash
# Verificar se o git já está inicializado
git status
```

Se aparecer "not a git repository", você precisa inicializar:

```bash
# Inicializar repositório Git
git init
```

### 2. Adicionar Arquivos ao Git

```bash
# Adicionar todos os arquivos (o .gitignore já protege arquivos sensíveis)
git add .

# Verificar o que será commitado (opcional)
git status
```

### 3. Fazer o Primeiro Commit

```bash
# Criar commit inicial
git commit -m "feat: Landing page Bora Trincar - Projeto de exemplo para portfólio"
```

### 4. Criar Repositório no GitHub

1. Acesse [github.com](https://github.com)
2. Clique em **"New repository"** (ou vá em `+ > New repository`)
3. Preencha:
   - **Repository name**: `bora-trincar` (ou o nome que preferir)
   - **Description**: "Landing page profissional desenvolvida com Next.js 15, React, TypeScript e TailwindCSS. Projeto de exemplo para portfólio."
   - **Visibility**: Escolha entre **Public** (recomendado para portfólio) ou **Private**
   - **NÃO marque** "Initialize with README" (já temos um)
4. Clique em **"Create repository"**

### 5. Conectar ao Repositório Remoto

O GitHub mostrará instruções. Execute os comandos abaixo (substitua `SEU_USUARIO` pelo seu username do GitHub):

```bash
# Adicionar repositório remoto
git remote add origin https://github.com/SEU_USUARIO/bora-trincar.git

# Renomear branch principal para main (se necessário)
git branch -M main

# Fazer push
git push -u origin main
```

### 6. Verificar no GitHub

Após o push, acesse seu repositório no GitHub e verifique:
- ✅ Todos os arquivos foram enviados
- ✅ O arquivo `.env.local` NÃO está lá (protegido)
- ✅ O README está visível
- ✅ Não há dados sensíveis expostos

## 🔒 Proteções Implementadas

### Arquivos Protegidos pelo `.gitignore`:
- `.env` e `.env.local` - Variáveis de ambiente
- `.env.*.local` - Todas as variantes de arquivos de ambiente
- `node_modules/` - Dependências
- `.next/` - Build do Next.js
- `.vercel/` - Configurações da Vercel
- Logs e arquivos temporários

### Código Seguro:
- ✅ Nenhuma API key hardcoded
- ✅ URLs de checkout usam variáveis de ambiente
- ✅ IDs de tracking são opcionais e configuráveis
- ✅ Emails de exemplo foram substituídos

## 📝 Próximos Passos

Após o push, você pode:

1. **Adicionar um deploy na Vercel:**
   - Conecte o repositório GitHub na Vercel
   - Configure as variáveis de ambiente na dashboard da Vercel
   - Deploy automático!

2. **Melhorar o README:**
   - Adicione screenshots do projeto
   - Adicione link para o deploy (se tiver)
   - Adicione badges (ex: Next.js, TypeScript, etc)

3. **Adicionar ao Portfólio:**
   - Link do repositório GitHub
   - Link do deploy (se tiver)
   - Descrição do projeto e tecnologias utilizadas

## ⚠️ Importante

- **NUNCA** faça commit de arquivos `.env.local` ou `.env`
- **SEMPRE** use variáveis de ambiente para dados sensíveis
- **VERIFIQUE** o que será enviado com `git status` antes de fazer commit
- Se acidentalmente enviar dados sensíveis, use `git filter-branch` ou `git-filter-repo` para removê-los do histórico

## 🆘 Problemas Comuns

### "Permission denied (publickey)"
```bash
# Configure sua chave SSH ou use HTTPS com token
git remote set-url origin https://github.com/SEU_USUARIO/bora-trincar.git
```

### "Failed to push some refs"
```bash
# Faça pull primeiro se o repositório remoto já existir
git pull origin main --allow-unrelated-histories
```

### Arquivo sensível foi commitado por engano
```bash
# Remover do staging (antes do commit)
git reset HEAD arquivo.env

# Remover do histórico (após commit - CUIDADO!)
# Considere usar git-filter-repo para histórico limpo
```

