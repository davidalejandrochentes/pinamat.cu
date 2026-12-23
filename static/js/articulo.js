/**
 * Cargador dinámico de artículos del blog
 * Carga el contenido del artículo basado en el parámetro URL ?articulo=slug
 */
(function () {
  'use strict';

  // Datos de los artículos
  const articles = {
    'granulometria-aridos': {
      category: 'Guías técnicas',
      title: 'Granulometría de áridos: qué mezcla usar según el tipo de hormigón',
      author: 'Laboratorio de Calidad PINARMAT',
      meta: '12 DIC 2026 · 4 min de lectura',
      image: 'https://lh3.googleusercontent.com/aida/ALJJyrCLVhfY9F8bw6gvEye4JxfNnQkvXybNzFvImpANcsG277hMvcVTjio78NMwliprdC0aBILIUfG_n3x8355uxUyCjyuOkYxVR-jCC-h-SmpFpf6u9_9TxVFa_wAVU6IYxbTNCVaeAvqXgAgsp3JT7RXg8oKRrIFub8s0JR_cREQo6rw3lpuh5raJsLnk-JokVet821olCv-47lK0SAcHXptDTSmvDZYlPlCEu6qzgjS6ZdMjo0o',
      alt: 'Áridos clasificados en cantera de Pinar del Río',
      lead: 'La resistencia final de cualquier elemento de hormigón depende en gran medida de la correcta combinación entre árido grueso, árido fino y relación agua-cemento.',
      sections: [
        {
          heading: '1. Hormigón estructural en columnas y losas',
          text: 'Se recomienda utilizar piedra de hormigón o gravilla clasificada junto con arena artificial o beneficiada libre de arcillas, logrando una mezcla compacta y trabajable.'
        },
        {
          heading: '2. Bases viales, rellenos y hormigones pobres',
          text: 'El rajón de voladura, el granito triturado y el polvo de piedra ofrecen excelente capacidad portante y drenaje para cimentaciones, aceras y caminos.'
        }
      ],
      tip: 'Solicite siempre el certificado granulométrico del lote en planta cuando ejecute fundiciones estructurales de cubierta o columnas.'
    },
    'morteros-secos': {
      category: 'Guías técnicas',
      title: 'Ventajas de los morteros secos premezclados frente al preparado manual',
      author: 'Departamento Técnico PINARMAT',
      meta: '04 DIC 2026 · 5 min de lectura',
      image: 'https://lh3.googleusercontent.com/aida/ALJJyrAfnfbGlEaVdPBvnQbaiQfghU3Gi81c0L2cz0JTyy8hbaDVHVoZobfgkLfm5C0l_MVBuNUjGEW-oJz_jDykea3tCm-XqfxTn5oAX1FxmUeqNW5sOqqKgc4pU8-_GnzrxzxfchAq9UT00V4JCCP1hfFC0ffHCsvBaYZDKUO6RvCdST0LvVMUeHZZasqCcCtktgbDZVUIwYPpbYH3-ApcrKpzqEeU62pwYXYA-YZ6J0sY3aCMw_IDFlzoCPpBzRKcLSZNUlUI',
      alt: 'Sacos de morteros secos dosificados en planta',
      lead: 'Los morteros secos dosificados en planta eliminan las variaciones de proporción en obra y garantizan uniformidad desde el primer hasta el último saco.',
      sections: [
        {
          heading: '1. Menor desperdicio y limpieza en obra',
          text: 'Al requerir únicamente la adición de agua limpia según especificación, se reduce la pérdida de arena y cemento por almacenamiento a la intemperie.'
        },
        {
          heading: '2. Soluciones específicas por aplicación',
          text: 'Contamos con mortero fino y grueso para repello, mortero cola y pegaporcelano para enchapes de alta adherencia, junteadores y estucos finos.'
        }
      ],
      tip: 'Respete el tiempo de reposo tras el amasado inicial (5 minutos) para activar los aditivos retenedores de agua antes de aplicar con llana.'
    },
    'recuperacion-molinos': {
      category: 'Innovación',
      title: 'Recuperación de molinos y prensas para sostener la producción local',
      author: 'Dirección Industrial PINARMAT',
      meta: '26 NOV 2026 · 3 min de lectura',
      image: 'https://lh3.googleusercontent.com/aida/ALJJyrAsk_X4Hzp8yxFiN1kiQGhlFxjbrQW684Y5ZnoEfOixEHfX0EnQVjvABKC5gpyiL8dAy7jg86o-pbUtBbHe-Y0VLK8hCggbjUES02vqVkal8PhRa9wIbDA5QYIhABkn6gwdGJiFino0eitdhDk_rKK-irJFH-2JBjp5d8cXubVuxSMDIKo00U9gsNIdON4LDbwwKu-AU9QW-PEdDFcpSQEmWDkKMyAGvvNfceYj_3stARBs1lmlKmgKlgnB',
      alt: 'Planta industrial PINARMAT en funcionamiento',
      lead: 'El mantenimiento planificado y las soluciones de innovación técnica permiten mantener operativas las líneas de trituración y vibrocompactación en Pinar del Río.',
      sections: [
        {
          heading: '1. Sustitución de piezas de desgaste',
          text: 'Brigadas especializadas recuperan muelas, cribas y moldes de bloques mediante soldadura técnica y mecanizado local, reduciendo tiempos de parada.'
        },
        {
          heading: '2. Continuidad para entregas provinciales',
          text: 'Gracias a esta estabilidad operativa se garantiza el suministro constante hacia obras sociales, viviendas y proyectos hidráulicos del territorio.'
        }
      ],
      tip: 'Cada parada preventiva programada prolonga la vida útil de los equipos y mejora la uniformidad dimensional de los prefabricados.'
    },
    'economia-circular': {
      category: 'Sostenibilidad',
      title: 'Aprovechamiento de polvo remolido y economía circular en planta',
      author: 'Gestión Ambiental PINARMAT',
      meta: '15 NOV 2026 · 4 min de lectura',
      image: 'https://lh3.googleusercontent.com/aida/ALJJyrDaKUcFD63WyBVc9yV1s8m3oHyIroj6RyfI1PGvvxu4cN1pdvI2bl2PcE5_hPhUOyL_W1nwhHMW0N3lu1A52AQLTKGvEOMwZ3WtzATRj45-R6tsJEmiyNnqcyp_VxiaPEwVdK5-q4tZNY1sMVJahZUKRkb0FTZOnFwiJdxJhKPfStG-reTS31oSuNjlyoEQjXX6l6akMevkZjUTo0XBAbSx7mfhujwXv6diul-WQxUjy8_UonMVJkym',
      alt: 'Piezas de terrazo y adoquines fabricados en planta',
      lead: 'Reincorporar los finos minerales generados durante la trituración permite fabricar piezas de alta densidad y disminuir la acumulación de residuales en cantera.',
      sections: [
        {
          heading: '1. Finos minerales en prefabricados y terrazos',
          text: 'El polvo de piedra y el polvo remolido dosificados adecuadamente aportan compacidad a losetas, adoquines y torchos de colores.'
        },
        {
          heading: '2. Comercialización de desechos reciclables',
          text: 'Como parte de nuestras actividades complementarias, gestionamos productos de lento movimiento y materiales recuperables para su reutilización.'
        }
      ],
      tip: 'La economía circular en materiales de construcción reduce costos energéticos y aprovecha al máximo cada tonelada extraída.'
    },
    'pisos-hidraulicos': {
      category: 'Guías técnicas',
      title: 'Instalación y cuidado de losetas hidráulicas y baldosas pulidas',
      author: 'Equipo Técnico PINARMAT',
      meta: '02 NOV 2026 · 6 min de lectura',
      image: 'https://lh3.googleusercontent.com/aida/ALJJyrBclVR7tD1G6ehJT8NX3lFsGMaWFIposobXy9-B3bFSCeaqetwBDqG-fsKWF4xbo8IU6oSHHTveCUKZqFxpdlUnieUlfe2JiuEG6Q8b_rNBXW8ZRRtDojgwmdKy0CArC0nBGP-h7er3gH4RaoWEv4q9-tI953EZ35OQ8hMsaTwg3XGjuDvonzJQYtY7QMQxA2lZqrA8zrAvZBUWkChblMW1nJLei0Kj679Pfiu-XZYlVqTrlxszyCEdyMHWTzUH',
      alt: 'Pisos de losetas hidráulicas y baldosas pulidas',
      lead: 'Las baldosas pulidas y losetas hidráulicas ofrecen décadas de durabilidad cuando se colocan sobre una base nivelada y se protegen correctamente tras la junta.',
      sections: [
        {
          heading: '1. Nivelación del contrapiso y mortero de asiento',
          text: 'Asegure una superficie firme, limpia y nivelada; utilice mortero de cemento-arena con espesor uniforme y golpee suavemente con mazo de goma.'
        },
        {
          heading: '2. Junteado y limpieza posterior',
          text: 'Rellene las juntas con mortero junteador después de 24 horas y retire los excesos con esponja húmeda antes de que fragüen sobre la cara vista.'
        }
      ],
      tip: 'Evite limpiadores ácidos en baldosas hidráulicas; utilice agua y jabón neutro para conservar la pigmentación mineral intacta.'
    },
    'logistica-provincial': {
      category: 'Actualidad',
      title: 'Logística provincial: coordinación de flota para obras de vivienda',
      author: 'Operaciones y Transporte PINARMAT',
      meta: '20 OCT 2026 · 3 min de lectura',
      image: 'https://lh3.googleusercontent.com/aida/ALJJyrAgrUwKmvrqIZ6kArWTimY7bz0xfrFb6xRotEr2wbJq3LCFMRgesTjgMl6yrLaLW3ciMs5rC1rz1P8TT-To8t0a4R5BMLFl5VO4ZA9ztPewDc6iYJhX8QGMXCoed3-n6RkIRIQjHWXOpOCsbn3hKDWztXjQBkOkA3gfrObD6medjMGMD7tjnhUt_2cDpzwtACu_TpmD_M9Mo5Qcs4ddAVex65hdwgiIT-dKZd6xh_XFW6LP7myv_UCuViI',
      alt: 'Flota de camiones y maquinaria pesada de PINARMAT',
      lead: 'La sincronización entre plantas productoras y medios de transporte especializados asegura entregas puntuales a pie de obra en los municipios pinareños.',
      sections: [
        {
          heading: '1. Flota dedicada por tipo de carga',
          text: 'Contamos con camiones volteo para áridos a granel, planchas para bloques y carpintería, silos para cemento y zorra para maquinaria pesada.'
        },
        {
          heading: '2. Contratación directa y transparente',
          text: 'Las entidades estatales, proyectos locales y clientes contratan directamente en nuestras oficinas comerciales según disponibilidad y rutas programadas.'
        }
      ],
      tip: 'Coordine con antelación el acceso de camiones pesados y las condiciones de descarga en obra para agilizar la entrega.'
    }
  };

  // Cargar artículo basado en parámetro URL
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('articulo');
  const data = slug && articles[slug];

  if (data) {
    document.title = data.title + ' — PINARMAT';
    document.getElementById('art-category').textContent = data.category;
    document.getElementById('art-title').textContent = data.title;
    document.getElementById('art-author').innerHTML =
      '<span class="material-symbols-outlined text-[18px] text-ochre-soft" aria-hidden="true">engineering</span>' + data.author;
    document.getElementById('art-meta').textContent = data.meta;

    const img = document.getElementById('art-image');
    img.src = data.image;
    img.alt = data.alt;

    const body = document.getElementById('art-body');
    const sectionsHtml = data.sections.map((s) =>
      '<h2 class="font-display text-[24px] font-bold text-ink pt-2">' + s.heading + '</h2>' +
      '<p class="text-[16px] text-ink-muted leading-relaxed">' + s.text + '</p>'
    ).join('');

    body.innerHTML =
      '<p class="text-[18px] text-ink font-medium leading-relaxed">' + data.lead + '</p>' +
      sectionsHtml +
      '<div class="bg-ochre-soft/70 border-l-4 border-terracotta rounded-r-md p-6 flex flex-col gap-2">' +
        '<span class="font-mono text-[12px] uppercase tracking-wider text-terracotta-hover font-semibold">Recomendación técnica en obra</span>' +
        '<p class="text-[15px] text-ink leading-relaxed">' + data.tip + '</p>' +
      '</div>' +
      '<div class="pt-6 mt-2 border-t border-hairline flex flex-wrap items-center justify-between gap-4">' +
        '<a href="../blog.html" class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-stone-soft text-ink text-[14px] font-semibold hover:bg-hairline transition-colors">' +
          '<span class="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_back</span>' +
          '<span>Todos los artículos</span>' +
        '</a>' +
        '<a href="../catalogo.html" class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-pine-rich text-paper text-[14px] font-semibold hover:bg-pine-deep transition-colors">' +
          '<span>Ver catálogo de productos</span>' +
          '<span class="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>' +
        '</a>' +
      '</div>';
  }
})();