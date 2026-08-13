import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiBriefcase, FiAward, FiCheckCircle, FiZap } from 'react-icons/fi';
import { FaGraduationCap } from 'react-icons/fa';
import {
  timeline, certificates, softSkills, funFacts, workflow, whyHireMe,
  skillCategories, personalInfo,
} from '@/data/portfolio';
import { useCountUp, useInView } from '@/hooks/useAnimations';
import RippleButton from '@/components/common/RippleButton';

function Counter({ fact }) {
  const [ref, inView] = useInView();
  const numeric = parseInt(fact.value.replace(/\D/g, ''), 10) || 0;
  const count = useCountUp(numeric, 2000, inView);
  const suffix = fact.value.replace(/\d/g, '');
  return (
    <div ref={ref} className="glass-card rounded-2xl p-6 text-center">
      <div className="text-3xl mb-2">{fact.icon}</div>
      <div className="font-poppins font-bold text-2xl gradient-text">{count}{suffix}</div>
      <p className="text-muted text-sm">{fact.label}</p>
    </div>
  );
}

function SkillBar({ skill, delay }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref}>
      <div className="flex justify-between mb-1.5">
        <span className="text-sm font-medium">{skill.name}</span>
        <span className="text-sm text-muted">{skill.level}%</span>
      </div>
      <div className="h-2.5 rounded-full bg-slate-200 dark:bg-secondary-800 overflow-hidden">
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

export default function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-28 pb-12">
      {/* Intro */}
      <section className="section-padding mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-primary-500 dark:text-primary-400 font-semibold text-sm uppercase tracking-wider mb-3">
            About Me
          </p>
          <h1 className="font-poppins text-4xl sm:text-5xl font-bold mb-6">
            Get to <span className="gradient-text">know me</span>
          </h1>
          <p className="text-muted text-lg leading-relaxed">
            {personalInfo.bio} I'm on a mission to build digital products that make a real difference — combining technical excellence with thoughtful, human-centered design.
          </p>
        </motion.div>
      </section>

      {/* Fun facts */}
      <section className="section-padding mb-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {funFacts.map((fact, i) => (
            <motion.div
              key={fact.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Counter fact={fact} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding mb-16">
        <div className="text-center mb-12">
          <p className="text-primary-500 dark:text-primary-400 font-semibold text-sm uppercase tracking-wider mb-3">
            Journey
          </p>
          <h2 className="font-poppins text-3xl sm:text-4xl font-bold">
            Career <span className="gradient-text">Timeline</span>
          </h2>
        </div>

        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-accent-500 -translate-x-1/2" />

          {timeline.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className={`relative flex items-center mb-8 ${
                i % 2 === 0 ? 'sm:justify-start' : 'sm:justify-end'
              }`}
            >
              <div className={`pl-12 sm:pl-0 sm:w-1/2 ${i % 2 === 0 ? 'sm:pr-12 sm:text-right' : 'sm:pl-12'}`}>
                <div className="glass-card rounded-2xl p-5">
                  <div className={`flex items-center gap-2 mb-2 ${i % 2 === 0 ? 'sm:justify-end' : ''}`}>
                    {item.type === 'experience' ? <FiBriefcase className="text-primary-500" /> : <FaGraduationCap className="text-accent-500" />}
                    <span className="text-xs text-muted font-medium">{item.year}</span>
                  </div>
                  <h3 className="font-poppins font-semibold">{item.title}</h3>
                  <p className="text-primary-500 dark:text-primary-400 text-sm font-medium mb-2">{item.org}</p>
                  <p className="text-muted text-sm">{item.description}</p>
                </div>
              </div>
              {/* Dot */}
              <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 border-4 border-ink-bg dark:border-ink-dark z-10" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Technical Skills */}
      <section className="section-padding mb-16">
        <div className="text-center mb-12">
          <p className="text-primary-500 dark:text-primary-400 font-semibold text-sm uppercase tracking-wider mb-3">
            Expertise
          </p>
          <h2 className="font-poppins text-3xl sm:text-4xl font-bold">
            Technical <span className="gradient-text">Skills</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-2xl p-6"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center mb-4`}>
                <cat.icon size={24} className="text-white" />
              </div>
              <h3 className="font-poppins font-semibold mb-4">{cat.title}</h3>
              <div className="space-y-3">
                {cat.skills.map((skill, j) => (
                  <SkillBar key={skill.name} skill={skill} delay={j * 0.1} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Soft Skills + Certificates */}
      <section className="section-padding mb-16">
        <div className="grid lg:grid-cols-2 gap-10">
          <div>
            <h2 className="font-poppins text-2xl sm:text-3xl font-bold mb-6">
              Soft <span className="gradient-text">Skills</span>
            </h2>
            <div className="flex flex-wrap gap-3">
              {softSkills.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: 1.05, y: -3 }}
                  className="glass-card px-4 py-2.5 rounded-full text-sm font-medium flex items-center gap-2 cursor-default"
                >
                  <FiCheckCircle className="text-success-500" size={14} /> {skill}
                </motion.span>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-poppins text-2xl sm:text-3xl font-bold mb-6">
              <FiAward className="inline text-warning-500 mr-2" />
              Certificates
            </h2>
            <div className="space-y-3">
              {certificates.map((cert, i) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card rounded-2xl p-4 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-warning-500 to-orange-500 flex items-center justify-center">
                      <FiAward className="text-white" size={18} />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{cert.title}</p>
                      <p className="text-muted text-xs">{cert.issuer}</p>
                    </div>
                  </div>
                  <span className="text-muted text-sm">{cert.year}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="section-padding mb-16">
        <div className="text-center mb-12">
          <p className="text-primary-500 dark:text-primary-400 font-semibold text-sm uppercase tracking-wider mb-3">
            Process
          </p>
          <h2 className="font-poppins text-3xl sm:text-4xl font-bold">
            My <span className="gradient-text">Workflow</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {workflow.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative glass-card rounded-2xl p-6"
            >
              <div className="text-5xl font-poppins font-bold text-primary-500/20 dark:text-primary-400/20 mb-2">{step.step}</div>
              <h3 className="font-poppins font-semibold text-lg mb-2">{step.title}</h3>
              <p className="text-muted text-sm">{step.description}</p>
              {i < workflow.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-primary-500 to-accent-500" />
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why hire me */}
      <section className="section-padding mb-16">
        <div className="text-center mb-12">
          <p className="text-primary-500 dark:text-primary-400 font-semibold text-sm uppercase tracking-wider mb-3">
            Why Me
          </p>
          <h2 className="font-poppins text-3xl sm:text-4xl font-bold">
            Why <span className="gradient-text">hire me</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyHireMe.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass-card rounded-2xl p-6"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mb-4">
                <FiZap className="text-white" size={22} />
              </div>
              <h3 className="font-poppins font-semibold mb-2">{item.title}</h3>
              <p className="text-muted text-sm">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Download CV */}
      <section className="section-padding text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-3xl p-10 max-w-2xl mx-auto"
        >
          <h2 className="font-poppins text-2xl sm:text-3xl font-bold mb-4">
            Want to learn more about my journey?
          </h2>
          <p className="text-muted mb-6">Download my full CV to see my complete experience, education, and certifications.</p>
          <RippleButton className="btn-primary" onClick={() => window.open(personalInfo.resumeUrl, "_blank")}>
            <FiDownload size={18} /> Download CV
          </RippleButton>
        </motion.div>
      </section>
    </div>
  );
}
