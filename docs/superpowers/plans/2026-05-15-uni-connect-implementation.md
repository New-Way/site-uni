# Uni Connect Landing Page — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a dark-premium single-page landing page for Uni Connect coworking (Bauru/SP) focused on WhatsApp conversion for high-revenue spaces.

**Architecture:** Single-page React app with 9 scroll sections. No routing — smooth scroll with anchor links. Each section is an independent component composed in `App.tsx`. WhatsApp CTAs use configurable phone number via env var. Images served from `/public/images/` as optimized webp.

**Tech Stack:** React 18 + TypeScript, Vite, Tailwind CSS 3 + tailwindcss-animate, shadcn/ui (Dialog), Framer Motion, Lucide React icons.

---

## File Structure

```
site-uni/
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── vite.config.ts
├── tailwind.config.ts
├── postcss.config.js
├── components.json
├── .env.example
├── .gitignore
├── public/
│   ├── images/
│   │   ├── logo.png
│   │   ├── logo-white.png
│   │   ├── logo-purple.jpg
│   │   ├── auditorio-1.jpg
│   │   ├── auditorio-2.jpeg
│   │   ├── auditorio-3.jpeg
│   │   ├── privativa-1.png
│   │   ├── privativa-2.jpg
│   │   ├── handybot-1.jpg
│   │   ├── handybot-2.png
│   │   ├── dimi-1.jpg
│   │   ├── dimi-2.jpg
│   │   ├── beaze-1.jpg
│   │   ├── beaze-2.png
│   │   ├── beaze-3.png
│   │   ├── estacao-1.png
│   │   ├── unilife-1.jpg
│   │   ├── cabine-acustica.jpg
│   │   ├── sala-jogos.jpg
│   │   ├── connect-lounge.jpg
│   │   ├── connect-lounge-2.jpg
│   │   ├── sala-star.jpg
│   │   └── sala-star-2.jpg
│   └── favicon.svg
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── lib/
│   │   └── utils.ts
│   ├── config/
│   │   ├── spaces.ts          # Data for all spaces (name, photos, price, features, whatsapp msg)
│   │   └── whatsapp.ts        # WhatsApp URL builder + phone number config
│   ├── hooks/
│   │   ├── use-scroll-spy.ts  # Active section tracking for nav
│   │   └── use-mobile.ts      # Mobile breakpoint detection
│   ├── components/
│   │   ├── ui/                # shadcn/ui components (Dialog, Button)
│   │   ├── icons/
│   │   │   └── WhatsAppIcon.tsx
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── shared/
│   │   │   ├── WhatsAppButton.tsx    # Reusable CTA button
│   │   │   ├── SectionReveal.tsx     # Scroll-triggered reveal wrapper
│   │   │   ├── ImageSlider.tsx       # Photo slider for highlights
│   │   │   └── SpaceModal.tsx        # Modal with gallery + details + CTA
│   │   └── sections/
│   │       ├── Hero.tsx
│   │       ├── Auditorio.tsx
│   │       ├── SalaPrivativa.tsx
│   │       ├── SalasReuniao.tsx
│   │       ├── CoworkingExtras.tsx
│   │       ├── Ecossistema.tsx
│   │       ├── Servicos.tsx
│   │       ├── Localizacao.tsx
│   │       └── CTAFinal.tsx
│   └── components/ui/         # shadcn components
│       ├── button.tsx
│       └── dialog.tsx
```

---

### Task 1: Project Scaffold + Tailwind + Config

**Files:**
- Create: `package.json`, `index.html`, `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tailwind.config.ts`, `postcss.config.js`, `components.json`, `.gitignore`, `.env.example`, `src/main.tsx`, `src/App.tsx`, `src/index.css`, `src/lib/utils.ts`

- [ ] **Step 1: Initialize project with Vite**

```bash
cd /Users/nettobonatelli/Desenvolvimento/site-uni
npm create vite@latest . -- --template react-ts
```

Select "Ignore files and continue" if prompted about existing files.

- [ ] **Step 2: Install dependencies**

```bash
npm install framer-motion lucide-react clsx tailwind-merge class-variance-authority @radix-ui/react-dialog @radix-ui/react-slot embla-carousel-react
npm install -D tailwindcss@3 postcss autoprefixer tailwindcss-animate @types/node
npx tailwindcss init -p --ts
```

- [ ] **Step 3: Configure vite.config.ts**

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
```

- [ ] **Step 4: Configure tailwind.config.ts**

```ts
import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1280px" },
    },
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        uni: {
          purple: "#6B4C9A",
          "purple-light": "#8B6FBA",
          "purple-glow": "rgba(107, 76, 154, 0.15)",
          slate: "#6B7B8D",
          dark: "#0A0A0A",
          surface: "rgba(255, 255, 255, 0.03)",
          border: "rgba(255, 255, 255, 0.06)",
        },
        whatsapp: "#25D366",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
```

- [ ] **Step 5: Write src/index.css**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@200;300;400;500;600;700&display=swap');

@layer base {
  * {
    @apply border-uni-border;
  }
  body {
    @apply bg-uni-dark text-gray-200 font-sans antialiased;
  }
  html {
    scroll-behavior: smooth;
  }
}
```

- [ ] **Step 6: Write src/lib/utils.ts**

```ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

- [ ] **Step 7: Write .env.example**

```env
VITE_WHATSAPP_NUMBER=
VITE_GOOGLE_MAPS_EMBED_URL=
```

- [ ] **Step 8: Write .gitignore**

```
node_modules
dist
.env
.env.local
*.local
.superpowers/
```

- [ ] **Step 9: Write components.json**

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.ts",
    "css": "src/index.css",
    "baseColor": "slate",
    "cssVariables": false,
    "prefix": ""
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  }
}
```

- [ ] **Step 10: Write index.html**

