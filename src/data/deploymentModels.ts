export type DeploymentIconKey = 'cloud' | 'onpremise' | 'edge' | 'hybrid';

export interface DeploymentMetric {
  id: 'privacy' | 'latency' | 'power' | 'capex';
  label: string;
  score: number; // 0 to 100 visual bar scale
  qualitative: string;
  accentHex: string;
}

export interface DeploymentModel {
  id: DeploymentIconKey;
  index: string;
  name: string;
  shortName: string;
  subtitle: string;
  whereItRuns: string;
  icon: DeploymentIconKey;
  accentHex: string;
  imagePath: string;
  imageAlt: string;
  summary: string;
  examples: string;
  strengths: string[];
  tradeoffs: string[];
  aecoGuidance: string;
  metrics: DeploymentMetric[];
}

export const DEPLOYMENT_MODELS: DeploymentModel[] = [
  {
    id: 'cloud',
    index: '01',
    name: 'Cloud (Nube)',
    shortName: 'Cloud (Nube)',
    subtitle: 'Servidores remotos de terceros',
    whereItRuns: 'OpenAI, Google, Anthropic o infraestructura en AWS / Azure',
    icon: 'cloud',
    accentHex: '#FF6B2B',
    imagePath: '/src/assets/images/ai_deploy_cloud_network_1797540846517.jpg',
    imageAlt:
      'Red holográfica global de computación en la nube conectando centros de datos remotos con un estudio AECO',
    summary:
      'El modelo se ejecuta en servidores remotos de terceros. Permite aprovechar modelos gigantes de última generación sin invertir en hardware propio, a cambio de enviar datos fuera de la red local, depender de internet y pagar por uso o suscripción.',
    examples: 'OpenAI, Google Gemini, Anthropic, AWS Bedrock, Azure AI',
    strengths: [
      'Acceso inmediato a modelos gigantes y frontera',
      'Sin inversión inicial en servidores ni GPUs',
      'Escalabilidad elástica y actualizaciones continuas',
    ],
    tradeoffs: [
      'Los datos salen de la red interna de la empresa',
      'Dependencia permanente de conexión a internet',
      'Costo recurrente por token, API o suscripción',
    ],
    aecoGuidance:
      'Consultas complejas, síntesis documental, prototipado rápido y tareas sin restricción estricta de confidencialidad.',
    metrics: [
      {
        id: 'privacy',
        label: 'Privacidad local',
        score: 30,
        qualitative: 'Externa (terceros)',
        accentHex: '#E13B82',
      },
      {
        id: 'latency',
        label: 'Velocidad / Latencia',
        score: 56,
        qualitative: 'Segundos · Requiere red',
        accentHex: '#FF8438',
      },
      {
        id: 'power',
        label: 'Potencia del modelo',
        score: 100,
        qualitative: 'Máxima · Modelos gigantes',
        accentHex: '#FF5719',
      },
      {
        id: 'capex',
        label: 'Inversión inicial (CAPEX)',
        score: 14,
        qualitative: 'Mínima · Pago por uso',
        accentHex: '#FF964F',
      },
    ],
  },
  {
    id: 'onpremise',
    index: '02',
    name: 'On-Premise (Infraestructura propia)',
    shortName: 'On-Premise',
    subtitle: 'Servidores físicos propios',
    whereItRuns: 'Centro de datos privado o servidores dentro de la empresa',
    icon: 'onpremise',
    accentHex: '#E13B82',
    imagePath: '/src/assets/images/ai_deploy_onpremise_datacenter_1797540846243.jpg',
    imageAlt:
      'Sala privada de servidores con racks de GPUs dedicadas y perímetro de seguridad corporativa',
    summary:
      'El modelo se instala y opera en servidores físicos bajo control directo de la empresa. Ningún dato sale de la red interna y no existen cobros por token, a cambio de invertir en GPUs dedicadas, refrigeración y mantenimiento técnico.',
    examples: 'Clusters GPU propios, Llama / Qwen locales, redes neuronales privadas',
    strengths: [
      'Soberanía total: ningún dato abandona la red interna',
      'Cero cobros por token ni dependencia de proveedores',
      'Control absoluto sobre modelos abiertos o propios',
    ],
    tradeoffs: [
      'Inversión inicial considerable en GPUs dedicadas',
      'Requiere refrigeración, energía y espacio físico',
      'Exige equipo técnico para operación y mantenimiento',
    ],
    aecoGuidance:
      'Datos confidenciales, licitaciones sensibles, repositorios BIM internos y modelos neuronales propietarios.',
    metrics: [
      {
        id: 'privacy',
        label: 'Privacidad local',
        score: 100,
        qualitative: 'Total · 100% red interna',
        accentHex: '#E13B82',
      },
      {
        id: 'latency',
        label: 'Velocidad / Latencia',
        score: 82,
        qualitative: 'Alta · Red LAN privada',
        accentHex: '#FF8438',
      },
      {
        id: 'power',
        label: 'Potencia del modelo',
        score: 78,
        qualitative: 'Alta · Modelos abiertos / propios',
        accentHex: '#FF5719',
      },
      {
        id: 'capex',
        label: 'Inversión inicial (CAPEX)',
        score: 96,
        qualitative: 'Alta · GPUs + infraestructura',
        accentHex: '#FF964F',
      },
    ],
  },
  {
    id: 'edge',
    index: '03',
    name: 'Edge AI (En el borde)',
    shortName: 'Edge AI',
    subtitle: 'Directo en el dispositivo final',
    whereItRuns: 'Portátil, celular, cámara, sensor industrial o dron en obra',
    icon: 'edge',
    accentHex: '#FF8438',
    imagePath: '/src/assets/images/ai_deploy_edge_devices_1797540846129.jpg',
    imageAlt:
      'Dron de inspección, cámara inteligente y sensores de obra ejecutando visión artificial local sin conexión',
    summary:
      'La IA corre directamente en el equipo físico donde se generan los datos. Entrega respuestas casi instantáneas (milisegundos) sin internet ni envío a servidores, usando modelos ligeros u optimizados por límites de memoria y batería.',
    examples: 'SLM locales, visión por computadora ligera, redes cuantizadas',
    strengths: [
      'Respuestas casi instantáneas en milisegundos',
      'Funciona 100% sin conexión a internet (offline)',
      'Procesamiento local sin enviar datos a servidores',
    ],
    tradeoffs: [
      'Limitaciones físicas de memoria, cómputo y batería',
      'Restringido a modelos ligeros, SLM o redes cuantizadas',
      'Actualización distribuida en múltiples dispositivos',
    ],
    aecoGuidance:
      'Drones de inspección en obra sin señal, cámaras de seguridad EPP en tiempo real y sensores IoT en campo.',
    metrics: [
      {
        id: 'privacy',
        label: 'Privacidad local',
        score: 95,
        qualitative: 'Muy alta · Vive en el equipo',
        accentHex: '#E13B82',
      },
      {
        id: 'latency',
        label: 'Velocidad / Latencia',
        score: 100,
        qualitative: 'Instantánea · Milisegundos',
        accentHex: '#FF8438',
      },
      {
        id: 'power',
        label: 'Potencia del modelo',
        score: 40,
        qualitative: 'Ligera · SLM / Cuantizados',
        accentHex: '#FF5719',
      },
      {
        id: 'capex',
        label: 'Inversión inicial (CAPEX)',
        score: 46,
        qualitative: 'Moderada · Hardware de campo',
        accentHex: '#FF964F',
      },
    ],
  },
  {
    id: 'hybrid',
    index: '04',
    name: 'Híbrido (Cloud + On-Premise / Edge)',
    shortName: 'Híbrido',
    subtitle: 'Orquestación según sensibilidad y urgencia',
    whereItRuns: 'Local / Edge para lo rápido y privado + Cloud para lo masivo',
    icon: 'hybrid',
    accentHex: '#FF5719',
    imagePath: '/src/assets/images/ai_deploy_hybrid_architecture_1797540847258.jpg',
    imageAlt:
      'Arquitectura híbrida de tres niveles conectando dispositivos de obra, servidor privado y nube inteligente',
    summary:
      'Combina dos o más enfoques según la sensibilidad, el peso y la urgencia de cada tarea. Ejecuta en local o en el dispositivo lo privado, rápido o repetitivo y envía a la nube solo las consultas complejas que requieren modelos masivos.',
    examples: 'Extracción y detección local + Enrutamiento selectivo a Cloud',
    strengths: [
      'Equilibra máxima privacidad local con potencia masiva',
      'Reduce costos de tokens filtrando tareas repetitivas',
      'Baja latencia en obra y razonamiento profundo en nube',
    ],
    tradeoffs: [
      'Mayor complejidad de diseño e integración técnica',
      'Exige reglas claras de enrutamiento y gobernanza',
      'Requiere monitoreo coordinado en varias capas',
    ],
    aecoGuidance:
      'Arquitectura recomendada: extracción BIM, detección en obra y reglas en local; solo consultas complejas a la nube.',
    metrics: [
      {
        id: 'privacy',
        label: 'Privacidad local',
        score: 88,
        qualitative: 'Selectiva · Datos sensibles en casa',
        accentHex: '#E13B82',
      },
      {
        id: 'latency',
        label: 'Velocidad / Latencia',
        score: 88,
        qualitative: 'Óptima · Rápido donde urge',
        accentHex: '#FF8438',
      },
      {
        id: 'power',
        label: 'Potencia del modelo',
        score: 96,
        qualitative: 'Completa · Escala a frontera',
        accentHex: '#FF5719',
      },
      {
        id: 'capex',
        label: 'Inversión inicial (CAPEX)',
        score: 60,
        qualitative: 'Balanceada · Crece por capas',
        accentHex: '#FF964F',
      },
    ],
  },
];
