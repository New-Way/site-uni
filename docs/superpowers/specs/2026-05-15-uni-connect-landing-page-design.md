# Uni Connect — Landing Page Design Spec

## Overview

Site institucional da Uni Connect, coworking em Bauru/SP. Landing page única (single-page) com foco em conversão via WhatsApp para locação dos espaços de maior receita: Auditório, Sala Privativa e Salas de Reunião.

Substitui o site atual sejauni.com.br.

## Brand

- **Logo**: "uni" lowercase, cinza slate com ponto roxo acima do "i"
- **Roxo primário**: `#6B4C9A`
- **Slate texto**: `#6B7B8D`
- **Background dark**: `#0A0A0A`
- **Surface**: `rgba(255,255,255,0.03)` com border `rgba(255,255,255,0.06)`
- **WhatsApp green**: `#25D366`
- **Tipografia**: Inter (sans-serif), pesos 200/400/600/700

Logos disponíveis: fundo branco, fundo negativo (branco sobre escuro), fundo roxo.

## Estrutura (9 seções)

### 1. Hero
- Nav sticky transparente → solid on scroll com backdrop-blur
- Links âncora: Espaços, Auditório, Sala Privativa, Reuniões, Ecossistema, Localização
- Botão "Reservar" (WhatsApp) no nav
- Logo grande centralizada
- Tagline: "Tudo encontra lugar quando você está no seu."
- Subtítulo: "Mais que espaço de trabalho. Um ecossistema de impacto e transformação em Bauru."
- CTA principal: "Agende sua visita" → WhatsApp (ícone SVG real)
- Background: foto panorâmica do auditório ou lounge com overlay escuro + radial gradient roxo sutil
- Scroll indicator: "↓ CONHEÇA NOSSOS ESPAÇOS"

### 2. Auditório (Destaque #1 — maior ticket)
- Layout: imagem left (60%) + texto right (40%)
- Slider de 3 fotos (Auditório.jpg, Auditório I.jpeg, Auditório II.jpeg)
- Label: "AUDITÓRIO — ATÉ 90 PESSOAS"
- Headline: "Onde grandes ideias ganham palco, voz e conexão."
- Features list (5 items com ícone ✦ roxo)
- Preço: "A partir de R$ 1.500 / meio período"
- CTA: "Solicitar orçamento" → WhatsApp com mensagem pré-preenchida

### 3. Sala Privativa (Destaque #2 — receita recorrente)
- Layout invertido: texto left + imagem right (ritmo alternado)
- 2 fotos (Sala Privativa I.png, Sala Privativa II.jpg)
- Label: "SALA PRIVATIVA — ATÉ 24 POSIÇÕES"
- Headline: "Seu escritório dentro de um ecossistema que impulsiona."
- Features list (5 items)
- Preço: "Sob consulta — plano empresarial"
- CTA: "Falar com consultor" → WhatsApp

### 4. Salas de Reunião
- Headline: "Salas de reunião"
- Sub: "Três opções para cada tipo de encontro."
- Grid 3 colunas com cards:
  - **Handybot** (13p, a partir de R$120/h) — workshops, treinamentos
  - **Dimi** (7p, a partir de R$80/h) — reuniões executivas
  - **Beaze** (7p, a partir de R$80/h) — encontros estratégicos
- Cada card: foto com hover zoom, nome, capacidade, preço, descrição curta
- Card clicável abre modal com galeria completa + detalhes + CTA WhatsApp
- CTA geral: "Reservar sala de reunião" → WhatsApp

### 5. Coworking & Extras
- Headline: "Mais formas de estar na Uni"
- Grid 2x2 mobile → 4 colunas desktop (cards menores que as salas)
  - **Estações Compartilhadas** — a partir de R$60/meio período
  - **Sala Uni Life** (terapêutica) — a partir de R$60/h
  - **Cabine Acústica** — inclusa nos planos
  - **Sala de Jogos** — inclusa para membros
- Fotos: Estação Compartilhada I.png, Uni Life I.jpg, Cabine Acústica.jpg, Descompressão - sala jogos.jpg

### 6. Ecossistema (diferencial)
- Headline: "Mais que coworking. Ecossistema."
- Sub: "Compartilhar é multiplicar. Possibilidades, conexões e resultados."
- Grid 4 ícones com animação hover:
  - Palestras, Mentorias, Happy Hours, Yoga & Meditação
- Texto complementar do tom de voz (de sessões de mentoria a happy hours...)
- Background com glow roxo radial central sutil
- Fotos: Sala Star I.jpg (lounge com neon), Connect.jpg, Connect I.jpg

