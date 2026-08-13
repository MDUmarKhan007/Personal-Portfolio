import {
  SiReact, SiNodedotjs, SiMongodb, SiJavascript, SiTailwindcss, SiGit,
  SiTypescript, SiNextdotjs, SiExpress, SiPostgresql, SiFigma, SiDocker,
  SiPython, SiRedux, SiGraphql, SiVercel, SiHtml5, SiCss, SiThreedotjs,
} from 'react-icons/si';
import { FaCode, FaServer, FaDatabase, FaTools } from 'react-icons/fa';
import { HiCode, HiServer, HiDatabase, HiCog } from 'react-icons/hi';

export const personalInfo = {
  name: 'Umair Khan',
  roles: [
    'Full Stack Developer',
    'React Developer',
    'MERN Stack Developer',
    'Frontend Engineer',
    'AI Enthusiast',
  ],
  tagline: 'I craft immersive digital experiences with clean code and creative design.',
  bio: 'I am a passionate Full Stack Developer with a love for building beautiful, performant web applications. With expertise across the MERN stack and modern frontend frameworks, I turn ideas into polished products that users love.',
  email: 'mdumarkhan204@Gmail.com',
  phone: '+1 (555) 123-4567',
  location: 'Allahabad, India',
  resumeUrl: 'https://drive.google.com/file/d/1rRPeuQlESxVp-Tc1ZmtsdK39-G7srZyx/view?usp=sharing',
  socials: {
    github: 'https://github.com/MDUmarKhan007',
    linkedin: 'https://www.linkedin.com/in/umar-khan-2395a028b',
    instagram: 'https://www.instagram.com/mr_umarkhan__007',
    email: 'mdumarkhan204@Gmail.com',
  },
};

export const stats = [
  { label: 'Years Experience', value: 5, suffix: '+' },
  { label: 'Projects Completed', value: 48, suffix: '+' },
  { label: 'Happy Clients', value: 32, suffix: '+' },
  { label: 'Technologies', value: 20, suffix: '+' },
];

