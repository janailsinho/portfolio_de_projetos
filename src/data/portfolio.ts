export type Lang = 'pt' | 'en';

export type ProjectCategoryId = 'all' | 'ml' | 'dl' | 'ts' | 'cv';

export interface Project {
  id: string;
  title: Record<Lang, string>;
  shortDescription: Record<Lang, string>;
  fullDescription: Record<Lang, string>;
  image: string;
  githubUrl: string;
  categories: Exclude<ProjectCategoryId, 'all'>[];
  highlights: Record<Lang, string[]>;
  tags: string[];
  note?: Record<Lang, string>;
}

export interface SkillGroup {
  id: string;
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  icon: 'database' | 'brain' | 'chart' | 'terminal';
  accent: string;
  items: Record<Lang, string[]>;
  badges: string[];
}

export interface TimelineItem {
  id: string;
  period: Record<Lang, string>;
  title: Record<Lang, string>;
  organization: string;
  description: Record<Lang, string>;
  tags: Record<Lang, string[]>;
  icon: 'graduation' | 'users' | 'calendar';
}

export const RESUME_URL = './Janailson-Cunha_CV_PT.pdf';

export const PROFILE = {
  name: 'Janailson Cunha',
  fullName: 'José Janailson de Arruda Cunha',
  location: 'Recife, PE',
  photo: './images/eu.jpeg',
  email: 'jjac@cin.ufpe.br',
  phone: '(81) 99754-4080',
  socials: {
    github: 'https://github.com/janailsinho',
    linkedin: 'https://www.linkedin.com/in/janailson/',
    instagram: 'https://www.instagram.com/janai1s0n/',
    whatsapp: 'https://wa.me/5581997544080',
  },
  role: {
    pt: 'Ciência da Computação • UFPE',
    en: 'Computer Science • UFPE',
  },
  badge: {
    pt: 'Disponível para oportunidades em IA & Dados',
    en: 'Open to opportunities in AI & Data',
  },
  heroTitle: {
    pt: 'Transformando dados complexos em',
    en: 'Turning complex data into',
  },
  heroHighlight: {
    pt: 'soluções inteligentes',
    en: 'intelligent solutions',
  },
  heroSubtitle: {
    pt: 'Estudante de Ciência da Computação na UFPE focado em Inteligência Artificial, Machine Learning, Deep Learning e Sistemas Conversacionais — aplicando teoria sólida em projetos práticos com dados reais.',
    en: 'Computer Science student at UFPE focused on Artificial Intelligence, Machine Learning, Deep Learning, and Conversational Systems — applying solid foundations to practical projects with real data.',
  },
  aboutTitle: {
    pt: 'Meu nome é Janailson Cunha',
    en: 'My name is Janailson Cunha',
  },
  aboutParagraphs: {
    pt: [
      'Sou aluno de Ciência da Computação na UFPE e estudo diariamente Inteligência Artificial, Machine Learning e Ciência de Dados para aprimorar minhas habilidades na área.',
      'Estou em busca de oportunidades para atuar profissionalmente desenvolvendo modelos preditivos, arquiteturas de Deep Learning e soluções inteligentes que apoiem a tomada de decisão estratégica.',
    ],
    en: [
      'I am a Computer Science student at UFPE studying Artificial Intelligence, Machine Learning, and Data Science daily to sharpen my skills in the field.',
      'I am looking for opportunities to build predictive models, Deep Learning architectures, and intelligent data-driven solutions that support strategic decision-making.',
    ],
  },
  experienceTitle: {
    pt: '6+ Projetos completos em IA e Ciência de Dados',
    en: '6+ End-to-End AI & Data Science Projects',
  },
  experienceDescription: {
    pt: 'Construção de soluções orientadas a dados e problemas reais, abrangendo desde a concepção estatística e engenharia de atributos até o treinamento de arquiteturas de Machine Learning e Deep Learning.',
    en: 'Building data-driven solutions for real-world problems, from statistical foundations and feature engineering to training Machine Learning and Deep Learning architectures.',
  },
};