### 7. Serviços Adicionais
- Grid 2 colunas:
  - **Endereço Fiscal/Comercial** — a partir de R$150/mês
  - **Vaga Exclusiva** — R$250/mês

### 8. Localização
- Layout: Google Maps embed (dark mode) left + info right
- Endereço: Av. Affonso José Aiello, nº 6-80 — Bauru/SP
- Destaques: fácil acesso, estacionamento de apoio
- CTA: "Como chegar" → WhatsApp ou Google Maps link

### 9. CTA Final
- Headline: "Sabe onde está a sua próxima grande oportunidade?"
- Sub: "Em pessoas, lugares e conteúdos que você ainda não conhece."
- CTA: "Agende sua visita" → WhatsApp
- Slogan: "Uni Connect — Tudo encontra lugar quando você está no seu."
- Background com glow roxo radial

## Elementos Globais

### WhatsApp Sticky Button
- Widget do yapt. (Uni será criada como tenant)
- Posição: bottom-right, sempre visível
- Número configurável via env var (definido depois)

### WhatsApp CTAs
- Ícone SVG real do WhatsApp (não emoji)
- Mensagem pré-preenchida contextual por seção:
  - Auditório: "Olá! Gostaria de saber mais sobre o Auditório Uni para um evento."
  - Sala Privativa: "Olá! Tenho interesse na Sala Privativa. Gostaria de mais informações."
  - Reuniões: "Olá! Gostaria de reservar uma sala de reunião."
  - Geral: "Olá! Gostaria de conhecer a Uni Connect."
- URL format: `https://wa.me/{NUMBER}?text={ENCODED_MESSAGE}`

### Animações (Framer Motion)
- Hero: fade-in logo + typing effect tagline
- Nav: transparent → solid transition on scroll
- Seções de destaque: parallax sutil nas imagens
- Cards: stagger reveal no scroll (aparecem um por um)
- Cards de reunião: hover zoom na imagem
- Ícones ecossistema: scale + glow no hover
- Scroll-triggered reveals em todas as seções (IntersectionObserver)

### Responsivo
- Mobile-first
- Nav: hamburger menu em mobile
- Seções highlight: stack vertical (imagem em cima, texto embaixo)
- Grids: 1 coluna em mobile, expandem em tablet/desktop
- Fotos: aspect-ratio fixo, object-fit cover
- CTA sticky WhatsApp sempre visível

## Stack Técnica

- **Framework**: React 18 + TypeScript
- **Build**: Vite
- **CSS**: Tailwind CSS 3 + tailwindcss-animate
- **Components**: shadcn/ui (Dialog para modais das salas)
- **Animações**: Framer Motion
- **Routing**: Single page (sem react-router, smooth scroll com âncoras)
- **Imagens**: Sharp para otimização, formato WebP, lazy loading
- **Deploy**: Cloudflare Pages
- **Domínio**: sejauni.com.br (substituição do site atual)

## Assets

Todas as fotos extraídas de `/tmp/uni-mkt-clean/UNI - mkt/`:

| Espaço | Arquivos |
|---|---|
| Auditório | Auditório.jpg, Auditório I.jpeg, Auditório II.jpeg |
| Sala Privativa | Sala Privativa I.png, Sala Privativa II.jpg |
| Sala Handybot | Handybot I.jpg, Handybot II.png |
| Sala Dimi | DIMI I.jpg, DIMI II.jpg |
| Sala Beaze | Beaze.jpg, Beaze I.png, Beaze II.png |
| Uni Life | Uni Life.png, Uni Life I.jpg, Uni Life II.jpg |
| Estações | Estação Compartilhada I/II/III.png |
| Connect/Lounge | Connect.jpg, Connect I.jpg |
| Sala Star | Sala Star I.jpg, Sala Star II.jpg |
| Descompressão | Descompressão - sala jogos.jpg/II.jpg |
| Cabine | Cabine Acústica.jpg |
| Logos | Logo.png, Logo - fundo negativo.png, Logo - fundo branco.png, Logo - fundo roxo.jpg, logotipo-principal (1).png |

## Configuração

```env
VITE_WHATSAPP_NUMBER=  # número da Uni no yapt (definir depois)
VITE_GOOGLE_MAPS_EMBED_URL=  # URL do embed Google Maps
```

## Tom de Voz (referência)

"Sabe onde está a sua próxima grande oportunidade? Em pessoas, lugares e conteúdos que você ainda não conhece."

"Mais que espaço de trabalho, A Uni Connect é um coworking que acredita em trabalho com espaço."

"Sabemos que compartilhar é multiplicar. Possibilidades, conexões e resultados."

"Uni Connect — Tudo encontra lugar quando você está no seu."
