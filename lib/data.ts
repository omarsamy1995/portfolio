import {
  PersonalInfo,
  SkillCategory,
  ExperienceItem,
  EducationItem,
  ProjectItem,
  CertificationItem,
  NavItem,
} from '@/types';

export const personalData: PersonalInfo = {
  firstname: 'Omar',
  lastname: 'Marzouk',
  fullName: 'Omar Marzouk',
  role: 'Computer Vision & LLM Engineer',
  summary:
    'Computer Vision · Deep Learning · LLM Deployment · Arabic OCR · End-to-End ML Systems',
  about:
    'I build AI systems that work in the real world — not just in notebooks. My focus sits at the intersection of computer vision, large language models, and Arabic-language AI: a combination that is both technically demanding and strategically valuable across the MENA region. Every project I take on ends with a deployed application that a non-technical person can actually use. I am currently completing my B.Sc. in Artificial Intelligence at Pharos University while maintaining a project portfolio that reflects the standards of a working engineer, not a student.',
  location: 'Alexandria, Egypt',
  cvUrl: 'https://drive.google.com/file/d/1nQx1QGAFjuka4DQtSvnQ12U77Lsx3p5l/view?usp=sharing',
  avatarUrl:
    'https://res.cloudinary.com/dbakezv9c/image/upload/v1779708026/portfolio/photos/trjp7w0ui7riidkyaevh.jpg',
  socials: {
    github: 'https://github.com/omarsamy1995',
    linkedin: 'https://www.linkedin.com/in/omarmsamy/',
    email: 'omarsamy1326@gmail.com',
    phone: '+20 111 639 3389',
  },
};

export const navItems: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export const skillsList: string[] = [
  'Python',
  'YOLO11',
  'YOLOv8',
  'TensorFlow',
  'OpenCV',
  'EasyOCR',
  'LLaMA 3',
  'Qwen2.5-Coder',
  'FastAPI',
  'Streamlit',
  'SQLite',
  'Docker',
  'Git',
  'Data Visualisation',
  'Pipeline Design',
  'Model Evaluation',
];

export const skillCategories: SkillCategory[] = [
  {
    category: 'Computer Vision & Deep Learning',
    skills: ['YOLO11', 'YOLOv8', 'TensorFlow', 'OpenCV', 'EasyOCR', 'Model Evaluation'],
  },
  {
    category: 'LLMs & AI Architecture',
    skills: ['LLaMA 3', 'Qwen2.5-Coder', 'Pipeline Design', 'Data Visualisation'],
  },
  {
    category: 'Backend & Deployment',
    skills: ['Python', 'FastAPI', 'Streamlit', 'SQLite', 'Docker', 'Git'],
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Data Science & ML Diploma — Practical Training',
    company: 'AMIT Learning',
    startDate: 'Oct 2024',
    endDate: 'Jun 2025',
    isCurrent: false,
    description:
      'Completed a 9-month intensive diploma covering the full data science and machine learning stack: data wrangling, statistical modelling, supervised and unsupervised learning, deep learning, and model deployment.',
    skills: ['Python', 'TensorFlow', 'Scikit-Learn', 'Data Wrangling', 'Model Deployment'],
  },
  {
    id: 'exp-2',
    role: 'AI Training Programme',
    company: 'Arabian Academy',
    startDate: 'Jul 2025',
    endDate: 'Oct 2025',
    isCurrent: false,
    description:
      'Completed a structured programme covering ML engineering workflows, data pipeline design, model evaluation, and applied problem-solving — modelled on industry delivery cycles rather than academic coursework.',
    skills: ['ML Engineering', 'Pipeline Design', 'Model Evaluation', 'Problem Solving'],
  },
];

