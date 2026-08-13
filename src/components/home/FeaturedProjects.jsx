import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiCode } from 'react-icons/fi';
import { projects, projectCategories } from '@/data/portfolio';
import LazyImage from '@/components/common/LazyImage';

export default function FeaturedProjects() {
  const [filter, setFilter] = useState('All');
  const featured = projects.filter((p) => p.featured);
  const filtered = filter === 'All' ? featured : featured.filter((p) => p.category === filter);
  const categories = ['All', ...projectCategories.filter((c) => c !== 'All')];

  return (
    <section className="py-20 section-padding">
      <div className="text-center mb-12">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-primary-500 dark:text-primary-400 font-semibold text-sm uppercase tracking-wider mb-3"
        >
          Featured Work
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-poppins text-3xl sm:text-4xl font-bold"
        >
          Projects I'm <span className="gradient-text">proud of</span>
        </motion.h2>
      </div>

      {/* Filter */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
              filter === cat
                ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-glow'
                : 'glass text-muted hover:text-primary-500'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              whileHover={{ y: -10 }}
              className="glass-card rounded-3xl overflow-hidden group"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <LazyImage
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {/* Hover buttons */}
                <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="w-11 h-11 rounded-full glass flex items-center justify-center text-white hover:bg-primary-500 transition-colors"
                    aria-label="View source code"
                  >
                    <FiGithub size={18} />
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="w-11 h-11 rounded-full glass flex items-center justify-center text-white hover:bg-accent-500 transition-colors"
                    aria-label="View live demo"
                  >
                    <FiExternalLink size={18} />
                  </a>
                </div>
                <span className="absolute top-3 left-3 glass px-3 py-1 rounded-full text-xs font-medium">
                  {project.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-poppins font-semibold text-lg mb-2 group-hover:text-primary-500 dark:group-hover:text-primary-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed mb-4 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-1 rounded-full bg-primary-500/10 text-primary-500 dark:text-primary-400 flex items-center gap-1"
                    >
                      <FiCode size={10} /> {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="text-center mt-10">
        <Link to="/projects" className="btn-outline">
          View All Projects
        </Link>
      </div>
    </section>
  );
}
