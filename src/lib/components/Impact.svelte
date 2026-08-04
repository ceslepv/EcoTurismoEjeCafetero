<script lang="ts">
  import { impactStats } from '../data/content';
  import { reveal } from '../actions';

  const iconPaths: Record<string, string> = {
    trees: 'M12 2L8 8h3v4H8l4 6 4-6h-3V8h3L12 2zM5 20h14',
    people: 'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75',
    co2: 'M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3',
    map: 'M9 20l-6 2V6l6-2 6 2 6-2v16l-6 2-6-2zm0 0V6m6 2v14',
    coffee: 'M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8zm4-2v2m8-2v2M6 4v2m12-2v2',
  };
</script>

<section id="impact" class="bg-cream py-20 lg:py-28">
  <div class="max-w-7xl mx-auto px-6 lg:px-8 text-center">
    <div use:reveal>
      <p class="text-terra font-semibold text-sm tracking-[0.2em] uppercase mb-4">Sostenibilidad</p>
      <h2 class="font-serif text-4xl md:text-5xl lg:text-[56px] text-charcoal leading-[1.1] tracking-tight mb-4">
        Nuestro Impacto
      </h2>
      <p class="text-stone text-lg max-w-xl mx-auto mb-14">
        Comprometidos con el equilibrio entre el viajero y la tierra.
      </p>
    </div>

    <div class="grid md:grid-cols-3 gap-6 lg:gap-8">
      {#each impactStats as stat, i}
        <div
          class="bg-parchment rounded-3xl p-10 lg:p-12 hover:shadow-xl hover:-translate-y-1 transition-all duration-500 group cursor-default"
          use:reveal={{ delay: 150 + i * 100 }}
        >
          <div class="w-16 h-16 mx-auto mb-6 rounded-2xl bg-terra/10 flex items-center justify-center group-hover:bg-terra/20 transition-colors">
            <svg class="w-8 h-8 text-terra" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d={iconPaths[stat.icon]} />
            </svg>
          </div>
          <div class="font-serif text-5xl lg:text-6xl text-forest mb-3 tracking-tight">{stat.value}</div>
          <div class="text-stone text-sm font-medium tracking-wide uppercase">{stat.label}</div>
          {#if stat.verified}
            <div class="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest/10 text-forest text-[11px] font-semibold">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
              </svg>
              Dato verificado
            </div>
          {/if}
        </div>
      {/each}
    </div>
  </div>
</section>
