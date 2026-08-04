<script lang="ts">
  import { reveal } from '../actions';

  const socialLinks = [
    {
      label: 'YouTube',
      description: 'Historias de caficultores y paisajes en video',
      href: 'https://www.youtube.com',
      icon: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
    },
    {
      label: 'Facebook',
      description: 'Únete a viajeros y familias cafeteras',
      href: 'https://www.facebook.com',
      icon: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
    },
    {
      label: 'Instagram',
      description: 'Fotografías del día a día en la montaña',
      href: 'https://www.instagram.com',
      icon: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0 10.162a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z',
    },
  ];
</script>

<section id="community" class="bg-parchment py-24 lg:py-32">
  <div class="max-w-5xl mx-auto px-6 lg:px-8 text-center" use:reveal>
    <p class="text-terra font-semibold text-sm tracking-[0.2em] uppercase mb-4">Comunidad</p>
    <h2 class="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal leading-[1.05] tracking-tight mb-5">
      Conecta con la comunidad de Guática
    </h2>
    <p class="text-stone text-lg max-w-2xl mx-auto mb-12">
      Caficultores, paneleros y guías locales abren sus fincas y veredas para que
      conozcas el campo de verdad. Elige cómo quieres acompañarnos.
    </p>
    <div class="grid sm:grid-cols-3 gap-5" use:reveal={{ delay: 150 }}>
      {#each socialLinks as link, i}
        <a
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          class="group flex flex-col items-center gap-4 p-8 bg-white/70 rounded-[1.5rem] border border-espresso/15 shadow-sm shadow-espresso/5 hover:bg-white hover:shadow-xl hover:shadow-espresso/10 hover:-translate-y-1.5 transition-all duration-300"
          use:reveal={{ delay: 200 + i * 100 }}
          aria-label={`${link.label}: ${link.description}`}
        >
          <div class="w-14 h-14 rounded-2xl bg-gold/15 flex items-center justify-center group-hover:bg-gold/25 transition-colors">
            <svg class="w-7 h-7 text-terra-dark" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d={link.icon} />
            </svg>
          </div>
          <div class="space-y-1">
            <h3 class="font-serif text-xl text-charcoal">{link.label}</h3>
            <p class="text-stone text-sm leading-relaxed max-w-xs">{link.description}</p>
          </div>
          <span class="inline-flex items-center gap-1.5 text-sm font-semibold text-forest">
            Explorar
            <svg class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
        </a>
      {/each}
    </div>
  </div>
</section>
