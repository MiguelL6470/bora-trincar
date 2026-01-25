# 📸 Status das Imagens do Projeto

## ✅ Imagens Implementadas

### 1. Logo do Site
- **Arquivo**: `definaonomeemudeaqui.png`
- **Tamanho**: 235KB (390x389px)
- **Localização**: Header (logo)
- **Status**: ✅ Implementado

### 2. Favicon
- **Arquivo**: `icon.svg`
- **Localização**: Favicon do site
- **Status**: ✅ Implementado (via layout.tsx)

### 3. Depoimentos/Testemunhos
- **João Santos**: `joao.jpg` (53KB) - ✅ Implementado
- **Ana Costa**: `ana.jpg` (56KB) - ✅ Implementado
- **Patricia Lima**: `patricialima.jpg` (86KB) - ✅ Implementado
- **Roberto Alves**: `roberto.png` (265KB) - ✅ Implementado

**Total de depoimentos exibidos**: 4 (carrossel automático)

## ⚠️ Imagens Faltando

### 1. Open Graph Image (OG Image)
- **Arquivo necessário**: `/public/og-image.jpg`
- **Tamanho recomendado**: 1200x630px
- **Uso**: Compartilhamento em redes sociais (Facebook, Twitter, LinkedIn)
- **Prioridade**: Alta (para SEO e compartilhamento social)

**Sugestão**: Criar uma imagem com:
- Logo da Bora Trincar
- Título: "Transforme Seu Corpo em Casa"
- Cores da marca (vermelho/preto)
- Texto destacando benefícios principais

### 2. Apple Touch Icon
- **Arquivo necessário**: `/public/apple-touch-icon.png`
- **Tamanho recomendado**: 180x180px
- **Uso**: Ícone ao adicionar site à tela inicial do iOS
- **Prioridade**: Média

**Sugestão**: Pode usar o logo (`definaonomeemudeaqui.png`) redimensionado

### 3. Favicon ICO (Opcional)
- **Arquivo necessário**: `/public/favicon.ico`
- **Uso**: Fallback para navegadores antigos
- **Prioridade**: Baixa (já temos SVG)

### 4. Imagem de Fundo Hero (Opcional)
- **Arquivo opcional**: Imagem de fundo para a seção Hero
- **Tamanho recomendado**: 1920x1080px
- **Formato**: WebP (otimizado)
- **Prioridade**: Baixa (design atual funciona sem)

### 5. Mais Depoimentos (Opcional)
Se quiser adicionar mais depoimentos:
- Maria Silva (se tiver imagem)
- Carlos Mendes (se tiver imagem)

**Nota**: Atualmente o carrossel mostra 4 depoimentos. Se adicionar mais, ajuste o código automaticamente.

## 📋 Checklist de Imagens

- [x] Logo no Header
- [x] Favicon (SVG)
- [x] Imagens de depoimentos (4)
- [ ] Open Graph Image (og-image.jpg) - **FALTANDO**
- [ ] Apple Touch Icon - **FALTANDO** (opcional)
- [ ] Favicon ICO - **FALTANDO** (opcional)

## 🎨 Recomendações de Criação

### Open Graph Image
Crie uma imagem com as seguintes características:
- **Dimensões**: 1200x630px
- **Formato**: JPG ou PNG
- **Peso**: < 200KB
- **Conteúdo**: 
  - Logo/fundo da marca
  - Título principal
  - Subtítulo ou benefício principal
  - Cores da marca (vermelho/preto)

### Apple Touch Icon
- **Dimensões**: 180x180px
- **Formato**: PNG
- **Fundo**: Pode ser transparente ou cor sólida
- **Sugestão**: Use o logo redimensionado

## 📝 Como Adicionar Novas Imagens

1. Adicione a imagem na pasta `/public`
2. Atualize o componente correspondente
3. Use o componente `Image` do Next.js para otimização automática
4. Para depoimentos, edite `components/Testimonials.tsx`

## 🚀 Otimização

Todas as imagens são otimizadas automaticamente pelo Next.js:
- Lazy loading
- Formato WebP quando possível
- Redimensionamento automático
- Compressão

---

**Última atualização**: Após implementação das imagens disponíveis
