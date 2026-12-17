export type MilestoneIconKey =
  | 'agriculture'
  | 'writing'
  | 'clock'
  | 'tools'
  | 'steam'
  | 'loom'
  | 'rail'
  | 'telegraph'
  | 'electricity'
  | 'assembly'
  | 'phone'
  | 'vaccines'
  | 'microchip'
  | 'internet'
  | 'mobile'
  | 'robotics'
  | 'ai'
  | 'iot'
  | 'cloud'
  | 'cyberphysical';

export interface EraMilestone {
  id: string;
  title: string;
  summary: string;
  yearLabel: string;
  /** Years elapsed since start of timeline (300,000 BCE = 0, 2026 CE = 300,266) */
  yearsFromStart: number;
  icon: MilestoneIconKey;
  presenterNote: string;
}

export interface IndustrialEra {
  id: string;
  stageCode: string;
  shortName: string;
  title: string;
  subtitle: string;
  periodLabel: string;
  durationYears: number;
  durationLabel: string;
  categoryLabel: string;
  /** Exact duration in seconds when 300,000 years = 300 seconds (5 minutes) -> 1,000 years / second */
  scaleSeconds: number;
  scaleDurationLabel: string;
  /** Relative start year on [0, TOTAL_TIMELINE_YEARS] */
  startYearOffset: number;
  /** Relative end year on [0, TOTAL_TIMELINE_YEARS] */
  endYearOffset: number;
  compressionRatioText: string;
  energyAndFocus: string;
  accentHex: string;
  milestones: EraMilestone[];
}

/**
 * Mathematical foundation of the 5-minute real-scale timeline:
 * - 300,000 years (Preindustrial Era 00.0) = 5 minutes = 300.000 seconds
 * - Therefore: 1 second = 1,000 years (and 1 millisecond = 1 year!)
 * - Era 01.0 (110 years) = 0.110 s (110 ms)
 * - Era 02.0 (80 years)  = 0.080 s (80 ms)
 * - Era 03.0 (61 years)  = 0.061 s (61 ms)
 * - Era 04.0 (~15 years) = 0.015 s (15 ms)
 * - Total span = 300,266 years = 300.266 seconds (05:00.27)
 */
export const YEARS_PER_SECOND = 1000;
export const PREINDUSTRIAL_YEARS = 300000;
export const INDUSTRIAL_TOTAL_YEARS = 110 + 80 + 61 + 15; // 266 years
export const TOTAL_TIMELINE_YEARS = PREINDUSTRIAL_YEARS + INDUSTRIAL_TOTAL_YEARS; // 300,266 years
export const TOTAL_SCALE_SECONDS = TOTAL_TIMELINE_YEARS / YEARS_PER_SECOND; // 300.266 s