```html
<!doctype html>
<html lang="pt-BR" class="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Uni Connect — Coworking em Bauru | Auditório, Salas de Reunião e Escritório Privativo</title>
    <meta name="description" content="Mais que espaço de trabalho. Um ecossistema de impacto e transformação em Bauru. Auditório para 90 pessoas, salas de reunião e escritório privativo." />
    <meta property="og:title" content="Uni Connect — Tudo encontra lugar quando você está no seu" />
    <meta property="og:description" content="Coworking em Bauru. Auditório, salas de reunião, escritório privativo e muito mais." />
    <meta property="og:type" content="website" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 11: Write minimal src/main.tsx and src/App.tsx**

`src/main.tsx`:
```tsx
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);
```

`src/App.tsx`:
```tsx
const App = () => {
  return (
    <div className="min-h-screen bg-uni-dark">
      <h1 className="text-4xl text-white text-center pt-20">Uni Connect</h1>
    </div>
  );
};

export default App;
```

- [ ] **Step 12: Verify dev server runs**

```bash
npm run dev
```

Expected: Vite dev server starts, page shows "Uni Connect" on dark background.

- [ ] **Step 13: Commit**

```bash
git add -A
git commit -m "chore: scaffold project — Vite + React + Tailwind + Uni brand config"
```

---

### Task 2: Copy + Organize Image Assets

**Files:**
- Create: `public/images/*` (all photos renamed to URL-friendly names)
- Create: `public/favicon.svg`

- [ ] **Step 1: Create image directory and copy assets with clean names**

```bash
mkdir -p /Users/nettobonatelli/Desenvolvimento/site-uni/public/images

SRC="/tmp/uni-mkt-clean/UNI - mkt"
DST="/Users/nettobonatelli/Desenvolvimento/site-uni/public/images"

# Logos
cp "$SRC/Logos/Logo.png" "$DST/logo.png"
cp "$SRC/Logos/Logo - fundo negativo.png" "$DST/logo-white.png"
cp "$SRC/Logos/Logo - fundo roxo.jpg" "$DST/logo-purple.jpg"

# Auditório
cp "$SRC/Auditório /Auditório.jpg" "$DST/auditorio-1.jpg"
cp "$SRC/Auditório /Auditório I.jpeg" "$DST/auditorio-2.jpeg"
cp "$SRC/Auditório /Auditório II.jpeg" "$DST/auditorio-3.jpeg"

# Sala Privativa
cp "$SRC/Sala Privativa/Sala Privativa I.png" "$DST/privativa-1.png"
cp "$SRC/Sala Privativa/Sala Privativa II.jpg" "$DST/privativa-2.jpg"

# Handybot
cp "$SRC/Sala Handybot/Handybot I.jpg" "$DST/handybot-1.jpg"
cp "$SRC/Sala Handybot/Handybot II.png" "$DST/handybot-2.png"

# Dimi
cp "$SRC/Sala Dimi/DIMI I.jpg" "$DST/dimi-1.jpg"
cp "$SRC/Sala Dimi/DIMI II.jpg" "$DST/dimi-2.jpg"

# Beaze
cp "$SRC/Sala Beaze/Beaze.jpg" "$DST/beaze-1.jpg"
cp "$SRC/Sala Beaze/Beaze I.png" "$DST/beaze-2.png"
cp "$SRC/Sala Beaze/Beaze II.png" "$DST/beaze-3.png"

# Estações
cp "$SRC/Estação Compartilhada/Estação Compartilhada I.png" "$DST/estacao-1.png"

# Uni Life
cp "$SRC/Sala Uni Life/Uni Life I.jpg" "$DST/unilife-1.jpg"

# Diversos
cp "$SRC/Diversos /Cabine Acústica.jpg" "$DST/cabine-acustica.jpg"
cp "$SRC/Diversos /Descompressão - sala jogos.jpg" "$DST/sala-jogos.jpg"
cp "$SRC/Diversos /Connect.jpg" "$DST/connect-lounge.jpg"
cp "$SRC/Diversos /Connect I.jpg" "$DST/connect-lounge-2.jpg"
cp "$SRC/Diversos /Sala Star I.jpg" "$DST/sala-star.jpg"
cp "$SRC/Diversos /Sala Star II.jpg" "$DST/sala-star-2.jpg"
```

- [ ] **Step 2: Create favicon.svg**

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="8" fill="#6B4C9A"/>
  <text x="16" y="23" text-anchor="middle" fill="white" font-family="Inter,sans-serif" font-size="18" font-weight="700">u</text>
</svg>
```

Save to `public/favicon.svg`.

- [ ] **Step 3: Verify images are accessible**

```bash
ls -la /Users/nettobonatelli/Desenvolvimento/site-uni/public/images/ | wc -l
```

Expected: ~22 files.

- [ ] **Step 4: Commit**

```bash
cd /Users/nettobonatelli/Desenvolvimento/site-uni
git add public/
git commit -m "assets: add all space photos and logos with URL-friendly names"
```

---

### Task 3: Config (spaces data + WhatsApp helper)

**Files:**
- Create: `src/config/spaces.ts`
- Create: `src/config/whatsapp.ts`

- [ ] **Step 1: Write src/config/whatsapp.ts**

```ts
const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || "";

export function whatsappUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  if (!WHATSAPP_NUMBER) return `https://wa.me/?text=${encoded}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}

export const whatsappMessages = {
  geral: "Olá! Gostaria de conhecer a Uni Connect.",
  visita: "Olá! Gostaria de agendar uma visita à Uni Connect.",
  auditorio: "Olá! Gostaria de saber mais sobre o Auditório Uni para um evento.",
  privativa: "Olá! Tenho interesse na Sala Privativa. Gostaria de mais informações.",
  reuniao: "Olá! Gostaria de reservar uma sala de reunião.",
  coworking: "Olá! Gostaria de saber mais sobre as estações compartilhadas.",
} as const;
```

- [ ] **Step 2: Write src/config/spaces.ts**

```ts
export interface Space {
  id: string;
  name: string;
  subtitle: string;
  capacity: string;
  priceLabel: string;
  description: string;
  features: string[];
  images: string[];
  whatsappMessage: string;
}

export const auditorio: Space = {
  id: "auditorio",
  name: "Auditório",
  subtitle: "Onde grandes ideias ganham palco, voz e conexão.",
  capacity: "Até 90 pessoas",
  priceLabel: "A partir de R$ 1.500 / meio período",
  description:
    "Painel de LED, sistema audiovisual completo, iluminação cênica e integração com o Lounge Connect para networking pós-evento.",
  features: [
    "Painel de LED para apresentações de alto impacto",
    "Sistema audiovisual completo",
    "Layout versátil — palestra, workshop, convenção",
    "Lounge Connect integrado para networking",
    "Equipe de suporte dedicada",
  ],
  images: ["/images/auditorio-1.jpg", "/images/auditorio-2.jpeg", "/images/auditorio-3.jpeg"],
  whatsappMessage: "Olá! Gostaria de saber mais sobre o Auditório Uni para um evento.",
};

export const salaPrivativa: Space = {
  id: "sala-privativa",
  name: "Sala Privativa",
  subtitle: "Seu escritório dentro de um ecossistema que impulsiona.",
  capacity: "Até 24 posições",
  priceLabel: "Sob consulta — plano empresarial",
  description:
    "Exclusividade de um escritório próprio com toda a energia e as oportunidades do ecossistema Uni. Ideal para operações, times de tecnologia e expansão.",
  features: [
    "24 posições individuais de trabalho",
    "Cadeiras ergonômicas + gaveteiros individuais",
    "2 monitores de TV para dashboards e reuniões",
    "Ar-condicionado dedicado",
    "Armários de apoio + infraestrutura completa",
  ],
  images: ["/images/privativa-1.png", "/images/privativa-2.jpg"],
  whatsappMessage: "Olá! Tenho interesse na Sala Privativa. Gostaria de mais informações.",
};

export const salasReuniao: Space[] = [
  {
    id: "handybot",
    name: "Sala Handybot",
    subtitle: "O espaço ideal para ideias que crescem quando compartilhadas.",
    capacity: "Até 13 pessoas",
    priceLabel: "A partir de R$ 120/h",
    description: "Ideal para workshops, treinamentos, brainstormings e apresentações com equipes maiores.",
    features: [
      "Ambiente climatizado",
      "Wi-Fi de alta velocidade",
      "Mesa ampla e confortável",
      "Iluminação agradável",
      "Ambiente reservado e silencioso",
    ],
    images: ["/images/handybot-1.jpg", "/images/handybot-2.png"],
    whatsappMessage: "Olá! Gostaria de reservar a Sala Handybot.",
  },
  {
    id: "dimi",
    name: "Sala Dimi",
    subtitle: "Onde estratégia, conexão e boas decisões encontram o ambiente certo.",
    capacity: "Até 7 pessoas",
    priceLabel: "A partir de R$ 80/h",
    description: "Reuniões executivas, alinhamentos de equipe, mentorias e fechamentos comerciais.",
    features: [
      "Ambiente climatizado",
      "Wi-Fi de alta velocidade",
      "Mesa de reunião confortável",
      "Poltronas ergonômicas",
      "Fácil acesso e estacionamento",
    ],
    images: ["/images/dimi-1.jpg", "/images/dimi-2.jpg"],
    whatsappMessage: "Olá! Gostaria de reservar a Sala Dimi.",
  },
  {
    id: "beaze",
    name: "Sala Beaze",
    subtitle: "Onde boas conversas se transformam em grandes decisões.",
    capacity: "Até 7 pessoas",
    priceLabel: "A partir de R$ 80/h",
    description: "Encontros estratégicos, mentorias, planejamentos e atendimento a clientes.",
    features: [
      "Ambiente climatizado",
      "Wi-Fi de alta velocidade",
      "Mesa de reunião confortável",
      "Cadeiras ergonômicas",
      "Ambiente reservado e silencioso",
    ],
    images: ["/images/beaze-1.jpg", "/images/beaze-2.png", "/images/beaze-3.png"],
    whatsappMessage: "Olá! Gostaria de reservar a Sala Beaze.",
  },
];

export interface ExtraSpace {
  id: string;
  name: string;
  priceLabel: string;
  image: string;
}

export const extras: ExtraSpace[] = [
  { id: "estacoes", name: "Estações Compartilhadas", priceLabel: "A partir de R$ 60 / meio período", image: "/images/estacao-1.png" },
  { id: "unilife", name: "Sala Uni Life", priceLabel: "A partir de R$ 60/h", image: "/images/unilife-1.jpg" },
  { id: "cabine", name: "Cabine Acústica", priceLabel: "Inclusa nos planos", image: "/images/cabine-acustica.jpg" },
  { id: "jogos", name: "Sala de Jogos", priceLabel: "Inclusa para membros", image: "/images/sala-jogos.jpg" },
];
```

- [ ] **Step 3: Commit**

```bash
git add src/config/
git commit -m "feat: add spaces data config and WhatsApp URL builder"
```

---

### Task 4: Shared Components (WhatsAppIcon, WhatsAppButton, SectionReveal, ImageSlider)

**Files:**
- Create: `src/components/icons/WhatsAppIcon.tsx`
- Create: `src/components/shared/WhatsAppButton.tsx`
- Create: `src/components/shared/SectionReveal.tsx`
- Create: `src/components/shared/ImageSlider.tsx`

- [ ] **Step 1: Write WhatsAppIcon.tsx**

```tsx
interface Props {
  className?: string;
  size?: number;
}

export function WhatsAppIcon({ className, size = 20 }: Props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
```

- [ ] **Step 2: Write WhatsAppButton.tsx**

```tsx
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { whatsappUrl } from "@/config/whatsapp";
import { cn } from "@/lib/utils";

interface Props {
  message: string;
  children: React.ReactNode;
  variant?: "primary" | "outline";
  className?: string;
}

export function WhatsAppButton({ message, children, variant = "primary", className }: Props) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-2 rounded-full font-semibold transition-all duration-300",
        variant === "primary" &&
          "bg-whatsapp text-white px-7 py-3.5 hover:bg-whatsapp/90 hover:shadow-[0_4px_20px_rgba(37,211,102,0.3)]",
        variant === "outline" &&
          "border border-whatsapp/30 text-whatsapp px-6 py-3 hover:bg-whatsapp/10",
        className,
      )}
    >
      <WhatsAppIcon size={18} />
      {children}
    </a>
  );
}
```

- [ ] **Step 3: Write SectionReveal.tsx**

```tsx
import { motion } from "framer-motion";
import { type ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function SectionReveal({ children, className, delay = 0 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.165, 0.85, 0.45, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 4: Write ImageSlider.tsx**

```tsx
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  images: string[];
  alt: string;
  className?: string;
}

export function ImageSlider({ images, alt, className }: Props) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    return () => { emblaApi.off("select", onSelect); };
  }, [emblaApi]);

  const prev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const next = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  if (images.length === 1) {
    return (
      <img src={images[0]} alt={alt} className={cn("w-full h-full object-cover", className)} loading="lazy" />
    );
  }

  return (
    <div className={cn("relative group overflow-hidden", className)}>
      <div ref={emblaRef} className="overflow-hidden h-full">
        <div className="flex h-full">
          {images.map((src, i) => (
            <div key={src} className="flex-[0_0_100%] min-w-0 h-full">
              <img src={src} alt={`${alt} ${i + 1}`} className="w-full h-full object-cover" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
      <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity" aria-label="Anterior">
        <ChevronLeft size={18} />
      </button>
      <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity" aria-label="Próximo">
        <ChevronRight size={18} />
      </button>
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
        {images.map((_, i) => (
          <div key={i} className={cn("w-1.5 h-1.5 rounded-full transition-colors", i === selected ? "bg-white" : "bg-white/40")} />
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 5: Commit**

```bash
git add src/components/icons/ src/components/shared/
git commit -m "feat: add shared components — WhatsAppButton, SectionReveal, ImageSlider"
```

---

### Task 5: Navbar

**Files:**
- Create: `src/components/layout/Navbar.tsx`
- Create: `src/hooks/use-scroll-spy.ts`
- Create: `src/hooks/use-mobile.ts`

- [ ] **Step 1: Write use-scroll-spy.ts**

```ts
import { useEffect, useState } from "react";

const SECTIONS = ["espacos", "auditorio", "sala-privativa", "reunioes", "ecossistema", "localizacao"];

export function useScrollSpy() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-40% 0px -40% 0px" },
    );

    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return active;
}
```

- [ ] **Step 2: Write use-mobile.ts**

```ts
import { useEffect, useState } from "react";

export function useMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [breakpoint]);

  return isMobile;
}
```

- [ ] **Step 3: Write Navbar.tsx**

```tsx
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { whatsappUrl, whatsappMessages } from "@/config/whatsapp";
import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { useMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Espaços", href: "#espacos" },
  { label: "Auditório", href: "#auditorio" },
  { label: "Sala Privativa", href: "#sala-privativa" },
  { label: "Reuniões", href: "#reunioes" },
  { label: "Ecossistema", href: "#ecossistema" },
  { label: "Localização", href: "#localizacao" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useScrollSpy();
  const isMobile = useMobile();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "bg-uni-dark/95 backdrop-blur-xl border-b border-uni-border" : "bg-transparent",
      )}
    >
      <div className="container flex items-center justify-between h-16">
        <a href="#" className="flex items-center gap-1">
          <img src="/images/logo-white.png" alt="Uni Connect" className="h-8" />
        </a>

        {!isMobile && (
          <div className="flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm transition-colors",
                  active === link.href.slice(1) ? "text-uni-purple" : "text-gray-400 hover:text-white",
                )}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}

        <div className="flex items-center gap-3">
          <a
            href={whatsappUrl(whatsappMessages.visita)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-whatsapp text-white rounded-full px-5 py-2 text-sm font-semibold hover:bg-whatsapp/90 transition-colors"
          >
            <WhatsAppIcon size={16} />
            <span className={isMobile ? "sr-only" : ""}>Reservar</span>
          </a>

          {isMobile && (
            <button onClick={() => setMenuOpen(!menuOpen)} className="text-white p-2" aria-label="Menu">
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          )}
        </div>
      </div>

      {isMobile && menuOpen && (
        <div className="bg-uni-dark/98 backdrop-blur-xl border-t border-uni-border px-6 py-4 space-y-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block text-gray-300 hover:text-white py-2 text-lg"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
```

- [ ] **Step 4: Commit**

```bash
git add src/hooks/ src/components/layout/Navbar.tsx
git commit -m "feat: add Navbar with scroll spy, mobile menu, WhatsApp CTA"
```

---

### Task 6: Hero Section

**Files:**
- Create: `src/components/sections/Hero.tsx`

- [ ] **Step 1: Write Hero.tsx**

```tsx
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { whatsappMessages } from "@/config/whatsapp";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/images/auditorio-1.jpg"
          alt=""
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-uni-dark via-uni-dark/80 to-uni-dark" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center_bottom,rgba(107,76,154,0.2)_0%,transparent_70%)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl">
        <motion.img
          src="/images/logo-white.png"
          alt="Uni Connect"
          className="h-16 md:h-20 mx-auto mb-8"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.165, 0.85, 0.45, 1] }}
        />

        <motion.h1
          className="text-3xl md:text-5xl lg:text-6xl font-extralight text-white leading-tight"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Tudo encontra{" "}
          <span className="font-semibold text-uni-purple">lugar</span> quando
          você está no{" "}
          <span className="font-semibold text-uni-purple">seu</span>.
        </motion.h1>

        <motion.p
          className="mt-6 text-lg md:text-xl text-gray-400 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Mais que espaço de trabalho. Um ecossistema de impacto e transformação
          em Bauru.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10"
        >
          <WhatsAppButton message={whatsappMessages.visita} className="text-lg px-8 py-4">
            Agende sua visita
          </WhatsAppButton>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#espacos"
        className="absolute bottom-8 flex flex-col items-center gap-2 text-gray-500 hover:text-gray-300 transition-colors"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        <span className="text-[10px] tracking-[3px] uppercase">Conheça nossos espaços</span>
        <ChevronDown size={20} className="animate-bounce" />
      </motion.a>
    </section>
  );
}
```

- [ ] **Step 2: Update App.tsx to render Hero**

```tsx
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";

const App = () => {
  return (
    <div className="min-h-screen bg-uni-dark">
      <Navbar />
      <main>
        <Hero />
      </main>
    </div>
  );
};

export default App;
```

- [ ] **Step 3: Verify in browser**

```bash
npm run dev
```

Expected: Full-screen hero with dark background, auditório photo overlay, logo, tagline with purple highlights, WhatsApp CTA button, scroll indicator.

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/Hero.tsx src/App.tsx
git commit -m "feat: add Hero section with animated tagline and WhatsApp CTA"
```

---

### Task 7: Auditório Section (Destaque #1)

**Files:**
- Create: `src/components/sections/Auditorio.tsx`

- [ ] **Step 1: Write Auditorio.tsx**

```tsx
import { SectionReveal } from "@/components/shared/SectionReveal";
import { ImageSlider } from "@/components/shared/ImageSlider";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { auditorio } from "@/config/spaces";

export function Auditorio() {
  return (
    <section id="auditorio" className="py-0">
      <div className="grid lg:grid-cols-5 min-h-[500px]">
        {/* Image — 60% */}
        <div className="lg:col-span-3 relative overflow-hidden">
          <ImageSlider images={auditorio.images} alt={auditorio.name} className="h-[350px] lg:h-full" />
        </div>

        {/* Text — 40% */}
        <div className="lg:col-span-2 flex flex-col justify-center px-8 lg:px-12 py-12 lg:py-16">
          <SectionReveal>
            <span className="text-[11px] tracking-[3px] text-uni-purple font-bold uppercase">
              {auditorio.name} — {auditorio.capacity}
            </span>

            <h2 className="mt-4 text-2xl md:text-3xl font-light text-white leading-snug">
              Onde grandes ideias ganham{" "}
              <strong className="font-bold text-uni-purple">palco, voz e conexão</strong>.
            </h2>

            <p className="mt-4 text-gray-400 leading-relaxed">
              {auditorio.description}
            </p>

            <ul className="mt-6 space-y-3">
              {auditorio.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-gray-300">
                  <span className="text-uni-purple text-[10px] mt-1">✦</span>
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-8 inline-block bg-uni-purple/10 border border-uni-purple/20 rounded-lg px-5 py-3">
              <span className="text-gray-300 text-sm">A partir de </span>
              <strong className="text-white text-lg">R$ 1.500</strong>
              <span className="text-gray-400 text-sm"> / meio período</span>
            </div>

            <div className="mt-6">
              <WhatsAppButton message={auditorio.whatsappMessage}>
                Solicitar orçamento
              </WhatsAppButton>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add to App.tsx**

Add `import { Auditorio } from "@/components/sections/Auditorio";` and `<Auditorio />` after `<Hero />`.

- [ ] **Step 3: Commit**

```bash
git add src/components/sections/Auditorio.tsx src/App.tsx
git commit -m "feat: add Auditório highlight section with image slider"
```

---

### Task 8: Sala Privativa Section (Destaque #2)

**Files:**
- Create: `src/components/sections/SalaPrivativa.tsx`

- [ ] **Step 1: Write SalaPrivativa.tsx**

```tsx
import { SectionReveal } from "@/components/shared/SectionReveal";
import { ImageSlider } from "@/components/shared/ImageSlider";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { salaPrivativa } from "@/config/spaces";

export function SalaPrivativa() {
  return (
    <section id="sala-privativa" className="py-0">
      <div className="grid lg:grid-cols-5 min-h-[500px]">
        {/* Text — 40% (inverted) */}
        <div className="lg:col-span-2 flex flex-col justify-center px-8 lg:px-12 py-12 lg:py-16 order-2 lg:order-1">
          <SectionReveal>
            <span className="text-[11px] tracking-[3px] text-uni-purple font-bold uppercase">
              {salaPrivativa.name} — {salaPrivativa.capacity}
            </span>

            <h2 className="mt-4 text-2xl md:text-3xl font-light text-white leading-snug">
              Seu escritório dentro de um{" "}
              <strong className="font-bold text-uni-purple">ecossistema que impulsiona</strong>.
            </h2>

            <p className="mt-4 text-gray-400 leading-relaxed">
              {salaPrivativa.description}
            </p>

            <ul className="mt-6 space-y-3">
              {salaPrivativa.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-gray-300">
                  <span className="text-uni-purple text-[10px] mt-1">✦</span>
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-8 inline-block bg-uni-purple/10 border border-uni-purple/20 rounded-lg px-5 py-3">
              <span className="text-gray-300 text-sm">Sob consulta — </span>
              <strong className="text-white text-base">plano empresarial</strong>
            </div>

            <div className="mt-6">
              <WhatsAppButton message={salaPrivativa.whatsappMessage}>
                Falar com consultor
              </WhatsAppButton>
            </div>
          </SectionReveal>
        </div>

        {/* Image — 60% */}
        <div className="lg:col-span-3 relative overflow-hidden order-1 lg:order-2">
          <ImageSlider images={salaPrivativa.images} alt={salaPrivativa.name} className="h-[350px] lg:h-full" />
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add to App.tsx**

Add import and `<SalaPrivativa />` after `<Auditorio />`.

- [ ] **Step 3: Commit**

```bash
git add src/components/sections/SalaPrivativa.tsx src/App.tsx
git commit -m "feat: add Sala Privativa highlight section (inverted layout)"
```

---

### Task 9: Salas de Reunião Section + SpaceModal

**Files:**
- Create: `src/components/shared/SpaceModal.tsx`
- Create: `src/components/sections/SalasReuniao.tsx`

- [ ] **Step 1: Install shadcn Dialog**

```bash
npx shadcn@latest add dialog button
```

- [ ] **Step 2: Write SpaceModal.tsx**

```tsx
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ImageSlider } from "@/components/shared/ImageSlider";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import type { Space } from "@/config/spaces";

