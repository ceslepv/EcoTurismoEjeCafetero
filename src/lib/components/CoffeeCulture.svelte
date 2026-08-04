<script lang="ts">
  import { cultureFeatures } from '../data/content';
  import { photos } from '../data/images';
  import { reveal } from '../actions';

  const iconPaths: Record<string, string> = {
    coffee: 'M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8zm4-2v2m8-2v2M6 4v2m12-2v2',
    house: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1h-2z',
    tale: 'M12 3a4 4 0 00-4 4v1h8V7a4 4 0 00-4-4zm-6 9v5a2 2 0 002 2h8a2 2 0 002-2v-5m-2 2H8m4 2H8m8-5h4l1 5h-5m-8-5H4l-1 5h5',
    festival: 'M12 3l9 7h-9l-9 7 9-14zm0 0v18m-9-9h18m-4.5 9l1.5-3 1.5 3h-3zm-12 0l1.5-3L9 21H6z',
  };
</script>

<section id="experiences" class="bg-parchment py-20 lg:py-28">
  <div class="max-w-7xl mx-auto px-6 lg:px-8">
    <div class="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
      <!-- Image -->
      <div class="rounded-3xl overflow-hidden aspect-[4/5] shadow-xl shadow-forest/10" use:reveal>
        <img
          src={photos.coffee.src}
          alt="Recolección de café en el occidente de Risaralda, Paisaje Cultural Cafetero"
          class="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />
        <p class="text-stone text-[11px] mt-2 px-1">Cosecha de café en Risaralda · Foto: {photos.coffee.credit} ({photos.coffee.license})</p>
      </div>

      <!-- Text Content -->
      <div class="space-y-8" use:reveal={{ delay: 150 }}>
        <div>
          <p class="text-terra font-semibold text-sm tracking-[0.2em] uppercase mb-4">Patrimonio UNESCO · 2011</p>
          <h2 class="font-serif text-4xl md:text-5xl lg:text-[56px] text-charcoal leading-[1.1] tracking-tight">
            Cultura Cafetera y PCC
          </h2>
        </div>
        <p class="text-stone text-lg leading-relaxed">
          La colonización antioqueña del siglo XIX convirtió estas laderas en el
          <strong class="text-charcoal font-semibold">Paisaje Cultural Cafetero</strong>, reconocido por la UNESCO en 2011.
          Bahareque, café de sombrío y tradición oral se mantienen vivos en las
          veredas de Guática y sus vecinos.
        </p>
        <div class="space-y-6">
          {#each cultureFeatures as feature}
            <div class="flex gap-5 p-5 bg-white/60 rounded-2xl hover:bg-white transition-all duration-300 hover:shadow-md group">
              <div class="w-14 h-14 rounded-xl bg-forest/10 flex items-center justify-center shrink-0 group-hover:bg-forest/20 transition-colors">
                <svg class="w-7 h-7 text-forest" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d={iconPaths[feature.icon]} />
                </svg>
              </div>
              <div>
                <h3 class="font-serif text-xl text-charcoal mb-1">{feature.title}</h3>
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
  </div>
</section>
