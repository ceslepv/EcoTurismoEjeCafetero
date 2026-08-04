<script lang="ts">
  import { photos } from '../data/images';
  import { reveal } from '../actions';

  const currentYear = new Date().getFullYear();

  const discoverLinks = [
    { label: 'Destinos', href: '#destinations' },
    { label: 'Cultura Cafetera', href: '#experiences' },
    { label: 'El Campo', href: '#agro' },
    { label: 'Biodiversidad', href: '#biodiversity' },
    { label: 'Mapa del PCC', href: '#mapa' },
  ];

  const infoLinks = [
    { label: 'Impacto', href: '#impact' },
    { label: 'Reservas', href: '#booking' },
    { label: 'Comunidad', href: '#community' },
    { label: 'Escríbenos', href: 'mailto:hola@ejecafetero.com' },
  ];
</script>

<footer class="bg-espresso text-white/75">
  <div class="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
    <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8" use:reveal={{ stagger: 0.08 }}>
      <!-- Brand -->
      <div class="lg:col-span-2 space-y-5">
        <h3 class="font-serif text-2xl text-white">Guática, Risaralda</h3>
        <p class="text-white/70 text-sm leading-relaxed max-w-sm">
          El pueblo más antiguo de Risaralda y su vereda, en el corazón del
          Paisaje Cultural Cafetero declarado Patrimonio de la Humanidad.
        </p>
        <div class="flex gap-3">
          <a
            href="#experiences"
            class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/85 hover:bg-gold hover:text-espresso transition-colors"
            aria-label="Explorar experiencias"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
            </svg>
          </a>
          <a
            href="mailto:hola@ejecafetero.com"
            class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/85 hover:bg-gold hover:text-espresso transition-colors"
            aria-label="Enviar correo"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </a>
        </div>
      </div>

      <!-- Discover -->
      <div>
        <h4 class="text-xs font-bold tracking-[0.2em] uppercase text-white mb-5">Descubre</h4>
        <ul class="space-y-3">
          {#each discoverLinks as link}
            <li>
              <a href={link.href} class="text-white/70 text-sm hover:text-gold-light transition-colors">
                {link.label}
              </a>
            </li>
          {/each}
        </ul>
      </div>

      <!-- Info -->
      <div>
        <h4 class="text-xs font-bold tracking-[0.2em] uppercase text-white mb-5">Información</h4>
        <ul class="space-y-3">
          {#each infoLinks as link}
            <li>
              <a href={link.href} class="text-white/70 text-sm hover:text-gold-light transition-colors">
                {link.label}
              </a>
            </li>
          {/each}
        </ul>
      </div>
    </div>

    <!-- Photo credits -->
    <div class="mt-16 pt-8 border-t border-white/10">
      <h4 class="text-xs font-bold tracking-[0.2em] uppercase text-white mb-4">Fotografías</h4>
      <p class="text-white/60 text-xs leading-relaxed max-w-4xl">
        Fotografías de
        {#each Object.entries(photos) as [label, photo], i}
          <a href={photo.href} target="_blank" rel="noopener noreferrer" class="text-white/80 underline underline-offset-2 hover:text-gold-light transition-colors">
            {photo.credit}
          </a>
          ({photo.license}){i < Object.keys(photos).length - 1 ? ' · ' : ''}
        {/each}
        vía Wikimedia Commons.
      </p>
    </div>

    <!-- Bottom Bar -->
    <div class="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
      <p class="text-white/70 text-xs">© {currentYear} Guática, Risaralda. Todos los derechos reservados.</p>
      <p class="text-white/60 text-xs">Turismo regenerativo en el Paisaje Cultural Cafetero</p>
    </div>
  </div>
</footer>