export const INDUSTRIAL_ERAS: IndustrialEra[] = [
  {
    id: 'era-0',
    stageCode: '00.0',
    shortName: 'Preindustrial',
    title: 'Era Preindustrial',
    subtitle: 'Milenios de trabajo manual y bases civilizatorias',
    periodLabel: 'Prehistoria – 1760',
    durationYears: 300000,
    durationLabel: '~300,000 años',
    categoryLabel: 'Fundación Civilizatoria',
    scaleSeconds: 300,
    scaleDurationLabel: '5 min 00 s',
    startYearOffset: 0,
    endYearOffset: 300000,
    compressionRatioText: '99.91% de toda la historia humana en nuestra escala de 5 minutos',
    energyAndFocus: 'Fuerza muscular, tracción animal, agua y viento',
    accentHex: '#C4458B',
    milestones: [
      {
        id: 'herramientas',
        title: 'Herramientas Manuales',
        summary: 'Tracción animal y energía natural (agua y viento)',
        yearLabel: '~290,000 a.C.',
        yearsFromStart: 8240,
        icon: 'tools',
        presenterNote:
          'Desde los primeros segundos del viaje (~290,000 a.C.) y durante cientos de miles de años, la producción dependió de la fuerza física, el agua y el viento.',
      },
      {
        id: 'agricultura',
        title: 'Agricultura (Rev. Neolítica)',
        summary: 'Sedentarismo, excedentes y origen del trabajo',
        yearLabel: '~10,000 a.C.',
        yearsFromStart: 288240,
        icon: 'agriculture',
        presenterNote:
          'Llega recién en el minuto 04:48.24 de la línea de 5 minutos: casi cinco minutos enteros después de empezar, la humanidad se vuelve sedentaria y crea ciudades.',
      },
      {
        id: 'escritura',
        title: 'Escritura e Imprenta',
        summary: 'Registro y difusión global del conocimiento',
        yearLabel: '3,200 a.C. / 1440',
        yearsFromStart: 295040,
        icon: 'writing',
        presenterNote:
          'La escritura (04:55.04) permitió acumular memoria fuera del cerebro humano y la imprenta (1440 · 04:59.68) multiplicó el conocimiento a solo 0.32 s del vapor.',
      },
      {
        id: 'reloj',
        title: 'Reloj Mecánico',
        summary: 'Nacimiento del tiempo uniforme y jornada laboral',
        yearLabel: 'Siglos XIII – XIV',
        yearsFromStart: 299540,
        icon: 'clock',
        presenterNote:
          'Apenas medio segundo antes de 1760 (04:59.54), convirtió el tiempo natural en horas exactas y sembró la disciplina de turnos de la fábrica moderna.',
      },
    ],
  },
  {
    id: 'era-1',
    stageCode: '01.0',
    shortName: 'Vapor',
    title: 'Mecanización y Vapor',
    subtitle: 'Sustitución de la fuerza muscular por energía térmica',
    periodLabel: '1760 – 1870',
    durationYears: 110,
    durationLabel: '110 años',
    categoryLabel: 'Primera Revolución',
    scaleSeconds: 0.11,
    scaleDurationLabel: '0.11 s (110 ms)',
    startYearOffset: 300000,
    endYearOffset: 300110,
    compressionRatioText: '2,727× más corta que la era preindustrial · dura menos que un parpadeo',
    energyAndFocus: 'Carbón, vapor y mecanización fabril',
    accentHex: '#E13B82',
    milestones: [
      {
        id: 'vapor',
        title: 'Máquina de Vapor',
        summary: 'Aprovechamiento térmico y fuerza motriz (James Watt)',
        yearLabel: '1769',
        yearsFromStart: 300009,
        icon: 'steam',
        presenterNote:
          'Rompió el techo energético biológico: por primera vez la producción dejó de depender de músculos, ríos o viento y pudo ubicarse en cualquier ciudad.',
      },
      {
        id: 'telar',
        title: 'Telar Mecánico',
        summary: 'Mecanización textil y origen fabril',
        yearLabel: '1785',
        yearsFromStart: 300025,
        icon: 'loom',
        presenterNote:
          'Consolidó el paso del taller artesanal a la fábrica centralizada, multiplicando el volumen textil y redefiniendo el empleo urbano.',
      },
      {
        id: 'ferrocarril',
        title: 'Ferrocarril',
        summary: 'Reducción de distancias y transporte masivo',
        yearLabel: '1825',
        yearsFromStart: 300065,
        icon: 'rail',
        presenterNote:
          'Integró mercados continentales, redujo viajes de semanas a horas y estandarizó los husos horarios modernos.',
      },
      {
        id: 'telegrafo',
        title: 'Telégrafo',
        summary: 'Primera telecomunicación instantánea',
        yearLabel: '1837',
        yearsFromStart: 300077,
        icon: 'telegraph',
        presenterNote:
          'Por primera vez en la historia la información viajó más rápido que un cuerpo físico o un caballo, inaugurando la era de la inmediatez.',
      },
    ],
  },
  {
    id: 'era-2',
    stageCode: '02.0',
    shortName: 'Electricidad',
    title: 'Producción en Masa',
    subtitle: 'Electrificación, estandarización y comunicaciones masivas',
    periodLabel: '1870 – 1950',
    durationYears: 80,
    durationLabel: '80 años',
    categoryLabel: 'Segunda Revolución',
    scaleSeconds: 0.08,
    scaleDurationLabel: '0.08 s (80 ms)',
    startYearOffset: 300110,
    endYearOffset: 300190,
    compressionRatioText: '3,750× más corta que la Era 00.0 · 27% más veloz que la Primera Revolución',
    energyAndFocus: 'Redes eléctricas, petróleo y fordismo',
    accentHex: '#F2485B',
    milestones: [
      {
        id: 'telefono',
        title: 'Teléfono y Radio',
        summary: 'Transmisión de voz y telecomunicaciones masivas',
        yearLabel: '1876 / 1920',
        yearsFromStart: 300116,
        icon: 'phone',
        presenterNote:
          'Conectó voces en tiempo real y creó audiencias sincronizadas a escala nacional, acelerando la cultura y los mercados.',
      },
      {
        id: 'electricidad',
        title: 'Electricidad y Petróleo',
        summary: 'Redes eléctricas y motor de combustión',
        yearLabel: '1879 – 1886',
        yearsFromStart: 300119,
        icon: 'electricity',
        presenterNote:
          'Llevó energía limpia y flexible a cada máquina y hogar, extendiendo la vida urbana a la noche y creando la movilidad motorizada global.',
      },
      {
        id: 'vacunas',
        title: 'Saneamiento y Vacunas',
        summary: 'Control biológico; duplicó la esperanza de vida',
        yearLabel: '1880 – 1945',
        yearsFromStart: 300125,
        icon: 'vaccines',
        presenterNote:
          'La infraestructura sanitaria, el agua potable y la medicina moderna duplicaron la esperanza de vida humana en apenas unas décadas.',
      },
      {
        id: 'montaje',
        title: 'Línea de Montaje',
        summary: 'Producción en serie y estandarización (Fordismo)',
        yearLabel: '1913',
        yearsFromStart: 300153,
        icon: 'assembly',
        presenterNote:
          'Dividió procesos complejos en pasos repetibles de altísima eficiencia, democratizando bienes complejos y dando origen a la ingeniería industrial moderna.',
      },
    ],
  },
  {
    id: 'era-3',
    stageCode: '03.0',
    shortName: 'Digital / TIC',
    title: 'Automatización y TIC',
    subtitle: 'Digitalización, redes globales y control electrónico',
    periodLabel: '1950 – 2011',
    durationYears: 61,
    durationLabel: '61 años',
    categoryLabel: 'Tercera Revolución',
    scaleSeconds: 0.061,
    scaleDurationLabel: '0.061 s (61 ms)',
    startYearOffset: 300190,
    endYearOffset: 300251,
    compressionRatioText: '4,918× más corta que la Era 00.0 · la información se vuelve digital y ubicua',
    energyAndFocus: 'Electrónica, semiconductores, software y telecomunicaciones',
    accentHex: '#FF5719',
    milestones: [
      {
        id: 'plc',
        title: 'PLC y Robótica',
        summary: 'Automatización de fábricas y control electrónico',
        yearLabel: '1968 – 1990',
        yearsFromStart: 300208,
        icon: 'robotics',
        presenterNote:
          'Los controladores programables y brazos robóticos delegaron tareas repetitivas y peligrosas a sistemas precisos y programables.',
      },
      {
        id: 'microprocesador',
        title: 'Microprocesador y Computación',
        summary: 'Digitalización y procesamiento de datos',
        yearLabel: '1971',
        yearsFromStart: 300211,
        icon: 'microchip',
        presenterNote:
          'Concentró la capacidad de cálculo en un chip de silicio y desató la Ley de Moore, convirtiendo al ordenador en la herramienta central del trabajo.',
      },
      {
        id: 'movil',
        title: 'Telefonía Móvil',
        summary: 'Conectividad personal y redes ubicuas',
        yearLabel: '1983 – 2007',
        yearsFromStart: 300223,
        icon: 'mobile',
        presenterNote:
          'Llevó el cómputo y la red del escritorio al bolsillo, preparando a la generación hiperconectada que daría paso a la era de la IA.',
      },
      {
        id: 'internet',
        title: 'Internet (WWW)',
        summary: 'Revolución global de comunicación, trabajo y conocimiento',
        yearLabel: '1989 – 1991',
        yearsFromStart: 300231,
        icon: 'internet',
        presenterNote:
          'Interconectó el conocimiento planetario en una sola red abierta, reduciendo a cero el costo marginal de distribuir información.',
      },
    ],
  },
  {
    id: 'era-4',
    stageCode: '04.0',
    shortName: 'Industria IA',
    title: 'Industria Inteligente',
    subtitle: 'Convergencia exponencial: energía + comunicación + cognición',
    periodLabel: '2011 – Actualidad',
    durationYears: 15,
    durationLabel: '~15+ años',
    categoryLabel: 'Hiper-aceleración',
    scaleSeconds: 0.015,
    scaleDurationLabel: '0.015 s (15 ms)',
    startYearOffset: 300251,
    endYearOffset: 300266,
    compressionRatioText: '20,000× más corta que la Era 00.0 · equivale a 1 solo fotograma en 5 minutos',
    energyAndFocus: 'Inteligencia artificial, datos masivos y sistemas ciberfísicos',
    accentHex: '#FF8438',
    milestones: [
      {
        id: 'cloud',
        title: 'Computación en la Nube y Big Data',
        summary: 'Procesamiento masivo global',
        yearLabel: '2011 – 2026',
        yearsFromStart: 300251,
        icon: 'cloud',
        presenterNote:
          'Democratizó la supercomputación bajo demanda y permitió entrenar modelos sobre volúmenes de datos impensables hace apenas una década.',
      },
      {
        id: 'ia',
        title: 'Inteligencia Artificial (IA)',
        summary: 'Procesamiento cognitivo y toma de decisiones',
        yearLabel: '2012 – 2026',
        yearsFromStart: 300254,
        icon: 'ai',
        presenterNote:
          'Por primera vez automatizamos no solo el esfuerzo físico o el cálculo rutinario, sino el razonamiento, la síntesis, el diseño y la creación asistida.',
      },
      {
        id: 'iot',
        title: 'Internet de las Cosas (IoT) y 5G',
        summary: 'Hiperconectividad de máquinas',
        yearLabel: '2015 – 2026',
        yearsFromStart: 300257,
        icon: 'iot',
        presenterNote:
          'Sensores, obras y maquinaria reportan su estado en tiempo real con mínima latencia, habilitando gemelos digitales vivos en el sector AECO.',
      },
      {
        id: 'ciberfisicos',
        title: 'Sistemas Ciberfísicos',
        summary: 'Integración total entre mundo físico y digital',
        yearLabel: '2018 – 2026',
        yearsFromStart: 300262,
        icon: 'cyberphysical',
        presenterNote:
          'BIM, sensores de obra, drones y agentes de IA fusionan el modelo digital con el activo físico en un ciclo continuo de aprendizaje y optimización.',
      },
    ],
  },
];