interface Props {
  space: Space | null;
  open: boolean;
  onClose: () => void;
}

export function SpaceModal({ space, open, onClose }: Props) {
  if (!space) return null;

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-2xl bg-[#111] border-uni-border text-white p-0 overflow-hidden">
        <ImageSlider images={space.images} alt={space.name} className="h-[280px]" />
        <div className="px-6 pb-6 pt-4">
          <DialogHeader>
            <DialogTitle className="text-xl font-light">
              {space.name}
              <span className="ml-2 text-sm text-uni-purple font-semibold">{space.capacity}</span>
            </DialogTitle>
          </DialogHeader>
          <p className="mt-2 text-gray-400 text-sm leading-relaxed">{space.description}</p>
          <ul className="mt-4 space-y-2">
            {space.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-gray-300">
                <span className="text-uni-purple text-[10px] mt-1">✦</span>
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex items-center justify-between">
            <div className="bg-uni-purple/10 border border-uni-purple/20 rounded-lg px-4 py-2">
              <strong className="text-white">{space.priceLabel}</strong>
            </div>
            <WhatsAppButton message={space.whatsappMessage}>Reservar</WhatsAppButton>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
```

- [ ] **Step 3: Write SalasReuniao.tsx**

```tsx
import { useState } from "react";
import { SectionReveal } from "@/components/shared/SectionReveal";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { SpaceModal } from "@/components/shared/SpaceModal";
import { salasReuniao, type Space } from "@/config/spaces";
import { whatsappMessages } from "@/config/whatsapp";
import { cn } from "@/lib/utils";

export function SalasReuniao() {
  const [selectedSpace, setSelectedSpace] = useState<Space | null>(null);

  return (
    <section id="reunioes" className="py-20 lg:py-28">
      <div className="container">
        <SectionReveal>
          <h2 className="text-3xl md:text-4xl font-light text-white">
            Salas de <strong className="font-bold text-uni-purple">reunião</strong>
          </h2>
          <p className="mt-3 text-gray-400 max-w-lg">
            Três opções para cada tipo de encontro. Do alinhamento rápido ao workshop de dia inteiro.
          </p>
        </SectionReveal>

        <div className="grid md:grid-cols-3 gap-5 mt-12">
          {salasReuniao.map((space, i) => (
            <SectionReveal key={space.id} delay={i * 0.1}>
              <button
                onClick={() => setSelectedSpace(space)}
                className={cn(
                  "group w-full text-left rounded-xl overflow-hidden",
                  "bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)]",
                  "hover:border-uni-purple/30 transition-all duration-300",
                )}
              >
                <div className="h-[200px] overflow-hidden">
                  <img
                    src={space.images[0]}
                    alt={space.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-white">{space.name}</h3>
                  <p className="text-uni-purple text-sm mt-1">{space.capacity}</p>
                  <p className="text-gray-400 text-sm mt-2">{space.description}</p>
                  <p className="mt-3 text-sm">
                    <span className="text-gray-500">A partir de </span>
                    <strong className="text-white">{space.priceLabel.replace("A partir de ", "")}</strong>
                  </p>
                </div>
              </button>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal delay={0.3}>
          <div className="mt-10 text-center">
            <WhatsAppButton message={whatsappMessages.reuniao}>
              Reservar sala de reunião
            </WhatsAppButton>
          </div>
        </SectionReveal>
      </div>

      <SpaceModal space={selectedSpace} open={!!selectedSpace} onClose={() => setSelectedSpace(null)} />
    </section>
  );
}
```

- [ ] **Step 4: Add to App.tsx**

Add import and `<SalasReuniao />` after `<SalaPrivativa />`.

- [ ] **Step 5: Commit**

```bash
git add src/components/shared/SpaceModal.tsx src/components/sections/SalasReuniao.tsx src/components/ui/ src/App.tsx
git commit -m "feat: add meeting rooms section with cards and detail modal"
```

---

### Task 10: Coworking & Extras Section

**Files:**
- Create: `src/components/sections/CoworkingExtras.tsx`

- [ ] **Step 1: Write CoworkingExtras.tsx**

```tsx
import { SectionReveal } from "@/components/shared/SectionReveal";
import { extras } from "@/config/spaces";

export function CoworkingExtras() {
  return (
    <section id="espacos" className="py-20 lg:py-28">
      <div className="container">
        <SectionReveal>
          <h2 className="text-3xl md:text-4xl font-light text-white">
            Mais formas de <strong className="font-bold text-uni-purple">estar na Uni</strong>
          </h2>
          <p className="mt-3 text-gray-400 max-w-lg">
            Estações compartilhadas, cabine acústica, sala terapêutica e espaços de descompressão.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          {extras.map((space, i) => (
            <SectionReveal key={space.id} delay={i * 0.08}>
              <div className="rounded-xl overflow-hidden bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)] hover:border-uni-purple/20 transition-colors">
                <div className="h-[140px] overflow-hidden">
                  <img
                    src={space.image}
                    alt={space.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-white">{space.name}</h3>
                  <p className="text-gray-400 text-xs mt-1">{space.priceLabel}</p>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add to App.tsx after SalasReuniao**

- [ ] **Step 3: Commit**

```bash
git add src/components/sections/CoworkingExtras.tsx src/App.tsx
git commit -m "feat: add Coworking & Extras section with 4-card grid"
```

---

### Task 11: Ecossistema Section

**Files:**
- Create: `src/components/sections/Ecossistema.tsx`

- [ ] **Step 1: Write Ecossistema.tsx**

```tsx
import { Mic, Brain, Wine, Flower2 } from "lucide-react";
import { SectionReveal } from "@/components/shared/SectionReveal";

const ITEMS = [
  { icon: Mic, label: "Palestras", desc: "Conteúdo que inspira e transforma" },
  { icon: Brain, label: "Mentorias", desc: "Sessões com especialistas" },
  { icon: Wine, label: "Happy Hours", desc: "Networking que gera negócios" },
  { icon: Flower2, label: "Yoga & Meditação", desc: "Equilíbrio no dia a dia" },
];

export function Ecossistema() {
  return (
    <section id="ecossistema" className="py-20 lg:py-28 relative overflow-hidden">
      {/* Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(107,76,154,0.1)_0%,transparent_60%)]" />

      <div className="container relative z-10 text-center">
        <SectionReveal>
          <h2 className="text-3xl md:text-4xl font-light text-white">
            Mais que coworking. <strong className="font-bold text-uni-purple">Ecossistema.</strong>
          </h2>
          <p className="mt-3 text-gray-400 max-w-lg mx-auto">
            Compartilhar é multiplicar. Possibilidades, conexões e resultados.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-14">
          {ITEMS.map((item, i) => (
            <SectionReveal key={item.label} delay={i * 0.1}>
              <div className="group rounded-xl bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] p-6 hover:border-uni-purple/30 hover:bg-uni-purple/5 transition-all duration-300">
                <item.icon
                  size={32}
                  className="mx-auto text-uni-purple group-hover:scale-110 transition-transform"
                  strokeWidth={1.5}
                />
                <h3 className="mt-4 text-sm font-semibold text-white">{item.label}</h3>
                <p className="mt-1 text-xs text-gray-500">{item.desc}</p>
              </div>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal delay={0.4}>
          <p className="mt-14 text-gray-500 text-sm max-w-xl mx-auto leading-relaxed italic">
            "De sessões de mentoria a aulas de yoga e meditação. De workshops a happy hours.
            De palestras de inspiração a auditório para os seus eventos."
          </p>
        </SectionReveal>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add to App.tsx**

- [ ] **Step 3: Commit**

```bash
git add src/components/sections/Ecossistema.tsx src/App.tsx
git commit -m "feat: add Ecossistema section with icon grid and purple glow"
```

---

### Task 12: Serviços + Localização + CTA Final + Footer

**Files:**
- Create: `src/components/sections/Servicos.tsx`
- Create: `src/components/sections/Localizacao.tsx`
- Create: `src/components/sections/CTAFinal.tsx`
- Create: `src/components/layout/Footer.tsx`

- [ ] **Step 1: Write Servicos.tsx**

```tsx
import { MapPin, Car } from "lucide-react";
import { SectionReveal } from "@/components/shared/SectionReveal";

export function Servicos() {
  return (
    <section className="py-16">
      <div className="container">
        <SectionReveal>
          <h2 className="text-2xl md:text-3xl font-light text-white">
            Serviços <strong className="font-bold text-uni-purple">adicionais</strong>
          </h2>
        </SectionReveal>
        <div className="grid md:grid-cols-2 gap-5 mt-8">
          <SectionReveal delay={0.1}>
            <div className="rounded-xl bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] p-6">
              <div className="flex items-center gap-3 mb-2">
                <MapPin size={20} className="text-uni-purple" strokeWidth={1.5} />
                <h3 className="text-white font-semibold">Endereço Fiscal/Comercial</h3>
              </div>
              <p className="text-gray-500 text-sm">Endereço oficial para fins fiscais e legais da sua empresa</p>
              <p className="mt-3 text-uni-purple text-sm">
                A partir de <strong className="text-white text-base">R$ 150/mês</strong>
              </p>
            </div>
          </SectionReveal>
          <SectionReveal delay={0.2}>
            <div className="rounded-xl bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] p-6">
              <div className="flex items-center gap-3 mb-2">
                <Car size={20} className="text-uni-purple" strokeWidth={1.5} />
                <h3 className="text-white font-semibold">Vaga Exclusiva</h3>
              </div>
              <p className="text-gray-500 text-sm">Estacionamento reservado para clientes mensais</p>
              <p className="mt-3 text-uni-purple text-sm">
                A partir de <strong className="text-white text-base">R$ 250/mês</strong>
              </p>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Write Localizacao.tsx**

```tsx
import { SectionReveal } from "@/components/shared/SectionReveal";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { whatsappMessages } from "@/config/whatsapp";

export function Localizacao() {
  const mapsUrl = import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL || "";

  return (
    <section id="localizacao" className="py-0">
      <div className="grid lg:grid-cols-2 min-h-[400px]">
        {/* Map */}
        <div className="bg-[rgba(255,255,255,0.02)] min-h-[300px]">
          {mapsUrl ? (
            <iframe
              src={mapsUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização Uni Connect"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Av+Affonso+Jose+Aiello+6-80+Bauru"
                target="_blank"
                rel="noopener noreferrer"
                className="text-uni-purple hover:underline text-sm"
              >
                📍 Ver no Google Maps
              </a>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col justify-center px-8 lg:px-12 py-12">
          <SectionReveal>
            <h2 className="text-2xl md:text-3xl font-light text-white">
              Encontre seu lugar em <strong className="text-uni-purple font-bold">Bauru</strong>
            </h2>
            <p className="mt-4 text-uni-purple font-medium text-lg">
              Av. Affonso José Aiello, nº 6-80
            </p>
            <p className="mt-3 text-gray-400 leading-relaxed">
              Fácil acesso, instalações modernas e estacionamento de apoio.
            </p>
            <p className="mt-2 text-gray-500 text-sm">
              Horário: Seg–Sex, 8h às 18h
            </p>
            <div className="mt-8">
              <WhatsAppButton message={whatsappMessages.visita}>
                Como chegar
              </WhatsAppButton>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Write CTAFinal.tsx**

```tsx
import { motion } from "framer-motion";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { whatsappMessages } from "@/config/whatsapp";

export function CTAFinal() {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden text-center">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(107,76,154,0.15)_0%,transparent_60%)]" />
      <div className="container relative z-10">
        <motion.h2
          className="text-3xl md:text-4xl lg:text-5xl font-extralight text-white leading-tight"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Sabe onde está a sua próxima<br />
          grande <strong className="font-bold text-uni-purple">oportunidade</strong>?
        </motion.h2>
        <motion.p
          className="mt-4 text-gray-400 text-lg"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Em pessoas, lugares e conteúdos que você ainda não conhece.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10"
        >
          <WhatsAppButton message={whatsappMessages.visita} className="text-lg px-10 py-4">
            Agende sua visita
          </WhatsAppButton>
        </motion.div>
        <p className="mt-12 text-gray-600 text-sm">
          Uni Connect — Tudo encontra lugar quando você está no seu.
        </p>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Write Footer.tsx**

```tsx
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { whatsappUrl, whatsappMessages } from "@/config/whatsapp";

export function Footer() {
  return (
    <footer className="border-t border-[rgba(255,255,255,0.04)] py-10">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img src="/images/logo-white.png" alt="Uni" className="h-6 opacity-50" />
          <span className="text-gray-600 text-xs">
            © {new Date().getFullYear()} Uni Connect. Todos os direitos reservados.
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-gray-600 text-xs">Av. Affonso José Aiello, 6-80 — Bauru/SP</span>
          <a
            href={whatsappUrl(whatsappMessages.geral)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-whatsapp hover:text-whatsapp/80 transition-colors"
            aria-label="WhatsApp"
          >
            <WhatsAppIcon size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 5: Update App.tsx with all remaining sections**

```tsx
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Auditorio } from "@/components/sections/Auditorio";
import { SalaPrivativa } from "@/components/sections/SalaPrivativa";
import { SalasReuniao } from "@/components/sections/SalasReuniao";
import { CoworkingExtras } from "@/components/sections/CoworkingExtras";
import { Ecossistema } from "@/components/sections/Ecossistema";
import { Servicos } from "@/components/sections/Servicos";
import { Localizacao } from "@/components/sections/Localizacao";
import { CTAFinal } from "@/components/sections/CTAFinal";

const App = () => {
  return (
    <div className="min-h-screen bg-uni-dark">
      <Navbar />
      <main>
        <Hero />
        <Auditorio />
        <SalaPrivativa />
        <SalasReuniao />
        <CoworkingExtras />
        <Ecossistema />
        <Servicos />
        <Localizacao />
        <CTAFinal />
      </main>
      <Footer />
    </div>
  );
};

export default App;
```

- [ ] **Step 6: Verify full page in browser**

```bash
npm run dev
```

Expected: All 9 sections rendering in order, dark theme, WhatsApp CTAs functional, images loading, scroll animations working.

- [ ] **Step 7: Commit**

```bash
git add src/components/sections/ src/components/layout/Footer.tsx src/App.tsx
git commit -m "feat: add all remaining sections — Serviços, Localização, CTA Final, Footer"
```

---

### Task 13: Sticky WhatsApp Button

**Files:**
- Create: `src/components/shared/WhatsAppSticky.tsx`

- [ ] **Step 1: Write WhatsAppSticky.tsx**

```tsx
import { motion } from "framer-motion";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { whatsappUrl, whatsappMessages } from "@/config/whatsapp";

export function WhatsAppSticky() {
  return (
    <motion.a
      href={whatsappUrl(whatsappMessages.geral)}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-whatsapp text-white flex items-center justify-center shadow-[0_4px_20px_rgba(37,211,102,0.3)] hover:scale-110 transition-transform"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
      aria-label="Fale conosco no WhatsApp"
    >
      <WhatsAppIcon size={28} />
    </motion.a>
  );
}
```

- [ ] **Step 2: Add to App.tsx**

Add `import { WhatsAppSticky } from "@/components/shared/WhatsAppSticky";` and `<WhatsAppSticky />` before closing `</div>`.

- [ ] **Step 3: Commit**

```bash
git add src/components/shared/WhatsAppSticky.tsx src/App.tsx
git commit -m "feat: add sticky WhatsApp floating button"
```

---

### Task 14: Final Polish + Build Verification

**Files:**
- Modify: Various files for final adjustments

- [ ] **Step 1: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: No errors.

- [ ] **Step 2: Build for production**

```bash
npm run build
```

Expected: Build succeeds, outputs to `dist/`.

- [ ] **Step 3: Preview production build**

```bash
npm run preview
```

Expected: Site loads correctly at preview URL. All images, animations, WhatsApp links working.

- [ ] **Step 4: Final commit**

```bash
git add -A
git commit -m "chore: production build verified — Uni Connect landing page complete"
```
