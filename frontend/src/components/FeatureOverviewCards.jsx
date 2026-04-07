import { useState, useEffect, useRef } from "react";
import { faker } from "@faker-js/faker";
import * as Icons from "lucide-react";

const generateFeatures = () => [
  {
    id: "projects",
    title: "Project Management",
    description: "Track milestones, budgets, and timelines across every active construction site.",
    icon: "Building2",
    gradient: "from-sky-500/20 to-blue-600/10",
    accentColor: "text-sky-400",
    borderColor: "border-sky-500/20",
    glowColor: "hover:shadow-sky-500/10",
    iconBg: "bg-sky-500/10",
  },
  {
    id: "hr",
    title: "HR & Workforce",
    description: "Manage crews, payroll, certifications, and compliance from one unified hub.",
    icon: "Users",
    gradient: "from-emerald-500/20 to-teal-600/10",
    accentColor: "text-emerald-400",
    borderColor: "border-emerald-500/20",
    glowColor: "hover:shadow-emerald-500/10",
    iconBg: "bg-emerald-500/10",
  },
  {
    id: "inventory",
    title: "Inventory & Procurement",
    description: "Real-time stock visibility, supplier orders, and materials forecasting built in.",
    icon: "Package",
    gradient: "from-amber-500/20 to-orange-600/10",
    accentColor: "text-amber-400",
    borderColor: "border-amber-500/20",
    glowColor: "hover:shadow-amber-500/10",
    iconBg: "bg-amber-500/10",
  },
  {
    id: "crm",
    title: "CRM & Client Relations",
    description: "Nurture leads, manage contracts, and retain clients with precision pipeline tools.",
    icon: "Handshake",
    gradient: "from-violet-500/20 to-purple-600/10",
    accentColor: "text-violet-400",
    borderColor: "border-violet-500/20",
    glowColor: "hover:shadow-violet-500/10",
    iconBg: "bg-violet-500/10",
  },
  {
    id: "accounting",
    title: "Accounting & Finance",
    description: "Invoicing, cost tracking, tax compliance, and full P&L visibility at your fingertips.",
    icon: "BarChart3",
    gradient: "from-rose-500/20 to-pink-600/10",
    accentColor: "text-rose-400",
    borderColor: "border-rose-500/20",
    glowColor: "hover:shadow-rose-500/10",
    iconBg: "bg-rose-500/10",
  },
  {
    id: "security",
    title: "Role-Based Security",
    description: "Granular access controls ensure every user sees exactly what they need — nothing more.",
    icon: "ShieldCheck",
    gradient: "from-cyan-500/20 to-blue-600/10",
    accentColor: "text-cyan-400",
    borderColor: "border-cyan-500/20",
    glowColor: "hover:shadow-cyan-500/10",
    iconBg: "bg-cyan-500/10",
  },
];

function FeatureCard({ feature, index }) {
  const [visible, setVisible] = useState(false);
  const cardRef = useRef(null);

  const IconComponent = Icons?.[feature.icon] || Icons.HelpCircle;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), index * 80);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={cardRef}
      className={[
        "group relative rounded-[20px] border p-8 cursor-default",
        "bg-white/[0.04] backdrop-blur-xl",
        "transition-all duration-500 ease-out",
        "hover:bg-white/[0.08] hover:scale-[1.025] hover:shadow-2xl",
        feature.borderColor,
        feature.glowColor,
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
        "transition-[opacity,transform,background,box-shadow] duration-700",
      ].join(" ")}
      role="article"
      aria-label={feature.title}
    >
      <div
        className={[
          "absolute inset-0 rounded-[20px] bg-gradient-to-br opacity-60",
          feature.gradient,
        ].join(" ")}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col gap-5">
        <div
          className={[
            "inline-flex items-center justify-center w-12 h-12 rounded-[14px]",
            feature.iconBg,
            "transition-transform duration-300 group-hover:scale-110",
          ].join(" ")}
          aria-hidden="true"
        >
          <IconComponent
            size={22}
            strokeWidth={1.75}
            className={feature.accentColor}
          />
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-jakarta text-xl font-bold text-white leading-snug tracking-tight">
            {feature.title}
          </h3>
          <p className="font-jakarta text-sm font-normal text-slate-400 leading-relaxed">
            {feature.description}
          </p>
        </div>

        <div
          className={[
            "flex items-center gap-1.5 mt-1",
            "text-xs font-semibold font-jakarta uppercase tracking-widest",
            feature.accentColor,
            "opacity-0 group-hover:opacity-100 transition-opacity duration-300",
          ].join(" ")}
          aria-hidden="true"
        >
          <span>Explore module</span>
          <Icons.ArrowRight size={12} strokeWidth={2.5} />
        </div>
      </div>
    </div>
  );
}

function FeatureOverviewCards() {
  const [features] = useState(() => generateFeatures());
  const [headerVisible, setHeaderVisible] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (headerRef.current) observer.observe(headerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="relative w-full py-24 md:py-32 overflow-hidden"
      aria-labelledby="features-heading"
    >
      <div
        className="absolute inset-0 -z-10"
        style={{}}
        aria-hidden="true"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[#34a3ff]/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[400px] bg-sky-600/5 blur-[100px] rounded-full" />
      </div>

      <div className="max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16">
        <div
          ref={headerRef}
          className={[
            "flex flex-col items-center text-center gap-4 mb-16 md:mb-20",
            "transition-all duration-700 ease-out",
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
          ].join(" ")}
        >
          <div
            className="inline-flex items-center gap-2 rounded-full border border-[#34a3ff]/25 bg-[#34a3ff]/10 px-4 py-1.5"
            aria-hidden="true"
          >
            <Icons.Layers size={13} strokeWidth={2} className="text-[#34a3ff]" />
            <span className="font-jakarta text-xs font-semibold uppercase tracking-widest text-[#34a3ff]">
              Platform Modules
            </span>
          </div>

          <h2
            id="features-heading"
            className="font-jakarta text-4xl md:text-5xl font-extrabold text-white tracking-tight max-w-2xl leading-tight"
          >
            Everything your construction
            <span className="text-[#34a3ff]"> business needs</span>
          </h2>

          <p className="font-jakarta text-base md:text-lg text-slate-400 max-w-xl leading-relaxed">
            One unified ERP platform purpose-built for contractors — from breaking ground to final invoice.
          </p>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
          role="list"
          aria-label="ERP feature modules"
        >
          {features.map((feature, index) => (
            <div key={feature.id} role="listitem">
              <FeatureCard feature={feature} index={index} />
            </div>
          ))}
        </div>

        <div
          className={[
            "mt-16 flex flex-col sm:flex-row items-center justify-center gap-4",
            "transition-all duration-700 delay-500 ease-out",
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
          ].join(" ")}
        >
          <div className="flex items-center gap-2 text-slate-400 font-jakarta text-sm">
            <Icons.ShieldCheck size={15} strokeWidth={2} className="text-emerald-400" />
            <span>SOC 2 Type II Compliant</span>
          </div>
          <div className="hidden sm:block w-px h-4 bg-slate-700" aria-hidden="true" />
          <div className="flex items-center gap-2 text-slate-400 font-jakarta text-sm">
            <Icons.Lock size={15} strokeWidth={2} className="text-sky-400" />
            <span>256-bit AES Encryption</span>
          </div>
          <div className="hidden sm:block w-px h-4 bg-slate-700" aria-hidden="true" />
          <div className="flex items-center gap-2 text-slate-400 font-jakarta text-sm">
            <Icons.Zap size={15} strokeWidth={2} className="text-amber-400" />
            <span>99.99% Uptime SLA</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeatureOverviewCards;