export interface RealScaleMarker {
  id: string;
  label: string;
  yearLabel: string;
  seconds: number;
  eraId: string;
  milestoneId?: string;
}

/** Key historical checkpoints along the 5-minute (300.266s) real-scale ruler */
export const REAL_SCALE_MARKERS: RealScaleMarker[] = [
  {
    id: 'm-start',
    label: 'Homo sapiens',
    yearLabel: '~300,000 a.C.',
    seconds: 0,
    eraId: 'era-0',
    milestoneId: 'herramientas',
  },
  {
    id: 'm-agri',
    label: 'Agricultura',
    yearLabel: '~10,000 a.C.',
    seconds: 288.24,
    eraId: 'era-0',
    milestoneId: 'agricultura',
  },
  {
    id: 'm-writing',
    label: 'Escritura',
    yearLabel: '~3,200 a.C.',
    seconds: 295.04,
    eraId: 'era-0',
    milestoneId: 'escritura',
  },
  {
    id: 'm-steam',
    label: 'Rev. 1.0–4.0',
    yearLabel: '1760 – 2026',
    seconds: 300.0,
    eraId: 'era-1',
    milestoneId: 'vapor',
  },
];

export interface TimelineStop {
  stopIndex: number;
  eraIndex: number;
  id: string;
  stageCode: string;
  shortLabel: string;
  fullLabel: string;
  yearLabel: string;
  targetSeconds: number;
  /** Real years from previous stop to this stop */
  deltaYearsFromPrev: number;
  /** Exact seconds at 1x real scale (1s = 1,000 years) from previous stop */
  deltaSecondsFromPrev: number;
  arrivalPunchline: string;
  accentHex: string;
}

