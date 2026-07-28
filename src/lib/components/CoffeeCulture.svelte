<script lang="ts">
  import { cultureFeatures } from '../data/content';
  import { onMount } from 'svelte';

  let visible = $state(false);
  let sectionEl: HTMLElement;

  onMount(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) visible = true;
      },
      { threshold: 0.15 }
    );
    observer.observe(sectionEl);
    return () => observer.disconnect();
  });

  const iconPaths: Record<string, string> = {
    coffee: 'M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8zm4-2v2m8-2v2M6 4v2m12-2v2',
    house: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1h-2z',
  };
</script>

<section id="experiences" bind:this={sectionEl} class="bg-parchment py-20 lg:py-28">
  <div class="max-w-7xl mx-auto px-6 lg:px-8">
    <div class="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
      <!-- Image -->
      <div class="rounded-3xl overflow-hidden aspect-[4/5] {visible ? 'animate-fade-in-up' : 'opacity-0'}">
        <img
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop"
          alt="Casona cafetera tradicional"
          class="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
        />
      </div>

      <!-- Text Content -->
      <div class="space-y-8 {visible ? 'animate-fade-in-up' : 'opacity-0'}" style="animation-delay: 0.15s">
        <div>
          <p class="text-terra font-semibold text-sm tracking-[0.2em] uppercase mb-4">Patrimonio de la Humanidad</p>
          <h2 class="font-serif text-4xl md:text-5xl lg:text-[56px] text-charcoal leading-[1.1] tracking-tight">
            La Cultura Cafetera
          </h2>
        </div>
        <p class="text-stone text-lg leading-relaxed">
          El Paisaje Cultural Cafetero no es solo una vista, es una historia de siglos
          contada a través del trabajo manual, la arquitectura colonial de pueblos como
          Salento y el sabor único de los granos cultivados en ceniza volcánica.
        </p>
        <div class="space-y-6">
          {#each cultureFeatures as feature}
            <div class="flex gap-5 p-5 bg-white/60 rounded-2xl hover:bg-white transition-all duration-300 cursor-pointer hover:shadow-md group">
              <div class="w-14 h-14 rounded-xl bg-forest/10 flex items-center justify-center shrink-0 group-hover:bg-forest/20 transition-colors">
                <svg class="w-7 h-7 text-forest" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d={iconPaths[feature.icon]} />
                </svg>
              </div>
              <div>
                <h3 class="font-serif text-xl text-charcoal mb-1">{feature.title}</h3>
                <p class="text-stone text-sm leading-relaxed">{feature.description}</p>
              </div>
            </div>
          {/each}
        </div>
      </div>
    </div>
  </div>
</section>
