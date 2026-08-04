<script lang="ts">
  import { cultureFeatures, gastronomyFeatures, musicFeatures } from '../data/content';
  import { photos } from '../data/images';
  import { reveal } from '../actions';

  const iconPaths: Record<string, string> = {
    coffee: 'M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8zm4-2v2m8-2v2M6 4v2m12-2v2',
    house: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1h-2z',
    tale: 'M12 3a4 4 0 00-4 4v1h8V7a4 4 0 00-4-4zm-6 9v5a2 2 0 002 2h8a2 2 0 002-2v-5m-2 2H8m4 2H8m8-5h4l1 5h-5m-8-5H4l-1 5h5',
    festival: 'M12 3l9 7h-9l-9 7 9-14zm0 0v18m-9-9h18m-4.5 9l1.5-3 1.5 3h-3zm-12 0l1.5-3L9 21H6z',
    plate: 'M12 21a9 9 0 100-18 9 9 0 000 18zm0-5a4 4 0 100-8 4 4 0 000 8z',
    fish: 'M2 12s3.5-4 6.5-4c2 0 3 1 3 1s1-1 3-1c3 0 6.5 4 6.5 4s-3.5 4-6.5 4c-2 0-3-1-3-1s-1 1-3 1c-3 0-6.5-4-6.5-4zm11.5 0a.5.5 0 100-1 .5.5 0 000 1z',
    flame: 'M12 21a7 7 0 01-7-7c0-3 2-5.5 4.5-7C9 10 10 11 10.5 12 11 9.5 12 7 14.5 5c1.5 2.5 3.5 5 3.5 9a7 7 0 01-7 7z',
    music: 'M9 18V5l12-2v13M9 18a3 3 0 11-3-3m12 3a3 3 0 11-3-3',
    guitar: 'M20.6 4.4a2 2 0 00-2.8 0l-1.3 1.3 2.8 2.8 1.3-1.3a2 2 0 000-2.8zM12 12l5.3-5.3M8.5 15.5a4 4 0 11-5.7 5.7 4 4 0 015.7-5.7z',
  };
</script>

