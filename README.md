# ArquiPortal

ArquiPortal es una SPA academica construida para la **UDI - Universidad de Investigacion y Desarrollo**. Presenta de forma visual e interactiva los entregables de Arquitectura Empresarial y de TI para el caso **TechCorp S.A.S.**, integrando:

- Inicio ejecutivo del caso
- Diagrama ArchiMate interactivo
- Mapa de Arquitectura de TI por capas
- Analisis TOGAF ADM
- Conclusiones y referencias
- PDF de apoyo incluido en el proyecto

## Vista general

El proyecto fue construido con una meta clara: **poder ejecutarse incluso en una PC limpia, sin instalar paquetes del proyecto, sin `npm install` y sin build step**.

Tecnologias usadas:

- `HTML5`
- `CSS3`
- `JavaScript` nativo
- `SVG` inline
- `Canvas API`

## Estructura del proyecto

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

## Ejecucion rapida

### Opcion 1. Sin instalar nada

Si el PC no tiene paquetes, dependencias ni herramientas de desarrollo, esta es la forma mas simple:

1. Clona o descarga este repositorio.
2. Entra a la carpeta del proyecto.
3. Busca el archivo `index.html`.
4. Haz doble clic sobre `index.html`.
5. El proyecto se abrira en tu navegador predeterminado.

Con esa opcion ya puedes:

- navegar la SPA
- revisar las secciones
- abrir el PDF
- mostrar el trabajo sin instalar nada del proyecto

## Paso a paso desde cero en una PC limpia

### Escenario A. Ya tienes el proyecto clonado o descargado

1. Abre la carpeta `ArquiPortal`.
2. Abre `index.html`.
3. Espera a que cargue el loader inicial.
4. Recorre las secciones con scroll.
5. Si quieres ver el documento adicional, abre `docs/ArquiPortal-Entrega.pdf`.
6. Si quieres leer la explicacion tecnica, abre `docs/ENTREGA.md`.

### Escenario B. Quieres clonar el proyecto con Git

Si el PC no tiene Git instalado, primero debes instalar Git. Luego:

```bash
git clone <URL_DEL_REPOSITORIO>
cd ArquiPortal
```

Despues:

1. Abre `index.html` directamente.
2. O usa la opcion con servidor local si quieres una ejecucion mas cercana a un entorno web.

## Opcion recomendada con servidor local

Aunque **no es obligatorio**, servir el proyecto por HTTP es mejor para pruebas locales.

### Si el PC tiene Python instalado

1. Abre una terminal dentro de la carpeta `ArquiPortal`.
2. Ejecuta:

```bash
python -m http.server 8000
```

3. Abre en el navegador:

```text
http://localhost:8000
```

### Si en Windows `python` no funciona pero `py` si

```bash
py -m http.server 8000
```

Luego abre:

```text
http://localhost:8000
```

## Dependencias del proyecto

Este proyecto **no requiere instalar dependencias del repositorio**.

No necesitas ejecutar:

- `npm install`
- `yarn install`
- `pnpm install`
- `composer install`
- `pip install -r requirements.txt`

La aplicacion funciona con archivos estaticos.

## Que necesita una PC para abrirlo

Minimo:

- un navegador moderno

Opcional:

- `Git` para clonar
- `Python` para montar un servidor local

## Validacion basica del proyecto

Si el PC tiene `Node.js`, puedes correr una validacion estructural:

```bash
node scripts/validate_project.js
```

Esta validacion revisa:

- que exista `index.html`
- que esten las secciones principales
- que exista el logo
- que exista el PDF
- que el script inline tenga sintaxis valida

## Archivos importantes

- Entrada principal: [index.html](index.html)
- Documentacion tecnica: [docs/ENTREGA.md](docs/ENTREGA.md)
- PDF de entrega: [docs/ArquiPortal-Entrega.pdf](docs/ArquiPortal-Entrega.pdf)
- Logo generico UDI: [assets/logo-udi-generico.svg](assets/logo-udi-generico.svg)

## Recomendacion para exposicion o entrega

Para mostrar el proyecto en clase o en revision:

1. Abre la SPA desde `index.html` o desde `http://localhost:8000`.
2. Recorre `Inicio`, `ArchiMate`, `Mapa TI`, `TOGAF ADM` y `Conclusiones`.
3. Ten abierto tambien el PDF por si necesitas sustento rapido.
4. Usa `docs/ENTREGA.md` si te piden la explicacion tecnica.

## Notas

- El proyecto fue diseñado para ejecutarse sin build step.
- Si no hay internet, la SPA sigue funcionando. Lo unico que puede variar son las fuentes remotas del navegador.
- El logo usado es generico, no institucional oficial.

## Documentacion adicional

La explicacion tecnica completa esta en:

[docs/ENTREGA.md](docs/ENTREGA.md)
