# 📊 Documentação de Marketing e Otimizações

## 🎯 Visão Geral

Esta landing page está equipada com um sistema completo de tracking, conversão e otimizações de marketing para maximizar resultados.

## 🔧 Funcionalidades Implementadas

### 1. Sistema de Tracking

#### Google Tag Manager (GTM)
- Integração completa com GTM
- Variável: `NEXT_PUBLIC_GTM_ID`
- Rastreia eventos customizados:
  - `email_capture`: Captura de email
  - `cta_click`: Cliques em CTAs
  - `pricing_click`: Cliques nos planos
  - `ab_test_assigned`: Atribuição de variante AB
  - `ab_test_conversion`: Conversão de variante AB

#### Meta Pixel (Facebook Pixel)
- Integração com Meta Pixel
- Variável: `NEXT_PUBLIC_META_PIXEL_ID`
- Eventos rastreados:
  - `PageView`: Visualização de página
  - `Lead`: Captura de email
  - `InitiateCheckout`: Início de checkout
  - `Conversion`: Conversões

**Como usar:**
```typescript
// Em qualquer componente
if ((window as any).trackMetaEvent) {
  ;(window as any).trackMetaEvent('Lead', { content_name: 'Email Capture' })
}
```

### 2. Checkout Hotmart Configurável

Os links de checkout são configuráveis via variáveis de ambiente:

- `NEXT_PUBLIC_HOTMART_CHECKOUT_URL`: Link principal (fallback)
- `NEXT_PUBLIC_HOTMART_CHECKOUT_URL_ANUAL`: Link do plano anual
- `NEXT_PUBLIC_HOTMART_CHECKOUT_URL_MESES`: Link do plano mensal

**Configuração:**
1. Obtenha os links na sua conta Hotmart
2. Adicione no arquivo `.env.local`
3. Os botões usarão automaticamente os links corretos

### 3. Contagem Regressiva Real-Time

- **Comportamento**: Redefine a cada acesso do usuário
- **Tempo**: Entre 5-15 minutos aleatórios
- **Objetivo**: Criar urgência constante
- **Localização**: Componente `Hero`

A contagem regressiva é recalculada a cada visita, mantendo sempre um senso de urgência.

### 4. Seção de Testemunhos com Carrossel

- **Auto-play**: Muda automaticamente a cada 5 segundos
- **Controles**: Botões de navegação e indicadores
- **Responsivo**: 2 cards no desktop, 1 no mobile
- **Lazy loading**: Imagens carregam sob demanda
- **Total de depoimentos**: 6 (expandível)

**Como adicionar mais depoimentos:**
Edite o array `testimonials` em `components/Testimonials.tsx`

### 5. Formulário de Captura de Email

- **Integração**: Resend API
- **Localização**: Seção dedicada antes do FAQ
- **Tracking**: Rastreia capturas no GTM e Meta Pixel
- **Validação**: Validação de email no frontend e backend

