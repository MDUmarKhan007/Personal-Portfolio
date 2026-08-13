import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

export default function CallToAction() {
  return (
    <section className="py-20 section-padding">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative rounded-[2.5rem] overflow-hidden p-10 sm:p-16 text-center"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-accent-500 animate-gradient" style={{ backgroundSize: '200% 200%' }} />
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 50%, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

        <div className="relative z-10">
          <h2 className="font-poppins text-3xl sm:text-5xl font-bold text-white mb-5">
            Let's Build Something <br className="hidden sm:block" /> Amazing Together
          </h2>
          <p className="text-white/90 text-lg max-w-2xl mx-auto mb-8">
            Have a project in mind? Let's turn your vision into a stunning digital experience that users will love.
          </p>
          <Link to="/contact">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-primary-600 font-poppins font-semibold text-lg shadow-xl hover:shadow-2xl transition-shadow"
            >
              Get In Touch <FiArrowRight size={20} />
            </motion.button>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
