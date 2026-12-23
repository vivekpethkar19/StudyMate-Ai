import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export function FeatureCard({ feature }) {
  const Icon = feature.icon;

  return (
    <Link
      to={feature.path}
      className="group relative overflow-hidden rounded-[20px] bg-app-card border border-app p-6 flex flex-col justify-between gap-6 transition-all duration-200 hover:-translate-y-1 hover:border-app-strong shadow-app-card focus-visible:outline-2 focus-visible:outline-[#7950F2]"
    >
      {/* Subtle corner accent glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-70 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: feature.glowStyle }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-start justify-between gap-4">
        <div
          className={`w-12 h-12 rounded-[14px] flex items-center justify-center border border-white/10 transition-transform duration-200 group-hover:scale-105 ${feature.iconBgClass}`}
        >
          <Icon className="w-6 h-6" />
        </div>

        <span className="w-8 h-8 rounded-full bg-white/5 border border-app flex items-center justify-center text-app-secondary group-hover:text-app-primary group-hover:bg-white/10 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          <ArrowUpRight className="w-4 h-4" />
        </span>
      </div>

      <div className="relative z-10 space-y-1.5">
        <h3 className="text-lg font-bold text-app-primary font-display tracking-tight">
          {feature.title}
        </h3>
        <p className="text-sm font-medium text-app-secondary">{feature.subtitle}</p>
        <p className="text-xs text-app-muted pt-1 leading-relaxed">
          {feature.description}
        </p>
      </div>
    </Link>
  );
}