<section id="experiences" class="bg-sand py-28 lg:py-40">
  <div class="max-w-7xl mx-auto px-6 lg:px-8">
    <!-- Cabecera: café + identidad PCC -->
    <div class="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
      <div class="relative" use:reveal={{ scale: 1.1, y: 0 }}>
        <div class="rounded-[1.5rem] aspect-[4/5] border border-espresso/15 shadow-xl shadow-espresso/10 p-3">
          <div class="w-full h-full overflow-hidden rounded-[1.1rem]">
            <img
              src={photos.coffee.src}
              alt="Recolección de café en el occidente de Risaralda, Paisaje Cultural Cafetero"
              class="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
        <div class="absolute -bottom-6 left-6 lg:left-8 bg-espresso text-white rounded-2xl px-5 py-4 shadow-xl shadow-espresso/30">
          <p class="font-serif text-2xl leading-none text-gold-light">2011</p>
          <p class="text-white/70 text-xs mt-1 tracking-wide uppercase">Patrimonio UNESCO · PCC</p>
        </div>
        <p class="text-stone text-[11px] mt-4 px-1">Cosecha de café en Risaralda · Foto: {photos.coffee.credit} ({photos.coffee.license})</p>
      </div>

      <div class="space-y-8" use:reveal={{ delay: 150 }}>
        <div>
          <p class="text-terra font-semibold text-sm tracking-[0.2em] uppercase mb-4">Patrimonio UNESCO · 2011</p>
          <h2 class="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal leading-[1.05] tracking-tight">
            Cultura Cafetera y PCC
          </h2>
          <p class="text-stone text-lg leading-relaxed mt-5">
            La colonización antioqueña del siglo XIX convirtió estas laderas en el
            <strong class="text-charcoal font-semibold">Paisaje Cultural Cafetero</strong>, reconocido por la UNESCO en 2011.
            Bahareque, café de sombrío y tradición oral se mantienen vivos en las
            veredas de Guática y sus vecinos.
          </p>
        </div>
        <div class="space-y-4" use:reveal={{ stagger: 0.08 }}>
          {#each cultureFeatures as feature}
            <div class="flex gap-4 items-start p-4 bg-white/70 rounded-2xl border border-espresso/15 group hover:bg-white hover:border-gold/40 transition-colors">
              <div class="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center shrink-0 group-hover:bg-gold/25 transition-colors">
                <svg class="w-6 h-6 text-terra" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d={iconPaths[feature.icon]} />
                </svg>
              </div>
              <div>
                <h3 class="font-serif text-lg text-charcoal mb-0.5">{feature.title}</h3>
                <p class="text-stone text-sm leading-relaxed">{feature.description}</p>
              </div>
            </div>
          {/each}
        </div>
        <a
          href="#agro"
          class="inline-flex items-center gap-2 text-forest font-semibold text-sm group cursor-pointer"
        >
          Descubre el campo de la región
          <svg class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>
    </div>

    <!-- Gastronomía -->
    <div class="mt-24 lg:mt-32">
      <div class="grid lg:grid-cols-5 gap-10 lg:gap-16 items-center">
        <div class="lg:col-span-2 relative" use:reveal={{ scale: 1.1, y: 0 }}>
          <div class="rounded-[1.5rem] aspect-[4/5] border border-espresso/15 shadow-xl shadow-espresso/10 p-3">
            <div class="w-full h-full overflow-hidden rounded-[1.1rem]">
              <img
                src={photos.bandeja.src}
                alt="Bandeja paisa servida en las fondas de la región cafetera"
                class="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
          <p class="text-stone text-[11px] mt-4 px-1">Bandeja paisa · Foto: {photos.bandeja.credit} ({photos.bandeja.license})</p>
        </div>
        <div class="lg:col-span-3" use:reveal={{ delay: 150 }}>
          <p class="text-terra font-semibold text-sm tracking-[0.2em] uppercase mb-4">Sabores de la montaña</p>
          <h3 class="font-serif text-3xl md:text-4xl text-charcoal leading-tight tracking-tight">
            Gastronomía cafetera
          </h3>
          <p class="text-stone text-lg leading-relaxed mt-4">
            La mesa del occidente de Risaralda es herencia de la colonización antioqueña:
            recetas de fogón, maíz y queso que acompañan la cosecha durante todo el año.
          </p>
          <div class="mt-8 space-y-4" use:reveal={{ stagger: 0.08 }}>
            {#each gastronomyFeatures as feature}
              <div class="flex gap-4 items-start p-4 bg-white/70 rounded-2xl border border-espresso/15 group hover:bg-white hover:border-gold/40 transition-colors">
                <div class="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center shrink-0 group-hover:bg-gold/25 transition-colors">
                  <svg class="w-6 h-6 text-terra" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d={iconPaths[feature.icon]} />
                  </svg>
                </div>
                <div>
                  <h4 class="font-serif text-lg text-charcoal mb-0.5">{feature.title}</h4>
                  <p class="text-stone text-sm leading-relaxed">{feature.description}</p>
                </div>
              </div>
            {/each}
          </div>
        </div>
      </div>
    </div>

    <!-- Música y folclor (espejo de la gastronomía) -->
    <div class="mt-24 lg:mt-32">
      <div class="grid lg:grid-cols-5 gap-10 lg:gap-16 items-center">
        <div class="lg:col-span-3 order-2 lg:order-1" use:reveal>
          <p class="text-terra font-semibold text-sm tracking-[0.2em] uppercase mb-4">Sonidos del territorio</p>
          <h3 class="font-serif text-3xl md:text-4xl text-charcoal leading-tight tracking-tight">
            Música y folclor
          </h3>
          <p class="text-stone text-lg leading-relaxed mt-4">
            Tiple, bandola y guabina: las cuerdas que acompañan las fiestas patronales y los
            encuentros de arriería del PCC.
          </p>
          <div class="mt-8 space-y-4" use:reveal={{ stagger: 0.08 }}>
            {#each musicFeatures as feature}
              <div class="flex gap-4 items-start p-4 bg-white/70 rounded-2xl border border-espresso/15 group hover:bg-white hover:border-gold/40 transition-colors">
                <div class="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center shrink-0 group-hover:bg-gold/25 transition-colors">
                  <svg class="w-6 h-6 text-terra" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d={iconPaths[feature.icon]} />
                  </svg>
                </div>
                <div>
                  <h4 class="font-serif text-lg text-charcoal mb-0.5">{feature.title}</h4>
                  <p class="text-stone text-sm leading-relaxed">{feature.description}</p>
                </div>
              </div>
            {/each}
          </div>
        </div>
        <div class="lg:col-span-2 relative order-1 lg:order-2" use:reveal={{ delay: 150, scale: 1.1, y: 0 }}>
          <div class="rounded-[1.5rem] aspect-[4/5] border border-espresso/15 shadow-xl shadow-espresso/10 p-3">
            <div class="w-full h-full overflow-hidden rounded-[1.1rem]">
              <img
                src={photos.tiple.src}
                alt="Tiple, instrumento de cuerda de la música andina colombiana"
                class="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
          <p class="text-stone text-[11px] mt-4 px-1">Tiple colombiano · Foto: {photos.tiple.credit} ({photos.tiple.license})</p>
        </div>
      </div>
    </div>
  </div>
</section>
