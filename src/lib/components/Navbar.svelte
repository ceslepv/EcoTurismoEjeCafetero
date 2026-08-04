<script lang="ts">
  import { navItems } from '../data/content';
  import { onMount } from 'svelte';

  let scrolled = $state(false);
  let mobileOpen = $state(false);
  let activeSection = $state('#destinations');

  let mobilePanel = $state<HTMLDivElement>();
  let toggleButton = $state<HTMLButtonElement>();

  function handleScroll() {
    scrolled = window.scrollY > 50;
  }

  function scrollTo(href: string) {
    mobileOpen = false;
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      mobileOpen = false;
      toggleButton?.focus();
      return;
    }
    if (event.key === 'Tab' && mobileOpen && mobilePanel) {
      const focusables = mobilePanel.querySelectorAll<HTMLElement>(
        'button, a[href], [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  onMount(() => {
    const sections = navItems.map((item) => document.querySelector(item.href)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            activeSection = `#${entry.target.id}`;
          }
        }
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sections.forEach((section) => observer.observe(section as Element));
    return () => observer.disconnect();
  });
</script>

<svelte:window onscroll={handleScroll} onkeydown={handleKeydown} />

<nav
  aria-label="Navegación principal"
  class="fixed top-0 left-0 right-0 z-50 transition-all duration-500 {scrolled
    ? 'bg-cream/95 backdrop-blur-md shadow-sm'
    : 'bg-transparent'}"
>
  <div class="max-w-7xl mx-auto px-6 lg:px-8">
    <div class="flex items-center justify-between h-18 lg:h-20">
      <!-- Logo -->
      <a href="#inicio" onclick={() => scrollTo('#inicio')} class="flex flex-col leading-tight cursor-pointer rounded-md">
        <span class="font-serif text-2xl lg:text-[28px] tracking-tight {scrolled ? 'text-espresso' : 'text-white'}">Guática</span>
        <span class="text-[11px] font-medium tracking-[0.18em] uppercase {scrolled ? 'text-terra' : 'text-gold-light'}">Risaralda · PCC</span>
      </a>

      <!-- Desktop Nav -->
      <div class="hidden lg:flex items-center gap-8">
        {#each navItems as item}
          <button
            onclick={() => scrollTo(item.href)}
            aria-current={activeSection === item.href ? 'true' : undefined}
            class="relative text-sm font-medium tracking-wide transition-colors duration-300 group cursor-pointer rounded-md {activeSection === item.href
              ? (scrolled ? 'text-forest font-semibold' : 'text-white font-semibold')
              : (scrolled ? 'text-charcoal/70 hover:text-forest' : 'text-white/85 hover:text-white')}"
          >
            {item.label}
            <span
              class="absolute -bottom-1 left-0 h-0.5 transition-all duration-300 {activeSection === item.href
                ? 'w-full bg-gold'
                : 'w-0 group-hover:w-full bg-gold'}"
            ></span>
          </button>
        {/each}
      </div>

      <!-- CTA -->
      <div class="hidden lg:block">
        <a
          href="#booking"
          onclick={() => scrollTo('#booking')}
          class="inline-flex items-center px-6 py-2.5 bg-gold text-espresso text-sm font-bold rounded-full hover:bg-gold-light transition-all duration-300 hover:shadow-lg hover:shadow-gold/30"
        >
          Reserva
        </a>
      </div>

      <!-- Mobile Toggle -->
      <button
        bind:this={toggleButton}
        onclick={() => (mobileOpen = !mobileOpen)}
        class="lg:hidden flex flex-col gap-1.5 p-2 cursor-pointer rounded-md"
        aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={mobileOpen}
        aria-controls="mobile-menu"
      >
        <span class="block w-6 h-0.5 transition-all duration-300 {mobileOpen ? 'rotate-45 translate-y-2' : ''} {scrolled ? 'bg-espresso' : 'bg-white'}"></span>
        <span class="block w-6 h-0.5 transition-all duration-300 {mobileOpen ? 'opacity-0' : ''} {scrolled ? 'bg-espresso' : 'bg-white'}"></span>
        <span class="block w-6 h-0.5 transition-all duration-300 {mobileOpen ? '-rotate-45 -translate-y-2' : ''} {scrolled ? 'bg-espresso' : 'bg-white'}"></span>
      </button>
    </div>
  </div>

  <!-- Mobile Menu -->
  {#if mobileOpen}
    <div id="mobile-menu" bind:this={mobilePanel} class="lg:hidden bg-cream/98 backdrop-blur-lg border-t border-sage-dark animate-slide-down">
      <div class="px-6 py-6 space-y-4">
        {#each navItems as item}
          <button
            onclick={() => scrollTo(item.href)}
            aria-current={activeSection === item.href ? 'true' : undefined}
            class="block w-full text-left text-base font-medium text-charcoal/80 hover:text-forest transition-colors py-2 cursor-pointer"
          >
            {item.label}
          </button>
        {/each}
        <a
          href="#booking"
          onclick={() => (mobileOpen = false)}
          class="block w-full text-center px-6 py-3 bg-forest text-white text-sm font-semibold rounded-full mt-4"
        >
          Reserva
        </a>
      </div>
    </div>
  {/if}
</nav>
