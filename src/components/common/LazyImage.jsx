import { useEffect, useRef, useState } from 'react';

// Lazy-loaded image with fade-in and blur-up placeholder.
export default function LazyImage({ src, alt, className = '', ...props }) {
  const [loaded, setLoaded] = useState(false);
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        observer.disconnect();
      }
    }, { rootMargin: '100px' });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`} {...props}>
      {inView ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className={`w-full h-full object-cover transition-all duration-700 ${
            loaded ? 'opacity-100 blur-0 scale-100' : 'opacity-0 blur-xl scale-105'
          }`}
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-primary-100 to-accent-100 dark:from-secondary-800 dark:to-secondary-900 animate-pulse" />
      )}
    </div>
  );
}
