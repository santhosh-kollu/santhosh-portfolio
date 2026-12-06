/**
 * ============================================================================
 * PORTFOLIO DATA LAYER — KOLLU MOHITH NAGA SANTHOSH
 * ============================================================================
 * All personal details, projects, skills, timeline entries, verified
 * certifications, leadership roles, and contact links are centralized here.
 */

export const PERSONAL_INFO = {
  monogram: 'SK',
  firstName: 'SANTHOSH',
  splitHeroLeft: 'SAN',
  splitHeroRight: 'THOSH',
  fullName: 'Kollu Mohith Naga Santhosh',
  roleLine: 'AI DEVELOPER / SOFTWARE ENGINEER / CREATIVE BUILDER',
  tagline: 'I turn complex ideas into intelligent digital experiences.',
  location: 'Amaravati, Andhra Pradesh, India',
  timezone: 'Asia/Kolkata',
  timezoneLabel: 'IST · UTC+5:30',
  availability: {
    status: 'AVAILABLE FOR AI & SWE ROLES',
    active: true,
  },
  email: 'kollusanthosh01@gmail.com',
  linkedin: 'http://linkedin.com/in/santhosh-kollu-b179812b3/?skipRedirect=true',
  github: 'https://github.com/Santhosh-Kollu',
  resumePath: '/Kollu_Santhosh_Resume.pdf',
  portraitPath: '/santu.jpeg',
};

export const ABOUT_DATA = {
  headline: 'Curious mind.',
  headlineAccent: 'Relentless builder.',
  paragraphs: [
    'I am a Computer Science Engineering student specializing in Artificial Intelligence at Amrita Vishwa Vidyapeetham, engineering intelligent software where deep learning models meet refined human-centric interfaces.',
    'From building explainable medical vision pipelines in PyTorch with Grad-CAM to orchestrating asynchronous AI video analyzers and resilient full-stack applications in Python, Flask, and SQL, I obsess over turning complex research concepts into fast, reliable, real-world products.',
  ],
  stats: [
    {
      value: 90.48,
      suffix: '%',
      decimals: 2,
      label: 'Peak Vision Model Accuracy',
      sublabel: '7-class clinical classification',
    },
    {
      value: 70,
      suffix: '+',
      decimals: 0,
      label: 'Events Orchestrated',
      sublabel: 'Student Council Outreach',
    },
    {
      value: 90,
      suffix: '%',
      decimals: 0,
      label: 'Workflow Time Saved',
      sublabel: 'Async AI video pipeline',
    },
    {
      value: 17,
      suffix: '',
      decimals: 0,
      label: 'Verified Credentials',
      sublabel: 'Microsoft · Oracle · AWS · IBM · Google',
    },
  ],
  journeyMilestones: [
    {
      year: '2023',
      title: 'Foundations in AI & CS',
      detail: 'Joined B.Tech CSE (Artificial Intelligence) at Amrita Vishwa Vidyapeetham.',
    },
    {
      year: '2024',
      title: 'Campus Leadership',
      detail: 'Appointed Student Council Outreach Member & Raksha Club Member.',
    },
    {
      year: '2025',
      title: 'Full-Stack, AWS & Oracle Cloud',
      detail: 'Shipped async AI Video Analyzer; completed IBM 15-course Full Stack, AWS Academy & Oracle APEX certifications.',
    },
    {
      year: '2026',
      title: 'Explainable AI, UX & Data Engineering',
      detail: 'Built Grad-CAM Skin Lesion AI; earned Google UX Design & Microsoft Fabric Data Engineer Associate.',
    },
  ],
};

export const SKILL_CATEGORIES = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'ai', label: 'AI & Deep Learning' },
  { id: 'languages', label: 'Core Languages' },
  { id: 'web', label: 'Web & Interfaces' },
  { id: 'data', label: 'Data & Tooling' },
];

