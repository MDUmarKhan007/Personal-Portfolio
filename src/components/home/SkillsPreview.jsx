import { motion } from 'framer-motion';
import { skillCategories } from '@/data/portfolio';
import { useInView } from '@/hooks/useAnimations';

function SkillBar({ skill, delay }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref}>
      <div className="flex justify-between mb-1.5">
        <span className="text-sm font-medium">{skill.name}</span>
        <span className="text-sm text-muted">{skill.level}%</span>
      </div>
      <div className="h-2 rounded-full bg-slate-200 dark:bg-secondary-800 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : {}}
          transition={{ duration: 1, delay, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-500"
        />
      </div>
    </div>
  );
}

export default function SkillsPreview() {
  return (
    <section className="py-20 section-padding">
      <div className="text-center mb-14">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-primary-500 dark:text-primary-400 font-semibold text-sm uppercase tracking-wider mb-3"
        >
          My Skills
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-poppins text-3xl sm:text-4xl font-bold"
        >
          Technologies I <span className="gradient-text">work with</span>
        </motion.h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {skillCategories.map((cat, i) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -8 }}
            className="glass-card rounded-2xl p-6 group"
          >
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
              <cat.icon size={28} className="text-white" />
            </div>
            <h3 className="font-poppins font-semibold text-lg mb-4">{cat.title}</h3>
            <div className="space-y-3">
              {cat.skills.slice(0, 3).map((skill, j) => (
                <SkillBar key={skill.name} skill={skill} delay={j * 0.1} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
