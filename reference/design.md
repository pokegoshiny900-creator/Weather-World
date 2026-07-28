# Design Spec — Weather Brasil

Documento de referência de design para reconstrução ou reaproveitamento do layout de um app de previsão do tempo com mapa interativo do Brasil. Use este arquivo como guia para gerar HTML/CSS/JS equivalente.

---

## 1. Visão Geral

- **Tipo de app:** Dashboard de clima em tela cheia com mapa interativo de fundo e painel flutuante de informações.
- **Stack visual:** Tailwind CSS (via CDN) + Font Awesome (ícones) + Google Fonts (Inter) + Leaflet.js (mapa).
- **Layout:** Header fixo no topo, mapa ocupando 100% da área principal, painel de clima flutuante sobreposto ao mapa, footer fixo na base.
- **Idioma:** Interface em português do Brasil (pt-BR).

---

## 2. Paleta de Cores

| Uso | Cor | Valor |
|---|---|---|
| Marca / gradiente do header | Azul céu → Azul royal | `from-sky-700 via-sky-600 to-blue-700` |
| Cor de destaque (CTA, ícones sol) | Âmbar | `amber-400` / `amber-500` |
| Fundo geral da página | Cinza claro | `slate-100` |
| Texto principal | Cinza escuro | `slate-800` / `slate-900` |
| Footer | Quase preto | `slate-900` com texto `slate-400` |
| Painel de clima (glass) | Branco translúcido + blur | `rgba(255,255,255,0.92)` + `backdrop-filter: blur(16px)` |
| Cores de paleta customizada (`brand`) | Tons de azul | `50:#f0f9ff` `100:#e0f2fe` `500:#0284c7` `600/700:#0369a1` `900:#0c4a6e` |
| Indicador de máxima | Vermelho | `red-100` / `red-600` |
| Indicador de mínima | Azul | `blue-100` / `blue-600` |
| Indicador de umidade | Azul céu | `sky-100` / `sky-600` |
| Indicador de vento | Verde-azulado | `teal-100` / `teal-600` |

**Princípio geral:** paleta dominada por tons de azul/céu (identidade "clima"), com âmbar como cor de contraste/ação e cinzas neutros para texto e fundos.

---

## 3. Tipografia

- **Fonte:** `Inter` (Google Fonts), pesos 300/400/500/600/700.
- **Fallback:** `sans-serif`.
- **Hierarquia:**
  - Título do app (logo): `text-lg` a `text-2xl`, `font-extrabold`, `tracking-tight`.
  - Nome da cidade (destaque principal): `text-xl` a `text-2xl`, `font-bold`.
  - Temperatura atual (maior elemento numérico da tela): `text-4xl` a `text-5xl`, `font-black`.
  - Labels/legendas (ex: "Umidade", "Vento"): `text-[10px]`/`text-xs`, `font-semibold`, `uppercase`, `tracking-wider` — usados sistematicamente para rótulos pequenos em caixa alta.
  - Texto de apoio (subtítulos, estado/região): `text-[10px]`/`text-xs`, cor `slate-500`.

---

## 4. Estrutura de Layout

```
┌───────────────────────────────────────────┐
│ HEADER (gradiente azul, fixo, z-20)        │
│  [Logo+Nome]              [Busca + Botão]  │
├───────────────────────────────────────────┤
│                                             │
│  MAIN (relative, overflow hidden)          │
│  ┌────────────┐                            │
│  │ Painel de  │        MAPA (100% w/h,     │
│  │ Clima      │        z-index 1)          │
│  │ (glass,    │                            │
│  │ flutuante) │                            │
│  └────────────┘                            │
│                              [Toast flut.] │
├───────────────────────────────────────────┤
│ FOOTER (fundo escuro, fixo, texto pequeno) │
└───────────────────────────────────────────┘
```

### Desktop (≥640px / breakpoint `sm`)
- Painel de clima: `position: absolute`, ancorado no canto superior esquerdo (`top-4 left-6`), largura fixa `w-96`, altura máxima `calc(100vh - 140px)` com scroll interno.
- Mapa ocupa toda a área restante como fundo.
- Zoom inicial do mapa: `4`.

### Mobile (<640px)
- Painel de clima vira um **drawer inferior** (bottom sheet): fixo na base da tela (`fixed bottom-0 inset-x-0`), com cantos superiores arredondados (`rounded-t-3xl`).
- Estado recolhido: mostra apenas ~80px do topo (handle + título), com `translate-y-[calc(100%-80px)]`.
- Estado expandido: `translate-y-0`, revelando o conteúdo completo com scroll interno (`max-h-[70vh]`).
- Toggle via botão no header ("Ver Clima" / "Ver Mapa") ou tocando na "handle bar" (barrinha cinza + label + chevron) no topo do card.
- Transição suave: `transition: transform 0.35s cubic-bezier(0.4,0,0.2,1)`.
- Zoom inicial do mapa: `3.5`.

---

## 5. Componentes

