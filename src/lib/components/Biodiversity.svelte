<script lang="ts">
  import { biodiversityFeatures } from '../data/content';
  import { photos } from '../data/images';
  import { reveal } from '../actions';

  const iconMap: Record<string, string> = {
    tree: 'M12 2L8 8h3v4H8l4 6 4-6h-3V8h3L12 2z',
    flower: 'M12 2C8 2 5 5 5 9c0 3 2 5 4 6v3h6v-3c2-1 4-3 4-6 0-4-3-7-7-7zm0 2c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2z',
    bird: 'M12 3a5 5 0 015 5v3a5 5 0 01-10 0V8a5 5 0 015-5zm-3 5h6m-6 3a2 2 0 104 0',
    tanager: 'M12 2c1.5 0 3 1 3.5 2.5L17 6h3l-2 3 2 2-3 1v6l-4 3-4-3v-6l-3-1 2-2-2-3h3l1.5-1.5C9 3 10.5 2 12 2z',
    water: 'M12 2s7 8 7 13a7 7 0 01-14 0c0-5 7-13 7-13z',
    leaf: 'M5 21c0-9 4-15 16-16 1 12-5 16-14 16 0-2 1-3 2-4m-1 4c1-2 2-3 3-4',
  };

  const categoryLabels: Record<string, string> = {
    ave: 'Aves',
    flora: 'Flora',
    fauna: 'Fauna',
    ecosistema: 'Ecosistemas',
  };

  const categoryColors: Record<string, string> = {
    ave: 'bg-terra/10 text-terra-dark',
    flora: 'bg-gold/15 text-terra-dark',
    fauna: 'bg-moss/10 text-moss',
    ecosistema: 'bg-forest/10 text-forest',
  };
</script>

<section id="biodiversity" class="bg-sage py-28 lg:py-40">
  <div class="max-w-7xl mx-auto px-6 lg:px-8">
    <div class="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
      <!-- Text Content -->
      <div class="space-y-8" use:reveal>
        <div>
          <p class="text-terra font-semibold text-sm tracking-[0.2em] uppercase mb-4">Biodiversidad</p>
          <h2 class="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal leading-[1.05] tracking-tight">
            Vida en el cafetal sombreado
          </h2>
          <p class="text-stone text-lg leading-relaxed max-w-lg mt-5">
            Los bosques andinos y subandinos del occidente risaraldense albergan
            colibríes y tángaras que encuentran refugio en los cafetales con sombrío.
            Ríos como el Guática y reservas como La Cristalina y el Jardín Botánico
            Gamonrá sostienen este corredor de vida.
          </p>
        </div>
        <div class="grid sm:grid-cols-2 gap-4">
          {#each biodiversityFeatures as feature}
            <div class="flex items-center gap-3 p-4 bg-white/70 rounded-2xl border border-espresso/15 hover:bg-white hover:border-gold/40 hover:shadow-md transition-all duration-300 group">
              <div class="w-10 h-10 rounded-xl bg-forest/10 flex items-center justify-center shrink-0 group-hover:bg-forest/15 transition-colors">
                <svg class="w-5 h-5 text-forest" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d={iconMap[feature.icon]} />
                </svg>
              </div>
              <div class="min-w-0">
                <span class="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase mb-1 {feature.categoria ? categoryColors[feature.categoria] : ''}">
                  {feature.categoria ? categoryLabels[feature.categoria] : ''}
                </span>
                <p class="text-sm font-medium text-charcoal leading-tight">{feature.label}</p>
                {#if feature.nombreCientifico}
                  <p class="text-xs italic text-stone">{feature.nombreCientifico}</p>
                {/if}
              </div>
            </div>
          {/each}
        </div>
      </div>

      <!-- Uniform Image Grid -->
      <div class="grid grid-cols-3 gap-4" use:reveal={{ stagger: 0.12 }}>
        <div class="rounded-[1.5rem] aspect-[3/4] border border-espresso/15 shadow-lg shadow-espresso/10 p-3">
          <div class="w-full h-full overflow-hidden rounded-[1.1rem]">
            <img
              src={photos.colibri.src}
              alt="Colibrí chillón (Colibrí coruscans) en los Andes colombianos"
              class="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
        <div class="rounded-[1.5rem] aspect-[3/4] border border-espresso/15 shadow-lg shadow-espresso/10 p-3">
          <div class="w-full h-full overflow-hidden rounded-[1.1rem]">
            <img
              src={photos.orquidea.src}
              alt="Orquídea de montaña en Colombia"
              class="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
        <div class="rounded-[1.5rem] aspect-[3/4] border border-espresso/15 shadow-lg shadow-espresso/10 p-3">
          <div class="w-full h-full overflow-hidden rounded-[1.1rem]">
            <img
              src={photos['bosque-niebla'].src}
              alt="Sendero en bosque de niebla del cinturón cafetero"
              class="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
      <p class="lg:col-span-2 text-stone/80 text-[11px] mt-6">
        Fotos: {photos.colibri.credit}, {photos.orquidea.credit} y {photos['bosque-niebla'].credit} (Wikimedia Commons, {photos.colibri.license}, {photos.orquidea.license} y {photos['bosque-niebla'].license}).
      </p>
    </div>
  </div>
</section>
