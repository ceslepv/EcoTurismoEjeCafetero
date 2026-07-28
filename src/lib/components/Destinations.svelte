<script lang="ts">
  import { destinations } from '../data/content';
  import { onMount } from 'svelte';

  let visible = $state(false);
  let sectionEl: HTMLElement;

  onMount(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) visible = true;
      },
      { threshold: 0.1 }
    );
    observer.observe(sectionEl);
    return () => observer.disconnect();
  });
</script>

<section id="destinations" bind:this={sectionEl} class="bg-cream py-20 lg:py-28">
  <div class="max-w-7xl mx-auto px-6 lg:px-8">
    <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-14 {visible ? 'animate-fade-in-up' : 'opacity-0'}">
      <div>
        <p class="text-terra font-semibold text-sm tracking-[0.2em] uppercase mb-3">Destinos</p>
        <h2 class="font-serif text-4xl md:text-5xl lg:text-[56px] text-charcoal leading-[1.1] tracking-tight">
          Corazones de la Montaña
        </h2>
      </div>
      <a href="#destinos" class="text-forest text-sm font-semibold underline underline-offset-4 decoration-forest/30 hover:decoration-forest transition-colors shrink-0">
        Ver todos los destinos →
      </a>
    </div>

    <div class="grid md:grid-cols-3 gap-6 lg:gap-8">
      {#each destinations as dest, i}
        <div
          class="group relative rounded-3xl overflow-hidden aspect-[3/4] cursor-pointer {visible
            ? 'animate-fade-in-up'
            : 'opacity-0'}"
          style="animation-delay: {0.1 + i * 0.12}s"
        >
          <img
            src={dest.image}
            alt={dest.name}
            class="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent"></div>
          <div class="absolute bottom-0 left-0 right-0 p-6 lg:p-8 text-white">
            <h3 class="font-serif text-2xl lg:text-3xl mb-2">{dest.name}</h3>
            <p class="text-white/80 text-sm leading-relaxed mb-4 max-w-xs">{dest.description}</p>
            <span class="inline-flex items-center gap-1 text-sm font-semibold text-white/90 group-hover:text-white transition-colors">
              Ver más
              <svg class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>
