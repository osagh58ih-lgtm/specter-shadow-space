import * as Icons from 'lucide-react';
import { useState } from 'react';

const NAV_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Legal', href: '/legal' },
];

const SOCIAL_LINKS = [
  { name: 'Linkedin', icon: 'Linkedin', href: '#' },
  { name: 'Twitter', icon: 'Twitter', href: '#' },
  { name: 'Github', icon: 'Github', href: '#' },
];

export default function Footer() {
  const [hoveredLink, setHoveredLink] = useState(null);
  const [hoveredSocial, setHoveredSocial] = useState(null);

  return (
    <footer
      className="fixed bottom-0 left-0 right-0 z-[90] px-6 pb-5"
    >
      <div
        className="max-w-screen-xl mx-auto"
      >
        <div
          className="bg-white/10 backdrop-blur-md border border-white/20 shadow-xl rounded-[20px] px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <nav className="flex items-center gap-1 flex-wrap justify-center md:justify-start">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onMouseEnter={() => setHoveredLink(link.label)}
                onMouseLeave={() => setHoveredLink(null)}
                className={`font-jakarta text-sm font-medium tracking-wide px-3 py-1.5 rounded-[10px] transition-all duration-200 ${
                  hoveredLink === link.label
                    ? 'text-white bg-white/15'
                    : 'text-slate-300 hover:text-white'
                }`}
                aria-label={`Navigate to ${link.label}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col items-center gap-1">
            <span className="font-jakarta text-base font-light tracking-[0.15em] text-slate-200 select-none">
              contracting&#8209;manager&#8209;connect
            </span>
            <span className="font-jakarta text-xs font-light tracking-widest text-slate-400 uppercase">
              &copy; {new Date().getFullYear()} &middot; ERP Platform
            </span>
          </div>

          <div className="flex items-center gap-2">
            {SOCIAL_LINKS.map((social) => {
              const IconComponent = Icons[social.icon] || Icons.HelpCircle;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  onMouseEnter={() => setHoveredSocial(social.name)}
                  onMouseLeave={() => setHoveredSocial(null)}
                  aria-label={`Visit our ${social.name} page`}
                  className={`w-9 h-9 flex items-center justify-center rounded-full border transition-all duration-200 ${
                    hoveredSocial === social.name
                      ? 'bg-[#34a3ff]/20 border-[#34a3ff]/50 text-[#34a3ff] shadow-[0_0_12px_rgba(52,163,255,0.35)] scale-110'
                      : 'bg-white/10 border-white/20 text-slate-300'
                  }`}
                >
                  <IconComponent size={15} strokeWidth={1.8} />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}