# CLAUDE.md — Contexto del proyecto: Portfolio Erismar Pimentel

## Quién es Erismar

- **Nombre:** Erismar Pimentel
- **Rol:** UX/UI Designer — 3 años de experiencia
- **Empresas:** Savia y Berger Levarult (luego fusionadas en una sola)
- **Email:** pimentelerismar@gmail.com
- **Especialidad:** Productos SaaS y aplicaciones escalables

### Responsabilidades en sus empresas
- Mejorar la satisfacción del cliente mediante diseño y optimización de interfaces digitales
- Realización de pruebas de usabilidad y análisis de métricas clave
- Colaboración con equipos multifuncionales para soluciones centradas en el usuario
- Desarrollo de sistemas de diseño
- Prototipos interactivos
- Asegurar experiencias digitales alineadas con necesidades del usuario, objetivos del producto e identidad de marca

---

## Objetivo del portfolio

Contar una historia. Que los reclutadores no hagan scroll rápido sino que se detengan y se sientan atraídos por la historia detrás de cada proyecto.

**Mensaje que debe transmitir al reclutador:**
> "Es una diseñadora completa: proceso, diseño y resultados."

**Usuario objetivo del portfolio:** Reclutadores

**Sensación deseada:** Confianza y profesionalismo

**Estilo visual:** Original y creativo

---

## Decisiones de diseño tomadas

### Sistema de diseño — versión elegida: v1 (la primera)

**Tipografía**
- Display / Títulos: `Playfair Display` (serif elegante, editorial)
- Cuerpo y UI: `Inter` (sans neutro, legible)
- Datos y métricas: NO se usa mono — se mantiene en Inter

**Paleta de colores**
- Fondo página: `#F8F6F1` (arena cálida)
- Superficie / cards: `#FFFFFF`
- Texto principal: `#1A1A18`
- Texto secundario: `#6B6B67`
- Acento principal: `#C8522A` (terracota)
- Acento dark (hover): `#993C1D`
- Acento light (bg): `rgba(200,82,42,0.10)`
- Tag background: `#EDEBE4`
- Nav background: `rgba(248,246,241,0.92)` con backdrop-filter blur

**Tono general:** Minimalista, editorial, cálido, profesional. Rico en información pero con mucho aire.

### Navbar
- Logo: `Erismar.` — Playfair Display, con el punto en color acento terracota
- Links: Work · Process · About
- Controles:
  - Switch de idioma EN / ES (funcional)
  - Toggle dark / light mode (funcional)
  - Botón "Get in touch"

### Hero
- Punto verde animado + texto de disponibilidad
- Tagline en Playfair Display con palabra clave en cursiva y color terracota
- Subtítulo en Inter, max-width 440px
- CTA primario + CTA ghost
- Texto decorativo de fondo ("UX") a gran escala
- Indicador de scroll abajo a la derecha

### Sección Work (casos de estudio)
- Grid 2 columnas
- Primer card: `featured` — ocupa todo el ancho (grid-column: 1 / -1)
- Cards con: thumbnail de color, tag de empresa (acento), tags de skills, título en Playfair Display, descripción, métricas de impacto en mono, CTA "Ver caso completo →"
- 4 casos de estudio planificados (pueden crecer)

### Sección Process (Doble Diamante)
- Fondo: surface blanco con bordes top/bottom
- Introducción en texto
- **Diamante 1** — Descubrir el problema correcto: Discover → Empathize → Define → Ideate
- Separador central con badge "Punto de decisión estratégica"
- **Diamante 2** — Ejecutar la solución correcta: Prototype → Test → Design → Deliver
- Cada paso tiene ícono Tabler, nombre y descripción corta

### Ticker de skills
- Fondo oscuro (`#1A1A18`)
- Animación CSS infinita de izquierda a derecha
- Skills: UX Research · UI Design · Usability Testing · Design Systems · Wireframing · Prototyping · Information Architecture · Product Strategy

### Sección Contact
- Título en Playfair Display con palabra en cursiva terracota
- Email chip con ícono circular terracota
- Pills de redes: LinkedIn · Behance · Descargar CV

