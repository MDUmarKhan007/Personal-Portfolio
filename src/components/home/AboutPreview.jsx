import { useCountUp, useInView } from '@/hooks/useAnimations';
import { stats } from '@/data/portfolio';
import { motion } from 'framer-motion';

function StatCard({ stat, index }) {
  const [ref, inView] = useInView();
  const count = useCountUp(stat.value, 2000, inView);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.03 }}
      className="glass-card rounded-2xl p-6 text-center group cursor-default"
    >
      <div className="text-4xl font-poppins font-bold gradient-text">
        {count}{stat.suffix}
      </div>
      <p className="mt-2 text-muted text-sm font-medium">{stat.label}</p>
      <div className="mt-3 h-1 w-0 group-hover:w-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full transition-all duration-500 mx-auto" />
    </motion.div>
  );
}

export default function AboutPreview() {
  return (
    <section className="py-20 section-padding">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="relative rounded-3xl overflow-hidden gradient-border p-1">
            <img
              src="https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=700"
              alt="Umar Khan working"
              loading="lazy"
              className="rounded-3xl w-full h-[420px] object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 glass-card rounded-2xl p-5 max-w-[200px]">
            <p className="font-poppins font-bold text-2xl gradient-text">5+ Years</p>
            <p className="text-muted text-sm">Building digital products that matter</p>
          </div>
        </motion.div>

        <div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-primary-500 dark:text-primary-400 font-semibold text-sm uppercase tracking-wider mb-3"
          >
            About Me
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-poppins text-3xl sm:text-4xl font-bold mb-5"
          >
            Turning ideas into <span className="gradient-text">digital reality</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted leading-relaxed mb-6"
          >
            I'm a Full Stack Developer passionate about creating immersive web experiences. With expertise in React, Node.js, and modern web technologies, I build products that are not only functional but delightful to use. I believe great software lives at the intersection of clean code, thoughtful design, and human empathy.
          </motion.p>

          <div className="grid grid-cols-2 gap-4 mt-8">
            {stats.map((stat, i) => (
              <StatCard key={stat.label} stat={stat} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