/**
 * 6 sequential stops along the continuous moving timeline:
 * Stop 0 (Prehistoria) --[300.000s]--> Stop 1 (1760 Vapor) --[0.110s]--> Stop 2 (1870 Electricidad)
 * --[0.080s]--> Stop 3 (1950 TIC) --[0.061s]--> Stop 4 (2011 IA) --[0.015s]--> Stop 5 (2026 Hoy)
 */
export const TIMELINE_STOPS: TimelineStop[] = [
  {
    stopIndex: 0,
    eraIndex: 0,
    id: 'stop-preindustrial',
    stageCode: '00.0',
    shortLabel: 'Preindustrial',
    fullLabel: 'Era Preindustrial',
    yearLabel: '~300,000 a.C.',
    targetSeconds: 0,
    deltaYearsFromPrev: 0,
    deltaSecondsFromPrev: 0,
    arrivalPunchline: 'Punto de partida: 300,000 años de trabajo manual y bases civilizatorias.',
    accentHex: '#C4458B',
  },
  {
    stopIndex: 1,
    eraIndex: 1,
    id: 'stop-vapor',
    stageCode: '01.0',
    shortLabel: 'Vapor',
    fullLabel: 'Mecanización y Vapor',
    yearLabel: '1760',
    targetSeconds: 300.0,
    deltaYearsFromPrev: 300000,
    deltaSecondsFromPrev: 300.0,
    arrivalPunchline: '300,000 años recorridos en 5 minutos completos (1 s = 1,000 años).',
    accentHex: '#E13B82',
  },
  {
    stopIndex: 2,
    eraIndex: 2,
    id: 'stop-electricidad',
    stageCode: '02.0',
    shortLabel: 'Electricidad',
    fullLabel: 'Producción en Masa',
    yearLabel: '1870',
    targetSeconds: 300.11,
    deltaYearsFromPrev: 110,
    deltaSecondsFromPrev: 0.11,
    arrivalPunchline: '¡Llegaste en 0.11 s (110 ms)! Más rápido que un parpadeo humano (2,727× más veloz).',
    accentHex: '#F2485B',
  },
  {
    stopIndex: 3,
    eraIndex: 3,
    id: 'stop-tic',
    stageCode: '03.0',
    shortLabel: 'Digital / TIC',
    fullLabel: 'Automatización y TIC',
    yearLabel: '1950',
    targetSeconds: 300.19,
    deltaYearsFromPrev: 80,
    deltaSecondsFromPrev: 0.08,
    arrivalPunchline: '¡Llegaste en 0.08 s (80 ms)! 80 años comprimidos en menos de una décima de segundo.',
    accentHex: '#FF5719',
  },
  {
    stopIndex: 4,
    eraIndex: 4,
    id: 'stop-ia',
    stageCode: '04.0',
    shortLabel: 'Industria IA',
    fullLabel: 'Industria Inteligente',
    yearLabel: '2011',
    targetSeconds: 300.251,
    deltaYearsFromPrev: 61,
    deltaSecondsFromPrev: 0.061,
    arrivalPunchline: '¡Llegaste en 0.061 s (61 ms)! Del primer microprocesador a la era de la IA.',
    accentHex: '#FF8438',
  },
  {
    stopIndex: 5,
    eraIndex: 4,
    id: 'stop-hoy',
    stageCode: 'HOY',
    shortLabel: 'Actualidad',
    fullLabel: 'Presente · Era IA (2026)',
    yearLabel: '2026',
    targetSeconds: 300.266,
    deltaYearsFromPrev: 15,
    deltaSecondsFromPrev: 0.015,
    arrivalPunchline: '¡Llegaste en 0.015 s (15 ms)! Apenas 1 fotograma de video — 20,000× más rápido que la Era 00.0.',
    accentHex: '#FFA154',
  },
];

