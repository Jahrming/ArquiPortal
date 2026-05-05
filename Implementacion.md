ArquiPortal — Plan de Implementación
SPA Arquitectura Empresarial y de TI · TechCorp S.A.S. · UDI · Trabajo 2
Construcción de una Single-Page Application de nivel Awwwards SOTD que presenta los entregables del parcial de Arquitectura Empresarial y de TI. El scroll es el motor narrativo; cada sección se desbloquea, transforma y revela como respuesta directa al movimiento del usuario.

Principios de Arquitectura de la Información (AI)
El sitio cumple los 4 principios AI exigidos en el trabajo:

Principio AI	Implementación
Organización	6 secciones jerárquicas en orden lógico académico (loader → hero → artefactos → análisis → conclusiones)
Navegación	Navbar con progress bar + sidebar con dots/pill animada + scroll indicator + Ctrl+K
Etiquetado	Semántica HTML5 (<main>, <section>, <article>, aria-label), labels visibles en cada sección y elemento interactivo
Búsqueda	Modal Lunr.js full-text indexado con todo el contenido de la SPA
Stack Técnico (sin build step)
Capa	Tecnología	Fuente
Estructura	HTML5 semántico	—
Estilos	CSS3 + custom properties	—
Animaciones	GSAP 3.12 + ScrollTrigger	CDN jsDelivr
Smooth scroll	Lenis 1.0.42	CDN jsDelivr
3D hero	Three.js r128	cdnjs
Búsqueda	Lunr.js	CDN
Fuentes	Bebas Neue, Cabinet Grotesk, DM Sans	Google Fonts
Regla de inicialización crítica:

Lenis → gsap.registerPlugin(ScrollTrigger, ScrollToPlugin) → resto de módulos
Arquitectura de Información — Secciones Visibles
index.html
├── [0] #loader         → Splash screen + curtain sweep
├── [1] #inicio         → Hero cinematográfico + stats (RESUMEN GENERAL)
├── [2] #archimate      → Diagrama ArchiMate interactivo SVG inline
├── [3] #mapa-ti        → Mapa de Arquitectura de TI por capas
├── [4] #analisis       → TOGAF ADM + Trazabilidad + Gap Analysis
└── [5] #conclusiones   → Conclusiones + Referencias
IMPORTANT

Cada sección cumple con los 5 puntos del rubro del trabajo: Inicio · Diagrama ArchiMate · Mapa TI · Análisis TOGAF · Conclusiones y Referencias

Propuesta de Cambios por Componente
Archivo principal
[NEW] 
index.html
Un único archivo HTML5 auto-contenido. Toda la CSS va en <style>, todo el JS en <script> al final del <body>. No requiere servidor ni build step — se abre directamente en el browser.

Estructura interna:

<head>
  CDNs: GSAP, ScrollTrigger, Lenis, Three.js, Lunr.js
  Google Fonts: Bebas Neue, Cabinet Grotesk, DM Sans
  <style> → Sistema de diseño completo
</head>
<body>
  #cursor             ← Dot + ring + label
  #loader             ← Splash screen
  #navbar             ← Frosted glass + progress bar
  .sidebar-nav        ← Dots + pill
  #search-modal       ← Circle clip-path morph
  <main>
    #inicio           ← Hero + canvas Three.js
    #archimate        ← Horizontal scroll track
    #mapa-ti          ← Capas clip-path
    #analisis         ← TOGAF ADM timeline
    #conclusiones     ← Flip cards + referencias
  </main>
  <script> → Todo el JS
