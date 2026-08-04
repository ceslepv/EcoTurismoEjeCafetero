<script lang="ts">
  import { destinations } from '../data/content';
  import { photos } from '../data/images';
  import { reveal } from '../actions';
</script>

<section id="destinations" class="bg-cream py-24 lg:py-32">
  <div class="max-w-7xl mx-auto px-6 lg:px-8">
    <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14" use:reveal>
      <div class="max-w-2xl">
        <p class="text-terra font-semibold text-sm tracking-[0.2em] uppercase mb-3">Municipios y veredas</p>
        <h2 class="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal leading-[1.05] tracking-tight">
          Alrededor de Guática
        </h2>
        <p class="text-stone text-lg leading-relaxed mt-5">
          Cinco municipios del occidente risaraldense, cada uno con su propia
          geografía, su café y su gente, a menos de una hora de Guática.
        </p>
      </div>
      <a
        href="#booking"
        class="inline-flex items-center gap-2 text-forest text-sm font-semibold underline underline-offset-4 decoration-gold/60 hover:decoration-forest transition-colors shrink-0 cursor-pointer"
      >
        Planifica tu viaje
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </a>
    </div>

    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
      {#each destinations as dest, i}
        <a
          href="#booking"
          class="group relative rounded-[2rem] overflow-hidden aspect-[3/4] block shadow-lg shadow-espresso/10 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-espresso/30 border border-espresso/15"
          use:reveal={{ delay: 100 + i * 120 }}
          aria-label={`Planificar visita a ${dest.name}`}
        >
          <img
            src={dest.image}
            alt={dest.name}
            class="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            loading="lazy"
            decoding="async"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/30 to-transparent"></div>
          <div class="absolute bottom-0 left-0 right-0 p-6 lg:p-8 text-white">
            <h3 class="font-serif text-2xl lg:text-3xl mb-2">{dest.name}</h3>
            <p class="text-white/85 text-sm leading-relaxed mb-4 max-w-xs">{dest.description}</p>
            <div class="flex flex-wrap gap-2 mb-5">
              {#each dest.highlights.slice(0, 3) as highlight}
                <span class="px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-[11px] font-medium text-white/95">
                  {highlight}
                </span>
              {/each}
            </div>
            <span class="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-light group-hover:text-white transition-colors">
              Planificar visita
              <svg class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
            <span class="block mt-3 text-[10px] text-white/50">Foto: {photos[dest.id].credit} ({photos[dest.id].license})</span>
          </div>
        </a>
      {/each}
    </div>
  </div>
</section>
