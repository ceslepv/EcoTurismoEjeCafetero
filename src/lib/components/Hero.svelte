<script lang="ts">
  import { onMount } from 'svelte';
  import { photos } from '../data/images';
  import { gsap } from '../gsap';

  let reduceMotion = $state(false);

  let sectionEl = $state<HTMLElement>();
  let bgImg = $state<HTMLImageElement>();
  let badgeEl = $state<HTMLDivElement>();
  let titleEl = $state<HTMLHeadingElement>();
  let subtitleEl = $state<HTMLParagraphElement>();
  let chipsEl = $state<HTMLDivElement>();
  let ctasEl = $state<HTMLDivElement>();
  let scrollEl = $state<HTMLButtonElement>();

  const audiences = [
    { label: 'Familias', icon: 'M12 4l-7 3.5v9L12 20l7-3.5v-9L12 4zm0 2.2l4.5 2.25v5.1L12 15.8l-4.5-2.25v-5.1L12 6.2z' },
    { label: 'Parejas', icon: 'M12 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zm0 2c-3.3 0-6 1.8-6 4v2h12v-2c0-2.2-2.7-4-6-4z' },
    { label: 'Viajeros solos', icon: 'M12 5a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM5 22l2.5-8-2-1-1.5 6L2 18l2.5-8c.3-1 .5-1.5 1-1.5s.7.5 1 1.5l1 3.5L7.5 22H5zM12 22l1.5-6-1.5-2-1.5 2L12 22zM19 22l-2.5-8 2-1 1.5 6L22 18l-2.5-8c-.3-1-.5-1.5-1-1.5s-.7.5-1 1.5l-1 3.5.5 8H19z' },
    { label: 'Adultos mayores', icon: 'M12 3a2 2 0 110 4 2 2 0 010-4zm-5 6l2 8 1.5-1V21h3v-5l1.5 1 2-8H7z' },
    { label: 'Mochileros', icon: 'M14 3a2 2 0 11-4 0 2 2 0 014 0zm-2 3c-2.5 0-4.5 1.6-5.2 3.8l2 .5c.4-1 1.8-1.8 3.2-1.8s2.8.8 3.2 1.8l2-.5C16.5 7.6 14.5 6 12 6zm-6.5 5l1.5 8h2l.5-3H13v3h2l1.5-8h-4.5z' },
    { label: 'Acceso universal', icon: 'M12 3a2 2 0 110 4 2 2 0 010-4zm4 4h-4.5c-.8 0-1.5.6-1.6 1.4L8.5 16h2l.8-5H13v3l2 4h2l-2.2-4.4c-.3-.5-.8-.8-1.3-.8h-.8l.4-2.5H16V7z' },
  ];

  onMount(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reduceMotion = mq.matches;
    const onPrefChange = () => (reduceMotion = mq.matches);
    mq.addEventListener('change', onPrefChange);

    if (reduceMotion) return () => mq.removeEventListener('change', onPrefChange);

    const timeline = gsap.timeline({ delay: 0.15 });
    timeline
      .fromTo(badgeEl!, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.6 })
      .fromTo(
        titleEl!,
        { autoAlpha: 0, y: 44, rotateX: 24, transformPerspective: 600 },
        { autoAlpha: 1, y: 0, rotateX: 0, duration: 1 }
      )
      .fromTo(subtitleEl!, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.8 }, '-=0.6')
      .fromTo(
        Array.from(chipsEl!.children),
        { autoAlpha: 0, y: 20 },
        { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.06 },
        '-=0.5'
      )
      .fromTo(
        Array.from(ctasEl!.children),
        { autoAlpha: 0, y: 20 },
        { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.1 },
        '-=0.5'
      )
      .fromTo(scrollEl!, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, '-=0.2');

    const parallaxTween = gsap.fromTo(
      bgImg!,
      { yPercent: -4 },
      {
        yPercent: 4,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionEl!,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      }
    );

    return () => {
      mq.removeEventListener('change', onPrefChange);
      timeline.kill();
      parallaxTween.scrollTrigger?.kill();
      parallaxTween.kill();
    };
  });

  function scrollTo(target: string) {
    document.querySelector(target)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  }
</script>

<section
  bind:this={sectionEl}
  id="inicio"
  aria-labelledby="hero-title"
  class="relative min-h-svh flex items-center justify-center overflow-hidden bg-espresso"
