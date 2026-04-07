import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Modules', href: '#modules' },
  { label: 'Security', href: '#security' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const MenuIcon = Icons?.Menu || Icons.HelpCircle;
  const XIcon = Icons?.X || Icons.HelpCircle;
  const BuildingIcon = Icons?.Building2 || Icons.HelpCircle;

  return (
    <>
      <header
        aria-label="Main navigation"
        className={[
          'fixed top-0 left-0 w-full z-[100] transition-all duration-500',
          scrolled
            ? 'bg-[#0d1b2e]/80 backdrop-blur-[20px] shadow-[0_8px_32px_rgba(0,0,0,0.35)] border-b border-white/10'
            : 'bg-transparent backdrop-blur-[8px] border-b border-white/5',
        ].join(' ')}
      >
        <div className="max-w-screen-xl mx-auto px-6 md:px-8 h-[72px] flex items-center justify-between gap-8">

          <a
            href="/"
            aria-label="contracting-manager-connect home"
            className="flex items-center gap-2.5 shrink-0 group"
          >
            <span className="flex items-center justify-center w-9 h-9 rounded-[10px] bg-gradient-to-br from-[#34a3ff] to-[#1b6fcc] shadow-[0_0_16px_rgba(52,163,255,0.45)] transition-shadow duration-300 group-hover:shadow-[0_0_28px_rgba(52,163,255,0.7)]">
              <BuildingIcon size={18} className="text-white" strokeWidth={2.2} />
            </span>
            <span className="font-jakarta font-bold text-[17px] tracking-tight text-white leading-none">
              contracting<span className="text-[#34a3ff]">manager</span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative px-4 py-2 font-jakarta font-medium text-[14px] text-white/70 hover:text-white transition-colors duration-200 rounded-xl hover:bg-white/8 group"
              >
                {link.label}
                <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-0 group-hover:w-4 h-[2px] rounded-full bg-[#34a3ff] transition-all duration-300" />
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="/login"
              className="font-jakarta font-semibold text-[14px] text-white/80 hover:text-white px-4 py-2 rounded-xl transition-colors duration-200 hover:bg-white/8"
            >
              Sign In
            </a>
            <a
              href="/login"
              className="font-jakarta font-bold text-[14px] text-white bg-gradient-to-r from-[#34a3ff] to-[#1b6fcc] px-5 py-2.5 rounded-2xl shadow-[0_4px_18px_rgba(52,163,255,0.35)] hover:shadow-[0_6px_28px_rgba(52,163,255,0.55)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-200"
              aria-label="Login to contracting manager connect"
            >
              Login
            </a>
          </div>

          <button
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 transition-colors duration-200 text-white border border-white/10"
          >
            {mobileOpen ? <XIcon size={20} strokeWidth={2.2} /> : <MenuIcon size={20} strokeWidth={2.2} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="fixed top-[72px] left-0 w-full z-[99] bg-[#0d1b2e]/95 backdrop-blur-[24px] border-b border-white/10 shadow-[0_16px_48px_rgba(0,0,0,0.5)] md:hidden"
            aria-label="Mobile navigation"
          >
            <nav className="max-w-screen-xl mx-auto px-6 py-6 flex flex-col gap-1">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.18 }}
                  onClick={() => setMobileOpen(false)}
                  className="font-jakarta font-medium text-[15px] text-white/80 hover:text-white px-4 py-3 rounded-xl hover:bg-white/8 transition-colors duration-150"
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-3">
                <a
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="font-jakarta font-semibold text-[15px] text-white/80 hover:text-white px-4 py-3 rounded-xl hover:bg-white/8 transition-colors duration-150 text-center"
                >
                  Sign In
                </a>
                <a
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="font-jakarta font-bold text-[15px] text-white bg-gradient-to-r from-[#34a3ff] to-[#1b6fcc] px-5 py-3.5 rounded-2xl shadow-[0_4px_18px_rgba(52,163,255,0.35)] text-center transition-all duration-200 hover:shadow-[0_6px_28px_rgba(52,163,255,0.55)]"
                  aria-label="Login to contracting manager connect"
                >
                  Login
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