export const floatingTechIcons = [
  { name: 'React', icon: SiReact, color: '#61DAFB' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
  { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
  { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
  { name: 'Tailwind', icon: SiTailwindcss, color: '#06B6D4' },
  { name: 'Git', icon: SiGit, color: '#F05032' },
];

export const skillCategories = [
  {
    title: 'Frontend',
    icon: HiCode,
    color: 'from-blue-500 to-cyan-500',
    skills: [
      { name: 'React.js', level: 95 },
      { name: 'JavaScript', level: 90 },
      { name: 'Tailwind CSS', level: 95 },
      { name: 'Next.js', level: 85 },
      { name: 'Framer Motion', level: 88 },
    ],
  },
  {
    title: 'Backend',
    icon: HiServer,
    color: 'from-violet-500 to-purple-500',
    skills: [
      { name: 'Node.js', level: 92 },
      { name: 'Express.js', level: 90 },
      { name: 'REST APIs', level: 93 },
    ],
  },
  {
    title: 'Database',
    icon: HiDatabase,
    color: 'from-emerald-500 to-green-500',
    skills: [
      { name: 'MongoDB', level: 91 },
      { name: 'NoSQL', level: 85 },
      { name: 'Supabase', level: 82 },
      { name: 'Redis', level: 75 },
      { name: 'Firebase', level: 80 },
    ],
  },
  {
    title: 'Tools',
    icon: HiCog,
    color: 'from-amber-500 to-orange-500',
    skills: [
      { name: 'Git & GitHub', level: 93 },
      { name: 'Docker', level: 78 },
      { name: 'Figma', level: 85 },
      { name: 'Vercel', level: 88 },
      { name: 'Vite', level: 90 },
    ],
  },
];

export const allTechIcons = {
  SiReact, SiNodedotjs, SiMongodb, SiJavascript, SiTailwindcss, SiGit,
  SiTypescript, SiNextdotjs, SiExpress, SiPostgresql, SiFigma, SiDocker,
  SiPython, SiRedux, SiGraphql, SiVercel, SiHtml5, SiCss, SiThreedotjs,
  FaCode, FaServer, FaDatabase, FaTools,
};

export const projects = [
  {
    id: 1,
    title: 'Dental website',
    category: 'frontend',
    description: 'A modern dental clinic website with appointment booking, service showcase, and patient testimonials.',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    tech: ['Html', 'Css', 'Javascript', 'Bootstrap'],
    github: 'https://github.com/MDUmarKhan007',
    demo: 'https://dentist-web-eta.vercel.app/',
    featured: true,
  },
  {
    id: 2,
    title: 'Plants E-Commerce',
    category: 'frontend',
    description: 'A modern e-commerce platform for plant enthusiasts, featuring product catalogs, shopping carts.',
    image: 'https://images.unsplash.com/photo-1520412099551-62b6bafeb5bb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    tech: ['Html', 'Css', 'Javascript'],
    github: 'https://github.com/MDUmarKhan007',
    demo: 'https://plant-website-lyart.vercel.app/',
    featured: true,
  },
  {
    id: 3,
    title: 'Doctor Appointment',
    category: 'React.js',
    description: 'A web application for booking and managing doctor appointments with real-time availability updates.',
    image: 'https://plus.unsplash.com/premium_photo-1681966826227-d008a1cfe9c7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    tech: ['React', 'Redux', 'next.js', 'node.js', 'postgresql', 'Tailwindcss'],
    github: 'https://github.com/MDUmarKhan007',
    demo: 'https://plant-website-lyart.vercel.app/',
    featured: true,
  },
  {
    id: 4,
    title: 'Fitness App',
    category: 'Full Stack',
    description: 'A comprehensive fitness tracking application with workout plans, progress tracking, and nutrition guidance.',
    image: 'https://plus.unsplash.com/premium_photo-1723921356647-2a3c6b6016c9?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    tech: ['React.js', 'Node.js', 'Tailwind', 'JavaScript', 'Motion UI'],
    github: 'https://github.com/MDUmarKhan007',
    demo: 'https://fitness-7dq9.vercel.app/',
    featured: true,
  },
  {
    id: 5,
    title: 'CryptoTracker Pro',
    category: 'Frontend',
    description: 'A sleek cryptocurrency tracker with live price charts, portfolio management, and price alerts.',
    image: 'https://images.pexels.com/photos/7788009/pexels-photo-7788009.jpeg?auto=compress&cs=tinysrgb&w=800',
    tech: ['React', 'JavaScript', 'Chart.js', 'Tailwind'],
    github: 'https://github.com/MDUmarKhan007',
    demo: 'https://cryptocurrency-app-neon-beta.vercel.app',
    featured: false,
  },
  {
    id: 6,
    title: 'ChatSphere Messenger',
    category: 'MERN',
    description: 'A real-time chat application with end-to-end encryption, voice messages, and group conversations.',
    image: 'https://images.pexels.com/photos/4348401/pexels-photo-4348401.jpeg?auto=compress&cs=tinysrgb&w=800',
    tech: ['React', 'Socket.io', 'Express', 'MongoDB'],
    github: 'https://github.com',
    demo: 'https://example.com',
    featured: false,
  },
  {
    id: 7,
    title: 'PixelArt Studio',
    category: 'Frontend',
    description: 'A browser-based pixel art editor with layers, animation timeline, and exportable sprites.',
    image: 'https://images.pexels.com/photos/1966447/pexels-photo-1966447.jpeg?auto=compress&cs=tinysrgb&w=800',
    tech: ['React', 'Canvas API', 'TypeScript', 'Vite'],
    github: 'https://github.com',
    demo: 'https://example.com',
    featured: false,
  },
  {
    id: 8,
    title: 'FitTrack Mobile',
    category: 'Full Stack',
    description: 'A fitness tracking PWA with workout plans, progress charts, and social challenges.',
    image: 'https://images.pexels.com/photos/4498152/pexels-photo-4498152.jpeg?auto=compress&cs=tinysrgb&w=800',
    tech: ['React', 'Node.js', 'MongoDB', 'PWA'],
    github: 'https://github.com',
    demo: 'https://example.com',
    featured: false,
  },
  {
    id: 9,
    title: 'WeatherLens',
    category: 'React',
    description: 'An immersive weather app with 3D globe visualization and 7-day forecasts powered by OpenWeather API.',
    image: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=800',
    tech: ['React', 'Three.js', 'Tailwind', 'API'],
    github: 'https://github.com',
    demo: 'https://example.com',
    featured: false,
  },
];

export const projectCategories = ['All', 'React', 'MERN', 'Frontend', 'Full Stack'];

export const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Product Manager, TechFlow',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
    rating: 5,
    text: 'Umair delivered our platform ahead of schedule with exceptional quality. His attention to detail and proactive communication made the entire process seamless.',
  },
  {
    name: 'James Carter',
    role: 'CEO, StartupHub',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200',
    rating: 5,
    text: 'Working with Umair was a game-changer for our startup. He transformed our vision into a polished product that impressed investors and users alike.',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Design Lead, Pixel Studio',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200',
    rating: 5,
    text: 'Rarely do you find a developer who understands design as deeply as Umar. He elevated every interaction and made our designs come alive beautifully.',
  },
  {
    name: 'Michael Chen',
    role: 'CTO, DataNest',
    avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=200',
    rating: 5,
    text: 'Umar\'s full-stack expertise is outstanding. He architected our backend, built a responsive frontend, and optimized performance beyond our expectations.',
  },
  {
    name: 'Priya Sharma',
    role: 'Founder, EduSpark',
    avatar: 'https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=200',
    rating: 5,
    text: 'From concept to launch, Umar was incredible. His MERN stack skills and eye for UX created an educational platform students absolutely love.',
  },
];

export const timeline = [
  {
    year: '2024 — Present',
    title: 'Senior Full Stack Developer',
    org: 'TechFlow Inc.',
    description: 'Leading development of AI-powered SaaS products. Architected microservices, mentored junior devs, and improved performance by 60%.',
    type: 'experience',
  },
  {
    year: '2022 — 2024',
    title: 'Full Stack Developer',
    org: 'StartupHub',
    description: 'Built and shipped 15+ client projects across React, Node.js, and MongoDB. Implemented CI/CD pipelines and design systems.',
    type: 'experience',
  },
  {
    year: '2024 — 2025',
    title: 'Frontend Engineer',
    org: 'Oasis Info byte Solutions',
    description: "Creative and results-driven React.js Developer with strong expertise in building responsive and interactive websites using HTML5, CSS3, and JavaScript ",
    type: 'experience',
  },
  {
    year: '2024 — 2026',
    title: 'BCA (Bachelor of Computer Applications)',
    org: 'Mahatma Gandhi Kashi Vidyapith University.',
    description: 'Graduated with a Bachelor of Computer Applications (BCA), where I developed strong technical knowledge, logical thinking, and the ability to solve real-world challenges through technology.',
    type: 'education',
  },
];

export const certificates = [
  { title: 'Front-End Developer', issuer: 'Oasis Info byte ', year: '2025' },
  { title: 'Mern Stack', issuer: 'Arudan technologies PVT.LTD Allahabad', year: '2025' },
  { title: 'MongoDB Developer', issuer: 'MongoDB University', year: '2022' },
  { title: 'Advanced React Patterns', issuer: 'Frontend Masters', year: '2022' },
];

export const softSkills = [
  'Problem Solving',
  'Team Collaboration',
  'Communication',
  'Time Management',
  'Adaptability',
  'Leadership',
  'Critical Thinking',
  'Creativity',
];

export const funFacts = [
  { icon: '☕', value: '1000+', label: 'Cups of Coffee' },
  { icon: '💻', value: '15K+', label: 'Lines of Code Daily' },
  { icon: '🌍', value: '12', label: 'Countries Worked With' },
  { icon: '🏆', value: '8', label: 'Awards Won' },
];

export const workflow = [
  { step: '01', title: 'Discover', description: 'Understanding your goals, audience, and project requirements in depth.' },
  { step: '02', title: 'Design', description: 'Crafting intuitive wireframes and stunning visual designs that align with your brand.' },
  { step: '03', title: 'Develop', description: 'Building clean, scalable code with modern frameworks and best practices.' },
  { step: '04', title: 'Deliver', description: 'Testing, optimizing, and deploying a polished product with ongoing support.' },
];

export const whyHireMe = [
  { title: 'Proven Track Record', description: '48+ projects delivered with a 100% client satisfaction rate.' },
  { title: 'Modern Tech Stack', description: 'Expertise in the latest frameworks and tools for cutting-edge solutions.' },
  { title: 'Performance Focused', description: 'Every project is optimized for speed, SEO, and Core Web Vitals.' },
  { title: 'Clear Communication', description: 'Transparent updates, timely delivery, and collaborative approach.' },
];

export const faqs = [
  {
    question: 'What services do you offer?',
    answer: 'I offer full stack web development, frontend engineering, API development, performance optimization, and technical consulting for startups and businesses.',
  },
  {
    question: 'What is your typical project timeline?',
    answer: 'Most projects take 2-8 weeks depending on complexity. I provide a detailed timeline after understanding your requirements during our initial consultation.',
  },
  {
    question: 'Do you provide ongoing maintenance?',
    answer: 'Yes, I offer flexible maintenance packages including bug fixes, updates, feature additions, and performance monitoring after launch.',
  },
  {
    question: 'What technologies do you specialize in?',
    answer: 'I specialize in the MERN stack (MongoDB, Express, React, Node.js), TypeScript, Next.js, Tailwind CSS, and AI integration with OpenAI and similar services.',
  },
  {
    question: 'How do we get started?',
    answer: 'Simply reach out through the contact form with your project details. I will respond within 24 hours to schedule a free consultation call.',
  },
];

export const workingHours = [
  { day: 'Monday - Friday', time: '9:00 AM - 6:00 PM' },
  { day: 'Saturday', time: '10:00 AM - 4:00 PM' },
  { day: 'Sunday', time: 'Closed' },
];
