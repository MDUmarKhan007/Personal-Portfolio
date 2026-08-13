declare module 'aos';
declare module 'aos/dist/aos.css';

declare module '*.jsx' {
  import type { ComponentType, PropsWithChildren } from 'react';
  const Component: ComponentType<PropsWithChildren<any>>;
  export default Component;
}

declare module '@/context/ThemeContext';
declare module '@/components/layout/Navbar';
declare module '@/components/layout/Footer';
declare module '@/components/chatbot/Chatbot';
declare module '@/components/common/ScrollProgress';
declare module '@/components/common/CursorGlow';
declare module '@/components/common/BackToTop';
declare module '@/components/common/Loader';
declare module '@/components/common/ThemeToggle';
declare module '@/components/common/RippleButton';
declare module '@/components/common/LazyImage';
declare module '@/components/home/Hero';
declare module '@/components/home/AboutPreview';
declare module '@/components/home/SkillsPreview';
declare module '@/components/home/FeaturedProjects';
declare module '@/components/home/Testimonials';
declare module '@/components/home/CallToAction';
declare module '@/pages/Home';
declare module '@/pages/About';
declare module '@/pages/Projects';
declare module '@/pages/Contact';
declare module '@/pages/NotFound';
declare module '@/data/portfolio';
declare module '@/data/chatbot';
declare module '@/hooks/useAnimations';
