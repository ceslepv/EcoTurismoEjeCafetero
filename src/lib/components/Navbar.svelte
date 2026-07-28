<script lang="ts">
  import { navItems } from '../data/content';

  let scrolled = $state(false);
  let mobileOpen = $state(false);

  function handleScroll() {
    scrolled = window.scrollY > 50;
  }

  function scrollTo(href: string) {
    mobileOpen = false;
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  }
</script>

<svelte:window onscroll={handleScroll} />

<nav
  class="fixed top-0 left-0 right-0 z-50 transition-all duration-500 {scrolled
    ? 'bg-cream/95 backdrop-blur-md shadow-sm'
    : 'bg-transparent'}"
>
  <div class="max-w-7xl mx-auto px-6 lg:px-8">
    <div class="flex items-center justify-between h-18 lg:h-20">
      <!-- Logo -->
      <a href="/" class="font-serif text-2xl lg:text-[28px] text-forest tracking-tight">
        Eje Cafetero
      </a>

      <!-- Desktop Nav -->
      <div class="hidden lg:flex items-center gap-10">
        {#each navItems as item}
          <button
            onclick={() => scrollTo(item.href)}
            class="relative text-sm font-medium tracking-wide text-charcoal/80 hover:text-forest transition-colors duration-300 group cursor-pointer"
          >
            {item.label}
            <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-terra transition-all duration-300 group-hover:w-full"></span>
          </button>
        {/each}
      </div>

      <!-- CTA -->
      <div class="hidden lg:block">
        <a
          href="#booking"
          class="inline-flex items-center px-6 py-2.5 bg-forest text-white text-sm font-semibold rounded-full hover:bg-forest-light transition-all duration-300 hover:shadow-lg hover:shadow-forest/20"
        >
          Plan Your Visit
        </a>
      </div>

      <!-- Mobile Toggle -->
      <button
        onclick={() => (mobileOpen = !mobileOpen)}
        class="lg:hidden flex flex-col gap-1.5 p-2 cursor-pointer"
        aria-label="Menu"
      >
        <span class="block w-6 h-0.5 bg-forest transition-all duration-300 {mobileOpen ? 'rotate-45 translate-y-2' : ''}"></span>
        <span class="block w-6 h-0.5 bg-forest transition-all duration-300 {mobileOpen ? 'opacity-0' : ''}"></span>
        <span class="block w-6 h-0.5 bg-forest transition-all duration-300 {mobileOpen ? '-rotate-45 -translate-y-2' : ''}"></span>
      </button>
    </div>
  </div>

  <!-- Mobile Menu -->
  {#if mobileOpen}
    <div class="lg:hidden bg-cream/98 backdrop-blur-lg border-t border-sage-dark animate-slide-down">
      <div class="px-6 py-6 space-y-4">
        {#each navItems as item}
          <button
            onclick={() => scrollTo(item.href)}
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
          Plan Your Visit
        </a>
      </div>
    </div>
  {/if}
</nav>