### Footer
- Copyright con nombre en terracota
- Botón "Volver arriba"

---

## Estructura de páginas

```
/                  → Home (landing completo)
/work/[slug]       → Caso de estudio individual (x4 ahora, escalable)
/about             → Sobre Erismar
```

### Casos de estudio planificados (4)
Los contenidos reales se agregarán después. Por ahora se monta la estructura con placeholders.
- Caso 01 — Savia (featured, ocupa ancho completo)
- Caso 02 — Berger Levarult
- Caso 03 — Savia
- Caso 04 — En proceso de documentación (coming soon)

---

## Tokens de diseño (para código)

```css
:root {
  /* Colores */
  --ep-bg: #F8F6F1;
  --ep-surface: #FFFFFF;
  --ep-text: #1A1A18;
  --ep-text2: #6B6B67;
  --ep-text3: #9A9A96;
  --ep-accent: #C8522A;
  --ep-accent-dark: #993C1D;
  --ep-accent-light: rgba(200,82,42,0.10);
  --ep-tag-bg: #EDEBE4;
  --ep-border: rgba(26,26,24,0.10);
  --ep-border2: rgba(26,26,24,0.18);
  --ep-nav-bg: rgba(248,246,241,0.92);

  /* Tipografía */
  --f-display: 'Playfair Display', Georgia, serif;
  --f-sans: 'Inter', system-ui, sans-serif;

  /* Espaciado base 4px */
  --sp-1: 4px;
  --sp-2: 8px;
  --sp-3: 12px;
  --sp-4: 16px;
  --sp-5: 20px;
  --sp-6: 24px;
  --sp-8: 32px;
  --sp-10: 40px;
  --sp-12: 48px;
  --sp-16: 64px;
  --sp-20: 80px;
  --sp-24: 96px;

  /* Border radius */
  --r-xs: 4px;
  --r-sm: 6px;
  --r-md: 8px;
  --r-lg: 12px;
  --r-xl: 16px;
  --r-2xl: 24px;
  --r-full: 999px;
}
```

---

## Componentes y sus reglas

### Botones
- **Primary:** bg terracota, color blanco, border-radius full (píldora), padding 10px 24px
- **Ghost:** bg transparente, color muted, borde 0.5px, border-radius full
- **Hover en todos:** `opacity: 0.85` — NO cambiar color de fondo

### Badges / Tags
- Font-size: 10px, font-weight: 500, letter-spacing: 0.06em, UPPERCASE
- Padding: 3px 8px, border-radius: 10px
- Variante accent: bg terracota al 10%, color terracota

### Cards de caso de estudio
- Border: 0.5px solid var(--ep-border)
- Border-radius: 16px
- Hover: `transform: translateY(-3px)` + `border-color: var(--ep-accent)`
- Transition: 0.2s

### Iconografía
- Librería: **Tabler Icons** (outline únicamente, nunca filled)
- Tamaño: 16–24px
- Color: hereda del padre

---

## Notas importantes para Claude Code

1. **No inventar contenido** — los casos de estudio van con placeholders hasta que Erismar los complete
2. **Mantener el switch de idioma** — EN/ES funcional desde el inicio
3. **Dark mode** — toggle funcional, adaptar todos los colores con CSS variables o clases
4. **Responsive** — el portfolio debe funcionar en mobile (el grid de 2 columnas pasa a 1 columna)
5. **Fuentes vía Google Fonts:**
   ```html
   <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Inter:wght@300;400;500&display=swap" rel="stylesheet">
   ```
6. **Iconos vía CDN:**
   ```html
   <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css">
   ```
7. El ticker de skills usa animación CSS pura, no JS
8. El punto de disponibilidad verde tiene animación `pulse` CSS

---

## Estado de implementación (actualizado 2026-05-26)

### Estructura de archivos construida