/** Format a scale duration cleanly (minutes for long spans, milliseconds for sub-second spans) */
export function formatSegmentDuration(seconds: number): string {
  if (seconds >= 60) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.round(seconds % 60);
    return `${mins} min ${String(secs).padStart(2, '0')} s`;
  }
  if (seconds >= 1) {
    return `${seconds.toFixed(1)} s`;
  }
  const ms = Math.round(seconds * 1000);
  return `${seconds < 0.1 ? seconds.toFixed(3) : seconds.toFixed(2)} s (${ms} ms)`;
}

/** Format elapsed scale seconds into crisp MM:SS.ccc precision stopwatch format */
export function formatScaleClock(seconds: number, showMillis = false): string {
  const clamped = Math.max(0, Math.min(TOTAL_SCALE_SECONDS, seconds));
  const mins = Math.floor(clamped / 60);
  const rem = clamped - mins * 60;
  const wholeSecs = Math.floor(rem);
  if (showMillis) {
    const millis = Math.floor((rem - wholeSecs) * 1000);
    return `${String(mins).padStart(2, '0')}:${String(wholeSecs).padStart(2, '0')}.${String(millis).padStart(3, '0')}`;
  }
  const centis = Math.floor((rem - wholeSecs) * 100);
  return `${String(mins).padStart(2, '0')}:${String(wholeSecs).padStart(2, '0')}.${String(centis).padStart(2, '0')}`;
}

