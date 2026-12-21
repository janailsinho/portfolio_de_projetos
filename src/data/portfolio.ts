export type ProjectCategory =
  | 'Todos'
  | 'Machine Learning'
  | 'Deep Learning'
  | 'Séries Temporais'
  | 'Visão Computacional';

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  githubUrl: string;
  categories: Exclude<ProjectCategory, 'Todos'>[];
  highlights: string[];
  tags: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  icon: 'database' | 'brain' | 'chart' | 'terminal';
  accent: string;
  items: string[];
  badges: string[];
}

export const PROFILE = {
  name: 'Janailson Cunha',
  fullName: 'José Janailson',
  role: 'Ciência da Computação • UFPE',
  badge: 'Disponível para oportunidades em IA & Dados',
  heroTitle: 'Transformando dados complexos em',
  heroHighlight: 'soluções inteligentes',
  heroSubtitle:
    'Olá, seja muito bem-vindo(a) ao meu portfólio de projetos em Inteligência Artificial e Ciência de Dados. Demonstro minhas habilidades na resolução de problemas reais com Machine Learning, Deep Learning e análise de dados.',
  aboutTitle: 'Meu nome é Janailson Cunha',
  aboutParagraphs: [
    'Sou aluno de Ciência da Computação na UFPE e estudo diariamente Inteligência Artificial, Machine Learning e Ciência de Dados para aprimorar minhas habilidades na área.',
    'Estou em busca de oportunidades para atuar profissionalmente desenvolvendo modelos preditivos, arquiteturas de Deep Learning e soluções inteligentes que apoiem a tomada de decisão estratégica.',
  ],
  experienceTitle: '5+ Projetos completos em IA e Ciência de Dados',
  experienceDescription:
    'Construção de soluções orientadas a dados e problemas reais, abrangendo desde a concepção estatística e engenharia de atributos até o treinamento de arquiteturas avançadas de Machine Learning e Deep Learning em produção.',
  photo: './images/eu.jpeg',
  email: 'jjac@cin.ufpe.br',
  socials: {
    github: 'https://github.com/janailsinho',
    linkedin: 'https://www.linkedin.com/in/jos%C3%A9-janailson-b037aa162/',
    instagram: 'https://www.instagram.com/janai1s0n/',
  },
};