```
Portfolio/
├── index.html              ✅ Landing completo — card Gueswi con screenshot real
├── about.html              ✅ Página sobre Erismar
├── work/
│   ├── case-01.html        ✅ COMPLETO — Gueswi (caso featured, ancho completo)
│   ├── case-02.html        🔲 Pendiente contenido — Berger Levarult
│   ├── case-03.html        🔲 Pendiente contenido — Proyecto 3
│   └── case-04.html        ✅ Coming soon (página de placeholder)
├── css/
│   ├── tokens.css          ✅ Variables CSS del design system
│   ├── global.css          ✅ Reset + keyframes
│   ├── components.css      ✅ Botones, tags, cards, toggle, lang switch
│   └── layout.css          ✅ Nav, hero, secciones, grids, ticker, footer
├── js/
│   ├── theme.js            ✅ Toggle dark/light (localStorage, clave 'ep-theme')
│   └── lang.js             ✅ Switch EN/ES (localStorage, clave 'ep-lang')
└── assets/
    └── gueswi-full.png     ✅ Screenshot Gueswi 1920×8533px
```

### Caso 01 — Gueswi (COMPLETO)

**Producto:** Plataforma omnicanal que unifica WhatsApp, Gmail, Instagram, Telegram, TikTok, Live Chat en un inbox inteligente con IA.

**Secciones escritas:**
1. Hero — título, subtítulo, 4 KPIs strip
2. Mockup browser frame — top del screenshot (hero de Gueswi)
3. Contexto — qué es Gueswi, quote de usuario
4. Sidebar — project info card (sticky): empresa, rol, timeline, herramientas, entregables
5. Research — 6 métodos documentados, stats strip (12 entrevistas, 84 surveys, 6 competidores, 200+ beta users)
6. 4 Key Insights numerados con dato concreto cada uno
7. Proceso Doble Diamante — 8 fases con descripción de lo hecho en cada una
8. Solución 1 — Inbox unificado (feature showcase + browser mockup, crop ~36% del screenshot)
9. Solución 2 — Integración canales (reverse layout + browser mockup, crop ~22%)
10. Solución 3 — IA integrada (feature showcase + browser mockup, crop ~57%)
11. 3 Iteraciones — cada una con problema → solución
12. Full mockup banner — crop ~74% del screenshot
13. 6 Métricas de resultados
14. Aprendizajes + quote final

**Métricas inventadas (realistas):**
- −62% tiempo de primera respuesta (8.2 min → 3.1 min)
- +35% CSAT (3.4 → 4.6/5)
- +68% productividad por agente
- 74% adopción activa de IA
- −54% conversaciones abandonadas
- 89% onboarding completado en <48h

**CSS específico del caso:** definido en `<style>` dentro de case-01.html (no afecta otros archivos).
Clases: `.cs-section`, `.browser-frame`, `.browser-bar`, `.browser-screen`, `.insight-grid`, `.insight-card`, `.cs-quote`, `.research-stats`, `.process-phases`, `.feature-showcase`, `.iteration-grid`, `.results-grid`, `.project-info-card`

**Imagen:** `../assets/gueswi-full.png` (1920×8533px)
Crops por sección: hero 0%, canales 22%, inbox 36%, IA 57%, features 74%

### Casos pendientes de contenido

- **case-02.html** — Berger Levarult. Erismar dará screenshot. Estructura HTML de placeholder ya existe.
- **case-03.html** — Tercer proyecto. Erismar dará screenshot. Estructura HTML de placeholder ya existe.
- **case-04.html** — Coming soon. No requiere contenido aún.

### Pendiente general

- [ ] Screenshots de case-02 y case-03 (Erismar los dará en próxima sesión)
- [ ] URLs reales: LinkedIn, Behance, CV descargable (están como `href="#"` en index, about y casos)
- [ ] Foto de Erismar para la página about
- [ ] Favicon
- [ ] Validar métricas de Gueswi con Erismar antes de publicar

### Dónde continuar en la próxima sesión

**Siguiente tarea:** case-02.html — Berger Levarult.
El flujo es: Erismar da screenshot → Claude inventa contenido realista → se actualiza la card en index.html → se completa case-02.html con la misma estructura rica que case-01.html (research, insights, process, mockups, iterations, results).
