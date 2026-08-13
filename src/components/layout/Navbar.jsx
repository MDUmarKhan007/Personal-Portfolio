import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import ThemeToggle from "@/components/common/ThemeToggle";
import RippleButton from "@/components/common/RippleButton";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "glass shadow-md py-2.5" : "bg-transparent py-4"
        }`}
      >
        <div className="section-padding flex items-center justify-between">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center font-poppins font-bold text-white text-lg shadow-glow group-hover:scale-110 transition-transform">
              UK
            </div>
            <span className="font-poppins font-bold text-lg hidden sm:block">
              Umair<span className="gradient-text"> Khan</span>
            </span>
          </NavLink>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `relative px-5 py-2 rounded-full font-medium text-sm transition-colors ${
                    isActive
                      ? "text-primary-500 dark:text-primary-400"
                      : "text-slate-600 dark:text-slate-300 hover:text-primary-500 dark:hover:text-primary-400"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full bg-primary-500/10 dark:bg-primary-400/10 -z-10"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <RippleButton
              onClick={() => (window.location.href = "/contact")}
              className="hidden md:inline-flex btn-primary !px-6 !py-2.5 text-sm"
            >
              Hire Me
            </RippleButton>
            <button
              onClick={() => setOpen((o) => !o)}
              className="md:hidden w-11 h-11 rounded-full glass flex items-center justify-center"
              aria-label="Toggle menu"
            >
              {open ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <div
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute right-0 top-0 bottom-0 w-72 glass-card p-6 pt-24 flex flex-col gap-3"
            >
              {links.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                >
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `block px-5 py-3 rounded-xl font-medium transition-colors ${
                        isActive
                          ? "bg-gradient-to-r from-primary-500 to-accent-500 text-white"
                          : "text-slate-700 dark:text-slate-200 hover:bg-primary-500/10"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
              <RippleButton
                onClick={() => (window.location.href = "/contact")}
                className="btn-primary mt-4"
              >
                Hire Me
              </RippleButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