export const STATS = [
  {
    value: '5+',
    label: 'Projetos completos',
    detail: 'Em IA e Ciência de Dados',
  },
  {
    value: 'CIn • UFPE',
    label: 'Graduação',
    detail: 'Ciência da Computação',
  },
  {
    value: 'End-to-End',
    label: 'Pipelines de ML',
    detail: 'Da análise ao modelo treinado',
  },
  {
    value: 'Dados Reais',
    label: 'Foco prático',
    detail: 'Saúde, finanças, telecom e visão',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages-db',
    title: 'Linguagens de Programação & Bancos de Dados',
    subtitle: 'Extração, manipulação, estatística e persistência de dados',
    icon: 'database',
    accent: 'from-cyan-500/20 to-blue-500/20 text-cyan-500 dark:text-cyan-400',
    items: [
      'Python com foco em análise e modelagem de dados.',
      'Web Scraping com Python.',
      'SQL para extração e consulta de dados.',
      'R para modelagem estatística.',
      'Bancos de Dados SQLite, Postgres, MySQL, Oracle, MongoDB e Cassandra.',
    ],
    badges: [
      'Python',
      'SQL',
      'R',
      'Web Scraping',
      'PostgreSQL',
      'MySQL',
      'SQLite',
      'Oracle',
      'MongoDB',
      'Cassandra',
    ],
  },
  {
    id: 'ml-dl',
    title: 'Machine Learning & Deep Learning',
    subtitle: 'Modelagem preditiva, redes neurais e otimização',
    icon: 'brain',
    accent:
      'from-indigo-500/20 to-violet-500/20 text-indigo-500 dark:text-indigo-400',
    items: [
      'Estatística descritiva e inferencial.',
      'Algoritmos de Regressão, Classificação e Clusterização.',
      'Redes Neurais Profundas, Deep Learning e Visão Computacional.',
      'Técnicas de balanceamento (SMOTE), seleção de atributos e otimização de hiperparâmetros (Optuna).',
      'Frameworks e Bibliotecas: PyTorch, TensorFlow, Keras, Scikit-Learn e SciPy.',
    ],
    badges: [
      'PyTorch',
      'TensorFlow',
      'Keras',
      'Scikit-Learn',
      'SciPy',
      'Optuna',
      'SMOTE',
      'Estatística',
      'Visão Computacional',
    ],
  },
  {
    id: 'dataviz',
    title: 'Visualização de Dados',
    subtitle: 'Storytelling analítico e dashboards executivos',
    icon: 'chart',
    accent:
      'from-emerald-500/20 to-teal-500/20 text-emerald-600 dark:text-emerald-400',
    items: [
      'Matplotlib, Seaborn, Plotly e Bokeh.',
      'Power BI, Tableau, Metabase e Looker.',
    ],
    badges: [
      'Matplotlib',
      'Seaborn',
      'Plotly',
      'Bokeh',
      'Power BI',
      'Tableau',
      'Metabase',
      'Looker',
    ],
  },
  {
    id: 'engineering',
    title: 'Engenharia de Software & Ferramentas',
    subtitle: 'Versionamento, deploy, APIs e nuvem',
    icon: 'terminal',
    accent:
      'from-amber-500/20 to-orange-500/20 text-amber-600 dark:text-amber-400',
    items: [
      'Git, GitHub, GitLab, Cookiecutter, Virtual Environments e Docker.',
      'Streamlit, Flask e construção de APIs em Python.',
      'Cloud: AWS, Google Cloud Platform (GCP) e Azure.',
      'SQLite3 Database.',
    ],
    badges: [
      'Git',
      'GitHub',
      'GitLab',
      'Docker',
      'Streamlit',
      'Flask',
      'APIs Python',
      'AWS',
      'GCP',
      'Azure',
      'Cookiecutter',
    ],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Todos',
  'Machine Learning',
  'Deep Learning',
  'Séries Temporais',
  'Visão Computacional',
];

export const PROJECTS: Project[] = [
  {
    id: 'ensaio-ml',
    title: 'Ensaio de Machine Learning',
    shortDescription:
      'Estudo comparativo de algoritmos de Classificação, Regressão e Agrupamento (Clusterização), com foco em ajuste de hiperparâmetros e generalização para mitigar overfitting e underfitting.',
    fullDescription:
      'Estudo comparativo aprofundado envolvendo algoritmos supervisionados e não supervisionados de Classificação, Regressão e Agrupamento (Clusterização). O foco principal está no ajuste sistemático de hiperparâmetros, validação cruzada e análise de generalização para mitigar problemas de overfitting e underfitting em diferentes cenários.',
    image: './images/ensaio.jpg',
    githubUrl: 'https://github.com/janailsinho/ensaio-machine-learning',
    categories: ['Machine Learning'],
    highlights: [
      'Python, Pandas, NumPy, Scikit-Learn.',
      'Algoritmos de Classificação, Regressão e Agrupamento.',
      'Métricas de performance (R², MSE, RMSE, MAE, F1-Score, Silhouette Score, etc.).',
    ],
    tags: ['Python', 'Pandas', 'NumPy', 'Scikit-Learn', 'Clusterização'],
  },
  {
    id: 'predicao-cardiovascular',
    title: 'Predição de Desfechos Cardiovasculares',
    shortDescription:
      'Estudo comparativo de modelos de aprendizado supervisionado voltados para a classificação de risco cardiovascular, lidando com desafios de forte desbalanceamento de classes em ambiente clínico.',
    fullDescription:
      'Pipeline completo de aprendizado supervisionado voltado à classificação de risco cardiovascular em dados clínicos reais. O projeto aborda diretamente o desafio de forte desbalanceamento de classes, combinando pipelines estruturados, balanceamento sintético e otimização automática de hiperparâmetros.',
    image: './images/ensaio1.jpg',
    githubUrl: 'https://github.com/janailsinho/projeto_ml',
    categories: ['Machine Learning'],
    highlights: [
      'Python para todo o pipeline de modelagem e manipulação de dados.',
      'Scikit-Learn (Pipelines, Optuna) para otimização e validação.',
      'SMOTE para tratamento de desbalanceamento de classes.',
    ],
    tags: ['Python', 'Scikit-Learn', 'Optuna', 'SMOTE', 'Pipelines'],
  },
  {
    id: 'previsao-bitcoin',
    title: 'Previsão de Preço de Bitcoin com LSTM',
    shortDescription:
      'Desenvolvimento de modelo de séries temporais utilizando redes neurais LSTM com análise multivariada e otimização de hiperparâmetros com Optuna para prever o preço de fechamento do Bitcoin (2017-2023).',
    fullDescription:
      'Modelo preditivo de séries temporais financeiras baseado em redes neurais recorrentes LSTM (Long Short-Term Memory) com análise multivariada. Inclui busca e sintonia automatizada de hiperparâmetros via Optuna para prever o preço de fechamento do Bitcoin no período de 2017 a 2023.',
    image: './images/ensaio2.jpg',
    githubUrl: 'https://github.com/janailsinho/redes-neurais-previsao-bitcoin',
    categories: ['Deep Learning', 'Séries Temporais'],
    highlights: [
      'Python, PyTorch, LSTM.',
      'Optuna para busca e sintonia de hiperparâmetros.',
      'Pandas, NumPy e Matplotlib para manipulação e visualização de séries temporais.',
    ],
    tags: ['PyTorch', 'LSTM', 'Optuna', 'Séries Temporais', 'Matplotlib'],
  },
  {
    id: 'churn-telecom',
    title: 'Previsão de Churn em Telecomunicações',
    shortDescription:
      'Projeto focado na identificação e previsão de cancelamento de clientes (churn) no setor de telecomunicações, utilizando múltiplos classificadores de Machine Learning e Redes Neurais.',
    fullDescription:
      'Solução analítica e preditiva orientada à retenção de clientes no setor de telecomunicações. Compara múltiplos classificadores clássicos de Machine Learning e arquiteturas de Redes Neurais para identificar padrões associados ao cancelamento (churn), apoiando decisões estratégicas de negócio.',
    image: './images/ensaio3.jpg',
    githubUrl: 'https://github.com/janailsinho/redes_neurais_churn_prediction',
    categories: ['Machine Learning', 'Deep Learning'],
    highlights: [
      'Python, Scikit-Learn, PyTorch.',
      'Pandas e Seaborn para tratamento e visualização analítica.',
    ],
    tags: ['Python', 'Scikit-Learn', 'PyTorch', 'Pandas', 'Seaborn'],
  },
  {
    id: 'identificacao-incendios',
    title: 'Identificação de Incêndios com Deep Learning',
    shortDescription:
      'Desenvolvimento de modelo de Deep Learning baseado em visão computacional para detecção e identificação automatizada de focos de incêndio em imagens.',
    fullDescription:
      'Aplicação de Deep Learning voltada à visão computacional para a detecção e identificação automatizada de focos de incêndio em imagens. Explora arquiteturas modernas de redes neurais profundas em PyTorch para classificação visual robusta.',
    image: './images/ensaio4.jpg',
    githubUrl:
      'https://github.com/janailsinho/deep_learning_identificacao_de_incendios',
    categories: ['Deep Learning', 'Visão Computacional'],
    highlights: [
      'Python, PyTorch.',
      'Conceitos avançados de Deep Learning e Visão Computacional.',
    ],
    tags: ['Python', 'PyTorch', 'Deep Learning', 'Visão Computacional'],
  },
];