### 5.1 Header
- Gradiente horizontal azul (`bg-gradient-to-r`), sombra (`shadow-lg`), sticky no topo (`relative z-20`).
- Logo: ícone emoji de sol dentro de um box translúcido com blur (`bg-white/10 backdrop-blur-md`), efeito de escala no hover.
- Campo de busca: input translúcido (`bg-white/15 backdrop-blur-md`) com ícone de lupa à esquerda, borda sutil, foco com `ring-2 ring-white/80`.
- Botão de busca: fundo âmbar sólido, texto escuro, ícone de seta, cantos arredondados (`rounded-xl`), efeito hover/active.
- Em mobile, um botão extra ("Ver Clima") aparece ao lado do logo para abrir o drawer.

### 5.2 Painel/Card de Clima (elemento central do design)
Estilo **glassmorphism**: fundo branco quase opaco + blur forte + borda translúcida + sombra grande (`shadow-2xl`).

Estrutura interna, de cima para baixo:
1. **Cabeçalho do card:** ícone de pin vermelho + nome da cidade (título grande) + estado/região (texto pequeno abaixo, indentado) + badge "Hoje" (pílula azul clara no canto direito).
2. **Bloco de temperatura principal:** card interno com gradiente sutil azul (`from-sky-500/10 to-blue-600/10`) e borda; à esquerda label + número grande da temperatura + "°C"; à direita ícone grande do clima (sol, nuvem, chuva etc.), colorido conforme condição.
3. **Bloco de condição:** faixa centralizada com fundo branco semi-transparente mostrando a descrição textual da condição (ex: "Ensolarado com Poucas Nuvens").
4. **Grid 2x2 de métricas:** cada célula é um card branco pequeno (`rounded-2xl`, sombra leve) contendo um ícone emoji dentro de um badge colorido + label pequena em caixa alta + valor em negrito. Métricas: Máxima (vermelho), Mínima (azul), Umidade (azul céu), Vento (verde-azulado).
5. **Lista de cidades em destaque:** fileira de chips/botões roláveis horizontalmente (`overflow-x-auto`), fundo cinza claro que vira azul sólido no hover/active — seleção rápida de cidades pré-cadastradas.
6. **Feedback visual:** ao trocar de cidade, o card recebe um "flash" de anel azul (`ring-2 ring-sky-400`) por 600ms.

### 5.3 Mapa
- Biblioteca: **Leaflet.js**.
- Tile layer: CartoDB Voyager (estilo clean, claro).
- Controle de zoom customizado no canto superior direito (arredondado, sombra).
- Marcadores customizados: círculo azul (`bg-sky-600`) com ícone de termômetro, borda branca, tooltip no hover mostrando nome da cidade + temperatura, animação de escala no hover.
- Cidades não cadastradas buscadas manualmente geram um marcador "simulado" com estilo diferenciado (âmbar, ícone de pin).
- Ao selecionar uma cidade, o mapa faz `flyTo` animado (voo suave até as coordenadas, com zoom ajustado para mobile/desktop).

### 5.4 Toast de notificação
- Canto inferior direito, fundo escuro (`slate-900`), ícone de informação azul, texto pequeno.
- Aparece com transição suave, some automaticamente após ~3 segundos.

### 5.5 Footer
- Fundo escuro (`slate-900`), texto cinza claro, altura reduzida, sempre visível na base.
- Conteúdo: crédito da fonte de dados + copyright com ano dinâmico.

---

## 6. Efeitos e Estilo Visual Recorrentes

- **Glassmorphism:** usado no header (translúcido + blur) e no painel de clima (fundo branco 92% opaco + blur 16px).
- **Cantos arredondados generosos:** `rounded-xl` a `rounded-3xl` em quase todos os elementos (botões, cards, painel).
- **Sombra suave em camadas:** `shadow-md`/`shadow-lg`/`shadow-2xl` para criar hierarquia de profundidade entre header, painel flutuante e mapa.
- **Micro-interações:** hover com leve escala (`hover:scale-105`/`110`), transições de cor suaves (`transition-colors`), flash de destaque ao atualizar dados.
- **Uso de emojis como ícones informais** (🔺 🔻 💧 🌬) misturados com ícones vetoriais Font Awesome — dá um tom amigável/informal ao painel de métricas.
- **Scrollbar customizada** fina (4px) para as áreas com overflow.

---

## 7. Bibliotecas/Recursos Externos Usados

- Tailwind CSS (CDN, com `tailwind.config` estendendo cores `brand` e fonte `Inter`).
- Google Fonts — Inter.
- Leaflet 1.9.4 (CSS + JS) para o mapa.
- Font Awesome 6.4.0 para ícones.
- Tiles de mapa: `basemaps.cartocdn.com` (estilo Voyager).

---

## 8. Diretrizes para Recriação por um Agente de IA

Ao gerar um novo design a partir desta referência, manter:
1. Identidade cromática azul/céu com âmbar como acento único de ação.
2. Painel de dados em estilo glass flutuando sobre um elemento visual de fundo (mapa, imagem, gráfico).
3. Comportamento responsivo com padrão "drawer inferior" no mobile e "card flutuante lateral" no desktop.
4. Hierarquia tipográfica clara: número grande de destaque + labels pequenas em caixa alta.
5. Grid 2x2 para métricas secundárias, cada uma com ícone colorido em badge circular/quadrado arredondado.
6. Micro-feedback visual (toast, flash de anel, animações de voo/transição) para reforçar a resposta a ações do usuário.