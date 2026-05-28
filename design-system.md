# Design System — Erismar Pimentel Portfolio
# v1.0 — Versión elegida y aprobada

---

## Identidad visual

| Atributo | Decisión |
|----------|----------|
| Sensación | Confianza y profesionalismo |
| Estilo | Original, creativo, editorial |
| Tono | Cálido, estructurado, rico en información |
| Inspiración | Portfolios editoriales tipo Camille Fonteneau |

---

## 01 · Tipografía

### Fuentes

| Rol | Fuente | Fallback |
|-----|--------|----------|
| Display / Títulos | Playfair Display | Georgia, serif |
| Cuerpo / UI | Inter | system-ui, sans-serif |

### Escala tipográfica

| Token | Tamaño | Peso | Line-height | Letter-spacing | Uso |
|-------|--------|------|-------------|----------------|-----|
| display | clamp(36px, 5vw, 58px) | 400 | 1.15 | -1px | Hero principal |
| h1 | 36px | 400 | 1.15 | -0.8px | Títulos de sección |
| h2 | 28px | 400 | 1.2 | -0.5px | Subtítulos |
| h3 | 22px | 400 | 1.3 | -0.3px | Títulos de card |
| h4 | 18px | 500 | 1.35 | 0 | UI headings |
| body | 15px | 400 | 1.7 | 0 | Texto corrido |
| body-sm | 13px | 400 | 1.6 | 0 | Descripciones, captions |
| label | 11px | 500 | 1 | 0.12em | Overlines, UPPERCASE |

### Reglas tipográficas
- Títulos principales: Playfair Display, siempre
- Palabra clave en títulos hero: `font-style: italic; color: var(--ep-accent)`
- Métricas numéricas de impacto: Inter medium (no mono)
- Labels de sección: 11px, 500, letter-spacing 0.12em, UPPERCASE, color acento
- NUNCA usar peso 700 en cuerpo de texto

```css
/* Google Fonts import */
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Inter:wght@300;400;500&display=swap');

/* Variables */
--f-display: 'Playfair Display', Georgia, serif;
--f-sans: 'Inter', system-ui, sans-serif;
```

---

## 02 · Paleta de colores

### Colores base

| Token | Valor | Uso |
|-------|-------|-----|
| `--ep-bg` | `#F8F6F1` | Fondo de página (arena cálida) |
| `--ep-surface` | `#FFFFFF` | Cards, nav, superficies |
| `--ep-surface2` | `#F0EDE6` | Superficies secundarias |
| `--ep-text` | `#1A1A18` | Texto principal |
| `--ep-text2` | `#6B6B67` | Texto secundario / muted |
| `--ep-text3` | `#9A9A96` | Hints, placeholders |
| `--ep-border` | `rgba(26,26,24,0.10)` | Bordes por defecto |
| `--ep-border2` | `rgba(26,26,24,0.18)` | Bordes hover/emphasis |
| `--ep-tag-bg` | `#EDEBE4` | Fondo de tags neutros |
| `--ep-nav-bg` | `rgba(248,246,241,0.92)` | Navbar con blur |

### Acento — Terracota

| Token | Valor | Uso |
|-------|-------|-----|
| `--ep-accent` | `#C8522A` | Acento principal |
| `--ep-accent-dark` | `#993C1D` | Hover, active |
| `--ep-accent-light` | `rgba(200,82,42,0.10)` | Fondos de badges accent |

### Semánticos

| Token | Valor | Uso |
|-------|-------|-----|
| `--ep-success` | `#3DB87A` | Disponible, éxito |
| `--ep-success-bg` | `rgba(61,184,122,0.12)` | Fondo badges success |

### Dark mode

```css
.dark-mode {
  --ep-bg: #131310;
  --ep-surface: #1E1E1A;
  --ep-text: #F0EDE4;
  --ep-text2: #8A8880;
  --ep-accent: #E8704A;       /* terracota más claro en dark */
  --ep-accent-dark: #C8522A;
  --ep-tag-bg: #2A2A26;
  --ep-border: rgba(240,237,228,0.10);
  --ep-border2: rgba(240,237,228,0.18);
  --ep-nav-bg: rgba(19,19,16,0.92);
}
```

---

## 03 · Espaciado

Base: **4px**. Escala multiplicativa.

