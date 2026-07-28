<script lang="ts">
  const currentYear = new Date().getFullYear();

  const discoverLinks = [
    { label: 'Conservation Efforts', href: '#conservation' },
    { label: 'Local Cooperatives', href: '#cooperatives' },
    { label: 'Travel Guidelines', href: '#guidelines' },
  ];

  const infoLinks = [
    { label: 'Privacy Policy', href: '#privacy' },
    { label: 'Contact Us', href: '#contact' },
  ];
</script>

<footer class="bg-parchment border-t border-terra/10">
  <div class="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
    <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
      <!-- Brand -->
      <div class="lg:col-span-2 space-y-5">
        <h3 class="font-serif text-2xl text-forest">Eje Cafetero</h3>
        <p class="text-stone text-sm leading-relaxed max-w-sm">
          Preservando el corazón de los Andes a través de un turismo que honra la vida.
        </p>
        <div class="flex gap-3">
          <a
            href="#web"
            class="w-10 h-10 rounded-full bg-terra/10 flex items-center justify-center text-terra hover:bg-terra/20 transition-colors"
            aria-label="Sitio web"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
            </svg>
          </a>
          <a
            href="mailto:hola@ejecafetero.com"
            class="w-10 h-10 rounded-full bg-terra/10 flex items-center justify-center text-terra hover:bg-terra/20 transition-colors"
            aria-label="Email"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </a>
        </div>
      </div>

      <!-- Discover -->
      <div>
        <h4 class="text-xs font-bold tracking-[0.2em] uppercase text-charcoal mb-5">Descubre</h4>
        <ul class="space-y-3">
          {#each discoverLinks as link}
            <li>
              <a href={link.href} class="text-stone text-sm hover:text-forest transition-colors">
                {link.label}
              </a>
            </li>
          {/each}
        </ul>
      </div>

      <!-- Info -->
      <div>
        <h4 class="text-xs font-bold tracking-[0.2em] uppercase text-charcoal mb-5">Información</h4>
        <ul class="space-y-3">
          {#each infoLinks as link}
            <li>
              <a href={link.href} class="text-stone text-sm hover:text-forest transition-colors">
                {link.label}
              </a>
            </li>
          {/each}
        </ul>
      </div>
    </div>

    <!-- Bottom Bar -->
    <div class="mt-16 pt-8 border-t border-terra/10 flex flex-col sm:flex-row justify-between items-center gap-4">
      <p class="text-stone text-xs">© {currentYear} Eje Cafetero. Todos los derechos reservados.</p>
      <p class="text-stone/60 text-xs">Hecho con ❤️ en Colombia</p>
    </div>
  </div>
</footer>