/** Convert elapsed scale seconds (0..300.266) into a readable historical year string */
export function formatHistoricalYear(seconds: number): string {
  const yearsFromStart = Math.max(
    0,
    Math.min(TOTAL_TIMELINE_YEARS, seconds * YEARS_PER_SECOND)
  );
  // Year 1760 CE corresponds to 300,000 years from start
  const calendarYear = Math.round(yearsFromStart - 298240);

  if (calendarYear <= -10000) {
    const roundedThousands = Math.round(Math.abs(calendarYear) / 1000) * 1000;
    return `~${roundedThousands.toLocaleString('es-ES')} a.C.`;
  }
  if (calendarYear < 0) {
    return `${Math.abs(calendarYear).toLocaleString('es-ES')} a.C.`;
  }
  if (calendarYear === 0) {
    return '1 d.C.';
  }
  if (calendarYear >= 2026) {
    return '2026 (Hoy)';
  }
  return `${calendarYear} d.C.`;
}

/** Determine which industrial era corresponds to the given elapsed scale seconds */
export function getEraAtScaleSeconds(seconds: number): IndustrialEra {
  const years = seconds * YEARS_PER_SECOND;
  for (let i = INDUSTRIAL_ERAS.length - 1; i >= 0; i--) {
    if (years >= INDUSTRIAL_ERAS[i].startYearOffset) {
      return INDUSTRIAL_ERAS[i];
    }
  }
  return INDUSTRIAL_ERAS[0];
}