| Token | Valor | Uso típico |
|-------|-------|------------|
| `--sp-1` | 4px | Gap mínimo, separación de iconos |
| `--sp-2` | 8px | Gap entre elementos inline |
| `--sp-3` | 12px | Padding interno de badges/chips |
| `--sp-4` | 16px | Padding de componentes |
| `--sp-5` | 20px | Gap entre elementos de formulario |
| `--sp-6` | 24px | Padding de cards |
| `--sp-8` | 32px | Separación entre grupos |
| `--sp-10` | 40px | Padding de secciones pequeñas |
| `--sp-12` | 48px | Margin entre secciones |
| `--sp-16` | 64px | Padding vertical de secciones |
| `--sp-20` | 80px | Secciones grandes |
| `--sp-24` | 96px | Hero, secciones hero-sized |

---

## 04 · Border radius

| Token | Valor | Uso |
|-------|-------|-----|
| `--r-xs` | 4px | Tags cuadrados (mono), chips de código |
| `--r-sm` | 6px | Badges pequeños |
| `--r-md` | 8px | Inputs, botones icon |
| `--r-lg` | 12px | Cards pequeñas |
| `--r-xl` | 16px | Cards de caso de estudio |
| `--r-2xl` | 24px | Modales, overlays |
| `--r-full` | 999px | Botones pill, lang-switch |

---

## 05 · Bordes

| Uso | Valor |
|-----|-------|
| Default | `0.5px solid var(--ep-border)` |
| Hover / emphasis | `0.5px solid var(--ep-border2)` |
| Activo / acento | `1px solid var(--ep-accent)` |
| Featured (card destacada) | `1px solid var(--ep-accent)` |
| Focus ring | `box-shadow: 0 0 0 3px var(--ep-accent-light)` |

**Regla:** Nunca usar `box-shadow` para elevación. Bordes únicamente.

---

## 06 · Botones

### Variantes

```css
/* Primary */
.btn-primary {
  background: var(--ep-accent);
  color: #fff;
  padding: 10px 24px;
  border-radius: var(--r-full);
  font-size: 13px;
  font-weight: 500;
  border: none;
}
.btn-primary:hover { opacity: 0.85; }

/* Ghost */
.btn-ghost {
  background: transparent;
  color: var(--ep-text2);
  padding: 10px 20px;
  border-radius: var(--r-full);
  border: 0.5px solid var(--ep-border2);
  font-size: 13px;
}
.btn-ghost:hover {
  color: var(--ep-text);
  border-color: var(--ep-text);
}

/* Contact (nav) */
.contact-btn {
  background: var(--ep-text);
  color: var(--ep-bg);
  padding: 7px 16px;
  border-radius: var(--r-full);
  font-size: 12px;
  font-weight: 500;
  border: none;
}
.contact-btn:hover { opacity: 0.8; }
```

### Tamaños

| Tamaño | Font-size | Padding |
|--------|-----------|---------|
| sm | 11px | 6px 14px |
| md (default) | 13px | 10px 24px |
| lg | 15px | 12px 28px |

---

## 07 · Badges y Tags

```css
.tag {
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 3px 8px;
  border-radius: 10px;
  background: var(--ep-tag-bg);
  color: var(--ep-text2);
}

.tag.accent {
  background: var(--ep-accent-light);
  color: var(--ep-accent);
}
```

---

## 08 · Cards de caso de estudio

```css
.work-card {
  background: var(--ep-surface);
  border: 0.5px solid var(--ep-border);
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.2s, border-color 0.2s;
}

.work-card:hover {
  transform: translateY(-3px);
  border-color: var(--ep-accent);
}

.work-card.featured {
  grid-column: 1 / -1;  /* Ocupa todo el ancho */
}
```

### Anatomía de una card
1. **Thumbnail** — altura 200px (260px en featured), color de fondo temático
2. **Label de categoría** — chip absoluto top-left, backdrop-filter blur
3. **Tags** — empresa (accent) + skills (neutral)
4. **Título** — Playfair Display 18px
5. **Descripción** — Inter 13px, color text2
6. **Métricas** — separadas por border-top, valores en Inter medium
7. **CTA** — "Ver caso completo →" en color acento

---

## 09 · Sección Process (Doble Diamante)

### Estructura
- Fondo: `var(--ep-surface)` con border top y bottom
- Dos filas de 4 pasos cada una (grid 4 columnas)
- Línea horizontal conectora entre pasos (pseudo-elemento)
- Separador central con badge de texto

### Pasos Diamante 1
| Paso | Ícono Tabler | Descripción |
|------|-------------|-------------|
| Discover | `ti-eye` | Research, entrevistas, métricas |
| Empathize | `ti-chart-dots` | User journeys, pain points, personas |
| Define | `ti-target` | HMW, problem statement, KPIs |
| Ideate | `ti-bulb` | Brainstorming, crazy 8s, sketches |

