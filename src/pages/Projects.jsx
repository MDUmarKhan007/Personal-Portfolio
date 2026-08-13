import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiSearch, FiCode, FiX } from 'react-icons/fi';
import { projects, projectCategories } from '@/data/portfolio';
import LazyImage from '@/components/common/LazyImage';
import RippleButton from '@/components/common/RippleButton';

const VISIBLE_COUNT = 6;

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [visible, setVisible] = useState(VISIBLE_COUNT);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filtered = useMemo(() => {
    let list = projects;
    if (filter !== 'All') list = list.filter((p) => p.category === filter);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tech.some((t) => t.toLowerCase().includes(q))
      );
    }
    return list;
  }, [filter, search]);

  const shown = filtered.slice(0, visible);
  const hasMore = visible < filtered.length;

  return (
    <div className="pt-28 pb-12">
      {/* Header */}
      <section className="section-padding text-center mb-12">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-primary-500 dark:text-primary-400 font-semibold text-sm uppercase tracking-wider mb-3">
            Portfolio
          </p>
          <h1 className="font-poppins text-4xl sm:text-5xl font-bold mb-4">
            My <span className="gradient-text">Projects</span>
          </h1>
          <p className="text-muted max-w-2xl mx-auto">
            A collection of products I've built — from AI dashboards to e-commerce platforms. Filter by category or search to find what interests you.
          </p>
        </motion.div>
      </section>

      {/* Search + Filter */}
      <section className="section-padding mb-10">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between mb-8">
          {/* Search */}
          <div className="relative w-full lg:max-w-md">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setVisible(VISIBLE_COUNT);
              }}
              placeholder="Search projects, technologies..."
              className="w-full pl-12 pr-4 py-3 rounded-full glass outline-none focus:ring-2 focus:ring-primary-500/50 text-sm"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 justify-center">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setFilter(cat);
                  setVisible(VISIBLE_COUNT);
                }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  filter === cat
                    ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-glow'
                    : 'glass text-muted hover:text-primary-500'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {shown.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                whileHover={{ y: -10 }}
                onClick={() => setSelected(project)}
                className="glass-card rounded-3xl overflow-hidden group cursor-pointer"
              >
                <div className="relative h-52 overflow-hidden">
                  <LazyImage src={project.image} alt={project.title} className="w-full h-full" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="glass px-4 py-2 rounded-full text-white text-sm font-medium">View Details</span>
                  </div>
                  <span className="absolute top-3 left-3 glass px-3 py-1 rounded-full text-xs font-medium">
                    {project.category}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-poppins font-semibold text-lg mb-2 group-hover:text-primary-500 dark:group-hover:text-primary-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed mb-4 line-clamp-2">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.slice(0, 3).map((t) => (
                      <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-primary-500/10 text-primary-500 dark:text-primary-400 flex items-center gap-1">
                        <FiCode size={10} /> {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted text-lg">No projects found. Try a different search or filter.</p>
          </div>
        )}

        {/* Load more */}
        {hasMore && filtered.length > 0 && (
          <div className="text-center mt-10">
            <RippleButton
              onClick={() => setVisible((v) => v + VISIBLE_COUNT)}
              className="btn-outline"
            >
              Load More Projects
            </RippleButton>
          </div>
        )}
      </section>

      {/* Project Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto no-scrollbar"
            >
              <div className="relative h-64 overflow-hidden rounded-t-3xl">
                <img src={selected.image} alt={selected.title} className="w-full h-full object-cover" />
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-error-500 transition-colors"
                  aria-label="Close"
                >
                  <FiX size={20} />
                </button>
              </div>
              <div className="p-7">
                <span className="text-xs px-3 py-1 rounded-full bg-primary-500/10 text-primary-500 dark:text-primary-400 font-medium">
                  {selected.category}
                </span>
                <h2 className="font-poppins text-2xl font-bold mt-3 mb-3">{selected.title}</h2>
                <p className="text-muted leading-relaxed mb-5">{selected.description}</p>
                <h4 className="font-semibold mb-3">Tech Stack</h4>
                <div className="flex flex-wrap gap-2 mb-6">
                  {selected.tech.map((t) => (
                    <span key={t} className="text-sm px-3 py-1.5 rounded-full bg-primary-500/10 text-primary-500 dark:text-primary-400 flex items-center gap-1">
                      <FiCode size={12} /> {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <a href={selected.github} target="_blank" rel="noreferrer" className="btn-outline flex-1">
                    <FiGithub size={18} /> Source Code
                  </a>
                  <a href={selected.demo} target="_blank" rel="noreferrer" className="btn-primary flex-1">
                    <FiExternalLink size={18} /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