**Configuração:**
1. Crie conta em [Resend](https://resend.com)
2. Verifique seu domínio
3. Obtenha API Key
4. Configure variáveis no `.env.local`:
   - `RESEND_API_KEY`
   - `RESEND_FROM_EMAIL`
   - `RESEND_TO_EMAIL`
   - `RESEND_AUDIENCE_ID` (opcional)

**API Route**: `/api/capture-email`

### 6. Sistema de AB Test

Sistema leve de AB testing para testar diferentes headlines.

**Como funciona:**
- Variante atribuída aleatoriamente (50/50)
- Persistida em localStorage
- Tracking automático de conversões
- Integrado com GTM e Meta Pixel

**Teste atual**: `hero_headline`
- Variante A: "O CORPO DOS SEUS SONHOS - SEM SAIR DE CASA"
- Variante B: "TRINQUE O CORPO DOS SEUS SONHOS - EM CASA, SEM ACADEMIA"

**Como criar novo teste:**
```typescript
import { useABTest } from '@/utils/abTest'

const { variant, value } = useABTest({
  testName: 'meu_teste',
  variants: {
    A: { text: 'Versão A' },
    B: { text: 'Versão B' }
  }
})
```

### 7. Otimizações de Imagens

#### Lazy Loading
- Todas as imagens usam `loading="lazy"`
- Imagens fora da viewport não carregam até serem necessárias

#### Formato WebP
**Recomendação**: Converta todas as imagens para WebP

**Como converter:**
```bash
# Usando imagemagick
convert input.jpg -quality 85 output.webp

# Ou usando cwebp (Google)
cwebp -q 85 input.jpg -o output.webp
```

**Imagens recomendadas:**
1. **Hero Section**: 
   - Formato: WebP
   - Tamanho: 1920x1080px
   - Peso: < 200KB
   - Localização: `/public/hero.webp`

2. **Testemunhos (Before/After)**:
   - Formato: WebP
   - Tamanho: 800x600px
   - Peso: < 100KB cada
   - Localização: `/public/testimonials/`

3. **Seção de Benefícios**:
   - Formato: WebP ou SVG
   - Tamanho: 400x400px
   - Peso: < 50KB cada

4. **Favicon**:
   - Formato: ICO, PNG ou SVG
   - Tamanhos: 16x16, 32x32, 48x48, 180x180 (Apple Touch)

**Usando Next.js Image:**
```tsx
import Image from 'next/image'

<Image
  src="/imagem.webp"
  alt="Descrição"
  width={800}
  height={600}
  loading="lazy"
  placeholder="blur"
  quality={85}
/>
```

## 📈 Métricas Recomendadas

### Google Analytics 4 (via GTM)
- Eventos customizados
- Conversões por fonte
- Taxa de conversão por variante AB
- Tempo na página
- Scroll depth

### Meta Pixel
- Custom Audiences
- Lookalike Audiences
- Conversion Tracking
- Retargeting

### KPIs para Monitorar
1. **Taxa de Conversão**: Cliques em checkout / Visitas
2. **Taxa de Captura**: Emails capturados / Visitas
3. **Taxa de Conversão AB**: Qual variante converte mais
4. **Custo por Lead (CPL)**: Custo de aquisição / Leads
5. **ROAS**: Receita / Investimento em anúncios

## 🚀 Deploy na Vercel

### Variáveis de Ambiente
1. Acesse: Vercel Dashboard > Settings > Environment Variables
2. Adicione todas as variáveis do `.env.example`
3. Reinicie o deployment

### Otimizações Automáticas
- **Next.js Image Optimization**: Automático
- **Compressão**: Automática via Vercel
- **CDN**: Global Edge Network
- **Cache**: Headers otimizados

## 📝 Checklist de Lançamento

- [ ] Configurar Google Tag Manager
- [ ] Configurar Meta Pixel
- [ ] Adicionar links de checkout Hotmart
- [ ] Configurar Resend API
- [ ] Converter imagens para WebP
- [ ] Testar formulário de captura
- [ ] Verificar tracking em modo produção
- [ ] Configurar eventos de conversão no GA4
- [ ] Configurar Custom Audiences no Meta
- [ ] Testar AB test
- [ ] Verificar performance (Lighthouse)

## 🔍 Debugging

### Verificar Tracking
```javascript
// No console do navegador
console.log(window.dataLayer) // GTM
console.log(window.fbq) // Meta Pixel
```

### Testar AB Test
```javascript
localStorage.getItem('ab_test_hero_headline')
```

### Testar API de Email
```bash
curl -X POST http://localhost:3000/api/capture-email \
  -H "Content-Type: application/json" \
  -d '{"email":"teste@example.com"}'
```

## 📚 Recursos Adicionais

- [Google Tag Manager Docs](https://developers.google.com/tag-manager)
- [Meta Pixel Docs](https://developers.facebook.com/docs/meta-pixel)
- [Resend API Docs](https://resend.com/docs)
- [Next.js Image Optimization](https://nextjs.org/docs/pages/building-your-application/optimizing/images)
- [WebP Converter](https://developers.google.com/speed/webp)

## 🆘 Suporte

Para dúvidas ou problemas:
1. Verifique os logs do Vercel
2. Teste em modo desenvolvimento
3. Verifique variáveis de ambiente
4. Consulte a documentação acima

---

**Última atualização**: 2024
**Versão**: 1.0.0