export const education: EducationItem[] = [
  {
    id: 'edu-1',
    institution: 'Pharos University',
    degree: "Bachelor's Degree",
    field: 'Artificial Intelligence',
    startDate: 'Jan 2023',
    endDate: 'Present',
    isCurrent: true,
    description:
      'Pursuing specialized coursework in Machine Learning, Computer Vision, Neural Networks, and Software Engineering.',
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'proj-1',
    title: 'Enterprise Text-to-SQL Analytics Engine',
    description:
      'Agentic natural language to SQL translation & analytics engine powered by Qwen2.5-Coder & FastAPI. Features automated query repair with self-correction retry loops, read-only security guardrails, multi-lingual NL parsing (English & Arabic), executive business summaries, and interactive Plotly visual analytics.',
    technologies: ['FastAPI', 'Streamlit', 'Qwen2.5-Coder', 'SQLite', 'Ollama', 'Python', 'Plotly'],
    sourceCode: 'https://github.com/omarsamy1995/Tex_TO_SQL_Chatbot',
    liveDemo: '',
    imageUrl: '/text_to_sql_dashboard.jpg',
    featured: true,
  },
  {
    id: 'proj-2',
    title: 'Arabic License Plate Recognition System',
    description:
      'Engineered a two-stage detection pipeline: YOLOv8 locates the plate region with high spatial precision; a custom EasyOCR post-processing layer extracts and normalises Arabic characters — handling the specific ambiguities that off-the-shelf OCR fails on.',
    technologies: ['YOLOv8', 'EasyOCR', 'FastAPI', 'Streamlit', 'Python'],
    sourceCode: 'https://github.com/omarsamy1995/egyptian-license-plate-detection',
    liveDemo: '',
    imageUrl:
      'https://res.cloudinary.com/dbakezv9c/image/upload/v1779707242/portfolio/photos/gyzconph0bgtqjugn8qb.jpg',
    featured: true,
  },
  {
    id: 'proj-3',
    title: '7-Class Vehicle Type Classifier',
    description:
      'Designed a full training pipeline from scratch: data collection, augmentation, stratified splitting, class-balanced evaluation, and validation monitoring — not a transfer-learning shortcut, but a ground-up understanding of how models are properly built.',
    technologies: ['TensorFlow', 'Streamlit', 'Python', 'OpenCV'],
    sourceCode: 'https://github.com/omarsamy1995',
    liveDemo: '',
    imageUrl:
      'https://res.cloudinary.com/dbakezv9c/image/upload/v1779707485/portfolio/photos/kgzjii4a7u8so4qahmdp.jpg',
    featured: true,
  },
  {
    id: 'proj-4',
    title: 'Hand Number & Sign Detection',
    description:
      'Real-time hand sign and digit recognition (0–9) powered by a fine-tuned Ultralytics YOLO11 model, OpenCV snapshot acquisition with a 5-second countdown timer, automatic class label mapping, and an interactive Streamlit dashboard.',
    technologies: ['YOLO11', 'OpenCV', 'Streamlit', 'Python'],
    sourceCode: 'https://github.com/omarsamy1995/sign_detection',
    liveDemo: '',
    imageUrl:
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80',
    featured: true,
  },
  {
    id: 'proj-5',
    title: 'Automated Telegram Subscription Store',
    description:
      'Enterprise-grade automated Telegram bot store selling digital subscriptions with atomic wallet management, AES-256 encrypted inventory control, RBAC security, and a real-time Next.js admin dashboard.',
    technologies: ['FastAPI', 'Aiogram 3', 'Next.js 15', 'PostgreSQL', 'Redis', 'Docker'],
    sourceCode: 'https://github.com/omarsamy1995/TelegramBot',
    liveDemo: '',
    imageUrl: '/telegram_store.jpg',
    featured: true,
  },
];

export const certifications: CertificationItem[] = [
  {
    id: 'cert-1',
    name: 'Data Science & Machine Learning Diploma',
    issuer: 'AMIT Learning',
    year: '2025',
  },
  {
    id: 'cert-2',
    name: 'AI Training Programme Certificate',
    issuer: 'Arabian Academy',
    year: '2025',
  },
  {
    id: 'cert-3',
    name: 'AI Agents Fundamentals',
    issuer: 'DeepLearning.AI / Industry Certification',
    year: '2025',
  },
  {
    id: 'cert-4',
    name: '100 Days of Code: Python Bootcamp',
    issuer: 'Udemy',
    year: '2025',
  },
];
