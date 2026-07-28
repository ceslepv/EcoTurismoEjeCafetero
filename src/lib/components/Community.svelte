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

  const socialLinks = [
    {
      label: 'Explora Historias en YouTube',
      href: '#youtube',
      icon: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
      color: 'text-red-500',
    },
    {
      label: 'Únete a la Comunidad en Facebook',
      href: '#facebook',
      icon: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
      color: 'text-blue-600',
    },
  ];
</script>

<section bind:this={sectionEl} class="bg-parchment py-20 lg:py-28">
  <div class="max-w-4xl mx-auto px-6 lg:px-8 text-center {visible ? 'animate-fade-in-up' : 'opacity-0'}">
    <h2 class="font-serif text-4xl md:text-5xl lg:text-[56px] text-charcoal leading-[1.1] tracking-tight mb-12">
      Conecta con nuestra comunidad
    </h2>
    <div class="flex flex-col sm:flex-row gap-4 justify-center">
      {#each socialLinks as link}
        <a
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-3 px-8 py-4 bg-forest text-white text-base font-semibold rounded-full hover:bg-forest-light transition-all duration-300 hover:shadow-lg hover:shadow-forest/20 group"
        >
          <svg class="w-5 h-5 {link.color}" fill="currentColor" viewBox="0 0 24 24">
            <path d={link.icon} />
          </svg>
          {link.label}
        </a>
      {/each}
    </div>
  </div>
</section>
