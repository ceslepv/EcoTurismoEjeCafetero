export interface Photo {
  /** URL de la miniatura servida desde Wikimedia Commons. */
  src: string;
  /** Autor para atribución (requisito CC BY / CC BY-SA). */
  credit: string;
  /** Licencia abreviada. */
  license: string;
  /** Página del archivo en Wikimedia Commons. */
  href: string;
}

export const photos: Record<string, Photo> = {
  hero: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Gu%C3%A1tica_visto_desde_la_Via_Anserma_-_Riosucio_-_panoramio.jpg/1920px-Gu%C3%A1tica_visto_desde_la_Via_Anserma_-_Riosucio_-_panoramio.jpg',
    credit: 'rothware',
    license: 'CC BY-SA 3.0',
    href: 'https://commons.wikimedia.org/wiki/File:Gu%C3%A1tica_visto_desde_la_Via_Anserma_-_Riosucio_-_panoramio.jpg',
  },
  guatica: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Los_Chorros.jpg/1280px-Los_Chorros.jpg',
    credit: 'Frague15',
    license: 'CC BY-SA 4.0',
    href: 'https://commons.wikimedia.org/wiki/File:Los_Chorros.jpg',
  },
  quinchia: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Cerro_Batero_Quinch%C3%ADa.jpg/1280px-Cerro_Batero_Quinch%C3%ADa.jpg',
    credit: 'Luisdiazcalle',
    license: 'CC BY-SA 4.0',
    href: 'https://commons.wikimedia.org/wiki/File:Cerro_Batero_Quinch%C3%ADa.jpg',
  },
  'belen-de-umbria': {
    src: 'https://upload.wikimedia.org/wikipedia/commons/f/f5/Iglesia_Belen_Umbria_Risalada.JPG',
    credit: 'Camiloo.97',
    license: 'CC BY-SA 3.0',
    href: 'https://commons.wikimedia.org/wiki/File:Iglesia_Belen_Umbria_Risalada.JPG',
  },
  mistrato: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Iglesia_de_San_Antonio_del_Cham%C3%AD.JPG/1280px-Iglesia_de_San_Antonio_del_Cham%C3%AD.JPG',
    credit: 'Arboleda9106',
    license: 'CC BY-SA 3.0',
    href: 'https://commons.wikimedia.org/wiki/File:Iglesia_de_San_Antonio_del_Cham%C3%AD.JPG',
  },
  apia: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Ap%C3%ADa_-_Risaralda_%2813961150287%29.jpg/1280px-Ap%C3%ADa_-_Risaralda_%2813961150287%29.jpg',
    credit: 'Alejandro Bayer Tamayo',
    license: 'CC BY-SA 2.0',
    href: 'https://commons.wikimedia.org/wiki/File:Ap%C3%ADa_-_Risaralda_(13961150287).jpg',
  },
  coffee: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/2/27/Produccion_de_cafe_-_Risaralda_2.jpg',
    credit: 'Colombia Turiscol',
    license: 'CC BY 2.0',
    href: 'https://commons.wikimedia.org/wiki/File:Produccion_de_cafe_-_Risaralda_2.jpg',
  },
  colibri: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Colibri_coruscans_Colibr%C3%AD_chill%C3%B3n_Sparkling_Violetear_%286198838069%29.jpg/1280px-Colibri_coruscans_Colibr%C3%AD_chill%C3%B3n_Sparkling_Violetear_%286198838069%29.jpg',
    credit: 'Félix Uribe',
    license: 'CC BY-SA 2.0',
    href: 'https://commons.wikimedia.org/wiki/File:Colibri_coruscans_Colibr%C3%AD_chill%C3%B3n_Sparkling_Violetear_(6198838069).jpg',
  },
  orquidea: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Orqu%C3%ADdea-1.jpg/1280px-Orqu%C3%ADdea-1.jpg',
    credit: 'Edgar',
    license: 'CC BY-SA 2.0',
    href: 'https://commons.wikimedia.org/wiki/File:Orqu%C3%ADdea-1.jpg',
  },
  'bosque-niebla': {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Bosque_de_niebla_-_panoramio.jpg/1280px-Bosque_de_niebla_-_panoramio.jpg',
    credit: 'calorama',
    license: 'CC BY-SA 3.0',
    href: 'https://commons.wikimedia.org/wiki/File:Bosque_de_niebla_-_panoramio.jpg',
  },
  bandeja: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Bandeja_paisa_30062011.jpg/960px-Bandeja_paisa_30062011.jpg',
    credit: 'Dtarazona',
    license: 'CC BY-SA 3.0',
    href: 'https://commons.wikimedia.org/wiki/File:Bandeja_paisa_30062011.jpg',
  },
  tiple: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/8/83/Tiple.jpg',
    credit: 'Andrés Cabrera',
    license: 'CC BY-SA 3.0',
    href: 'https://commons.wikimedia.org/wiki/File:Tiple.jpg',
  },
};
