<script lang="ts">
  import { impactStats } from '../data/content';
  import { reveal, counter, float } from '../actions';

  function statNumber(value: string) {
    return Number(value.replace(/\D/g, ''));
  }

  function statSeparator(value: string) {
    return value.match(/\d{1,3}(\D)\d{3}/)?.[1] ?? ',';
  }

  const iconPaths: Record<string, string> = {
    trees: 'M12 2L8 8h3v4H8l4 6 4-6h-3V8h3L12 2zM5 20h14',
    people: 'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75',
    co2: 'M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3',
    map: 'M9 20l-6 2V6l6-2 6 2 6-2v16l-6 2-6-2zm0 0V6m6 2v14',
    coffee: 'M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8zm4-2v2m8-2v2M6 4v2m12-2v2',
  };
</script>

<section id="impact" class="bg-espresso py-28 lg:py-40 relative overflow-hidden">
  <div class="absolute -top-32 right-0 w-[480px] h-[480px] rounded-full bg-gold/10 blur-3xl pointer-events-none" aria-hidden="true" use:float={{ amount: 24, duration: 7 }}></div>
  <div class="absolute -bottom-40 -left-24 w-[420px] h-[420px] rounded-full bg-forest/30 blur-3xl pointer-events-none" aria-hidden="true" use:float={{ amount: 30, duration: 9 }}></div>

  <div class="max-w-7xl mx-auto px-6 lg:px-8 text-center relative">
    <div use:reveal>
      <p class="text-gold-light font-semibold text-sm tracking-[0.2em] uppercase mb-4">Sostenibilidad</p>
      <h2 class="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-[1.05] tracking-tight mb-4">
        Nuestro Impacto
      </h2>
      <p class="text-white/75 text-lg max-w-xl mx-auto mb-14">
        Comprometidos con el equilibrio entre el viajero y la tierra.
      </p>
    </div>

    <div class="grid md:grid-cols-3 gap-6 lg:gap-8" use:reveal={{ stagger: 0.12 }}>
      {#each impactStats as stat}
        <div
          class="bg-white/5 backdrop-blur-sm border border-white/20 rounded-[1.5rem] p-10 lg:p-12 hover:bg-white/10 hover:-translate-y-1 transition-all duration-500 group cursor-default"
        >
          <div class="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gold/15 flex items-center justify-center group-hover:bg-gold/25 transition-colors">
            <svg class="w-8 h-8 text-gold-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d={iconPaths[stat.icon]} />
            </svg>
          </div>
          <div class="font-serif text-5xl lg:text-6xl text-gold-light mb-3 tracking-tight">
            <span use:counter={{ to: statNumber(stat.value), separator: statSeparator(stat.value) }}>{stat.value}</span>
          </div>
          <div class="text-white/80 text-sm font-medium tracking-wide uppercase">{stat.label}</div>
          {#if stat.verified}
            <div class="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 border border-gold/30 text-gold-light text-[11px] font-semibold">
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
