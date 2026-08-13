import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiGithub,
  FiLinkedin,
  FiInstagram,
  FiMail,
  FiSend,
  FiHeart,
} from "react-icons/fi";
import { personalInfo } from "@/data/portfolio";

const quickLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
];

const services = [
  "Full Stack Development",
  "Frontend Engineering",
  "API Development",
  "AI Integration",
  "Performance Optimization",
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="relative mt-20 border-t border-default overflow-hidden">
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-r from-primary-500/10 to-accent-500/10 blur-3xl rounded-full pointer-events-none" />
      <div className="section-padding py-16 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center font-poppins font-bold text-white text-lg shadow-glow">
                UK
              </div>
              <span className="font-poppins font-bold text-lg">
                Umair<span className="gradient-text"> Khan</span>
              </span>
            </Link>
            <p className="text-muted text-sm leading-relaxed mb-5">
              {personalInfo.tagline}
            </p>
            <div className="flex gap-3">
              {[
                {
                  icon: FiGithub,
                  href: personalInfo.socials.github,
                  label: "GitHub",
                },
                {
                  icon: FiLinkedin,
                  href: personalInfo.socials.linkedin,
                  label: "LinkedIn",
                },
                {
                  icon: FiInstagram,
                  href: personalInfo.socials.instagram,
                  label: "Instagram",
                },
                {
                  icon: FiMail,
                  href: personalInfo.socials.email,
                  label: "Email",
                },
              ].map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
                >
                  <s.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-poppins font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-muted hover:text-primary-500 dark:hover:text-primary-400 transition-colors text-sm"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-poppins font-semibold mb-4">Services</h4>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s} className="text-muted text-sm">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-poppins font-semibold mb-4">Newsletter</h4>
            <p className="text-muted text-sm mb-3">
              Get the latest updates and project news.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                required
                className="flex-1 px-4 py-2.5 rounded-full glass text-sm outline-none focus:ring-2 focus:ring-primary-500/50"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                className="w-11 h-11 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 text-white flex items-center justify-center shrink-0"
                aria-label="Subscribe"
              >
                <FiSend size={16} />
              </motion.button>
            </form>
            {subscribed && (
              <motion.p
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-success-500 text-sm mt-2"
              >
                Thanks for subscribing!
              </motion.p>
            )}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-default flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-muted text-sm flex items-center gap-1.5">
            © {new Date().getFullYear()} Umair Khan. Made with
            <FiHeart className="text-error-500 fill-error-500" size={14} /> and
            clean code.
          </p>
          <p className="text-muted text-sm">All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