export const UI_TEXT = {
  nav: {
    pt: [
      { label: 'Início', href: '#inicio' },
      { label: 'Sobre', href: '#sobre' },
      { label: 'Trajetória', href: '#trajetoria' },
      { label: 'Habilidades', href: '#habilidades' },
      { label: 'Projetos', href: '#projetos' },
      { label: 'Contato', href: '#contato' },
    ],
    en: [
      { label: 'Home', href: '#inicio' },
      { label: 'About', href: '#sobre' },
      { label: 'Journey', href: '#trajetoria' },
      { label: 'Skills', href: '#habilidades' },
      { label: 'Projects', href: '#projetos' },
      { label: 'Contact', href: '#contato' },
    ],
  },
  resumeBtn: {
    pt: 'Currículo',
    en: 'Resume',
  },
  hero: {
    exploreProjects: { pt: 'Explorar Projetos', en: 'Explore Projects' },
    contactMe: { pt: 'Entrar em Contato', en: 'Get in Touch' },
  },
  about: {
    eyebrow: { pt: '01. Sobre mim', en: '01. About me' },
    heading: {
      pt: 'Construindo soluções inteligentes com base científica',
      en: 'Building intelligent solutions with scientific rigor',
    },
    profileTag: { pt: 'Perfil', en: 'Profile' },
    practiceTag: { pt: 'Experiências Práticas', en: 'Practical Experience' },
  },
  timeline: {
    eyebrow: { pt: '02. Trajetória', en: '02. Journey' },
    heading: {
      pt: 'Formação Acadêmica & Atividades',
      en: 'Education & Activities',
    },
    subtitle: {
      pt: 'Base acadêmica sólida no Centro de Informática (CIn/UFPE) e participação ativa em projetos de extensão e seminários.',
      en: 'Strong academic foundation at the Informatics Center (CIn/UFPE) with active participation in outreach projects and seminars.',
    },
  },
  skills: {
    eyebrow: { pt: '03. Stack & Competências', en: '03. Stack & Skills' },
    heading: { pt: 'Habilidades Técnicas', en: 'Technical Skills' },
    subtitle: {
      pt: 'Ferramentas, linguagens, frameworks e metodologias aplicadas na construção de modelos preditivos, análises estatísticas e soluções de dados.',
      en: 'Tools, languages, frameworks, and methodologies applied to build predictive models, statistical analyses, and data solutions.',
    },
  },
  projects: {
    eyebrow: { pt: '04. Portfólio', en: '04. Portfolio' },
    heading: { pt: 'Projetos em Destaque', en: 'Featured Projects' },
    subtitle: {
      pt: 'Soluções práticas desenvolvidas com dados reais em Machine Learning, Deep Learning, Séries Temporais e Visão Computacional.',
      en: 'Practical solutions developed with real data across Machine Learning, Deep Learning, Time Series, and Computer Vision.',
    },
    details: { pt: 'Detalhes', en: 'Details' },
    modalAbout: { pt: 'Sobre o Projeto', en: 'About the Project' },
    modalTools: {
      pt: 'Ferramentas & Metodologia',
      en: 'Tools & Methodology',
    },
    close: { pt: 'Fechar', en: 'Close' },
    viewRepo: {
      pt: 'Ver Repositório no GitHub',
      en: 'View Repository on GitHub',
    },
  },
  contact: {
    eyebrow: { pt: '05. Contato', en: '05. Contact' },
    heading: {
      pt: 'Vamos conversar sobre dados & IA?',
      en: "Let's talk about data & AI?",
    },
    subtitle: {
      pt: 'Sinta-se à vontade para entrar em contato para oportunidades, colaborações em projetos de Machine Learning ou para trocar uma ideia sobre tecnologia.',
      en: 'Feel free to reach out for opportunities, Machine Learning collaborations, or just to chat about technology.',
    },
    copyEmail: { pt: 'Copiar e-mail', en: 'Copy email' },
    copied: { pt: 'Copiado!', en: 'Copied!' },
  },
  footer: {
    rights: { pt: 'Todos os direitos reservados.', en: 'All rights reserved.' },
    builtWith: {
      pt: 'Feito com React · TypeScript · Tailwind · Framer Motion',
      en: 'Built with React · TypeScript · Tailwind · Framer Motion',
    },
  },
};

