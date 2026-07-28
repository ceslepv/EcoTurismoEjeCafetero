<script lang="ts">
  import { impactStats } from '../data/content';
  import { onMount } from 'svelte';

  let visible = $state(false);
  let sectionEl: HTMLElement;

  onMount(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) visible = true;
      },
      { threshold: 0.2 }
    );
    observer.observe(sectionEl);
    return () => observer.disconnect();
  });

  const iconPaths: Record<string, string> = {
    trees: 'M12 2L8 8h3v4H8l4 6 4-6h-3V8h3L12 2zM5 20h14',
    people: 'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75',
    co2: 'M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3',
  };
</script>

<section id="impact" bind:this={sectionEl} class="bg-cream py-20 lg:py-28">
  <div class="max-w-7xl mx-auto px-6 lg:px-8 text-center">
    <div class="{visible ? 'animate-fade-in-up' : 'opacity-0'}">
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
          class="bg-parchment rounded-3xl p-10 lg:p-12 hover:shadow-lg transition-all duration-500 group cursor-default {visible
            ? 'animate-fade-in-up'
            : 'opacity-0'}"
          style="animation-delay: {0.15 + i * 0.1}s"
        >
          <div class="w-16 h-16 mx-auto mb-6 rounded-2xl bg-terra/10 flex items-center justify-center group-hover:bg-terra/20 transition-colors">
            <svg class="w-8 h-8 text-terra" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d={iconPaths[stat.icon]} />
            </svg>
          </div>
          <div class="font-serif text-5xl lg:text-6xl text-forest mb-3 tracking-tight">{stat.value}</div>
          <div class="text-stone text-sm font-medium tracking-wide uppercase">{stat.label}</div>
        </div>
      {/each}
    </div>
  </div>
</section>
