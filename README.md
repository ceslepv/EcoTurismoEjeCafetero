# EcoTurismo Eje Cafetero

Sitio web de turismo regenerativo para **Guática, Risaralda**, en el corazón del
Paisaje Cultural Cafetero (PCC), declarado Patrimonio de la Humanidad por la UNESCO
en 2011. Promueve experiencias sostenibles en los municipios vecinos de Quinchía,
Belén de Umbría, Mistrató y Apía: caficultura de montaña, trapiches paneleros,
biodiversidad y cultura de la colonización antioqueña.

## Stack

- [Svelte 5](https://svelte.dev/docs/svelte/v5-migration-guide) (runes) + TypeScript
- [Vite](https://vite.dev) 8
- [Tailwind CSS 4](https://tailwindcss.com) (configuración vía `@theme` en `src/app.css`)
- [Leaflet](https://leafletjs.com) para el mapa interactivo del Eje Cafetero
- Despliegue en GitHub Pages vía GitHub Actions

## Requisitos

- Node.js 20 o superior
- npm

## Comandos

```bash
npm install        # instala dependencias
npm run dev        # servidor de desarrollo con HMR
npm run build      # build de producción en dist/
npm run preview    # previsualiza el build
npm run check      # typecheck (svelte-check + tsc)
```

## Estructura

```
src/
├── App.svelte               # composición de secciones
├── app.css                  # tokens de color y utilidades de Tailwind 4
├── lib/
│   ├── actions.ts           # acción `reveal` (IntersectionObserver, respeta reduced-motion)
│   ├── types.ts             # modelos de datos (Destination, BiodiversityFeature, ...)
│   ├── data/
│   │   └── content.ts       # TODO el contenido del sitio (ver "Contenido y fuentes")
│   └── components/
│       ├── Hero.svelte
│       ├── Destinations.svelte
│       ├── CoffeeCulture.svelte
│       ├── AgroCulture.svelte
│       ├── Biodiversity.svelte
│       ├── Impact.svelte
│       ├── MapSection.svelte
│       ├── SeasonalCTA.svelte
│       ├── Community.svelte
│       ├── Navbar.svelte
│       └── Footer.svelte
.github/
└── workflows/deploy.yml     # build + deploy a GitHub Pages al hacer push a master
```

Las secciones se renderizan en `src/App.svelte` en el siguiente orden:
Hero → Destinations → CoffeeCulture → AgroCulture → Biodiversity → Impact →
MapSection → SeasonalCTA → Community → Footer.

## Contenido y fuentes

Todo el contenido editorial vive centralizado en `src/lib/data/content.ts` y se
tipa en `src/lib/types.ts`. No hay que editar componentes para cambiar textos:
basta modificar los datos.

Convenciones:

- Los datos marcados en el código como verificados provienen de fuentes públicas
  (PCC/UNESCO, Gobernación de Risaralda, DANE, UPRA, prensa regional).
- Los marcados con `// TODO: verificar` deben validarse con la Alcaldía de Guática,
  el Comité de Cafeteros de Risaralda u otra fuente oficial antes de publicarse.
- No inventar cifras, testimonios, nombres ni especies sin fuente.

### Fotografías

Las imágenes se sirven desde **Wikimedia Commons** con licencias Creative Commons
(CC BY / CC BY-SA), que exigen atribución. Al agregar o reemplazar una foto:

1. Busca el archivo en [Wikimedia Commons](https://commons.wikimedia.org).
2. Prefiere la miniatura (`upload.wikimedia.org/.../thumb/...`) a la resolución
   necesaria para el recorte (`object-cover`).
3. Conserva en el crédito: autor, licencia y enlace a la página del archivo.

## Despliegue

Cada push a `master` dispara `.github/workflows/deploy.yml`, que instala
dependencias (`npm ci`), compila (`npm run build`) y publica `dist/` en GitHub
Pages. La URL del sitio es:

https://ceslep.github.io/EcoTurismoEjeCafetero/

## Notas de desarrollo

- `npm run build` puede fallar localmente si el binario nativo de rolldown
  (`@rolldown/binding-<platform>`) no está disponible en el entorno; el CI
  instala con `npm ci` y compila correctamente.
- Los componentes usan runes de Svelte 5 (`$state`, `$effect`) y la acción
  `reveal` para animaciones de entrada, que se desactivan con
  `prefers-reduced-motion`.