export const STATS = [
  {
    value: '6+',
    label: { pt: 'Projetos completos', en: 'Completed projects' },
    detail: { pt: 'Em IA e Ciência de Dados', en: 'In AI & Data Science' },
  },
  {
    value: 'CIn • UFPE',
    label: { pt: 'Graduação', en: 'Undergraduate' },
    detail: { pt: 'Ciência da Computação', en: 'Computer Science' },
  },
  {
    value: 'End-to-End',
    label: { pt: 'Pipelines de ML', en: 'ML Pipelines' },
    detail: {
      pt: 'Da análise ao modelo treinado',
      en: 'From EDA to trained models',
    },
  },
  {
    value: 'Recife, PE',
    label: { pt: 'Localização', en: 'Location' },
    detail: {
      pt: 'Aberto a oportunidades remotas ou presenciais',
      en: 'Open to remote or on-site opportunities',
    },
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    id: 'ufpe-cs',
    period: { pt: '2024 – Presente', en: '2024 – Present' },
    title: {
      pt: 'Bacharelado em Ciência da Computação',
      en: 'B.Sc. in Computer Science',
    },
    organization: 'Universidade Federal de Pernambuco (CIn • UFPE)',
    description: {
      pt: 'Duração prevista de 9 semestres, com foco em fundamentos teóricos sólidos e prática profissional. Disciplinas relevantes concluídas: Aprendizado de Máquina e Ciência de Dados, Algoritmos, Estatística e Probabilidade para Computação, Álgebra Vetorial e Linear para Computação, Redes Neurais, Deep Learning e IA Generativa.',
      en: '9-semester program focused on solid theoretical foundations and hands-on practice. Completed relevant coursework: Machine Learning & Data Science, Algorithms, Statistics & Probability for Computing, Vector & Linear Algebra, Neural Networks, Deep Learning, and Generative AI.',
    },
    tags: {
      pt: [
        'Machine Learning',
        'Deep Learning',
        'IA Generativa',
        'Estatística',
        'Algoritmos',
      ],
      en: [
        'Machine Learning',
        'Deep Learning',
        'Generative AI',
        'Statistics',
        'Algorithms',
      ],
    },
    icon: 'graduation',
  },
  {
    id: 'envelheser',
    period: { pt: 'Extensão Universitária', en: 'University Outreach' },
    title: {
      pt: 'Projeto de Extensão EnvelheSer Digital',
      en: 'EnvelheSer Digital Outreach Project',
    },
    organization: 'UFPE — Recife, PE',
    description: {
      pt: 'Desenvolvimento de habilidades interpessoais como comunicação oral e escrita e trabalho em equipe em projeto de extensão voltado à comunidade.',
      en: 'Developed interpersonal skills such as oral and written communication and teamwork through a community-oriented university outreach project.',
    },
    tags: {
      pt: ['Comunicação', 'Trabalho em Equipe', 'Extensão'],
      en: ['Communication', 'Teamwork', 'Outreach'],
    },
    icon: 'users',
  },
  {
    id: 'cin-events',
    period: { pt: 'Participação Contínua', en: 'Ongoing' },
    title: {
      pt: 'Eventos & Seminários em Computação',
      en: 'Computing Events & Seminars',
    },
    organization: 'Centro de Informática (CIn • UFPE)',
    description: {
      pt: 'Participação ativa em eventos e seminários promovidos pelo Centro de Informática (CIn) em Ciência da Computação na UFPE.',
      en: 'Active participation in events and seminars hosted by the Informatics Center (CIn) in Computer Science at UFPE.',
    },
    tags: {
      pt: ['Comunidade', 'Seminários', 'Pesquisa'],
      en: ['Community', 'Seminars', 'Research'],
    },
    icon: 'calendar',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages-db',
    title: {
      pt: 'Linguagens de Programação & Bancos de Dados',
      en: 'Programming Languages & Databases',
    },
    subtitle: {
      pt: 'Extração, manipulação, estatística e persistência de dados',
      en: 'Data extraction, wrangling, statistics, and persistence',
    },
    icon: 'database',
    accent: 'from-cyan-500/20 to-blue-500/20 text-cyan-500 dark:text-cyan-400',
    items: {
      pt: [
        'Python com foco em análise e modelagem de dados.',
        'Web Scraping com Python.',
        'SQL para extração e consulta de dados.',
        'R para modelagem estatística.',
        'Bancos de Dados SQLite, Postgres, MySQL, Oracle, MongoDB e Cassandra.',
      ],
      en: [
        'Python focused on data analysis and modeling.',
        'Web Scraping with Python.',
        'SQL for data extraction and querying.',
        'R for statistical modeling.',
        'Databases: SQLite, Postgres, MySQL, Oracle, MongoDB, and Cassandra.',
      ],
    },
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
    title: {
      pt: 'Machine Learning & Deep Learning',
      en: 'Machine Learning & Deep Learning',
    },
    subtitle: {
      pt: 'Modelagem preditiva, redes neurais e otimização',
      en: 'Predictive modeling, neural networks, and optimization',
    },
    icon: 'brain',
    accent:
      'from-indigo-500/20 to-violet-500/20 text-indigo-500 dark:text-indigo-400',
    items: {
      pt: [
        'Estatística descritiva e inferencial.',
        'Algoritmos de Regressão, Classificação e Clusterização.',
        'Redes Neurais Profundas, Deep Learning e Visão Computacional.',
        'Técnicas de balanceamento (SMOTE), seleção de atributos e otimização de hiperparâmetros (Optuna).',
        'Frameworks e Bibliotecas: PyTorch, TensorFlow, Keras, Scikit-Learn e SciPy.',
      ],
      en: [
        'Descriptive and inferential statistics.',
        'Regression, Classification, and Clustering algorithms.',
        'Deep Neural Networks, Deep Learning, and Computer Vision.',
        'Class balancing (SMOTE), feature selection, and hyperparameter tuning (Optuna).',
        'Frameworks & Libraries: PyTorch, TensorFlow, Keras, Scikit-Learn, and SciPy.',
      ],
    },
    badges: [
      'PyTorch',
      'TensorFlow',
      'Keras',
      'Scikit-Learn',
      'SciPy',
      'Optuna',
      'SMOTE',
      'IA Generativa',
      'Visão Computacional',
    ],
  },
  {
    id: 'dataviz',
    title: {
      pt: 'Visualização de Dados',
      en: 'Data Visualization',
    },
    subtitle: {
      pt: 'Análise exploratória (EDA) e dashboards executivos',
      en: 'Exploratory data analysis (EDA) and dashboards',
    },
    icon: 'chart',
    accent:
      'from-emerald-500/20 to-teal-500/20 text-emerald-600 dark:text-emerald-400',
    items: {
      pt: [
        'Matplotlib, Seaborn, Plotly e Bokeh.',
        'Power BI, Tableau, Metabase e Looker.',
      ],
      en: [
        'Matplotlib, Seaborn, Plotly, and Bokeh.',
        'Power BI, Tableau, Metabase, and Looker.',
      ],
    },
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
    title: {
      pt: 'Engenharia de Software & Ferramentas',
      en: 'Software Engineering & Tools',
    },
    subtitle: {
      pt: 'Versionamento, deploy, APIs e nuvem',
      en: 'Version control, deployment, APIs, and cloud',
    },
    icon: 'terminal',
    accent:
      'from-amber-500/20 to-orange-500/20 text-amber-600 dark:text-amber-400',
    items: {
      pt: [
        'Git, GitHub, GitLab, Cookiecutter, Virtual Environments e Docker.',
        'Streamlit, Flask e construção de APIs em Python.',
        'Cloud: AWS, Google Cloud Platform (GCP) e Azure.',
        'Jupyter Notebooks e fundamentos de Sistemas Operacionais.',
      ],
      en: [
        'Git, GitHub, GitLab, Cookiecutter, Virtual Environments, and Docker.',
        'Streamlit, Flask, and building APIs in Python.',
        'Cloud: AWS, Google Cloud Platform (GCP), and Azure.',
        'Jupyter Notebooks and Operating Systems fundamentals.',
      ],
    },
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
      'Jupyter',
    ],
  },
];

