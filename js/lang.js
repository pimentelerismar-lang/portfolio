/* EN / ES language switch */

(function () {
  var STORAGE_KEY = 'ep-lang';

  var translations = {
    en: {
      /* Nav */
      'nav-work': 'Work',
      'nav-process': 'Process',
      'nav-about': 'About',
      'nav-cta': 'Get in touch',

      /* Hero */
      'hero-status': 'Available for new projects',
      'hero-tagline': 'I design interfaces that <em>feel obvious</em> — until you realize they aren\'t.',
      'hero-subtitle': 'UX/UI Designer with 3 years of experience in SaaS products. I bridge business, users and brand into one seamless experience.',
      'hero-cta1': 'View my work',
      'hero-cta2': 'Download CV',

      /* Work section */
      'work-label': 'Selected Work',
      'work-title': 'Projects that <em>make an impact</em>',
      'work-desc': 'Four case studies that show my end-to-end process — from research to delivery.',
      'case-cta': 'View case study →',
      'coming-label': 'In progress',
      'coming-title': 'Case study coming soon',

      /* Process section */
      'process-label': 'My Process',
      'process-title': 'How I <em>design</em>',
      'process-intro': 'I follow the Double Diamond framework — diverging to discover the right problem, then converging to deliver the right solution. Every project moves through these eight stages.',
      'diamond1-label': 'Diamond 1 — Discover the right problem',
      'diamond2-label': 'Diamond 2 — Deliver the right solution',
      'decision-badge': 'Strategic decision point',
      'step-discover': 'Discover',
      'step-discover-desc': 'Research, interviews, analytics',
      'step-empathize': 'Empathize',
      'step-empathize-desc': 'User journeys, pain points, personas',
      'step-define': 'Define',
      'step-define-desc': 'HMW, problem statement, KPIs',
      'step-ideate': 'Ideate',
      'step-ideate-desc': 'Brainstorming, crazy 8s, sketches',
      'step-prototype': 'Prototype',
      'step-prototype-desc': 'Wireframes, flows, interactive prototype',
      'step-test': 'Test',
      'step-test-desc': 'Usability testing, rapid iteration',
      'step-design': 'Design',
      'step-design-desc': 'Final UI, design system, handoff',
      'step-deliver': 'Deliver',
      'step-deliver-desc': 'Launch, metrics, impact',

      /* Contact section */
      'contact-label': 'Contact',
      'contact-title': 'Got a project? <em>Let\'s talk.</em>',
      'contact-linkedin': 'LinkedIn',
      'contact-behance': 'Behance',
      'contact-cv': 'Download CV',

      /* Footer */
      'footer-copy': '© 2026 <span class="accent">Erismar Pimentel</span>. Designed with intention.',
      'footer-top': 'Back to top',

      /* About page */
      'about-label': 'About me',
      'about-title': 'Designer who <em>thinks in systems</em>',
      'about-bio-1': 'I\'m Erismar Pimentel, a UX/UI Designer with 3 years of experience building digital products for SaaS companies. I\'ve worked at Savia and Berger Levarult — two companies that later merged — where I led design initiatives that improved usability, consistency and user satisfaction.',
      'about-bio-2': 'My work spans the full design lifecycle: from generative research and usability testing to design systems and final handoff. I care deeply about the why behind every decision, and I believe great design is invisible — it just feels right.',
      'about-bio-3': 'I\'m currently open to new opportunities. If you\'re building a product that needs thoughtful, user-centred design, let\'s talk.',
      'about-role-label': 'Role',
      'about-role-value': 'UX/UI Designer',
      'about-exp-label': 'Experience',
      'about-exp-value': '3 years',
      'about-co-label': 'Companies',
      'about-co-value': 'Savia · Berger Levarult',
      'about-spec-label': 'Speciality',
      'about-spec-value': 'SaaS products & scalable applications',
      'about-skills-label': 'Skills',

      /* Case study placeholder */
      'case-placeholder': 'Content coming soon — Erismar is documenting this project.',
    },

    es: {
      /* Nav */
      'nav-work': 'Work',
      'nav-process': 'Proceso',
      'nav-about': 'Sobre mí',
      'nav-cta': 'Contáctame',

      /* Hero */
      'hero-status': 'Disponible para nuevos proyectos',
      'hero-tagline': 'Diseño interfaces que se sienten <em>obvias</em> — hasta que te das cuenta que no lo son.',
      'hero-subtitle': 'UX/UI Designer con 3 años de experiencia en productos SaaS. Conecto negocio, usuario y marca en una sola experiencia.',
      'hero-cta1': 'Ver mi trabajo',
      'hero-cta2': 'Descargar CV',

      /* Work section */
      'work-label': 'Trabajo Seleccionado',
      'work-title': 'Proyectos que <em>generan impacto</em>',
      'work-desc': 'Cuatro casos de estudio que muestran mi proceso de principio a fin — desde la investigación hasta la entrega.',
      'case-cta': 'Ver caso completo →',
      'coming-label': 'En proceso',
      'coming-title': 'Caso de estudio próximamente',

      /* Process section */
      'process-label': 'Mi Proceso',
      'process-title': 'Cómo <em>diseño</em>',
      'process-intro': 'Sigo el marco del Doble Diamante — divergiendo para descubrir el problema correcto, luego convergiendo para entregar la solución correcta. Cada proyecto pasa por estas ocho etapas.',
      'diamond1-label': 'Diamante 1 — Descubrir el problema correcto',
      'diamond2-label': 'Diamante 2 — Ejecutar la solución correcta',
      'decision-badge': 'Punto de decisión estratégica',
      'step-discover': 'Descubrir',
      'step-discover-desc': 'Research, entrevistas, métricas',
      'step-empathize': 'Empatizar',
      'step-empathize-desc': 'User journeys, pain points, personas',
      'step-define': 'Definir',
      'step-define-desc': 'HMW, problem statement, KPIs',
      'step-ideate': 'Idear',
      'step-ideate-desc': 'Brainstorming, crazy 8s, sketches',
      'step-prototype': 'Prototipar',
      'step-prototype-desc': 'Wireframes, flujos, prototipo interactivo',
      'step-test': 'Testear',
      'step-test-desc': 'Pruebas de usabilidad, iteración rápida',
      'step-design': 'Diseñar',
      'step-design-desc': 'UI final, design system, handoff',
      'step-deliver': 'Entregar',
      'step-deliver-desc': 'Implementación, métricas, impacto',

      /* Contact section */
      'contact-label': 'Contacto',
      'contact-title': '¿Tienes un proyecto? <em>Hablemos.</em>',
      'contact-linkedin': 'LinkedIn',
      'contact-behance': 'Behance',
      'contact-cv': 'Descargar CV',

      /* Footer */
      'footer-copy': '© 2026 <span class="accent">Erismar Pimentel</span>. Diseñado con intención.',
      'footer-top': 'Volver arriba',

      /* About page */
      'about-label': 'Sobre mí',
      'about-title': 'Diseñadora que <em>piensa en sistemas</em>',
      'about-bio-1': 'Soy Erismar Pimentel, UX/UI Designer con 3 años de experiencia construyendo productos digitales para empresas SaaS. Trabajé en Savia y Berger Levarult — dos empresas que luego se fusionaron — donde lideré iniciativas de diseño que mejoraron la usabilidad, consistencia y satisfacción del usuario.',
      'about-bio-2': 'Mi trabajo abarca el ciclo completo de diseño: desde investigación generativa y pruebas de usabilidad hasta sistemas de diseño y handoff final. Me importa profundamente el porqué detrás de cada decisión, y creo que el gran diseño es invisible — simplemente se siente bien.',
      'about-bio-3': 'Actualmente estoy disponible para nuevas oportunidades. Si estás construyendo un producto que necesita diseño centrado en el usuario, hablemos.',
      'about-role-label': 'Rol',
      'about-role-value': 'UX/UI Designer',
      'about-exp-label': 'Experiencia',
      'about-exp-value': '3 años',
      'about-co-label': 'Empresas',
      'about-co-value': 'Savia · Berger Levarult',
      'about-spec-label': 'Especialidad',
      'about-spec-value': 'Productos SaaS y aplicaciones escalables',
      'about-skills-label': 'Skills',

      /* Case study placeholder */
      'case-placeholder': 'Contenido próximamente — Erismar está documentando este proyecto.',
    }
  };

  function currentLang() {
    return localStorage.getItem(STORAGE_KEY) || 'en';
  }

  function applyLang(lang) {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;

    /* Update all i18n elements */
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var dict = translations[lang];
      if (dict && dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    /* Update button states */
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var lang = currentLang();
    applyLang(lang);

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLang(btn.getAttribute('data-lang'));
      });
    });
  });
})();