</body>
Sección 0 — Loader
Logo SVG de "ArquiPortal / UDI" con stroke-dasharray + stroke-dashoffset animado (draw effect)
Contador numérico 00 → 100 en Bebas Neue con innerHTML snap
Barra de progreso 2px en base con scaleX: 0 → 1
Al completar: clipPath: polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%) barre hacia arriba (curtain)
Simultáneamente, #hero-content sube desde y: 80 con fade in
Sección 1 — Hero (#inicio)
Canvas Three.js (solo desktop):

3 000 partículas PointsMaterial color #00FFD1, size 0.015, opacity 0.6
Scroll → particles.rotation.y y camera.position.z (zoom out sutil)
Mouse → inclinación suave gsap.to(rotation, { duration: 2 })
Texto:

splitWords() divide el <h1> en <span class="word"><span class="word-inner">...</span></span>
Reveal: y: 110%, filter: blur(12px), stagger 0.08, delay tras el loader
Subtítulo con data-reveal="up"
PIN:

ScrollTrigger.create({ pin: true, end: '+=100%' })
onUpdate: y: progress * -120, opacity: 1 - progress * 2
Stats counter-up:

data-count="200" → empleados
data-count="80" → % procesos digitalizados
data-count="18" → meses de proyecto
Contenido visible:

TechCorp S.A.S. — Fintech · Bucaramanga · 200 empleados Transformación digital impulsada por TOGAF ADM e ISO 42010

Sección 2 — ArchiMate (#archimate)
Layout horizontal pinneado:

.archimate-track se mueve en X con gsap.to scrubbed
4 slides, cada uno = 100vw
Slide 1 — Introducción ArchiMate:

Descripción del framework, 3 capas coloreadas (cuadros decorativos)
Logo/título "Diagrama ArchiMate — TechCorp S.A.S."
Slide 2 — Capa Negocio (color: #F59E0B):

SVG inline con nodos: Gerente Financiero, Cliente Digital, Auditor Interno
Procesos: Gestión de Créditos, Atención Omnicanal, Cumplimiento Regulatorio
Servicios: Aprobación de Préstamos, Soporte 24/7
Líneas de conexión con stroke-dashoffset animado
Slide 3 — Capa Aplicación (color: #4D7CFF):

Componentes: CRM Salesforce, ERP SAP S/4HANA, Core Bancario Temenos
Servicios: API REST de Pagos, Portal Web, App Móvil
Slide 4 — Capa Tecnología (color: #00FFD1):

Nodos: Nginx, PostgreSQL Cluster, Redis Cache
Red: LAN Corporativa, DMZ, AWS VPC
Artefactos: Docker Images, Terraform IaC, Backups S3
Interactividad click:

Click en elemento → scale: 1.12 + glow opacity: 1 + resto opacity: 0.3
Panel lateral desliza con clipPath: inset(0 100% 0 0) → inset(0 0% 0 0)
Panel muestra: nombre, tipo ArchiMate, descripción, relaciones
Nota de etiquetado: cada nodo SVG lleva aria-label + data-cursor="diagram"

Sección 3 — Mapa TI (#mapa-ti)
5 capas (de arriba a abajo):

Presentación — React PWA, Portal Web, App Móvil
Aplicación — CRM, ERP SAP, Core Bancario
Datos — PostgreSQL, Redis, S3 Backups
Infraestructura — Nginx, AWS EC2, Kubernetes
Seguridad — Zero Trust, WAF, OAuth2
Animación scrubbed (ScrollTrigger pin):

Cada capa: clipPath: polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%) → polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)
Chips de componentes: scale: 0 → 1, stagger 0.05, ease: back.out(1.7)
Número de capa gigante en fondo con parallax más lento
Paquetes de datos (motionPath):

SVG <path> invisible conectando las capas
.data-packet viaja por el path con repeat: -1, stagger: 0.4
Solo en desktop
Sección 4 — TOGAF ADM (#analisis)
NOTE

Esta es la pieza estrella del sitio — pin + scrub + snap cinematográfico

Path SVG circular/espiral:

stroke-dasharray = pathLength, stroke-dashoffset: pathLength → 0 (scrubbed)
9 nodos distribuidos en el path
Fases con contenido:

#	Fase	TechCorp
0	Preliminar	Framework ISO 42010, sponsors, alineación
A	Visión	Digitalizar 80% de procesos en 18 meses
B	Negocio	BPM: créditos, pagos, atención al cliente
C	Sistemas de Información	CRM + ERP + Core Bancario via ESB
D	Tecnología	Cloud AWS, Zero Trust, Kubernetes
E	Oportunidades	RPA, microservicios, IA crediticia
F	Migración	Piloto Q1 → Escalado Q2-Q3 → Optimización Q4
G	Gobernanza	Architecture Board, SLAs 99.9%
H	Gestión del Cambio	Monitoreo Datadog, retrospectivas mensuales
Snap: snapTo: 1/(9-1), duration: { min: 0.3, max: 0.8 }, ease: power3.inOut

Panel lateral por fase:

Entra con clipPath: inset(0 100% 0 0) → inset(0 0% 0 0)
Sale con opacity: 0, x: -40
Contiene: nombre fase, objetivo, entregables clave, estado
Número gigante de fondo: innerHTML: 1 → 9 sincronizado con scrub

Matriz de Trazabilidad (después del timeline):

Grid 7×5 con fases vs. sistemas/reqs
Reveal: stagger: { amount: 1.5, grid: [7,5], from: 'start' }
Celdas marcadas con ✓ o ✗ con colores de acento
Gap Analysis Kanban:

3 columnas: Actual, Objetivo, Brecha
Cards caen con ease: bounce.out, rotation: random(-3, 3)
Sección 5 — Conclusiones (#conclusiones)
6 Conclusion cards:

ArchiMate permite visibilidad end-to-end de la arquitectura
TOGAF ADM provee un framework estructurado de transformación
La integración CRM+ERP+Core via ESB reduce silos de datos
Zero Trust + Kubernetes garantizan escalabilidad y seguridad
El RPA libera 40% del tiempo operativo en procesos repetitivos
La arquitectura propuesta proyecta ROI positivo en 24 meses
Animación flip: rotateX: 90° → 0°, transformOrigin: top center, stagger

Texto decorativo fondo: letra gigante "CONCLUSIONES" con y: 0 → -200 scrubbed, opacity: 0.04

Referencias (typewriter):

The Open Group. (2018). TOGAF® Standard, Version 9.2
The Open Group. (2019). ArchiMate® 3.1 Specification
ISO/IEC/IEEE 42010:2011. Systems and Software Engineering — Architecture Description
Ross, R. et al. (2006). Enterprise Architecture as Strategy. HBS Press
Lankhorst, M. (2017). Enterprise Architecture at Work. Springer
Gradient sweep final: radial-gradient(ellipse 100% 50% at 50% 100%, rgba(0,255,209,0.15) 0%, transparent 70%) scrubbed

Componentes Globales
Navbar:

position: fixed, z-index: 1000
Logo UDI + nombre proyecto + links de navegación + botón búsqueda
.nav-progress-bar — scaleX: 0 → 1 scrubbed con scroll total de página
.scrolled class: backdrop-filter: blur(20px), background: rgba(5,5,7,0.75), border-bottom: 1px solid rgba(255,255,255,0.06)
Cursor personalizado:

#cursor: position: fixed, z-index: 9999, mix-blend-mode: difference
.cursor-dot: 6px, color accent, posición exacta
.cursor-ring: 40px, border accent, lag lerp 0.12
4 estados: default | hover | explore | diagram
Sidebar navigation:

6 dots verticales (uno por sección)
.sidebar-active-pill se mueve con gsap.to({ y: dot.offsetTop })
Tooltip al hover con nombre de sección
Modal búsqueda (Ctrl+K):

Abre: clipPath: circle(0% at 95% 3%) → circle(150% at 95% 3%)
Input con Lunr.js indexado con todo el texto de la SPA
Resultados con highlight del término buscado
Cierra: inverso + tecla Escape
Magnetic buttons:

mousemove: x = (eX - cx) * 0.35, y = (eY - cy) * 0.35
mouseleave: elastic.out(1, 0.4) back to 0,0
Grain overlay:

body::after con SVG fractalNoise base64, opacity: 0.035, z-index: 9998
animation: grain 0.5s steps(2) infinite (translate random)
Reveal universal [data-reveal]:

up: opacity: 0, y: 60
fade: opacity: 0
left: opacity: 0, x: -60
scale: opacity: 0, scale: 0.85
Sistema de Diseño
css
:root {
  --bg-void:       #050507;
  --bg-deep:       #0A0B12;
  --bg-surface:    #12141F;
  --bg-elevated:   #1C1F2E;
  --text-primary:  #EEEEF0;
  --text-secondary:#7B7F96;
  --accent:        #00FFD1;
  --accent-warm:   #FF6B35;
  --accent-cold:   #4D7CFF;
  --font-display:  'Bebas Neue', sans-serif;
  --font-heading:  'Cabinet Grotesk', sans-serif;
  --font-body:     'DM Sans', sans-serif;
}
Escala tipográfica fluida:

.text-display: clamp(5rem, 14vw, 13rem) — Bebas Neue
.text-h1: clamp(2.5rem, 5vw, 5rem) — Cabinet Grotesk
.text-h2: clamp(1.5rem, 2.5vw, 2.25rem) — Cabinet Grotesk
.text-body: clamp(1rem, 1.2vw, 1.125rem) — DM Sans
Reglas de Performance y Accesibilidad
Regla	Implementación
GPU compositing	SOLO transform y opacity en GSAP — nunca width, height, top, left
Mobile	matchMedia('(max-width:767px)') → desactivar Three.js + scroll horizontal
Reduced motion	gsap.globalTimeline.timeScale(0) + ScrollTrigger.getAll().forEach(st => st.kill())
Resize	window.addEventListener('resize', () => ScrollTrigger.refresh())
Orden de init	Lenis → gsap.registerPlugin(ScrollTrigger) → módulos
ArchiMate	SVG inline interactivo — NO imagen estática
Orden de Inicialización JS
javascript
// 1. Lenis (smooth scroll)
const lenis = new Lenis({ duration: 1.4, ... });
gsap.ticker.add(time => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
// 2. GSAP plugins
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
// 3. Conectar Lenis con ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);
// 4. Cursor personalizado
cursor.init();
// 5. Loader timeline
initLoader();
// 6. Hero (Three.js + split text + pin)
initHero();
// 7. Secciones
initArchimate();
initMapaTI();
initTOGAF();
initConclusiones();
// 8. Componentes globales
initNavbar();
initSidebar();
initSearch();
initMagneticButtons();
initRevealUniversal();
Plan de verificación
Funcional
 index.html abre sin errores en Chrome DevTools console
 Lenis smooth scroll activo antes del primer ScrollTrigger
 Loader completa y barre hacia arriba → revela el hero
 Three.js canvas visible en desktop, oculto en mobile
 Scroll horizontal ArchiMate funciona con scrub
 Click en nodo ArchiMate: highlight + panel lateral
 Clip-path layers del Mapa TI se revelan al scrollear
 TOGAF: path SVG se dibuja + snap entre fases + número sincronizado
 Flip cards conclusiones
 Ctrl+K abre modal búsqueda con Lunr.js
 Navbar frosted glass al scrollear
 Sidebar pill se mueve entre secciones
 prefers-reduced-motion desactiva animaciones
Performance (Chrome DevTools)
 Sin Layout Shifts (CLS = 0)
 Sin janks en timeline de rendering
 FPS estable en 60fps durante scroll
Accesibilidad
 Todos los elementos interactivos tienen aria-label
 Contraste de texto ≥ 4.5:1
 Tab navigation funcional en navbar y modal