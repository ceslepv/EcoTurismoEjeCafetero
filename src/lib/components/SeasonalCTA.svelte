<script lang="ts">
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
</script>

<section id="booking" bind:this={sectionEl} class="bg-cream py-20 lg:py-28">
  <div class="max-w-7xl mx-auto px-6 lg:px-8">
    <div class="bg-terra rounded-[2rem] p-10 md:p-14 lg:p-20 {visible ? 'animate-fade-in-up' : 'opacity-0'}">
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
        <div class="space-y-6 max-w-xl">
          <span class="inline-block px-4 py-1.5 bg-white/15 text-white/90 text-xs font-semibold tracking-wider uppercase rounded-full">
            Próxima Temporada
          </span>
          <h2 class="font-serif text-3xl md:text-4xl lg:text-5xl text-white leading-[1.1] tracking-tight">
            Semana de Cosecha: Reserva tu lugar
          </h2>
          <p class="text-white/80 text-lg leading-relaxed">
            Vive el momento más sagrado del año. Únete a nosotros en la recolección
            artesanal y conoce el corazón de nuestra cultura.
          </p>
        </div>
        <div class="shrink-0">
          <a
            href="#reservar"
            class="inline-flex items-center px-8 py-4 bg-white text-terra text-base font-bold rounded-full hover:bg-cream transition-all duration-300 hover:shadow-xl hover:shadow-black/10 group"
          >
            Reserva Experiencia
            <svg class="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  </div>
</section>