export const PROJECT_CATEGORIES: {
  id: ProjectCategoryId;
  label: Record<Lang, string>;
}[] = [
  { id: 'all', label: { pt: 'Todos', en: 'All' } },
  { id: 'ml', label: { pt: 'Machine Learning', en: 'Machine Learning' } },
  { id: 'dl', label: { pt: 'Deep Learning', en: 'Deep Learning' } },
  { id: 'ts', label: { pt: 'Séries Temporais', en: 'Time Series' } },
  { id: 'cv', label: { pt: 'Visão Computacional', en: 'Computer Vision' } },
];

export const PROJECTS: Project[] = [
  {
    id: 'rossmann-sales-prediction',
    title: {
      pt: 'Rossmann Sales Prediction',
      en: 'Rossmann Sales Prediction',
    },
    note: {
      pt: 'Em produção',
      en: 'In production',
    },
    shortDescription: {
      pt: 'Previsão de vendas diárias para as próximas 6 semanas da rede Rossmann com XGBoost (MAPE 9,10%), API REST em produção no Render (Flask + Gunicorn) e integração com bot no Telegram.',
      en: 'Daily sales forecast for the next 6 weeks across the Rossmann chain using XGBoost (9.10% MAPE), production REST API on Render (Flask + Gunicorn), and Telegram bot integration.',
    },
    fullDescription: {
      pt: 'Projeto ponta a ponta de Ciência de Dados para prever vendas diárias da rede Rossmann com 6 semanas de antecedência, apoiando decisões de estoque, escalas e fluxo de caixa. Inclui seleção de 23 atributos com Boruta, encoding cíclico (seno/cosseno), validação cruzada temporal (5 dobras de 6 semanas) e otimização do XGBoost com Random Search (MAPE de 9,10% e MAE de 637,64 vs. 1370,96 no baseline). Deploy otimizado no Render gratuito (formato nativo .ubj + xgboost-cpu, reduzindo o pico de RAM de 535,7 MB para 431,3 MB) e consumo via bot no Telegram.',
      en: 'End-to-end Data Science project forecasting daily Rossmann sales 6 weeks ahead to support inventory, staffing, and cash-flow planning. Includes Boruta feature selection (23 features), cyclical encoding (sin/cos), temporal cross-validation (5 folds of 6 weeks), and Random Search tuning on XGBoost (9.10% MAPE and 637.64 MAE vs. 1370.96 baseline). Optimized deployment on Render free tier (native .ubj format + xgboost-cpu, lowering peak RAM from 535.7 MB to 431.3 MB) with a Telegram bot interface.',
    },
    image: './images/rossmann.jpg',
    githubUrl: 'https://github.com/janailsinho/rossmann',
    categories: ['ml', 'ts'],
    highlights: {
      pt: [
        'XGBoost Regressor otimizado (Random Search): MAE 637,64 | MAPE 9,10% | RMSE 955,98.',
        'Previsão central de R$ 281,76M para a rede nas próximas 6 semanas (pior: R$ 281,05M | melhor: R$ 282,48M).',
        'Seleção de 23 atributos com Boruta, transformação logarítmica e encoding cíclico (sin/cos).',
        'Deploy em produção no Render (API Flask + Gunicorn + Bot no Telegram) otimizado com .ubj e xgboost-cpu.',
      ],
      en: [
        'Tuned XGBoost Regressor (Random Search): MAE 637.64 | MAPE 9.10% | RMSE 955.98.',
        'Central forecast of R$ 281.76M across the store chain for the next 6 weeks (worst: R$ 281.05M | best: R$ 282.48M).',
        '23 features selected with Boruta, log target transform, and cyclical encoding (sin/cos).',
        'Deployed in production on Render (Flask + Gunicorn API + Telegram Bot) optimized with .ubj and xgboost-cpu.',
      ],
    },
    tags: [
      'Python',
      'XGBoost',
      'Boruta',
      'Flask',
      'Gunicorn',
      'Render',
      'Telegram',
      'Time Series',
    ],
  },
  {
    id: 'ensaio-ml',
    title: {
      pt: 'Ensaio de Machine Learning',
      en: 'Machine Learning Benchmark Study',
    },
    shortDescription: {
      pt: 'Estudo comparativo de algoritmos de Classificação, Regressão e Agrupamento (Clusterização), com foco em ajuste de hiperparâmetros e generalização para mitigar overfitting e underfitting.',
      en: 'Comparative study of Classification, Regression, and Clustering algorithms focusing on hyperparameter tuning and generalization to mitigate overfitting and underfitting.',
    },
    fullDescription: {
      pt: 'Estudo comparativo aprofundado envolvendo algoritmos supervisionados e não supervisionados de Classificação, Regressão e Agrupamento (Clusterização). O foco principal está no ajuste sistemático de hiperparâmetros, validação cruzada e análise de generalização para mitigar problemas de overfitting e underfitting em diferentes cenários.',
      en: 'In-depth comparative study covering supervised and unsupervised Classification, Regression, and Clustering algorithms. Focuses on systematic hyperparameter tuning, cross-validation, and generalization analysis to mitigate overfitting and underfitting across different scenarios.',
    },
    image: './images/ensaio.jpg',
    githubUrl: 'https://github.com/janailsinho/ensaio-machine-learning',
    categories: ['ml'],
    highlights: {
      pt: [
        'Python, Pandas, NumPy, Scikit-Learn.',
        'Algoritmos de Classificação, Regressão e Agrupamento.',
        'Métricas de performance (R², MSE, RMSE, MAE, F1-Score, Silhouette Score, etc.).',
      ],
      en: [
        'Python, Pandas, NumPy, Scikit-Learn.',
        'Classification, Regression, and Clustering algorithms.',
        'Performance metrics (R², MSE, RMSE, MAE, F1-Score, Silhouette Score, etc.).',
      ],
    },
    tags: ['Python', 'Pandas', 'NumPy', 'Scikit-Learn', 'Clustering'],
  },
  {
    id: 'predicao-cardiovascular',
    title: {
      pt: 'Predição de Desfechos Cardiovasculares',
      en: 'Cardiovascular Outcome Prediction',
    },
    shortDescription: {
      pt: 'Estudo comparativo de modelos de aprendizado supervisionado voltados para a classificação de risco cardiovascular, lidando com desafios de forte desbalanceamento de classes em ambiente clínico.',
      en: 'Comparative study of supervised learning models for cardiovascular risk classification, tackling severe class imbalance in a clinical setting.',
    },
    fullDescription: {
      pt: 'Pipeline completo de aprendizado supervisionado voltado à classificação de risco cardiovascular em dados clínicos reais. O projeto aborda diretamente o desafio de forte desbalanceamento de classes, combinando pipelines estruturados, balanceamento sintético e otimização automática de hiperparâmetros.',
      en: 'Complete supervised learning pipeline for cardiovascular risk classification on real clinical data. Directly addresses severe class imbalance using structured pipelines, synthetic oversampling, and automated hyperparameter tuning.',
    },
    image: './images/ensaio1.jpg',
    githubUrl: 'https://github.com/janailsinho/projeto_ml',
    categories: ['ml'],
    highlights: {
      pt: [
        'Python para todo o pipeline de modelagem e manipulação de dados.',
        'Scikit-Learn (Pipelines, Optuna) para otimização e validação.',
        'SMOTE para tratamento de desbalanceamento de classes.',
      ],
      en: [
        'Python across the entire modeling and data processing pipeline.',
        'Scikit-Learn (Pipelines, Optuna) for optimization and validation.',
        'SMOTE to handle severe class imbalance.',
      ],
    },
    tags: ['Python', 'Scikit-Learn', 'Optuna', 'SMOTE', 'Pipelines'],
  },
  {
    id: 'previsao-bitcoin',
    title: {
      pt: 'Previsão de Preço de Bitcoin com LSTM',
      en: 'Bitcoin Price Forecasting with LSTM',
    },
    shortDescription: {
      pt: 'Desenvolvimento de modelo de séries temporais utilizando redes neurais LSTM com análise multivariada e otimização de hiperparâmetros com Optuna para prever o preço de fechamento do Bitcoin (2017-2023).',
      en: 'Time series forecasting model using LSTM neural networks with multivariate analysis and Optuna hyperparameter tuning to predict Bitcoin closing prices (2017–2023).',
    },
    fullDescription: {
      pt: 'Modelo preditivo de séries temporais financeiras baseado em redes neurais recorrentes LSTM (Long Short-Term Memory) com análise multivariada. Inclui busca e sintonia automatizada de hiperparâmetros via Optuna para prever o preço de fechamento do Bitcoin no período de 2017 a 2023.',
      en: 'Financial time series forecasting model built with multivariate LSTM (Long Short-Term Memory) recurrent neural networks. Includes automated hyperparameter search and tuning via Optuna to predict Bitcoin closing prices from 2017 to 2023.',
    },
    image: './images/ensaio2.jpg',
    githubUrl: 'https://github.com/janailsinho/redes-neurais-previsao-bitcoin',
    categories: ['dl', 'ts'],
    highlights: {
      pt: [
        'Python, PyTorch, LSTM.',
        'Optuna para busca e sintonia de hiperparâmetros.',
        'Pandas, NumPy e Matplotlib para manipulação e visualização de séries temporais.',
      ],
      en: [
        'Python, PyTorch, LSTM.',
        'Optuna for hyperparameter search and tuning.',
        'Pandas, NumPy, and Matplotlib for time series processing and visualization.',
      ],
    },
    tags: ['PyTorch', 'LSTM', 'Optuna', 'Time Series', 'Matplotlib'],
  },
  {
    id: 'churn-telecom',
    title: {
      pt: 'Previsão de Churn em Telecomunicações',
      en: 'Telecom Churn Prediction',
    },
    note: {
      pt: 'Projeto final da disciplina',
      en: 'Final course project',
    },
    shortDescription: {
      pt: 'Projeto final da disciplina focado na identificação e previsão de cancelamento de clientes (churn) no setor de telecomunicações, utilizando múltiplos classificadores de Machine Learning e Redes Neurais.',
      en: 'Final course project focused on identifying and predicting customer churn in telecommunications using multiple Machine Learning classifiers and Neural Networks.',
    },
    fullDescription: {
      pt: 'Solução analítica e preditiva orientada à retenção de clientes no setor de telecomunicações. Compara múltiplos classificadores clássicos de Machine Learning e arquiteturas de Redes Neurais para identificar padrões associados ao cancelamento (churn), apoiando decisões estratégicas de negócio.',
      en: 'Analytical and predictive solution aimed at customer retention in the telecom sector. Compares multiple classical Machine Learning classifiers and Neural Network architectures to identify churn patterns and support strategic business decisions.',
    },
    image: './images/ensaio3.jpg',
    githubUrl: 'https://github.com/janailsinho/redes_neurais_churn_prediction',
    categories: ['ml', 'dl'],
    highlights: {
      pt: [
        'Python, Scikit-Learn, PyTorch.',
        'Pandas e Seaborn para tratamento e visualização analítica.',
      ],
      en: [
        'Python, Scikit-Learn, PyTorch.',
        'Pandas and Seaborn for data preparation and analytical visualization.',
      ],
    },
    tags: ['Python', 'Scikit-Learn', 'PyTorch', 'Pandas', 'Seaborn'],
  },
  {
    id: 'identificacao-incendios',
    title: {
      pt: 'Identificação de Incêndios com Deep Learning',
      en: 'Wildfire Detection with Deep Learning',
    },
    shortDescription: {
      pt: 'Desenvolvimento de modelo de Deep Learning baseado em visão computacional para detecção e identificação automatizada de focos de incêndio em imagens.',
      en: 'Deep Learning computer vision model for automated detection and identification of fire outbreaks in images.',
    },
    fullDescription: {
      pt: 'Aplicação de Deep Learning voltada à visão computacional para a detecção e identificação automatizada de focos de incêndio em imagens. Explora arquiteturas modernas de redes neurais profundas em PyTorch para classificação visual robusta.',
      en: 'Computer vision Deep Learning application for automated detection and identification of fire outbreaks in images. Explores modern deep neural network architectures in PyTorch for robust visual classification.',
    },
    image: './images/ensaio4.jpg',
    githubUrl:
      'https://github.com/janailsinho/deep_learning_identificacao_de_incendios',
    categories: ['dl', 'cv'],
    highlights: {
      pt: [
        'Python, PyTorch.',
        'Conceitos avançados de Deep Learning e Visão Computacional.',
      ],
      en: [
        'Python, PyTorch.',
        'Advanced Deep Learning and Computer Vision concepts.',
      ],
    },
    tags: ['Python', 'PyTorch', 'Deep Learning', 'Computer Vision'],
  },
];