export const SKILLS_DATA = [
  {
    name: 'Python',
    category: 'languages',
    tag: 'Primary Engine',
    summary: 'Deep learning pipelines, async backends, scientific computing & automation.',
    glyph: 'Py',
    featured: true,
  },
  {
    name: 'PyTorch',
    category: 'ai',
    tag: 'Deep Learning',
    summary: 'Custom CNN architectures, transfer learning (ResNet50, EfficientNet) & Grad-CAM.',
    glyph: 'Pt',
    featured: true,
  },
  {
    name: 'TensorFlow',
    category: 'ai',
    tag: 'Neural Systems',
    summary: 'End-to-end neural network training, inference graphs & model optimization.',
    glyph: 'Tf',
    featured: true,
  },
  {
    name: 'OpenCV',
    category: 'ai',
    tag: 'Computer Vision',
    summary: 'DullRazor hair removal, CLAHE contrast enhancement & real-time frame processing.',
    glyph: 'Cv',
    featured: true,
  },
  {
    name: 'Scikit-learn',
    category: 'ai',
    tag: 'Classical ML',
    summary: 'Classification metrics, stratified validation, preprocessing & feature pipelines.',
    glyph: 'Sk',
  },
  {
    name: 'NumPy',
    category: 'data',
    tag: 'Tensor Ops',
    summary: 'Vectorized numerical computation, matrix transformations & array broadcasting.',
    glyph: 'Np',
  },
  {
    name: 'Java',
    category: 'languages',
    tag: 'OOP & Systems',
    summary: 'Object-oriented architecture, data structures, algorithms & core problem solving.',
    glyph: 'Jv',
  },
  {
    name: 'C',
    category: 'languages',
    tag: 'Low-Level',
    summary: 'Memory-conscious procedural programming, pointers & algorithmic fundamentals.',
    glyph: 'C',
  },
  {
    name: 'React',
    category: 'web',
    tag: 'UI Architecture',
    summary: 'Component-driven interfaces, motion choreography & interactive state systems.',
    glyph: 'Rx',
    featured: true,
  },
  {
    name: 'JavaScript',
    category: 'web',
    tag: 'Web Runtime',
    summary: 'ES6+, asynchronous SSE streams, DOM mechanics & client persistence.',
    glyph: 'Js',
  },
  {
    name: 'HTML',
    category: 'web',
    tag: 'Semantic Web',
    summary: 'Accessible semantic markup, SEO architecture & structured layouts.',
    glyph: 'H5',
  },
  {
    name: 'CSS',
    category: 'web',
    tag: 'Visual Styling',
    summary: 'Modern grid/flex layouts, glassmorphism, fluid typography & micro-animations.',
    glyph: 'C3',
  },
  {
    name: 'SQL',
    category: 'data',
    tag: 'Relational Data',
    summary: 'Schema modeling, analytical queries, joins & cloud data engineering.',
    glyph: 'Sq',
  },
  {
    name: 'Git',
    category: 'data',
    tag: 'Version Control',
    summary: 'Branching workflows, clean commit history & collaborative code integration.',
    glyph: 'Gt',
  },
  {
    name: 'GitHub',
    category: 'data',
    tag: 'Collaboration',
    summary: 'Open-source repositories, project documentation & release tracking.',
    glyph: 'Gh',
  },
];

