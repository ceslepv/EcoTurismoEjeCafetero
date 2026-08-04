<script lang="ts">
  import { reveal } from '../actions';

  const pccMunicipalities = [
    'Apía',
    'Balboa',
    'Belén de Umbría',
    'Dosquebradas',
    'Guática',
    'La Celia',
    'Marsella',
    'Pereira',
    'Quinchía',
    'Santa Rosa de Cabal',
    'Santuario',
  ];

  // TODO: verificar con el PCC que la lista y la delimitación sigan vigentes.
</script>

<section id="mapa" class="bg-sage py-20 lg:py-28">
  <div class="max-w-7xl mx-auto px-6 lg:px-8">
    <div class="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
      <!-- Text -->
      <div class="space-y-6" use:reveal>
        <p class="text-terra font-semibold text-sm tracking-[0.2em] uppercase mb-4">Contexto geográfico</p>
        <h2 class="font-serif text-4xl md:text-5xl lg:text-[56px] text-charcoal leading-[1.1] tracking-tight">
          En el corazón del Paisaje Cultural Cafetero
        </h2>
        <p class="text-stone text-lg leading-relaxed">
          Guática hace parte del <strong class="text-charcoal font-semibold">Paisaje Cultural Cafetero (PCC)</strong>,
          declarado <strong class="text-charcoal font-semibold">Patrimonio de la Humanidad por la UNESCO en 2011</strong>.
          El área principal del PCC en Risaralda abarca 32.537 hectáreas y 108 veredas cafeteras.
        </p>
        <div>
          <h3 class="text-sm font-bold tracking-[0.2em] uppercase text-charcoal mb-4">
            Municipios del PCC en Risaralda
          </h3>
          <div class="flex flex-wrap gap-2">
            {#each pccMunicipalities as mun}
              <span class="inline-flex items-center px-3.5 py-1.5 rounded-full bg-forest/10 text-forest text-sm font-medium">
                {mun}
              </span>
            {/each}
          </div>
        </div>
      </div>

      <!-- Map -->
      <div
        class="rounded-3xl overflow-hidden shadow-xl shadow-forest/10 border border-sage-dark aspect-[4/3] lg:aspect-[4/3]"
        use:reveal={{ delay: 150 }}
      >
        <iframe
          title="Mapa de Guática, Risaralda y municipios vecinos del Paisaje Cultural Cafetero"
          src="https://www.openstreetmap.org/export/embed.html?bbox=-75.93%2C5.22%2C-75.62%2C5.44&layer=mapnik&marker=5.3164%2C-75.7983"
          class="w-full h-full"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  </div>
</section>
