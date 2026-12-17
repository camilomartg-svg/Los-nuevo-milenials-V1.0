export type GenerationIllustrationKey =
  | 'old-before'
  | 'old-after'
  | 'work-before'
  | 'work-after'
  | 'edu-before'
  | 'edu-after'
  | 'native-before'
  | 'native-after';

export interface GenerationCohort {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  yearsSpan: string;
  ageContextLabel: string;
  age2026Label: string;
  shockTag: string;
  isNewMillennial: boolean;
  transitionYearLabel: string;
  accentHex: string;
  /** Visual percentage representing pre-AI manual "callo" built before generative AI arrived */
  preAiCalloPercent: number;
  calloSummary: string;
  before: {
    heading: string;
    bullets: string[];
    illustration: GenerationIllustrationKey;
  };
  after: {
    heading: string;
    bullets: string[];
    challengeLine: string;
    illustration: GenerationIllustrationKey;
  };
  comparisonSummary: {
    beforeShort: string;
    afterShort: string;
  };
}

export const CORE_DEFINITION_QUOTE =
  'Un nuevo milenial es alguien que conoce el mundo previo a la IA, pero al que la revolución lo alcanzó demasiado temprano como para haber consolidado su oficio o su formación sin ella.';

export const GENERATION_COHORTS: GenerationCohort[] = [
  {
    id: 'viejos-milenials',
    code: '001',
    title: 'Viejos Milenials',
    shortTitle: 'Viejos Milenials',
    yearsSpan: '1981 – 1996',
    ageContextLabel: 'Edad en 2000: 4–19 años',
    age2026Label: 'Edad en 2026: 30–45 años',
    shockTag: 'Migración Analógico → Digital → IA',
    isNewMillennial: false,
    transitionYearLabel: '2000 · Web / Móvil → 2022 · IA',
    accentHex: '#C4458B',
    preAiCalloPercent: 92,
    calloSummary:
      'Forjaron el "callo" profesional antes de la IA; hoy la adoptan como copiloto estratégico con criterio previo.',
    before: {
      heading: 'Mundo Analógico & Inicios',
      bullets: [
        'Enciclopedias impresas, disquetes, casetes y cartas',
        'Mundo sin Google ni teléfonos inteligentes',
        'Primeros 10–15 años de oficio forjados 100% a mano',
        'Generación del "callo" y criterio profesional previo',
      ],
      illustration: 'old-before',
    },
    after: {
      heading: 'Adaptación a la IA',
      bullets: [
        'Migración completa a la web, smartphones, nube y redes',
        'Hoy adoptan la IA como copiloto estratégico y palanca',
        'Tienen la experiencia real para auditar y corregir a la máquina',
      ],
      challengeLine: 'Soltar tareas mecánicas que ya dominan y liderar con criterio',
      illustration: 'old-after',
    },
    comparisonSummary: {
      beforeShort: 'Oficio forjado 10–15 años a mano desde lo analógico',
      afterShort: 'Usa la IA como copiloto para delegar lo mecánico',
    },
  },
  {
    id: 'nuevos-milenials-laborales',
    code: '002',
    title: 'Nuevos Milenials Laborales',
    shortTitle: 'Nuevos · Laborales',
    yearsSpan: '1997 – 2005',
    ageContextLabel: 'Edad en 2022: 17–25 años',
    age2026Label: 'Edad en 2026: 21–29 años',
    shockTag: 'Shock Laboral',
    isNewMillennial: true,
    transitionYearLabel: 'Nov 2022 · Boom IA Generativa',
    accentHex: '#FF5719',
    preAiCalloPercent: 48,
    calloSummary:
      'Deben forjar el "callo" crítico en simbiosis, aprendiendo a curar y auditar la IA desde el día uno.',
    before: {
      heading: 'Nativos Digitales Pre-IA',
      bullets: [
        'Google, Wikipedia, laptops y redes sociales',
        'Estudiaron colegio y universidad con métodos tradicionales',
        'Redacción, análisis y tareas hechas paso a paso a mano',
        'Sin experiencia laboral consolidada antes del boom de la IA',
      ],
      illustration: 'work-before',
    },
    after: {
      heading: 'Adaptación Laboral IA',
      bullets: [
        'Primeros empleos con IA generativa desde el día uno',
        'Automatización acelerada de tareas y puestos junior',
        'A qué se adaptan: aprender a curar, auditar y resolver',
      ],
      challengeLine: 'Crear "callo" y criterio propio sin haber hecho el oficio a pulso',
      illustration: 'work-after',
    },
    comparisonSummary: {
      beforeShort: 'Formación universitaria pre-IA sin práctica laboral previa',
      afterShort: 'Inician carrera mientras la IA transforma los puestos junior',
    },
  },
  {
    id: 'nuevos-milenials-academicos',
    code: '003',
    title: 'Nuevos Milenials Académicos',
    shortTitle: 'Nuevos · Académicos',
    yearsSpan: '2006 – 2016',
    ageContextLabel: 'Edad en 2022: 6–16 años',
    age2026Label: 'Edad en 2026: 10–20 años',
    shockTag: 'Shock Educativo',
    isNewMillennial: true,
    transitionYearLabel: 'Nov 2022 · Disrupción Escolar',
    accentHex: '#FF8438',
    preAiCalloPercent: 24,
    calloSummary:
      'Último grupo que recuerda la escuela pre-IA; forjan pensamiento crítico cuando las respuestas son inmediatas.',
    before: {
      heading: 'Educación Tradicional',
      bullets: [
        'Aprendizaje en cuadernos, pizarras y Google básico',
        'Trabajos escolares redactados de forma manual',
        'Esfuerzo de investigación tradicional y lectura guiada',
        'El último grupo con memoria consciente de la escuela pre-IA',
      ],
      illustration: 'edu-before',
    },
    after: {
      heading: 'Adaptación Educativa',
      bullets: [
        'Llegada súbita de tutores, ensayos y asistentes con IA',
        'A qué se adaptan: pensamiento crítico ante respuestas inmediatas',
        'Formación híbrida permanente: Humano + IA generativa',
      ],
      challengeLine: 'Aprender a razonar, verificar fuentes y no delegar el aprendizaje',
      illustration: 'edu-after',
    },
    comparisonSummary: {
      beforeShort: 'Cuadernos, búsquedas manuales y memoria de escuela pre-IA',
      afterShort: 'Tutores y respuestas inmediatas en plena etapa formativa',
    },
  },
  {
    id: 'nativos-ia',
    code: '004',
    title: 'Nativos de la IA',
    shortTitle: 'Nativos de la IA',
    yearsSpan: '2017 en adelante',
    ageContextLabel: 'Edad en 2022: 0–5 años',
    age2026Label: 'Edad en 2026: 0–9 años',
    shockTag: 'Sin Ruptura · Entorno Nativo',
    isNewMillennial: false,
    transitionYearLabel: 'Post-2022 · Normalidad IA',
    accentHex: '#E13B82',
    preAiCalloPercent: 4,
    calloSummary:
      'Cero memoria consciente del mundo pre-IA; para ellos la inteligencia artificial es invisible y completamente normal.',
    before: {
      heading: 'Sin Memoria del Mundo Pre-IA',
      bullets: [
        'Crecen sin recuerdo consciente de un mundo sin IA generativa',
        'Nunca dependieron de búsquedas manuales ni redacción sin asistencia',
        'Contraste clave: los nuevos milenials sí recuerdan hacerlo a mano',
        'Su punto de partida ya incluye voz, visión y generación instantánea',
      ],
      illustration: 'native-before',
    },
    after: {
      heading: 'La IA como Normalidad Invisible',
      bullets: [
        'No viven la IA como cambio disruptivo, sino como infraestructura natural',
        'Co-creación multimodal y agentes autónomos en toda su formación',
        'A qué se adaptan: dirección creativa, ética y sentido humano',
      ],
      challengeLine: 'Cultivar profundidad cognitiva cuando cualquier resultado es instantáneo',
      illustration: 'native-after',
    },
    comparisonSummary: {
      beforeShort: 'Cero memoria consciente de un mundo sin IA generativa',
      afterShort: 'La IA es invisible, multimodal y completamente normal',
    },
  },
];