>
  <!-- Background -->
  <div class="absolute inset-0 overflow-hidden" aria-hidden="true">
    <img
      bind:this={bgImg}
      src={photos.hero.src}
      alt=""
      class="absolute inset-0 w-full h-full object-cover scale-110 will-change-transform"
      loading="eager"
      fetchpriority="high"
      decoding="async"
    />
    <div class="absolute inset-0 bg-gradient-to-b from-espresso/80 via-espresso/50 to-espresso/95"></div>
    <div class="absolute inset-0 bg-gradient-to-r from-espresso/70 via-transparent to-espresso/45"></div>
    <div class="absolute inset-0 bg-gold/10 mix-blend-soft-light"></div>
    <p class="absolute bottom-6 left-6 z-10 text-white/60 text-[11px]">
      Guática desde la vía Anserma–Riosucio · Foto: {photos.hero.credit} ({photos.hero.license})
    </p>
  </div>

  <!-- Content -->
  <div class="relative z-10 text-center px-6 max-w-5xl mx-auto pt-28 pb-24">
    <!-- Eyebrow badge -->
    <div
      bind:this={badgeEl}
      class="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-gold/40 text-white text-xs sm:text-sm font-medium tracking-wide mb-8"
    >
      <span class="w-6 h-6 rounded-full bg-gold/90 flex items-center justify-center">
        <svg class="w-3.5 h-3.5 text-espresso" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2l2.6 5.6L20 9.5l-4 4 .9 5.6L12 16.6 7.1 19.1 8 13.5l-4-4 5.4-1.9L12 2z" />
        </svg>
      </span>
      Guática, Risaralda · Paisaje Cultural Cafetero
    </div>

    <!-- Title -->
    <h1
      bind:this={titleEl}
      id="hero-title"
      class="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[88px] text-white leading-[1.03] mb-7 tracking-tight"
    >
      La tierra respira café<br />
      <span class="text-white italic font-light">y acoge a todas las personas</span>
    </h1>

    <!-- Subtitle -->
    <p bind:this={subtitleEl} class="text-white/95 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
      Guática y sus veredas te reciben entre cafetales, trapiches y bosques de niebla.
      Experiencias de turismo regenerativo pensadas para familias, parejas, viajeros
      solos y adultos mayores, en el occidente de Risaralda.
    </p>

    <!-- Audience chips -->
    <div
      bind:this={chipsEl}
      class="flex flex-wrap justify-center gap-2.5 mb-10"
      role="list"
      aria-label="Pensado para"
    >
      {#each audiences as audience}
        <span
          role="listitem"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/15 text-white/95 text-sm backdrop-blur-sm transition-colors duration-300 hover:bg-white/10 hover:border-white/25 cursor-default"
        >
          <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d={audience.icon} />
          </svg>
          {audience.label}
        </span>
      {/each}
    </div>

    <!-- CTAs -->
    <div bind:this={ctasEl} class="flex flex-col sm:flex-row items-center justify-center gap-4">
      <button
        onclick={() => scrollTo('#experiences')}
        class="inline-flex items-center gap-2 px-8 py-4 bg-gold text-espresso text-base font-bold rounded-full hover:bg-gold-light transition-all duration-300 hover:shadow-2xl hover:shadow-gold/40 hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-gold/50 focus-visible:outline-none cursor-pointer w-full sm:w-auto justify-center"
      >
        Explora Experiencias
        <svg class="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </button>
      <a
        href="#destinations"
        class="inline-flex items-center gap-2 px-8 py-4 bg-white/10 border border-white/25 text-white text-base font-semibold rounded-full backdrop-blur-md hover:bg-white/20 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-white/40 focus-visible:outline-none w-full sm:w-auto justify-center"
      >
        Ver destinos
      </a>
    </div>
  </div>

  <!-- Scroll Indicator -->
  <button
    bind:this={scrollEl}
    onclick={() => scrollTo('#experiences')}
    class="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/70 hover:text-white transition-colors cursor-pointer group"
    aria-label="Desplazarse a las experiencias"
  >
    <span class="text-xs font-medium tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      Descubre
    </span>
    <span class="w-6 h-10 rounded-full border-2 border-white/40 flex justify-center pt-2">
      <span class="scroll-dot w-1 h-2 rounded-full bg-white"></span>
    </span>
  </button>

  <!-- Floating Booking Button -->
  <button
    onclick={() => scrollTo('#booking')}
    class="fixed bottom-8 right-8 z-50 group w-14 h-14 bg-gold text-espresso rounded-full shadow-xl shadow-gold/40 flex items-center justify-center hover:bg-gold-light hover:scale-110 transition-all duration-300 focus-visible:ring-4 focus-visible:ring-gold/50 focus-visible:outline-none cursor-pointer motion-safe:animate-pulse-soft"
    aria-label="Reservar tu experiencia"
  >
    <span class="sr-only">Reservar</span>
    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
    <span class="absolute right-full mr-3 px-3 py-1.5 text-xs font-medium text-espresso bg-cream rounded-lg shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 whitespace-nowrap">
      Reserva tu experiencia
    </span>
  </button>
</section>

<style>
  @keyframes scrollDot {
    0% { transform: translateY(0); opacity: 1; }
    70% { transform: translateY(12px); opacity: 0; }
    100% { transform: translateY(0); opacity: 0; }
  }

  .scroll-dot {
    animation: scrollDot 1.8s ease-in-out infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    .scroll-dot {
      animation: none;
    }
  }
</style>
