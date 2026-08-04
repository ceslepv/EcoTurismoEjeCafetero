<script lang="ts">
  import { destinations } from '../data/content';
  import { reveal } from '../actions';
  import { onMount, onDestroy } from 'svelte';
  import type { Map as LeafletMap } from 'leaflet';

  let mapEl: HTMLDivElement;
  let map: LeafletMap | null = null;
  let mapReady = $state(false);

  // Cabeceras departamentales para dar contexto al Eje Cafetero.
  // TODO: verificar coordenadas con fuente oficial.
  const anchors = [
    { name: 'Pereira', region: 'Risaralda', lat: 4.813, lng: -75.696 },
    { name: 'Manizales', region: 'Caldas', lat: 5.07, lng: -75.514 },
    { name: 'Armenia', region: 'Quindío', lat: 4.534, lng: -75.681 },
  ];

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

  onMount(async () => {
    const L = await import('leaflet');
    await import('leaflet/dist/leaflet.css');

    map = L.map(mapEl, { scrollWheelZoom: false }).setView([5.0, -75.62], 8);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors',
    }).addTo(map);

    // Puntos de destino (municipios) con marcador estilizado
    for (const dest of destinations) {
      if (!dest.coordenadas) continue;
      const main = dest.id === 'guatica';
      const icon = L.divIcon({
        className: 'map-pin-wrap',
        html: `
          <div class="map-pin ${main ? 'map-pin--main' : ''}">
            <span class="map-pin__label">${dest.name}</span>
          </div>`,
        iconSize: [0, 0],
        iconAnchor: [0, 0],
      });
      L.marker([dest.coordenadas.lat, dest.coordenadas.lng], { icon })
        .addTo(map)
        .bindPopup(`<strong>${dest.name}</strong><br/>${dest.description}`);
    }

    // Cabeceras departamentales como puntos
    for (const anchor of anchors) {
      L.circleMarker([anchor.lat, anchor.lng], {
        radius: 7,
        color: '#5A6B33',
        weight: 2,
        fillColor: '#F1E8D6',
        fillOpacity: 1,
      })
        .addTo(map)
        .bindPopup(`<strong>${anchor.name}</strong> · ${anchor.region}`);
    }

    map.on('click', () => {
      map?.scrollWheelZoom.enable();
    });

    mapReady = true;
  });

  onDestroy(() => {
    map?.remove();
    map = null;
  });
</script>

<section id="mapa" class="bg-sand py-28 lg:py-40">
  <div class="max-w-7xl mx-auto px-6 lg:px-8">
    <div class="grid lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">
      <!-- Text -->
      <div class="space-y-6 self-center" use:reveal={{ stagger: 0.1 }}>
        <p class="text-terra font-semibold text-sm tracking-[0.2em] uppercase mb-4">Contexto geográfico</p>
        <h2 class="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal leading-[1.05] tracking-tight">
          El Eje Cafetero, en un vistazo
        </h2>
        <p class="text-stone text-lg leading-relaxed">
          Guática se encuentra en el occidente de <strong class="text-charcoal font-semibold">Risaralda</strong>,
          una de las regiones del <strong class="text-charcoal font-semibold">Paisaje Cultural Cafetero</strong>,
          declarado <strong class="text-charcoal font-semibold">Patrimonio de la Humanidad por la UNESCO en 2011</strong>.
          El área principal del PCC en Risaralda abarca 32.537 hectáreas y 108 veredas cafeteras.
        </p>
        <p class="text-stone text-base leading-relaxed">
          Los marcadores muestran los municipios de la zona y las cabeceras departamentales
          (Pereira, Manizales y Armenia). Haz clic en un punto para ver su detalle.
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
        class="rounded-[1.5rem] overflow-hidden shadow-xl shadow-espresso/10 border border-espresso/10 relative"
        use:reveal={{ delay: 150 }}
      >
        <div bind:this={mapEl} class="h-96 lg:h-full lg:min-h-[520px] w-full" role="application" aria-label="Mapa interactivo del Eje Cafetero"></div>
        {#if !mapReady}
          <div class="absolute inset-0 flex items-center justify-center bg-sand">
            <span class="text-stone text-sm animate-pulse">Cargando mapa…</span>
          </div>
        {/if}
      </div>
    </div>
  </div>
</section>

<style>
  :global(.map-pin-wrap) {
    background: transparent;
    border: none;
  }

  :global(.map-pin) {
    position: relative;
    transform: translate(-50%, -100%);
    width: 22px;
    height: 22px;
    background: var(--color-cherry, #a63a2b);
    border: 2.5px solid #fff;
    border-radius: 9999px 9999px 9999px 9999px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.45);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }

  :global(.map-pin--main) {
    background: var(--color-terra, #96613a);
    width: 26px;
    height: 26px;
  }

  :global(.map-pin__label) {
    position: absolute;
    top: -30px;
    left: 50%;
    transform: translateX(-50%);
    white-space: nowrap;
    font-size: 11px;
    font-weight: 600;
    color: var(--color-forest-dark, #12281b);
    background: #fff;
    padding: 2px 8px;
    border-radius: 9999px;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
    opacity: 0;
    transition: opacity 0.2s ease;
    pointer-events: none;
  }

  :global(.map-pin:hover .map-pin__label) {
    opacity: 1;
  }

  :global(.map-pin) {
    animation: map-pin-pulse 2.4s ease-in-out infinite;
  }

  :global(.map-pin--main) {
    animation-duration: 1.8s;
  }

  @keyframes map-pin-pulse {
    0%,
    100% {
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.45), 0 0 0 0 rgba(166, 58, 43, 0.45);
    }
    50% {
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.45), 0 0 0 12px rgba(166, 58, 43, 0);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    :global(.map-pin) {
      animation: none;
    }
  }

  :global(.leaflet-popup-content) {
    font-family: var(--font-sans, Manrope, system-ui, sans-serif);
    font-size: 13px;
    line-height: 1.4;
  }
</style>
