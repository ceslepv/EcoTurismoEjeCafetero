<script lang="ts">
  import { biodiversityFeatures } from '../data/content';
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

  const iconMap: Record<string, string> = {
    tree: 'M12 2L8 8h3v4H8l4 6 4-6h-3V8h3L12 2z',
    flower: 'M12 2C8 2 5 5 5 9c0 3 2 5 4 6v3h6v-3c2-1 4-3 4-6 0-4-3-7-7-7zm0 2c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2z',
  };
</script>

<section id="biodiversity" bind:this={sectionEl} class="bg-sage py-20 lg:py-28">
  <div class="max-w-7xl mx-auto px-6 lg:px-8">
    <div class="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
      <!-- Text Content -->
      <div class="space-y-8 {visible ? 'animate-fade-in-up' : 'opacity-0'}">
        <div>
          <p class="text-terra font-semibold text-sm tracking-[0.2em] uppercase mb-4">Biodiversidad</p>
          <h2 class="font-serif text-4xl md:text-5xl lg:text-[56px] text-charcoal leading-[1.1] tracking-tight">
            Riqueza Incalculable
          </h2>
        </div>
        <p class="text-stone text-lg leading-relaxed max-w-lg">
          Hogar de más de 1,900 especies de aves y el santuario de la Palma de Cera,
          el Eje Cafetero es un laboratorio vivo de conservación. Cada sendero es una
          invitación a reconectar con la esencia pura de la naturaleza.
        </p>
        <div class="flex gap-4">
          {#each biodiversityFeatures as feature}
            <div class="flex flex-col items-center gap-2 p-5 bg-white/70 rounded-2xl hover:bg-white transition-all duration-300 cursor-pointer hover:shadow-md group">
              <div class="w-12 h-12 rounded-xl bg-forest/10 flex items-center justify-center group-hover:bg-forest/20 transition-colors">
                <svg class="w-6 h-6 text-forest" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d={iconMap[feature.icon]} />
                </svg>
              </div>
              <span class="text-sm font-medium text-charcoal">{feature.label}</span>
            </div>
          {/each}
        </div>
      </div>

      <!-- Image Grid -->
      <div class="grid grid-cols-2 gap-4 {visible ? 'animate-fade-in-up' : 'opacity-0'}" style="animation-delay: 0.2s">
        <div class="space-y-4">
          <div class="rounded-2xl overflow-hidden aspect-[3/4]">
            <img
              src="https://images.unsplash.com/photo-1555169062-013468b47731?w=400&h=500&fit=crop"
              alt="Ave tropical del Eje Cafetero"
              class="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div class="rounded-2xl overflow-hidden aspect-square">
            <img
              src="https://images.unsplash.com/photo-1462275646964-a0e3c11f18a6?w=400&h=400&fit=crop"
              alt="Orquídea silvestre"
              class="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>
        <div class="pt-8">
          <div class="rounded-2xl overflow-hidden aspect-[3/5]">
            <img
              src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=600&fit=crop"
              alt="Sendero en el bosque nublado"
              class="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
