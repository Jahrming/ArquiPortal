# ArquiPortal - Entrega Tecnica

## Resumen

Este proyecto implementa una SPA academica para la materia de Arquitectura Empresarial y de TI de la UDI. La aplicacion cuenta la historia de transformacion digital de `TechCorp S.A.S.` con cinco bloques funcionales:

- Inicio
- Diagrama ArchiMate
- Mapa de Arquitectura de TI
- Analisis TOGAF ADM
- Conclusiones y referencias

Adicionalmente se incluyen:

- Un logo generico para `UDI` en `assets/logo-udi-generico.svg`
- Un PDF listo para abrir en `docs/ArquiPortal-Entrega.pdf`
- Un script de validacion basica del proyecto en `scripts/validate_project.js`

## Estructura

```text
ArquiPortal/
|-- assets/
|   `-- logo-udi-generico.svg
|-- docs/
|   |-- ArquiPortal-Entrega.pdf
|   `-- ENTREGA.md
|-- scripts/
|   `-- validate_project.js
|-- index.html
|-- Implementacion.md
`-- README.md
```

## Decisiones de implementacion

### 1. SPA sin build step

La implementacion final vive en `index.html` y contiene:

- HTML semantico
- CSS inline con variables de diseno
- JavaScript inline para interacciones

Esto permite abrir el proyecto directamente en un navegador o servirlo con un servidor HTTP minimo.

### 2. Adaptacion pragmatica del plan

`Implementacion.md` proponia GSAP, Lenis, Three.js y Lunr.js por CDN. En este repositorio los artefactos se desarrollaron con JavaScript nativo para evitar dependencia obligatoria de terceros y para que la entrega quede mas robusta al abrir en local.

Se mantuvieron los comportamientos clave:

- Loader con contador y barra de progreso
- Hero con canvas animado
- Navegacion fija con barra de progreso
- Sidebar por secciones
- Busqueda con atajo `Ctrl+K`
- Diagrama ArchiMate inline e interactivo
- Mapa TI por capas con revelado progresivo
- Timeline TOGAF ADM sincronizado al scroll
- Conclusiones con entrada tipo flip

### 3. Logo UDI

No se uso un logo institucional oficial. Se creo un logo **generico** para respetar tu instruccion y evitar representar una identidad institucional exacta sin lineamientos oficiales.

### 4. PDF

Se dejo un PDF real dentro del proyecto:

- `docs/ArquiPortal-Entrega.pdf`

La SPA tambien lo expone desde el navbar y desde la seccion final.

## Mapeo contra el trabajo

### Inicio

- Presenta el caso `TechCorp S.A.S.`
- Resume metas del proyecto
- Muestra indicadores y principios de arquitectura de la informacion

### Diagrama ArchiMate

- Se implemento con `SVG inline`
- Tiene nodos navegables por click y teclado
- Despliega detalle contextual por elemento

### Mapa TI

- Expone cinco capas:
  - Presentacion
  - Aplicacion
  - Datos
  - Infraestructura
  - Seguridad

### Analisis TOGAF ADM

- Incluye nueve fases
- Sincroniza la fase activa con el scroll
- Muestra objetivo, entregables y estado por fase
- Incluye matriz de trazabilidad
- Incluye gap analysis

### Conclusiones y referencias

- Seis conclusiones ejecutivas
- Lista de referencias bibliograficas
- Accesos a documentacion y PDF

## Accesibilidad

Se incorporaron medidas basicas:

- `lang="es"`
- `aria-label` y `role` en elementos interactivos
- Navegacion por teclado en nodos del diagrama y fases TOGAF
- Soporte para `prefers-reduced-motion`
- Estructura semantica con `header`, `main`, `section`, `article`, `aside`

## Pruebas realizadas

### Validacion automatizada disponible

Ejecuta:

```bash
node scripts/validate_project.js
```

La validacion comprueba:

- Existencia de secciones principales
- Presencia de contenido clave esperado
- Sintaxis del script inline en `index.html`
- Existencia del logo, la documentacion y el PDF
- Firma inicial del PDF

### Smoke test de servidor local

Puedes servir el proyecto con cualquiera de estas opciones:

```bash
python -m http.server 8000
```

o

```bash
py -m http.server 8000
```

Luego abre:

```text
http://localhost:8000
```

## Como correr el proyecto en local

### Opcion 1. Abrir directo

Abre `index.html` en el navegador.

### Opcion 2. Servir por HTTP

Desde la raiz del proyecto:

```bash
python -m http.server 8000
```

Despues abre:

```text
http://localhost:8000
```

Esta opcion es mejor si quieres probar anclas, rutas relativas y el PDF con comportamiento de servidor real.

## Recomendaciones de entrega

- Presenta la SPA desde navegador moderno de escritorio.
- Usa el boton `PDF` del navbar si necesitas mostrar el documento adjunto.
- Si el profesor revisa sin internet, la SPA sigue funcionando; lo unico no garantizado son las fuentes remotas de Google Fonts, que tienen fallback local.

## Limitaciones conocidas

- No se uso GSAP ni Three.js reales; el comportamiento visual equivalente se resolvio con APIs nativas.
- La busqueda es local y basada en coincidencia simple, no en indice Lunr real.
- La prueba automatica es estructural y de sintaxis; no sustituye una inspeccion visual manual en navegador.

## Cierre

El proyecto queda listo para revision academica: SPA funcional, logo generico UDI, PDF incluido y documentacion tecnica para correrlo en local.