### Pasos Diamante 2
| Paso | Ícono Tabler | Descripción |
|------|-------------|-------------|
| Prototype | `ti-layout` | Wireframes, flujos, prototipo interactivo |
| Test | `ti-users` | Usability testing, iteración rápida |
| Design | `ti-palette` | UI final, design system, handoff |
| Deliver | `ti-rocket` | Implementación, métricas, impacto |

---

## 10 · Ticker de skills

```css
.ticker-track {
  display: flex;
  gap: 2rem;
  animation: ticker 18s linear infinite;
  white-space: nowrap;
}

@keyframes ticker {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
```

**Skills en el ticker:**
UX Research · UI Design · Usability Testing · Design Systems · Wireframing · Prototyping · Information Architecture · Product Strategy

**Nota:** Duplicar el contenido del ticker para que la animación sea seamless (el elemento tiene el doble de contenido, se anima -50%).

---

## 11 · Navbar

```css
.ep-nav {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--ep-nav-bg);
  backdrop-filter: blur(8px);
  border-bottom: 0.5px solid var(--ep-border);
  height: 56px;
}
```

### Componentes del nav
- **Logo:** `Erismar<span style="color:var(--ep-accent)">.</span>` en Playfair Display 18px bold
- **Links:** Work / Process / About — Inter 13px, color text2, hover text
- **Lang switch:** Pills EN/ES con estado activo en bg surface
- **Theme toggle:** 36×20px, knob 14px, activo en color acento
- **CTA:** "Get in touch" pill oscuro

---

## 12 · Iconografía

- **Librería:** Tabler Icons
- **CDN:** `https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css`
- **Estilo:** SIEMPRE outline. Nunca usar `-filled`
- **Tamaños:** 13px inline · 16px UI · 18px cards · 22px proceso · 24px max decorativo
- **Color:** siempre hereda del padre via `currentColor`

---

## 13 · Animaciones

| Elemento | Tipo | Duración |
|----------|------|----------|
| Status dot (hero) | `pulse` opacity | 2s infinite |
| Ticker skills | `translateX` | 18s linear infinite |
| Card hover | `translateY(-3px)` | 0.2s ease |
| Theme toggle | `translateX` knob | 0.2s ease |
| Botones hover | `opacity` | 0.2s ease |
| Transición dark/light | `background, color` | 0.3s ease |

**Regla:** No usar `box-shadow`, `blur`, o `gradient` en animaciones — producen flicker.

---

## 14 · Layout y responsive

### Grid del portfolio
```css
/* Desktop (default) */
.work-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

/* Mobile */
@media (max-width: 768px) {
  .work-grid {
    grid-template-columns: 1fr;
  }
}
```

### Breakpoints
| Nombre | Valor | Comportamiento |
|--------|-------|----------------|
| mobile | < 768px | 1 columna, padding reducido |
| tablet | 768–1024px | 2 columnas, hero reducido |
| desktop | > 1024px | Layout completo |

### Secciones: padding vertical
- Mobile: `3rem 1.5rem`
- Desktop: `5rem 3rem`

---

## 15 · Estructura de archivos sugerida para Claude Code

```
portfolio-erismar/
├── index.html              ← Landing principal
├── about.html              ← Página sobre Erismar
├── work/
│   ├── case-01.html        ← Caso Savia (featured)
│   ├── case-02.html        ← Caso Berger Levarult
│   ├── case-03.html        ← Caso Savia 2
│   └── case-04.html        ← Coming soon
├── css/
│   ├── tokens.css          ← Variables CSS (este design system)
│   ├── global.css          ← Reset + base styles
│   ├── components.css      ← Botones, badges, cards, inputs
│   └── layout.css          ← Nav, hero, sections, footer
├── js/
│   ├── theme.js            ← Toggle dark/light mode
│   └── lang.js             ← Switch EN/ES
└── assets/
    └── fonts/              ← (opcional, si se sirven localmente)
```

---

## 16 · Textos clave del portfolio

### Hero tagline (EN)
> "I design interfaces that *feel obvious* — until you realize they aren't."

### Hero tagline (ES)
> "Diseño interfaces que se sienten *obvias* — hasta que te das cuenta que no lo son."

### Hero subtítulo (EN)
> "UX/UI Designer with 3 years of experience in SaaS products. I bridge business, users and brand into one seamless experience."

### Hero subtítulo (ES)
> "UX/UI Designer con 3 años de experiencia en productos SaaS. Conecto negocio, usuario y marca en una sola experiencia."

### Contact CTA
> "¿Tienes un proyecto? *Hablemos.*"

### Footer
> "© 2026 Erismar Pimentel. Diseñado con intención."

---

*Este documento es la fuente de verdad del design system. Cualquier decisión visual debe consultarse aquí primero.*
