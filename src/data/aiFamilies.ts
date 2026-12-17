export type AiFamilyIconKey =
  | 'llm'
  | 'combinatorial'
  | 'gnn'
  | 'tabular'
  | 'rl'
  | 'vision'
  | 'hybrid';

export interface AiFamily {
  id: string;
  index: string;
  name: string;
  shortName: string;
  tagline: string;
  icon: AiFamilyIconKey;
  accentHex: string;
  /** Generated high-fidelity 16:9 illustration path, or null for custom interactive architectural SVG */
  imagePath: string | null;
  imageAlt: string;
  summary: string;
  inputType: string;
  aecoUseCase: string;
  toolsAndKeyNote: string;
  cautionOrStrength: string;
}

export const AI_FAMILIES: AiFamily[] = [
  {
    id: 'llm',
    index: '01',
    name: 'Modelos de lenguaje (LLM, SLM y LRM)',
    shortName: 'Modelos de Lenguaje',
    tagline: 'Texto, código y auditoría documental',
    icon: 'llm',
    accentHex: '#FF6B2B',
    imagePath: '/src/assets/images/ai_family_llm_language_1797540638766.jpg',
    imageAlt: 'Visualización 3D de flujos semánticos neuronales y especificaciones técnicas',
    summary:
      'Entrenados con grandes volúmenes de texto para comprender, generar, resumir, traducir y razonar en lenguaje natural o código. Ideales para interactuar, auditar documentos técnicos y conectar ideas.',
    inputType: 'Texto, especificaciones, contratos y código',
    aecoUseCase: 'Auditar pliegos, redactar memorias, extraer requisitos y asistir en scripts BIM',
    toolsAndKeyNote: 'GPT, Claude, Gemini, Llama',
    cautionOrStrength:
      'Al ser probabilísticos pueden variar o cometer errores en cálculos y mediciones exactas.',
  },
  {
    id: 'combinatorial',
    index: '02',
    name: 'Optimización combinatoria y heurística',
    shortName: 'Optimización Combinatoria',
    tagline: '2D Bin Packing y corte óptimo',
    icon: 'combinatorial',
    accentHex: '#FF5719',
    imagePath: '/src/assets/images/ai_family_combinatorial_tiling_1797540640504.jpg',
    imageAlt: 'Despiece óptimo de baldosas en cuadrícula 2D con cortes láser naranjas y merma mínima',
    summary:
      'Matemática aplicada (2D Bin Packing / Cutting Stock Problem). No "conversan": exploran miles o millones de configuraciones hasta hallar la más eficiente respetando reglas exactas de obra.',
    inputType: 'Reglas geométricas: juntas, orientación, recorte mínimo y merma',
    aecoUseCase: 'Corte de baldosas, despiece de acero, paneles y modulación sin desperdicio',
    toolsAndKeyNote: 'OR-Tools, algoritmos genéticos, simulated annealing, programación entera',
    cautionOrStrength:
      'Búsqueda matemática exacta o heurística donde un LLM fallaría por aproximación.',
  },
  {
    id: 'gnn',
    index: '03',
    name: 'Geometric Deep Learning y GNN',
    shortName: 'GNN y Geometría 3D',
    tagline: 'Grafos BIM/IFC y topología espacial',
    icon: 'gnn',
    accentHex: '#E13B82',
    imagePath: '/src/assets/images/ai_family_gnn_bim_graph_1797540642544.jpg',
    imageAlt: 'Modelo BIM isométrico representado como grafo neuronal de relaciones espaciales',
    summary:
      'Un modelo BIM/IFC es un grafo gigante de relaciones (un muro contiene una puerta, limita con dos losas y pertenece a un nivel). Las GNN y redes 3D aprenden directamente sobre topología y geometría, no sobre texto.',
    inputType: 'Grafos BIM/IFC, mallas 3D y topología de relaciones',
    aecoUseCase: 'Clasificar elementos mal modelados, detectar patrones, predecir interferencias y secuencias',
    toolsAndKeyNote: 'Graph Neural Networks (GNN), PointNet, Mesh CNNs',
    cautionOrStrength:
      'Entiende la estructura espacial real del edificio y sus conexiones constructivas.',
  },
  {
    id: 'tabular',
    index: '04',
    name: 'Machine Learning tabular / clásico',
    shortName: 'ML Tabular / Clásico',
    tagline: 'Presupuestos, plazos y datos históricos',
    icon: 'tabular',
    accentHex: '#FF8438',
    imagePath: '/src/assets/images/ai_family_tabular_ml_trees_1797540643719.jpg',
    imageAlt: 'Árboles de decisión tridimensionales luminosos con matrices de datos estructurados',
    summary:
      'Trabajan sobre tablas numéricas y categóricas (áreas, volúmenes, pisos, tipologías y rendimientos históricos). Para estimar costos, duraciones o cantidades desde variables estructuradas superan ampliamente a un LLM.',
    inputType: 'Tablas numéricas y categóricas (áreas, m³, pisos, históricos)',
    aecoUseCase: 'Estimación paramétrica de costos, plazos, desviaciones y cuantías',
    toolsAndKeyNote: 'XGBoost, LightGBM, Random Forest',
    cautionOrStrength:
      'Mucho más precisos, rápidos y baratos que un LLM cuando el problema vive en tablas.',
  },
  {
    id: 'rl',
    index: '05',
    name: 'Aprendizaje por refuerzo (RL)',
    shortName: 'Aprendizaje por Refuerzo',
    tagline: 'Logística, grúas y secuenciación',
    icon: 'rl',
    accentHex: '#F2485B',
    imagePath: '/src/assets/images/ai_family_reinforcement_logistics_1797540645427.jpg',
    imageAlt: 'Maqueta isométrica de obra con grúa torre y trayectorias óptimas iluminadas',
    summary:
      'En lugar de ejemplos resueltos, defines un entorno, acciones permitidas y una función de recompensa ("menos desperdicio = más puntos", "menos cortes complejos = más puntos"). El agente aprende iterando.',
    inputType: 'Entorno simulado, acciones posibles y función de recompensa',
    aecoUseCase: 'Secuenciación constructiva, logística de obra, rutas de grúa y empaquetamiento',
    toolsAndKeyNote: 'Reinforcement Learning (políticas óptimas por iteración)',
    cautionOrStrength:
      'Descubre estrategias secuenciales óptimas que no existían en los datos históricos.',
  },
  {
    id: 'vision',
    index: '06',
    name: 'Visión por computadora y segmentación',
    shortName: 'Visión y Segmentación',
    tagline: 'Planos, LiDAR, máscaras y conteos',
    icon: 'vision',
    accentHex: '#FF6220',
    imagePath: '/src/assets/images/ai_family_computer_vision_lidar_1797540644773.jpg',
    imageAlt: 'Nube de puntos LiDAR y plano arquitectónico segmentado con cajas delimitadoras luminosas',
    summary:
      'Redes dedicadas que reciben exclusivamente imágenes, nubes de puntos o planos y devuelven máscaras, coordenadas o conteos exactos. No generan texto: entregan geometría y etiquetas numéricas.',
    inputType: 'Imágenes de obra, planos 2D y nubes de puntos LiDAR',
    aecoUseCase: 'Conteo automático en planos, control de avance, defectos y segmentación scan-to-BIM',
    toolsAndKeyNote: 'Redes convolucionales (CNN), Vision Transformers (ViT)',
    cautionOrStrength:
      'Salida puramente geométrica y cuantificable: coordenadas, máscaras y mediciones.',
  },
  {
    id: 'hybrid',
    index: '07',
    name: 'Sistemas híbridos (neuro-simbólicos)',
    shortName: 'Híbridos Neuro-Simbólicos',
    tagline: 'Reglas físicas + Red neuronal',
    icon: 'hybrid',
    accentHex: '#FF964F',
    imagePath: null,
    imageAlt: 'Diagrama arquitectónico de un sistema neuro-simbólico combinando reglas físicas y red neuronal',
    summary:
      'Combinan código determinístico y reglas estrictas de negocio/normativa con un modelo de ML o red neuronal. Las reglas garantizan la física ("no cortar piezas menores a X") y la red acelera la búsqueda óptima.',
    inputType: 'Normativa determinística + patrones aprendidos por ML',
    aecoUseCase: 'Diseño generativo normativo, cálculo asistido y validación constructiva sin alucinaciones',
    toolsAndKeyNote: 'Motor de reglas + Solvers + Redes neuronales / LLMs',
    cautionOrStrength:
      'El estándar oro en ingeniería AECO: cero violaciones físicas con velocidad inteligente.',
  },
];