export const PROJECTS_DATA = [
  {
    id: 'skin-lesion-xai',
    number: '01',
    dominant: true,
    isEditableSlot: false,
    period: 'Oct 2026',
    category: 'Medical Computer Vision · Explainable AI',
    title: 'AI-Based Skin Lesion Classification with Explainable AI (Grad-CAM)',
    description:
      'An AI-powered skin lesion classification system that uses deep learning to classify 7 clinical skin lesion categories and applies Grad-CAM to render transparent visual heatmaps explaining every model prediction.',
    highlights: [
      'Trained and benchmarked ResNet50 and EfficientNet-B0 on 7-class dermatoscopic imagery, reaching 90.48% test accuracy across both architectures.',
      'Engineered a clinical preprocessing pipeline combining DullRazor artifact removal and CLAHE contrast equalization.',
      'Integrated Grad-CAM spatial saliency overlays into an interactive Streamlit diagnostic interface—with EfficientNet-B0 achieving 94.29% precision at 5.6× smaller footprint.',
    ],
    metrics: [
      { label: 'Test Accuracy', value: '90.48%' },
      { label: 'Precision (EffNet)', value: '94.29%' },
      { label: 'Model Footprint', value: '5.6× Lighter' },
    ],
    tech: ['Python', 'PyTorch', 'Torchvision', 'OpenCV', 'Scikit-learn', 'Streamlit', 'NumPy'],
    githubUrl: 'https://github.com/Santhosh-Kollu',
    liveDemoUrl: '',
    visualTheme: 'gradcam',
  },
  {
    id: 'youtube-sports-analyzer',
    number: '02',
    dominant: false,
    isEditableSlot: true,
    period: 'Jan 2025 – Apr 2025',
    category: 'Multimodal AI · Real-Time Streaming',
    title: 'YouTube Sports Analyzer',
    description:
      'A full-stack multimodal AI platform powered by Gemini API and OpenAI Whisper that ingests sports broadcasts, transcribes live commentary, and generates structured tactical summaries in minutes.',
    highlights: [
      'Reduced manual match review overhead by 85–90% with automated event & commentary intelligence.',
      'Architected asynchronous Flask REST APIs with Server-Sent Events (SSE) for concurrent processing, cutting 20-minute video analysis from 35 minutes down to under 4 minutes.',
    ],
    metrics: [
      { label: 'Speedup', value: '35m → <4m' },
      { label: 'Time Saved', value: '85–90%' },
      { label: 'Architecture', value: 'Async SSE' },
    ],
    tech: ['Python', 'Flask', 'Gemini API', 'OpenAI Whisper', 'REST APIs', 'JavaScript'],
    githubUrl: 'https://github.com/Santhosh-Kollu',
    liveDemoUrl: '',
    visualTheme: 'waveform',
  },
  {
    id: 'electrohub-ecommerce',
    number: '03',
    dominant: false,
    isEditableSlot: true,
    period: 'Jul 2026',
    category: 'Frontend Engineering · Interactive Commerce',
    title: 'ElectroHub — E-Commerce Web Application',
    description:
      'A responsive electronics commerce experience featuring modular product-detail views, persistent cart state, interactive authentication flows, and a tactile 3D card-flip checkout interface.',
    highlights: [
      'Crafted 12+ curated hardware listings with reusable product-detail templates and responsive grid architecture.',
      'Implemented LocalStorage-backed cart persistence and an animated checkout sequence with an interactive card-flip payment UI.',
    ],
    metrics: [
      { label: 'Catalog', value: '12+ SKUs' },
      { label: 'Persistence', value: 'LocalStorage' },
      { label: 'Checkout UI', value: '3D Card-Flip' },
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    githubUrl: 'https://github.com/Santhosh-Kollu',
    liveDemoUrl: '',
    visualTheme: 'commerce',
  },
];

export const TIMELINE_DATA = [
  {
    id: 'edu-amrita',
    type: 'Education',
    period: 'Aug 2023 – Present',
    title: 'B.Tech in Computer Science Engineering (with AI)',
    organization: 'Amrita Vishwa Vidyapeetham',
    location: 'Amaravati, Andhra Pradesh, India',
    description:
      'Specializing in Artificial Intelligence, Machine Learning, Deep Learning, Data Structures, Cloud Computing, and Software Development Lifecycle.',
    badge: 'Undergraduate Degree',
  },
  {
    id: 'cert-microsoft',
    type: 'Certification',
    period: 'Sep 17, 2026',
    title: 'Microsoft Certified: Fabric Data Engineer Associate',
    organization: 'Microsoft',
    location: 'Data Engineering & Analytics',
    description:
      'Validated expertise in designing, implementing, and orchestrating scalable lakehouse, pipeline, and analytics workloads on Microsoft Fabric.',
    badge: 'Microsoft Certified',
  },
  {
    id: 'ach-skin-ai',
    type: 'Achievement',
    period: 'Oct 2026',
    title: '90.48% Accuracy & 5.6× Compression in Medical XAI',
    organization: 'Explainable Deep Learning Research Project',
    location: 'PyTorch · EfficientNet-B0 · Grad-CAM',
    description:
      'Benchmarked ResNet50 vs. EfficientNet-B0 on 7-class skin lesion classification, achieving 94.29% precision with EfficientNet-B0 and visual Grad-CAM interpretability.',
    badge: 'Technical Milestone',
  },
  {
    id: 'cert-oracle',
    type: 'Certification',
    period: 'Sep 2025',
    title: 'Oracle APEX Cloud Developer Certified Professional',
    organization: 'Oracle',
    location: 'Credential ID: 102604735APEX24CDOCP',
    description:
      'Certified in rapid cloud application architecture, SQL-driven backends, and enterprise cloud deployment using Oracle APEX.',
    badge: 'ID: 102604735APEX24CDOCP',
  },
  {
    id: 'cert-aws',
    type: 'Certification',
    period: 'Sep 13, 2025',
    title: 'AWS Academy Graduate — AWS Academy Cloud Foundations',
    organization: 'AWS Academy',
    location: '20 Course Hours · Credly Verified',
    description:
      'Completed foundational cloud architecture training covering core AWS compute, storage, networking, security, and pricing models.',
    badge: 'AWS Cloud Foundations',
  },
  {
    id: 'cert-ibm-prof',
    type: 'Certification',
    period: 'Aug 19, 2025',
    title: 'IBM Full Stack Software Developer (15-Course Specialization)',
    organization: 'IBM · Coursera',
    location: 'Cloud Native · React · Python · Docker & Kubernetes',
    description:
      'Completed all 15 specialization courses spanning Python, Flask, Django, React, Node.js, Microservices, Containers, Docker, Kubernetes, and Generative AI.',
    badge: 'Professional Certificate',
  },
  {
    id: 'lead-council',
    type: 'Leadership',
    period: 'Jan 2024 – Present',
    title: 'Student Council Member — Outreach Team',
    organization: 'College Student Council, Amrita Vishwa Vidyapeetham',
    location: 'Amaravati, India',
    description:
      'Organized and coordinated 70+ college-wide events alongside faculty and student bodies, driving cross-team execution, communication, and community engagement.',
    badge: '70+ Events Coordinated',
  },
  {
    id: 'edu-inter',
    type: 'Education',
    period: 'Jun 2021 – May 2023',
    title: 'Intermediate (MPC — Mathematics, Physics, Chemistry)',
    organization: 'Sri Vishwa Santhi Junior College',
    location: 'Vijayawada, Andhra Pradesh, India',
    description:
      'Built strong analytical and mathematical foundations in calculus, linear algebra, probability, and classical mechanics.',
    badge: 'Pre-University',
  },
];

/**
 * ============================================================================
 * VERIFIED CERTIFICATIONS VAULT (All 17 Credentials from Resume + Certificates)
 * ============================================================================
 */
export const CERTIFICATIONS_LIST = [
  {
    id: 'ms-fabric',
    title: 'Microsoft Certified: Fabric Data Engineer Associate',
    issuer: 'Microsoft',
    group: 'Cloud & Data',
    date: 'Sep 17, 2026',
    credentialId: 'Microsoft Associate',
    verifyUrl: '',
    featured: true,
  },
  {
    id: 'google-ux',
    title: 'Foundations of User Experience (UX) Design',
    issuer: 'Google · Coursera',
    group: 'UX & Design',
    date: 'Jun 27, 2026',
    credentialId: 'Y5QIC4GGQN3Y',
    verifyUrl: 'https://coursera.org/verify/Y5QIC4GGQN3Y',
    featured: true,
  },
  {
    id: 'oracle-apex',
    title: 'Oracle APEX Cloud Developer Certified Professional',
    issuer: 'Oracle',
    group: 'Cloud & Data',
    date: 'Sep 2025',
    credentialId: '102604735APEX24CDOCP',
    verifyUrl: '',
    featured: true,
  },
  {
    id: 'aws-cloud-foundations',
    title: 'AWS Academy Graduate — AWS Academy Cloud Foundations',
    issuer: 'AWS Academy',
    group: 'Cloud & Data',
    date: 'Sep 13, 2025',
    credentialId: '20 Hours · Credly',
    verifyUrl: 'https://www.credly.com/go/MzX0Z1nF',
    featured: true,
  },
  {
    id: 'ibm-fullstack-cert',
    title: 'IBM Full Stack Software Developer (15-Course Professional Certificate)',
    issuer: 'IBM · Coursera',
    group: 'IBM Full Stack',
    date: 'Aug 19, 2025',
    credentialId: '4VYI4UWO0POU',
    verifyUrl: 'https://coursera.org/verify/professional-cert/4VYI4UWO0POU',
    featured: true,
  },
  {
    id: 'ibm-microservices',
    title: 'Application Development using Microservices and Serverless',
    issuer: 'IBM · Coursera',
    group: 'IBM Full Stack',
    date: 'Aug 18, 2025',
    credentialId: '4ZZBDLTL5KJ8',
    verifyUrl: 'https://coursera.org/verify/4ZZBDLTL5KJ8',
  },
  {
    id: 'ibm-capstone',
    title: 'Full Stack Application Development Capstone Project',
    issuer: 'IBM · Coursera',
    group: 'IBM Full Stack',
    date: 'Aug 18, 2025',
    credentialId: '433UTM1E3IIF',
    verifyUrl: 'https://coursera.org/verify/433UTM1E3IIF',
  },
  {
    id: 'ibm-assessment',
    title: 'Full Stack Software Developer Assessment',
    issuer: 'IBM · Coursera',
    group: 'IBM Full Stack',
    date: 'Aug 18, 2025',
    credentialId: '4PGLW1X75ATT',
    verifyUrl: 'https://coursera.org/verify/4PGLW1X75ATT',
  },
  {
    id: 'ibm-genai',
    title: 'Generative AI: Elevate your Software Development Career',
    issuer: 'IBM · Coursera',
    group: 'AI & Data Science',
    date: 'Aug 18, 2025',
    credentialId: '5CZC5LTKGNZQ',
    verifyUrl: 'https://coursera.org/verify/5CZC5LTKGNZQ',
  },
  {
    id: 'ibm-django',
    title: 'Django Application Development with SQL and Databases',
    issuer: 'IBM · Coursera',
    group: 'IBM Full Stack',
    date: 'Aug 12, 2025',
    credentialId: 'ABUKECC6SSMS',
    verifyUrl: 'https://coursera.org/verify/ABUKECC6SSMS',
  },
  {
    id: 'ibm-containers',
    title: 'Introduction to Containers w/ Docker, Kubernetes & OpenShift',
    issuer: 'IBM · Coursera',
    group: 'Cloud & Data',
    date: 'Aug 12, 2025',
    credentialId: '15XKH9MRX1G0',
    verifyUrl: 'https://coursera.org/verify/15XKH9MRX1G0',
  },
  {
    id: 'ibm-python-ds',
    title: 'Python for Data Science, AI & Development',
    issuer: 'IBM · Coursera',
    group: 'AI & Data Science',
    date: 'Aug 12, 2025',
    credentialId: '5ES2HYWKIV2X',
    verifyUrl: 'https://coursera.org/verify/5ES2HYWKIV2X',
  },
  {
    id: 'ibm-react',
    title: 'Developing Front-End Apps with React',
    issuer: 'IBM · Coursera',
    group: 'IBM Full Stack',
    date: 'Jul 6, 2025',
    credentialId: 'V6IJDH3TDOYR',
    verifyUrl: 'https://coursera.org/verify/V6IJDH3TDOYR',
  },
  {
    id: 'ibm-git',
    title: 'Getting Started with Git and GitHub',
    issuer: 'IBM · Coursera',
    group: 'IBM Full Stack',
    date: 'Jul 6, 2025',
    credentialId: 'T7F6NY129O06',
    verifyUrl: 'https://coursera.org/verify/T7F6NY129O06',
  },
  {
    id: 'ibm-web-intro',
    title: 'Introduction to HTML, CSS, & JavaScript',
    issuer: 'IBM · Coursera',
    group: 'IBM Full Stack',
    date: 'Jul 5, 2025',
    credentialId: 'YNNXYZCXEEYE',
    verifyUrl: 'https://coursera.org/verify/YNNXYZCXEEYE',
  },
  {
    id: 'ibm-cloud-intro',
    title: 'Introduction to Cloud Computing',
    issuer: 'IBM · Coursera',
    group: 'Cloud & Data',
    date: 'Jul 1, 2025',
    credentialId: 'SWIDY93H7TF3',
    verifyUrl: 'https://coursera.org/verify/SWIDY93H7TF3',
  },
  {
    id: 'ibm-swe-intro',
    title: 'Introduction to Software Engineering',
    issuer: 'IBM · Coursera',
    group: 'IBM Full Stack',
    date: 'Jun 26, 2025',
    credentialId: 'CDKBHHQ6BLXP',
    verifyUrl: 'https://coursera.org/verify/CDKBHHQ6BLXP',
  },
];

export const LEADERSHIP_DATA = [
  {
    role: 'Student Council Member — Outreach Team',
    organization: 'College Student Council',
    period: 'Jan 2024 – Present',
    metric: '70+',
    metricLabel: 'College-Wide Events',
    summary:
      'Bridging faculty leadership and student communities through large-scale event architecture, outreach campaigns, and high-trust team coordination.',
    highlights: [
      'Directed logistics, scheduling, and cross-functional outreach for 70+ campus-wide technical and cultural initiatives.',
      'Fostered seamless alignment between university administration, guest speakers, and student teams under tight timelines.',
    ],
  },
  {
    role: 'Active Member — Raksha Club',
    organization: 'College Community Initiative',
    period: 'Jan 2024 – Present',
    metric: '02',
    metricLabel: 'Years Active Impact',
    summary:
      'Planning and executing grassroots community awareness initiatives, safety drives, and civic outreach programs across the campus ecosystem.',
    highlights: [
      'Designed and participated in community awareness campaigns focused on social responsibility and campus well-being.',
      'Collaborated with multidisciplinary peers to translate awareness ideas into structured on-ground events.',
    ],
  },
];

export const NAV_LINKS = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'CONTACT', href: '#contact' },
];
