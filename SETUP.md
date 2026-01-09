# Guia de Setup - Bora Trincar

## 🚀 Instalação Rápida

1. **Instale as dependências:**
```bash
npm install
```

2. **Configure as variáveis de ambiente:**
Crie um arquivo `.env.local` na raiz do projeto com base no arquivo `.env.example`:
```env
NEXT_PUBLIC_SITE_URL=https://seu-dominio.vercel.app
NEXT_PUBLIC_CHECKOUT_URL=#planos
NEXT_PUBLIC_CHECKOUT_URL_ANUAL=#planos
NEXT_PUBLIC_CHECKOUT_URL_UNICO=#planos
NEXT_PUBLIC_GOOGLE_VERIFICATION=seu-codigo-google-verification
```

3. **Execute o projeto:**
```bash
npm run dev
```

## 📸 Assets Necessários

Você precisará adicionar os seguintes arquivos na pasta `public/`:

- `favicon.ico` - Favicon do site
- `icon.svg` - Ícone SVG (opcional, já incluído um placeholder)
- `apple-touch-icon.png` - Ícone para dispositivos Apple (180x180px)
- `icon-192.png` - Ícone PWA 192x192px
- `icon-512.png` - Ícone PWA 512x512px
- `og-image.jpg` - Imagem para compartilhamento social (1200x630px)

## 🔗 Configuração de Checkout

1. Configure as URLs de checkout nas variáveis de ambiente
2. Para links internos, use `#planos` ou `#cta`
3. Para links externos, use URLs completas de checkout (ex: plataforma de pagamento)

## 🌐 Deploy na Vercel

### Opção 1: Via GitHub
1. Faça push do código para um repositório GitHub
2. Acesse [vercel.com](https://vercel.com)
3. Conecte seu repositório
4. Configure as variáveis de ambiente na Vercel
5. Deploy automático!

### Opção 2: Via CLI
```bash
npm i -g vercel
vercel
```

## ✅ Checklist Antes do Deploy

- [ ] Variáveis de ambiente configuradas
- [ ] URLs de checkout configuradas
- [ ] Imagens de favicon e og-image adicionadas
- [ ] Conteúdo personalizado revisado
- [ ] Testes locais realizados
- [ ] SEO revisado (títulos, descrições, etc)
- [ ] Verificar que nenhum dado sensível está exposto no código

## 🎨 Personalização

### Cores
Edite `tailwind.config.ts` para personalizar as cores do tema.

### Conteúdo
- Landing page: `app/page.tsx` e `sections/`
- Termos: `app/termos/page.tsx`
- Política: `app/politica/page.tsx`

### SEO
Edite `app/layout.tsx` para atualizar metatags e informações de SEO.

## 📞 Suporte

Para dúvidas ou problemas, consulte a documentação do Next.js ou entre em contato.

