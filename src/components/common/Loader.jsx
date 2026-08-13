import { motion } from 'framer-motion';

export default function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink-dark"
    >
      <div className="relative w-20 h-20">
        <div className="loader-circle absolute inset-0 rounded-full border-4 border-transparent border-t-primary-500" />
        <div className="loader-circle absolute inset-0 rounded-full border-4 border-transparent border-accent-500" style={{ animationDelay: '0.15s' }} />
        <div className="loader-circle absolute inset-0 rounded-full border-4 border-transparent border-primary-300" style={{ animationDelay: '0.3s' }} />
      </div>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-6 font-poppins text-lg font-semibold gradient-text"
      >
        Umair Khan
      </motion.p>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-sm text-slate-500 mt-1"
      >
        Loading experience...
      </motion.p>
    </motion.div>
  );
}
