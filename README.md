# 💪 Bora Trincar - Landing Page de Exemplo

Landing page completa desenvolvida com Next.js 15, React, TailwindCSS e Framer Motion. Este projeto serve como exemplo para demonstração de serviços de criação de landing pages.

## 🚀 Como Executar

### Pré-requisitos

- Node.js 18+ instalado
- npm ou yarn

### Instalação

1. Instale as dependências:
```bash
npm install
```

2. Execute o servidor de desenvolvimento:
```bash
npm run dev
```

3. Abra [http://localhost:3000](http://localhost:3000) no seu navegador

## 📦 Tecnologias Utilizadas

- **Next.js 15** - Framework React
- **React 18** - Biblioteca UI
- **TypeScript** - Tipagem estática
- **TailwindCSS** - Estilização
- **Framer Motion** - Animações

## 📁 Estrutura do Projeto

```
├── app/
│   ├── page.tsx          # Página principal
│   └── layout.tsx        # Layout base
├── components/
│   ├── Header.tsx        # Cabeçalho
│   ├── Hero.tsx          # Hero section com contador
│   ├── Pricing.tsx       # Seção de planos
│   ├── Testimonials.tsx  # Depoimentos
│   ├── WhatYouGet.tsx    # O que você recebe
│   ├── Bonuses.tsx       # Bônus especiais
│   ├── FAQ.tsx           # Perguntas frequentes
│   └── Footer.tsx        # Rodapé
└── COPYWRITING_COMPLETO.md  # Todos os textos da página
```

## ✨ Funcionalidades

- ✅ Hero section com contador regressivo
- ✅ Seção de planos com comparativo
- ✅ Depoimentos e prova social
- ✅ Animações suaves com Framer Motion
- ✅ Design responsivo
- ✅ FAQ interativo
- ✅ CTAs otimizados para conversão

## 🔧 Configurações

### Variáveis de Ambiente

⚠️ **IMPORTANTE:** Crie um arquivo `.env.local` na raiz do projeto com suas variáveis de ambiente. Veja o arquivo de exemplo ou `SETUP.md` para mais detalhes.

**Variáveis principais:**
- `NEXT_PUBLIC_SITE_URL` - URL do site
- `NEXT_PUBLIC_CHECKOUT_URL_ANUAL` - URL de checkout plano anual
- `NEXT_PUBLIC_CHECKOUT_URL_UNICO` - URL de checkout plano único
- `NEXT_PUBLIC_GTM_ID` - Google Tag Manager ID (opcional)
- `NEXT_PUBLIC_META_PIXEL_ID` - Meta Pixel ID (opcional)
- `RESEND_API_KEY` - API Key do Resend para captura de email (opcional)

### Personalizações

Todos os textos estão disponíveis no arquivo `COPYWRITING_COMPLETO.md` para fácil edição e adaptação.

## 📝 Scripts Disponíveis

```bash
npm run dev      # Inicia servidor de desenvolvimento
npm run build    # Cria build de produção
npm start        # Inicia servidor de produção
npm run lint     # Executa o linter
```

## 🎨 Estilo Visual

- **Cores principais:** Vermelho (#DC2626), Preto, Branco
- **Fonte:** Sistema (fallback para fontes padrão)
- **Animações:** Fade-in, slide-up, hover effects

## 📄 Sobre o Projeto

Este projeto é um exemplo de landing page profissional desenvolvida para demonstração de serviços de criação de páginas de vendas. Foi construída com as melhores práticas de desenvolvimento web, incluindo:

- ⚡ Performance otimizada
- 📱 Design totalmente responsivo
- 🎨 Animações suaves e profissionais
- 🔍 SEO otimizado
- ♿ Acessibilidade
- 🔒 Segurança de dados (variáveis de ambiente)

## 🔒 Segurança

Este projeto foi preparado para portfólio e não expõe dados sensíveis. Todos os dados sensíveis são gerenciados através de variáveis de ambiente, que não são versionadas no Git.

## 📝 Licença

Este projeto é um exemplo de landing page desenvolvido para demonstração de serviços de criação de páginas de vendas.

