import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  FiGithub,
  FiLinkedin,
  FiInstagram,
  FiMail,
  FiArrowDown,
  FiDownload,
  FiZap,
} from "react-icons/fi";
import { personalInfo, floatingTechIcons } from "@/data/portfolio";
import RippleButton from "@/components/common/RippleButton";

export default function Hero() {
  const heroRef = useRef(null);

  // Mouse parallax for floating icons
  useEffect(() => {
    const handleMove = (e) => {
      if (!heroRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 2;
      const y = (clientY / innerHeight - 0.5) * 2;
      const icons = heroRef.current.querySelectorAll("[data-parallax]");
      icons.forEach((el) => {
        const depth = parseFloat(el.dataset.parallax) || 1;
        el.style.transform = `translate(${x * depth * 15}px, ${y * depth * 15}px)`;
      });
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden"
    >
      {/* Animated background shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 -left-20 w-72 h-72 bg-primary-500/20 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-primary-400/10 rounded-full blur-3xl animate-float-slow" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Floating tech icons */}
      {floatingTechIcons.map((tech, i) => {
        const positions = [
          "top-[18%] left-[8%]",
          "top-[28%] right-[12%]",
          "bottom-[22%] left-[14%]",
          "bottom-[30%] right-[8%]",
          "top-[55%] left-[4%]",
          "top-[12%] right-[28%]",
        ];
        return (
          <motion.div
            key={tech.name}
            data-parallax={(i + 1) * 0.6}
            className={`absolute ${positions[i]} hidden lg:block`}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 + i * 0.15, type: "spring" }}
          >
            <div
              className="glass-card w-16 h-16 rounded-2xl flex items-center justify-center animate-float"
              style={{ animationDelay: `${i * 0.8}s` }}
            >
              <tech.icon size={30} style={{ color: tech.color }} />
            </div>
          </motion.div>
        );
      })}

      <div className="section-padding relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        {/* Text content */}
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6"
          >
            <span className="w-2 h-2 bg-success-500 rounded-full animate-pulse" />
            <span className="text-sm font-medium">
              Available for new projects
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-poppins text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight"
          >
            Hi, I'm <span className="gradient-text">Umair Khan</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-2xl sm:text-3xl font-poppins font-semibold min-h-[2.5rem] flex items-center justify-center lg:justify-start gap-1"
          >
            <span className="text-muted">I'm a</span>
            <TypeAnimation
              sequence={personalInfo.roles.flatMap((r) => [r, 1500])}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="gradient-text"
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-6 text-muted text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed"
          >
            {personalInfo.bio}
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start"
          >
            <RippleButton className="btn-primary"   >
              <FiZap size={18} /> Hire Me
            </RippleButton>
            <RippleButton className="btn-outline" onClick={() => window.open(personalInfo.resumeUrl, "_blank")}>
              <FiDownload size={18} /> Resume
            </RippleButton>
            <Link to="/projects" className="btn-outline">
              View Projects
            </Link>
          </motion.div>

          {/* Social icons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-8 flex gap-4 justify-center lg:justify-start"
          >
            {[
              {
                icon: FiGithub,
                href: 'https://github.com/MDUmarKhan007',
                label: "GitHub",
              },
              {
                icon: FiLinkedin,
                href: 'https://www.linkedin.com/in/umar-khan-2395a028b',
                label: "LinkedIn",
              },
              {
                icon: FiInstagram,
                href: personalInfo.socials.instagram,
                label: "Instagram",
              },
              {
                icon: FiMail,
                href: 'mdumarkhan204@Gmail.com',
                label: "Email",
              },
            ].map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                whileHover={{ scale: 1.2, y: -4 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 rounded-full glass flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
              >
                <s.icon size={20} />
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Profile image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-72 h-72 sm:w-96 sm:h-96">
            {/* Gradient ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 animate-gradient blur-xl opacity-60" />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 p-1"
            >
              <div className="w-full h-full rounded-full bg-ink-bg dark:bg-ink-dark" />
            </motion.div>
            <div className="absolute inset-2 rounded-full overflow-hidden bg-gradient-to-br from-primary-100 to-accent-100 dark:from-secondary-800 dark:to-secondary-900">
              <img
                src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Umair Khan — Full Stack Developer"
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-2 -right-2 glass-card px-4 py-2 rounded-2xl flex items-center gap-2"
            >
              <span className="text-2xl">💻</span>
              <div className="text-left">
                <p className="text-xs font-semibold">5+ Years</p>
                <p className="text-[10px] text-muted">Experience</p>
              </div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
              className="absolute -bottom-2 -left-2 glass-card px-4 py-2 rounded-2xl flex items-center gap-2"
            >
              <span className="text-2xl">🚀</span>
              <div className="text-left">
                <p className="text-xs font-semibold">48+ Projects</p>
                <p className="text-[10px] text-muted">Delivered</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="glass w-10 h-10 rounded-full flex items-center justify-center"
        >
          <FiArrowDown className="text-primary-500" />
        </motion.div>
      </motion.div>
    </section>
  );
}
