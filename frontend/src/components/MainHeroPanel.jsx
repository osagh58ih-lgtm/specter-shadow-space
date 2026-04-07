import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const modules = [
  { label: 'Project Management', icon: 'Layout' },
  { label: 'Human Resources', icon: 'Users' },
  { label: 'Accounting & Finance', icon: 'BarChart2' },
  { label: 'CRM & Sales', icon: 'Briefcase' },
  { label: 'Inventory Control', icon: 'Package' },
  { label: 'Role-Based Security', icon: 'Shield' },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

const fadeInRight = {
  hidden: { opacity: 0, x: 48 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: 'easeOut', delay: 0.3 } },
};

export default function MainHeroPanel() {
  const [glowPulse, setGlowPulse] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlowPulse((prev) => !prev);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="relative min-h-[85vh] w-full flex items-center justify-center overflow-hidden bg-[#0b1220] px-8 pb-12 pt-24 md:px-28 md:pb-24"
    >
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-[#34a3ff]/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[480px] h-[480px] rounded-full bg-[#1B263B]/80 blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[2px] bg-gradient-to-r from-transparent via-[#34a3ff]/20 to-transparent" />
        <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#778da9" strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <motion.div
        className="relative z-10 w-full max-w-screen-xl mx-auto flex flex-col md:flex-row items-center gap-12"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="flex-1 flex flex-col gap-6">
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#34a3ff]/10 border border-[#34a3ff]/25 text-[#34a3ff] text-xs font-semibold tracking-widest uppercase font-jakarta mb-2">
              <Icons.Shield size={12} />
              Construction ERP Platform
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="font-jakarta font-extrabold text-white leading-[1.05] text-5xl md:text-7xl lg:text-8xl tracking-tight"
          >
            Build Smarter.
            <br />
            <span className="bg-gradient-to-r from-[#34a3ff] via-[#6ec6ff] to-[#34a3ff] bg-clip-text text-transparent">
              Manage Better.
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="font-jakarta font-semibold text-[#778da9] text-xl md:text-2xl max-w-lg leading-relaxed"
          >
            The all-in-one ERP system engineered for construction firms—connecting every module, every team, every project.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className={`relative rounded-[20px] border p-6 transition-all duration-700 ${
              glowPulse
                ? 'border-[#34a3ff]/60 shadow-[0_0_32px_4px_rgba(52,163,255,0.18)]'
                : 'border-[#778da9]/20 shadow-none'
            } bg-white/[0.03] backdrop-blur-sm`}
          >
            <p className="font-jakarta text-xs font-semibold tracking-widest text-[#778da9] uppercase mb-4">
              Core Modules
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
              {modules.map((mod) => {
                const IconComp = Icons?.[mod.icon] || Icons.HelpCircle;
                return (
                  <li key={mod.label} className="flex items-center gap-3">
                    <span className="flex items-center justify-center w-8 h-8 rounded-[10px] bg-[#34a3ff]/10 border border-[#34a3ff]/20">
                      <IconComp size={15} className="text-[#34a3ff]" />
                    </span>
                    <span className="font-jakarta text-sm font-medium text-white/80">{mod.label}</span>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-2">
            <button
              className="font-jakarta font-semibold text-sm px-8 py-4 rounded-full bg-[#34a3ff] text-white shadow-lg hover:shadow-[0_0_28px_6px_rgba(52,163,255,0.35)] hover:bg-[#5bb8ff] active:scale-95 transition-all duration-200 tracking-wide"
            >
              Get a Free Demo
            </button>
            <button
              className="font-jakarta font-semibold text-sm px-8 py-4 rounded-full bg-white/[0.06] border border-white/15 text-white/90 backdrop-blur-sm hover:bg-white/10 hover:border-[#34a3ff]/40 hover:shadow-[0_0_18px_2px_rgba(52,163,255,0.15)] active:scale-95 transition-all duration-200 tracking-wide"
            >
              Contact Sales
            </button>
          </motion.div>
        </div>

        <motion.div
          variants={fadeInRight}
          initial="hidden"
          animate="visible"
          className="flex-shrink-0 w-full md:w-auto flex items-center justify-center"
        >
          <div className="relative w-full max-w-[480px] h-[320px] rounded-[20px] overflow-hidden shadow-xl border border-white/10 bg-[#1B263B]/60 backdrop-blur-md">
            <img
              src="https://images.pexels.com/photos/9026149/pexels-photo-9026149.jpeg"
              alt="Construction site aerial view"
              className="w-full h-full object-cover opacity-60"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#0b1220]/70 via-[#1B263B]/50 to-[#34a3ff]/10" />
            <div className="absolute inset-0 flex flex-col justify-end p-8">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-[#34a3ff] shadow-[0_0_8px_2px_rgba(52,163,255,0.6)]" />
                  <span className="font-jakarta text-xs text-[#34a3ff] font-semibold tracking-widest uppercase">
                    Live Dashboard
                  </span>
                </div>
                <p className="font-jakarta text-white font-bold text-2xl leading-tight">
                  14 Active Projects
                  <br />
                  <span className="text-[#778da9] font-normal text-base">Across 6 regions</span>
                </p>
                <div className="flex gap-3 pt-1">
                  {['Projects', 'Teams', 'Budget'].map((tag) => (
                    <span
                      key={tag}
                      className="font-jakarta text-[11px] font-semibold px-3 py-1 rounded-full bg-white/10 border border-white/10 text-white/70 backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="absolute top-6 right-6 flex flex-col gap-2">
              <div className="w-28 h-2 rounded-full bg-white/10" />
              <div className="w-20 h-2 rounded-full bg-[#34a3ff]/30" />
              <div className="w-24 h-2 rounded-full bg-white/5" />
            </div>
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#34a3ff]/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
